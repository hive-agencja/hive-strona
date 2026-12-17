/* Kalkulator zysku Hive Marketing: <hive-kalkulator embedded></hive-kalkulator>
   Wymaga wcześniej: config.js (HiveConfig) i zysk.js (HiveZysk). Style: style.css w Shadow DOM. */
(function(){
"use strict";
const path=new URL(".",document.currentScript.src).href;
const cfg=globalThis.HiveConfig, Z=globalThis.HiveZysk;
const icons={
 store:'<path d="M4 10v10h16V10M2 9l2-6h16l2 6a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0Zm7 11v-6h6v6"/>',
 phone:'<path d="M6.5 3H4a2 2 0 0 0-2 2.3A19.2 19.2 0 0 0 18.7 22a2 2 0 0 0 2.3-2v-3a2 2 0 0 0-1.6-2l-3.1-.7a2 2 0 0 0-1.9.5l-1.5 1.4a15 15 0 0 1-5.3-5.3l1.5-1.5a2 2 0 0 0 .4-2L8.6 4.5a2 2 0 0 0-2.1-1.5Z"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 megaphone:'<path d="M3 11v3a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1Zm13-3a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>',
 book:'<path d="M12 6C8 3 5 4 2 4v15c3-1 6-1 10 1 4-2 7-2 10-1V4c-3 0-6-1-10 2v14"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 16v-5m0-4h.01"/>'
};
const ico=(name,size=19)=>`<svg width="${size}" height="${size}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" aria-hidden="true">${icons[name]}</svg>`;
const nf=new Intl.NumberFormat("pl-PL",{useGrouping:"always",maximumFractionDigits:0});
const n=v=>nf.format(v);
const zl=gr=>n(Math.round(gr/100))+" zł";
const range=(a,b,f=n)=>a===b?f(a):f(a)+"–"+f(b);
const pl=(k,one,few,many)=>{const l=k%10,l2=k%100;return k===1?one:(l>=2&&l<=4&&!(l2>=12&&l2<=14))?few:many;};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const EVERY=[2,3,4,5,10,20,30,50];

class HiveKalkulator extends HTMLElement{
 constructor(){super();this.attachShadow({mode:"open"});}
 connectedCallback(){
  if(this.ready)return;this.ready=true;
  const root=this.shadowRoot,$=id=>root.getElementById(id);
  const set=(id,t)=>{const a=$(id);if(a.textContent!==t)a.textContent=t;};
  const promoOn=!!(cfg.promo&&cfg.promo.active);
  root.innerHTML=`
  <link rel="stylesheet" href="${path}style.css">
  <style>
   .intro p{max-width:640px}
   .group .hint{margin-top:6px}
   .select.small>span{display:none}.select.small select{padding-left:16px}
   .discount{margin:0;font-weight:600;font-size:.95rem;min-height:0;gap:10px}
   .discount input{width:19px;height:19px;accent-color:var(--text)}
   .breakeven{font-size:.93rem;margin-top:12px;color:#302910}
   .own .srcs{margin:0;padding:0 0 22px;list-style:none;display:grid;gap:14px}
   .own .srcs li{background:#f6f6f3;border-radius:12px;padding:12px 16px;font-size:.93rem;color:var(--text)}
   .own .srcs b{display:block}
   .own .srcs small{display:block;color:var(--muted);margin-top:4px}
   .own .lead{color:var(--muted);margin:0 0 14px}
   .pageBody{padding-bottom:8px}
   .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
   .est{display:inline-block;font-size:.8rem;font-weight:700;background:#16130e;color:#ffc629;border-radius:6px;padding:2px 8px;margin-left:6px;vertical-align:middle}
  </style>
  <div class="shell" lang="pl"><div class="wrap pageBody">
   <div class="intro">
    <h1>Ile możesz <span>zarobić<svg aria-hidden="true" viewBox="0 0 175 17" preserveAspectRatio="none"><path fill="#ffc627" d="M3 9Q76 -4 171 6Q179 9 166 10Q58 8 6 16Q-2 17 3 9"/></svg></span> na reklamie?<img src="${path}bee.svg" alt="" width="140" height="70"></h1>
    <p>Wybierz branżę, budżet i to, ile zarabiasz na kliencie. Pokażemy, ilu nowych klientów i jaki zysk może dać reklama, na podstawie kampanii prowadzonych w Polsce.</p>
   </div>
   <div class="work">
    <section class="inputs panel" aria-label="Twoje dane">
     <div class="group">
      <label for="sector">Jaką firmę prowadzisz?</label>
      <div class="select"><span>${ico("store",21)}</span><select id="sector">${Object.entries(cfg.sectors).map(([v,s])=>`<option value="${v}">${esc(s[0])}</option>`).join("")}</select>${ico("down",21)}</div>
     </div>
     <div class="group">
      <label for="channel">Gdzie chcesz się reklamować?</label>
      <div class="select"><span>${ico("megaphone",21)}</span><select id="channel">${Object.entries(cfg.packages).map(([v,p])=>`<option value="${v}">${esc(p.name)}</option>`).join("")}</select>${ico("down",21)}</div>
     </div>
     <div class="group">
      <label for="amount">Ile chcesz wydać miesięcznie?</label>
      <div class="input"><input type="text" id="amount" inputmode="decimal" maxlength="12" autocomplete="off" aria-describedby="amountHelp"><span>zł netto</span></div>
      <input id="slider" type="range" min="1000" max="10000" step="100" aria-label="Miesięczny budżet w złotych">
      <p class="hint" id="amountHelp">Razem z reklamą i naszą obsługą.</p>
     </div>
     <div class="group">
      <label for="margin">Ile zarabiasz na jednym nowym kliencie?</label>
      <div class="input"><input id="margin" type="text" inputmode="decimal" maxlength="12" autocomplete="off" aria-describedby="marginHelp"><small id="marginSample">Przykład</small><span>zł netto</span></div>
      <p class="hint" id="marginHelp">Cena minus Twoje koszty. Jeśli klient wraca, licz kilka wizyt, np. 3 × 150 zł = 450 zł.</p>
     </div>
     <div class="group">
      <label class="discount"><input type="checkbox" id="knowEvery">Wiem, ilu pytających u mnie kupuje (dokładniejszy wynik)</label>
      <div id="everyBox" hidden>
      <label for="every" class="sr">Ilu pytających zostaje Twoimi klientami?</label>
      <div class="select small"><span></span><select id="every">${EVERY.map(v=>`<option value="${v}">${v===2?"Co drugi (1 na 2)":"1 na "+v+" pytających"}</option>`).join("")}</select>${ico("down",21)}</div>
      <p class="hint" id="everyHelp">Np. 1 na 3: z trzech osób, które zadzwonią lub napiszą, jedna kupi. Ustaw tak, jak jest u Ciebie.</p>
      </div>
     </div>
     ${promoOn?`<label class="discount"><input type="checkbox" id="promo">Rabat −${cfg.promo.percent}% na obsługę (pierwsze 5 firm)</label>`:""}
     <button type="button" class="mobileResult" id="jump">Pokaż wynik</button>
    </section>
    <section class="answer panel" aria-label="Wynik" id="answer" tabindex="-1">
     <div aria-live="polite" aria-atomic="true">
      <div class="topline"><span id="answerTitle"></span></div>
      <div class="visual" id="visual">
       <div class="valuebox"><div id="bigval" class="bigval"></div><h2 id="answerUnit"></h2></div>
       <img src="${path}calendar.svg" alt="" width="204" height="165">
      </div>
      <p class="explain" id="why"></p>
     </div>
     <div class="money" id="money">
      <div class="summary"><b>Miesięczny budżet</b><strong id="total"></strong></div>
      <div class="track" aria-hidden="true"><div id="fill"></div></div>
      <div class="row"><i></i><div id="adName"></div><b id="adMoney"></b></div>
      <div class="row fee"><i></i><div>Obsługa Hive</div><b id="feeMoney"></b></div>
      <p class="breakeven" id="breakeven"></p>
     </div>
     <div class="actions"><button id="contact" class="primary" type="button">${ico("phone",19)}Omów wynik bezpłatnie</button></div>
    </section>
   </div>
   <div class="under"><span>${ico("info",17)}<span id="note"></span></span><a href="${esc(cfg.pricing)}">Cennik</a></div>
   <details class="own panel" id="own">
    <summary><span class="ticon">${ico("book",22)}</span><span>Skąd te liczby?</span>${ico("down",22)}</summary>
    <div class="ownBody" id="sources"></div>
   </details>
  </div></div>`;

  let sector, channel, promo=false;
  const branch=()=>cfg.sectors[sector];
  const parseIn=id=>Z.parse($(id).value);
  const fee=()=>Z.serviceFee(cfg.packages[channel].fee,promo?cfg.promo.percent:0);
  const defaultEvery=()=>(cfg.closeEverySector||{})[sector]||(cfg.closeEvery||{})[branch()[2]]||5;
  const LEVEL={
   branza:"na podstawie kosztu jednego zapytania w kampaniach tej branży w Polsce",
   przyblizone:"orientacyjnie: na podstawie kampanii tej branży w Polsce, opisanych niepełnie",
   "inny-kanal":"orientacyjnie: dla tego kanału brak danych, przyjęliśmy koszt zapytania tej branży z drugiego kanału",
   podobna:"orientacyjnie: dla tej branży brak danych, przyjęliśmy koszt zapytania w podobnej branży",
   ogolne:"orientacyjnie: dla tej branży brak danych, przyjęliśmy typowy koszt zapytania w tym kanale z różnych branż w Polsce"
  };
  function setSlider(){
   const v=parseIn("amount"),s=$("slider");
   if(v!==null)s.value=Math.min(10000,Math.max(1000,Math.round(v/100)));
   s.style.setProperty("--pos",((s.value-s.min)/(s.max-s.min)*100)+"%");
  }
  function changeSector(){
   sector=$("sector").value;
   channel=branch()[1];$("channel").value=channel;
   $("margin").value=n(branch()[3]/100);$("marginSample").hidden=false;
   $("every").value=String(defaultEvery());
   render();
  }
  let last={text:"",ok:false};
  function render(){
   const own=$("knowEvery").checked;
   const budget=parseIn("amount"),margin=parseIn("margin"),every=own?Number($("every").value):defaultEvery();
   const pick=Z.pickPrices(cfg,sector,channel),list=pick.list,rough=pick.level!=="branza";
   const f=fee(),r=Z.estimate({budget,fee:f,margin,every,prices:pick.prices});
   const vis=$("visual");vis.classList.remove("long","verylong","empty");
   $("money").hidden=!!r.error;
   set("note","Kwoty netto za miesiąc. Budżet na reklamę płacisz bezpośrednio Facebookowi lub Google, obsługę nam.");
   if(r.error){
    vis.classList.add("verylong");
    set("answerTitle","Uzupełnij dane");set("bigval","…");
    const msg={budget:"Wpisz miesięczny budżet",margin:"Wpisz, ile zarabiasz na kliencie",every:"Wybierz, ilu pytających kupuje",fee:"Budżet jest niższy niż obsługa"}[r.error];
    set("answerUnit",msg);
    set("why",r.error==="fee"?`Obsługa ${cfg.packages[channel].name} kosztuje ${zl(f)} miesięcznie. Zwiększ budżet albo wybierz inny kanał.`:"");
    last={text:"",ok:false};renderSources(pick);return;
   }
   set("total",zl(budget));
   $("fill").style.width=Math.max(0,Math.min(100,r.ads/budget*100))+"%";
   set("adName","Reklama: "+cfg.packages[channel].name);set("adMoney",zl(r.ads));set("feeMoney",zl(f));
   const be=r.breakEven;
   set("breakeven",`Reklama zwraca się od ${n(be)} ${pl(be,"klienta","klientów","klientów")} miesięcznie. Każdy kolejny to ${zl(margin)} zysku.`);
   const low=r.ads<(cfg.packages[channel].min||0);
   const lowTxt=low?` Na ${cfg.packages[channel].name} zalecamy co najmniej ${zl(cfg.packages[channel].min)} na samą reklamę.`:"";
   let text;
   if(!r.data){
    vis.classList.add("long");
    set("answerTitle","Reklama zarobi na siebie, gdy zdobędziesz");
    set("bigval",n(be));set("answerUnit",pl(be,"nowego klienta","nowych klientów","nowych klientów")+" miesięcznie");
    set("why","Dla tej branży i kanału nie mamy jeszcze rzetelnych danych z polskich kampanii, więc nie zgadujemy liczby zapytań. Policzymy to razem na bezpłatnej rozmowie."+lowTxt);
    $("breakeven").textContent=`Każdy klient ponad ${n(be)} to ${zl(margin)} zysku na czysto.`;
    text=`Branża: ${branch()[0]}. Kanał: ${cfg.packages[channel].name}. Budżet: ${zl(budget)} netto/mies. (reklama ${zl(r.ads)}, obsługa ${zl(f)}). Zarobek na kliencie: ${zl(margin)}. Reklama zwraca się od ${n(be)} klientów miesięcznie.`;
   } else {
    const p=r.profit,c=r.clients,l=r.leads;
    const everyTxt=own?"":` Przyjęliśmy, że kupuje ok. 1 na ${every} pytających. Zaznacz pole po lewej, by wpisać swoje.`;
    const clientsTxt=`${range(c.low,c.high)} ${pl(c.high,"nowego klienta","nowych klientów","nowych klientów")}`;
    const leadsTxt=`${range(l.low,l.high)} ${pl(l.high,"zapytania","zapytań","zapytań")}`;
    if(p.high>0){
     $("answerTitle").innerHTML="Szacunkowo możesz zarobić na czysto"+(rough?'<span class="est">szacunek orientacyjny</span>':"");
     const H=n(Math.round(p.high/100)),L=n(Math.round(p.low/100));
     set("bigval",p.low<=0?"do +"+H+" zł":L===H?"+"+H+" zł":"+"+L+"–"+H+" zł");
     set("answerUnit","miesięcznie, po opłaceniu reklamy i obsługi");
     vis.classList.add("long");
     set("why",`Z ok. ${clientsTxt} (ok. ${leadsTxt}).`+everyTxt+(p.low<=0?` W słabszym miesiącu reklama może tylko się zwrócić albo nie dobić do progu.`:"")+lowTxt);
    } else if(c.high===0){
     vis.classList.add("long");
     set("answerTitle","Przy tym budżecie reklama da ok.");
     set("bigval",range(l.low,l.high));set("answerUnit",pl(l.high,"zapytanie","zapytania","zapytań")+" miesięcznie");
     set("why",`Skoro kupuje ok. 1 na ${every} pytających, to jeszcze za mało na pewną sprzedaż. Zwiększ budżet albo porozmawiajmy, jak dojść do pierwszego klienta.`+lowTxt);
    } else {
     vis.classList.add("long");
     set("answerTitle","Przy tych liczbach reklama da ok.");
     set("bigval",range(c.low,c.high));set("answerUnit",pl(c.high,"nowego klienta","nowych klientów","nowych klientów")+" miesięcznie");
     set("why",`Z ok. ${leadsTxt}.`+everyTxt+` To jeszcze za mało, żeby pokryć ${zl(budget)} budżetu. Sprawdź wyższą kwotę za klienta, inny kanał albo porozmawiajmy, co poprawić.`+lowTxt);
    }
    set("note",`Szacunek ${LEVEL[pick.level]} (od ${zl(r.cheap)} do ${zl(r.dear)} za zapytanie). To nie gwarancja: wynik zależy od oferty, cen i tego, jak szybko odpowiadasz klientom.`);
    text=`Branża: ${branch()[0]}. Kanał: ${cfg.packages[channel].name}. Budżet: ${zl(budget)} netto/mies. (reklama ${zl(r.ads)}, obsługa ${zl(f)}). Zarobek na kliencie: ${zl(margin)}, kupuje ${own?"":"(założenie) "}1 na ${every} pytających. ${rough?"Szacunek orientacyjny":"Szacunek"} kalkulatora: ok. ${leadsTxt}, ${clientsTxt}, wynik od ${zl(p.low)} do ${zl(p.high)} miesięcznie.`;
   }
   last={text,ok:true};renderSources(pick);
  }
  function renderSources(pick){
   const box=$("sources"),list=pick.list;
   const intro=`<p class="lead">Liczymy tak: budżet na reklamę ÷ koszt jednego zapytania = liczba zapytań. Zapytania ÷ „1 na ile pytających kupuje” = nowi klienci. Klienci × Twój zarobek − cały budżet = zysk.</p>`;
   const extra=pick.level==="branza"?"":`<p class="lead">Dla wybranej branży i kanału nie mamy pełnych danych, więc wynik jest orientacyjny: ${esc(LEVEL[pick.level].replace(/^orientacyjnie: /,""))}. Poniżej przykłady, z których korzystamy.</p>`;
   if(!list.length){box.innerHTML=intro+extra;return;}
   box.innerHTML=intro+extra+`<ul class="srcs">${list.map(c=>`<li><b>${esc(c.title)}: ${esc(zl(c.price).replace(" zł",""))} zł za ${esc(c.unit)}</b>${esc(c.desc)}<small>${esc(c.caveat)} Źródło: ${esc(c.publisher)}, ${esc(c.period)}.</small></li>`).join("")}</ul>`;
  }
  // Zdarzenia
  $("sector").addEventListener("change",changeSector);
  $("channel").addEventListener("change",()=>{channel=$("channel").value;render();});
  $("every").addEventListener("change",render);
  $("knowEvery").addEventListener("change",e=>{$("everyBox").hidden=!e.target.checked;render();});
  if(promoOn)$("promo").addEventListener("change",e=>{promo=e.target.checked;render();});
  $("amount").addEventListener("input",()=>{setSlider();render();});
  $("slider").addEventListener("input",e=>{$("amount").value=n(Number(e.target.value));setSlider();render();});
  $("margin").addEventListener("input",()=>{$("marginSample").hidden=true;render();});
  ["amount","margin"].forEach(id=>{
   $(id).addEventListener("blur",()=>{const v=parseIn(id);if(v!==null)$(id).value=n(Math.round(v/100));});
   $(id).addEventListener("focus",e=>e.target.select());
  });
  $("jump").addEventListener("click",()=>{$("answer").scrollIntoView({behavior:"smooth",block:"start"});$("answer").focus({preventScroll:true});});
  $("contact").addEventListener("click",()=>{
   const ev=new CustomEvent("hive:kontakt",{bubbles:true,composed:true,cancelable:true,detail:{summary:last.text,hasResult:last.ok}});
   if(!this.dispatchEvent(ev))return;
   try{if(last.ok)sessionStorage.setItem("hive-kalkulator",last.text);}catch(e){}
   location.href=cfg.contact;
  });
  $("amount").value=n(cfg.initialBudget/100);
  changeSector();setSlider();
 }
}
if(!customElements.get("hive-kalkulator"))customElements.define("hive-kalkulator",HiveKalkulator);
})();
