"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {parse,calculate,history,serviceFee} = require("../hive/math.js");
require("../hive/config.js");
const cfg = globalThis.HiveConfig;
const numbers = {mode:"budget",budget:200000,margin:15000,target:10,fee:89900,recommended:60000};
const calc = (options={})=>calculate({...numbers,...options});

test("Zapis polskich kwot",()=>{
  for(const s of ["2 000,10","2000,1","2\u00a0000.1"," 2\u202f000,10 "])assert.equal(parse(s),200010);
  assert.equal(parse("0,01"),1);
  assert.equal(parse("0"),0);
  assert.equal(parse("10 000 000,00"),1000000000);
});
test("Błędne kwoty i niepełny zapis",()=>{
  for(const s of ["",null,undefined,"2e3","2,01,00","2000,","-1","1.000","2 00","1,002","10 000 000,01","abc","∞"])assert.equal(parse(s),null);
});
test("Tylko pełne sztuki",()=>{
  assert.equal(parse("10",true),10);
  for (const s of ["1,5","1.0","1000001","1 2"])assert.equal(parse(s,true),null);
  for (const target of [0,null,1.5,-1])assert.equal(calc({mode:"goal",target}).error,"target");
});
test("Salon, budżet 2 000 zł, po kosztach 150 zł",()=>{
  assert.deepEqual(calc(),{total:200000,fee:89900,ads:110100,balance:10000,count:14,low:false});
});
test("W górę także przy różnicy jednego grosza",()=>{
  assert.equal(calc({budget:210000}).count,14);
  assert.equal(calc({budget:210000}).balance,0);
  assert.equal(calc({budget:210001}).count,15);
  assert.equal(calc({budget:210001}).balance,14999);
});
test("Cel 10 wizyt daje maksymalny limit razem z obsługą",()=>{
  assert.deepEqual(calc({mode:"goal"}),{total:150000,fee:89900,ads:60100,balance:0,count:10,low:false});
});
test("Za mało na samą reklamę",()=>{
  for(const budget of [100,89899,89900])assert.equal(calc({budget}).error,"fee");
  assert.equal(calc({mode:"goal",target:5}).error,"fee");
  assert.equal(calc({budget:0}).error,"budget");
});
test("Brak informacji o sprzedaży dopuszcza wyłącznie podział budżetu",()=>{
  for(const margin of [0,null]) {
    assert.equal(calc({margin}).count,null);
    assert.equal(calc({margin}).ads,110100);
    assert.equal(calc({mode:"goal",margin}).error,"margin");
  }
});
test("Rekomendowana kwota dotyczy mediów, bez obsługi",()=>{
  assert.equal(calc({budget:149900}).low,false);
  assert.equal(calc({budget:149899}).low,true);
  assert.equal(calc({fee:125000,recommended:120000}).low,true);
});
test("Cennik startowy, rabat tylko od obsługi",()=>{
  assert.equal(cfg.promo.percent,50);
  assert.deepEqual(Object.values(cfg.packages).map(p=>serviceFee(p.fee)),[89900,49900,125000]);
  assert.deepEqual(Object.values(cfg.packages).map(p=>serviceFee(p.fee,50)),[44950,24950,62500]);
  assert.equal(calc({fee:44950}).ads,155050);
  assert.equal(calc({fee:44950}).count,14);
  assert.throws(()=>serviceFee(2500,101));
});
test("Dane firmy, wyłącznie koszt mediów w stawce historycznej",()=>{
  assert.equal(history("budget",110100,null,100000,8,89900).count,8.808);
  assert.equal(history("goal",null,10,100000,8,89900).total,214900);
  assert.equal(history("goal",null,2,10000,3,49900).total,56567);
  assert.equal(history("budget",99000,null,50000,0,49900),null);
  assert.equal(history("budget",-20,null,50000,6,49900),null);
});
test("Każdy przykład ma opis, okres, publikację i ograniczenia",()=>{
  const keys=new Set();
  for(const [,pack,unit,example,refs] of Object.values(cfg.sectors)){
    assert.ok(cfg.packages[pack]);
    assert.ok(["visit","fix","sale","job","client"].includes(unit));
    assert.ok(Number.isInteger(example)&&example>0);
    for(const [channel,ids] of Object.entries(refs)){
      assert.ok(cfg.packages[channel]);
      for(const id of ids){
        keys.add(id);
        const c=cfg.cases[id];
        assert.ok(c.publisher&&c.source_id&&c.caveat&&c.period&&c.unit&&c.desc&&c.title);
        assert.equal(new URL(c.url).protocol,"https:");
        assert.ok(Number.isInteger(c.price)&&c.price>0);
        assert.ok([null,"rezerwacje","kontakty","formularze","telefony"].includes(c.kind));
      }
    }
  }
  assert.equal(keys.size,Object.keys(cfg.cases).length);
  assert.equal(Object.keys(cfg.sectors.pump[4]).length,0);
  assert.equal(cfg.cases.R01.price,6209);
  assert.equal(cfg.cases.R30.kind,null);
  assert.equal(cfg.cases.R47.kind,null);
});
test("Przy dowolnej dopuszczalnej liczbie sprzedaży próg jest minimalny",()=>{
  for(const budget of [89901,123456,200000,900001,1000000000])for(const margin of [1,3,1250,85000,9000000,1000000000]){
    const r=calc({budget,margin});
    assert.ok(r.count*margin>=budget&&(r.count-1)*margin<budget);
    assert.equal(r.ads+r.fee,budget);
    assert.equal(r.balance,r.count*margin-budget);
  }
});
test("Wszystkie zasoby do osadzenia są w pakiecie",()=>{
  for(const file of ["widget.js","config.js","math.js","style.css","fonts.css","manrope-400Regular.woff","manrope-700Bold.woff","Manrope-license.txt","hive.svg","calendar.svg","bee.svg"]){
    assert.ok(fs.statSync(path.join(__dirname,"../hive",file)).size>0);
  }
});
