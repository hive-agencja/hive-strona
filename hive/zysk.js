/* Obliczenia kalkulatora zysku. Kwoty w groszach. Działa w przeglądarce i w testach Node. */
(function(root){
  "use strict";
  // "2 000", "2000", "149,50" -> grosze (albo liczba całkowita przy integer=true); null gdy błąd.
  function parse(s, integer=false) {
    const raw=String(s).trim();
    if (!raw || !/^([0-9]+|[0-9]{1,3}([ \u00a0\u202f][0-9]{3})+)([.,][0-9]{1,2})?$/.test(raw)) return null;
    const [whole,frac=""]=raw.replace(/[ \u00a0\u202f]/g,"").split(/[.,]/);
    if(integer && frac.length) return null;
    const value=integer?Number(whole):Number(whole)*100+Number(frac.padEnd(2,"0"));
    return Number.isSafeInteger(value)&&value<=(integer?1000000:1000000000)?value:null;
  }
  function serviceFee(regular,discountPct=0) {
    if(!Number.isSafeInteger(regular)||regular<0||!Number.isInteger(discountPct)||discountPct<0||discountPct>100)throw new RangeError("Sprawdź cennik.");
    return Math.round(regular*(100-discountPct)/100);
  }
  /* budget: cały miesięczny wydatek (reklama + obsługa), fee: obsługa Hive,
     margin: zarobek na jednym kliencie po kosztach, every: co który pytający zostaje klientem,
     prices: koszty jednego zapytania z polskich kampanii (grosze); pusta lista = brak danych. */
  function estimate({budget, fee, margin, every, prices=[]}){
    if(!(budget>0))return {error:"budget"};
    if(!(margin>0))return {error:"margin"};
    if(!(Number.isInteger(every)&&every>=1))return {error:"every"};
    const ads=budget-fee;
    if(ads<=0)return {error:"fee",ads,fee};
    const breakEven=Math.ceil(budget/margin);
    const valid=prices.filter(p=>Number.isSafeInteger(p)&&p>0);
    if(!valid.length)return {ads,fee,budget,breakEven,data:false};
    const cheap=Math.min(...valid), dear=Math.max(...valid);
    // Ostrożnie: zaokrąglamy w dół liczbę zapytań i klientów.
    const leads={low:Math.floor(ads/dear),high:Math.floor(ads/cheap)};
    const clients={low:Math.floor(leads.low/every),high:Math.floor(leads.high/every)};
    const profit={low:clients.low*margin-budget,high:clients.high*margin-budget};
    return {ads,fee,budget,breakEven,data:true,leads,clients,profit,cheap,dear};
  }
  /* Skąd wziąć koszt zapytania, od najpewniejszego:
     1 "branza": wyniki tej branży i kanału z polskich kampanii,
     2 "przyblizone": ta branża i kanał, ale opis kampanii jest niepełny (kind: null),
     3 "inny-kanal": ta branża, drugi kanał,
     4 "podobna": podobna branża (cfg.similar),
     5 "ogolne": środkowa połowa wszystkich wyników z danego kanału. */
  function pickPrices(cfg, sector, channel){
    const keys=channel==="both"?["meta","google"]:[channel];
    const other=channel==="meta"?["google"]:channel==="google"?["meta"]:[];
    const of=(sec,ks)=>{const refs=(cfg.sectors[sec]||[])[4]||{};return ks.flatMap(k=>(refs[k]||[]).map(id=>cfg.cases[id])).filter(Boolean);};
    const out=(level,list,prices)=>({level,list,prices:prices||list.map(c=>c.price)});
    let l=of(sector,keys).filter(c=>c.kind); if(l.length)return out("branza",l);
    l=of(sector,keys); if(l.length)return out("przyblizone",l);
    l=of(sector,other); if(l.length)return out("inny-kanal",l);
    const sim=(cfg.similar||{})[sector];
    if(sim){l=of(sim,keys);if(!l.length)l=of(sim,[...keys,...other]);if(l.length)return out("podobna",l);}
    const all=Object.keys(cfg.sectors).flatMap(sec=>of(sec,keys));
    const sorted=all.map(c=>c.price).sort((a,b)=>a-b);
    if(!sorted.length)return out("ogolne",[],[]);
    const q1=sorted[Math.floor((sorted.length-1)/4)], q3=sorted[Math.ceil(3*(sorted.length-1)/4)];
    return out("ogolne",all,[q1,q3]);
  }
  const api={parse,serviceFee,estimate,pickPrices};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.HiveZysk=api;
})(globalThis);
