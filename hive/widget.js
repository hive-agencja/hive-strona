(function(){
"use strict";
const path=new URL(".",document.currentScript.src).href;
const cfg=globalThis.HiveConfig, maths=globalThis.HiveMath;
const icons={
 wallet:'<path d="M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12a2 2 0 0 0 2 2h15V8m0 4h-5a2 2 0 0 0 0 4h5"/>',
 goal:'<circle cx="12" cy="12" r="9.3"/><circle cx="12" cy="12" r="5.6"/><circle cx="12" cy="12" r="1.5"/>',
 store:'<path d="M4 10v10h16V10M2 9l2-6h16l2 6a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0Zm7 11v-6h6v6"/>',
 phone:'<path d="M6.5 3H4a2 2 0 0 0-2 2.3A19.2 19.2 0 0 0 18.7 22a2 2 0 0 0 2.3-2v-3a2 2 0 0 0-1.6-2l-3.1-.7a2 2 0 0 0-1.9.5l-1.5 1.4a15 15 0 0 1-5.3-5.3l1.5-1.5a2 2 0 0 0 .4-2L8.6 4.5a2 2 0 0 0-2.1-1.5Z"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.6 2.55Q12 12.5 12 14m0 3h.01"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 6h8v3H8zM8 13h.05m4 0h.05m4 0h.05M8 17h.05m4 0h.05m4 0h.05"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15.5 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/>',
 print:'<path d="M6 8V3h12v5M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1"/>',
 book:'<path d="M12 6C8 3 5 4 2 4v15c3-1 6-1 10 1 4-2 7-2 10-1V4c-3 0-6-1-10 2v14"/>',
 chart:'<path d="M4 3v17h17M9 15V9m5 6V5m5 10v-4"/>',
 edit:'<path d="M14 5l5 5M3 21l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L4 16Z"/>',
 undo:'<path d="M3 4v6h6M3 10a9 9 0 1 1 .8 6"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 16v-5m0-4h.01"/>'
};
const ico=(name,size=19)=>`<svg width="${size}" height="${size}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" aria-hidden="true">${icons[name]}</svg>`;
const nf=new Intl.NumberFormat("pl-PL",{useGrouping:"always",maximumFractionDigits:2});
const n=v=>nf.format(v);
const decimals=new Intl.NumberFormat("pl-PL",{useGrouping:"always",minimumFractionDigits:2,maximumFractionDigits:2});
const price=v=>(v%100?decimals.format(v/100):n(v/100))+" zł";
const unitforms={
 visit:["wizyty","dodatkowej wizyty","dodatkowych wizyt","wizytę","wizyty","wizyt","opłaconych wizyt"],
 job:["realizacji zlecenia","dodatkowego zlecenia","dodatkowych zleceń","zlecenie","zlecenia","zleceń","opłaconych zleceń"],
 fix:["naprawy","dodatkowej naprawy","dodatkowych napraw","naprawę","naprawy","napraw","opłaconych napraw"],
 sale:["transakcji","dodatkowej transakcji","dodatkowych transakcji","transakcję","transakcje","transakcji","zakończonych transakcji"],
 client:["obsługi klienta","dodatkowego klienta","dodatkowych klientów","klienta","klientów","klientów","płacących klientów"]
};
const examples={visit:"jednej wizycie",fix:"jednej naprawie",client:"jednym kliencie",job:"jednym zleceniu",sale:"jednej transakcji"};
function quantity(count,words){
 const last=count%10, last2=count%100;
 return n(count)+" "+words[count===1?0:last>=2&&last<=4&&!(last2>=12&&last2<=14)?1:2];
}
const field=(id,label,holder="")=>`<label class="mini-field" for="${id}">${label}<span class="input"><input type="text" inputmode="decimal" id="${id}" placeholder="${holder}" maxlength="16" autocomplete="off"><span>zł</span></span></label>`;
class HiveCalculator extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});}
 connectedCallback(){
  if(this.ready)return;
  this.ready=true;
  const root=this.shadowRoot,$=id=>root.getElementById(id);
  const all=selector=>Array.from(root.querySelectorAll(selector));
  const set=(id,txt)=>{const a=$(id);if(a.textContent!==txt)a.textContent=txt;};
  const hide=(id,h)=>{$(id).hidden=!!h;};
  const on=(id,fn,ev='click')=>$(id).addEventListener(ev,fn);
  root.innerHTML=`
  <link rel="stylesheet" href="${path}style.css">
  <div class="shell" lang="pl">
    <header class="top"><div class="wrap head">
      <div class="brand"><img src="${path}hive.svg" width="33" height="36" alt="">Hive Marketing</div>
      <nav><button id="how">${ico("help",18)} Jak to działa?</button><button class="pill" id="talk">${ico('phone',17)} Bezpłatna rozmowa</button></nav>
    </div></header>
    <${this.hasAttribute("embedded")?"div":"main"} class="wrap pageBody">
      <div class="intro">
        <h1>Czy reklama mi się <span>opłaci?<svg aria-hidden="true" viewBox="0 0 175 17" preserveAspectRatio="none"><path fill="#ffc627" d="M3 9Q76 -4 171 6Q179 9 166 10Q58 8 6 16Q-2 17 3 9"/></svg></span><img src="${path}bee.svg" alt="" width="140" height="70"></h1>
        <p id="subtitle">Sprawdź, ile dodatkowych wizyt pokryje koszt reklamy i jej obsługi.</p>
        <button id="embedHelp">${ico('help',16)}Jak to działa?</button>
      </div>
      <div class="work">
        <section class="inputs panel" aria-label="Twoje dane">
          <div class="modes" role="group" aria-label="Co chcesz policzyć?">
            <button type="button" aria-pressed="true" id="budgetMode">${ico('wallet')}Mam budżet</button>
            <button type="button" aria-pressed="false" id="goalMode">${ico('goal')}Mam cel</button>
          </div>
          <div class="group">
            <label for="sector">Jaką firmę prowadzisz?</label>
            <div class="select"><span>${ico("store",21)}</span><select id="sector">${Object.entries(cfg.sectors).map(([v,s])=>`<option value="${v}">${s[0]}</option>`).join("")}</select>${ico('down',21)}</div>
          </div>
          <div class="group">
            <div class="labelrow"><label for="amount" id="amountLabel">Ile chcesz wydać miesięcznie?</label></div>
            <div class="input"><input type="text" id="amount" inputmode="decimal" maxlength="16" aria-describedby="amountHelp amountError" autocomplete="off"><span id="amountUnit">zł netto</span></div>
            <input id="slider" type="range" min="500" max="10000" step="50" value="2000" aria-label="Miesięczny budżet w złotych">
            <p class="hint" id="amountHelp">Wlicz reklamę i obsługę Hive.</p>
            <p id="amountError" role="alert" class="error" hidden></p>
          </div>
          <div class="group">
            <div class="labelrow"><label for="margin" id="marginLabel"></label><button class="assist" id="guide">${ico('calc',16)}Jak policzyć?</button></div>
            <div class="input"><input id="margin" type="text" inputmode="decimal" maxlength="16" aria-describedby="marginHelp marginError" autocomplete="off"><small id="sample">Przykład</small><span>zł netto</span></div>
            <p class="hint" id="marginHelp"></p>
            <p id="marginError" role="alert" class="error" hidden></p>
          </div>
          <button type="button" class="mobileResult" id="jump">Pokaż wynik</button>
        </section>
        <section class="answer panel" aria-label="Wynik obliczeń" id="answer" tabindex="-1">
          <div id="output" aria-live="polite" aria-atomic="true">
            <div class="topline"><span id="answerTitle">Żeby wyjść na zero, potrzebujesz</span><button id="reset" title="Przywróć przykład" aria-label="Przywróć przykład">${ico("undo",19)}</button></div>
            <div class="visual" id="visual">
              <div class="valuebox"><div id="bigval" class="bigval"></div><h2 id="answerUnit"></h2></div>
              <img src="${path}calendar.svg" alt="" width="204" height="165">
            </div>
            <p class="explain" id="why"></p>
          </div>
          <div class="money" id="money">
            <div class="summary"><b id="monthly">Miesięczny budżet</b><strong id="total"></strong></div>
            <div class="track" aria-hidden="true"><div id="fill"></div></div>
            <div class="row"><i></i><div><span id="adName"></span> <button class="change" id="package" type="button" aria-label="Zmień pakiet reklamowy">Zmień</button></div><b id="adMoney"></b></div>
            <div class="row fee"><i></i><div><span id="feeName">Obsługa Hive</span></div><b id="feeMoney"></b></div>
          </div>
          <div class="smallalert" hidden id="low"></div>
          <div class="actions"><button id="contact" class="primary">${ico("phone",19)}Omów wynik bezpłatnie</button><button class="square" id="save" aria-label="Zapisz lub wydrukuj wynik" title="Zapisz lub wydrukuj wynik">${ico("print",21)}</button></div>
        </section>
      </div>
      <div class="under"><span>${ico('info',17)}<span id="note">Kwoty netto. Obliczenia dotyczą jednego miesiąca.</span></span><button id="prices"></button></div>
      <section class="bench panel" id="bench">
       <div class="sectionline"><span class="ticon">${ico('chart',23)}</span><h2 id="benchTitle">Jak wypadają podobne firmy?</h2></div>
       <div id="benchData">
        <div class="pick" id="pick"></div>
        <div class="casegrid">
          <div class="caseprice"><strong id="casePrice"></strong><span id="caseUnit"></span></div>
          <div class="casebody"><p id="caseDesc"></p><p id="caveat"></p><p class="source"><a href="#" target="_blank" rel="noopener noreferrer" id="source"></a><span id="period"></span></p></div>
        </div>
        <div class="simulation" id="simulation">
          <button type="button" id="simulate" class="outline" aria-expanded="false" aria-controls="scenario">Przelicz dla mojego budżetu</button>
          <p id="scenario" hidden></p>
        </div>
       </div>
       <p id="noCase" hidden></p>
      </section>
      <details class="own panel" id="own">
       <summary><span class="ticon">${ico('calc',22)}</span><span>Mam wyniki własnych reklam</span>${ico('down',22)}</summary>
       <div class="ownBody">
        <p>Wpisz dane z jednej zakończonej kampanii dla tej samej usługi i tych samych kanałów. Uwzględnij tylko sprzedaż z tej reklamy.</p>
        <div class="ownfields">${field('past','Ile kosztowała sama reklama?','np. 1 000')}<label class="mini-field" for="paid"><span id="paidLabel"></span><span class="input"><input id="paid" inputmode="numeric" maxlength="9" placeholder="np. 8" autocomplete="off"></span></label></div>
        <p id="historic" aria-live="polite"></p>
       </div>
      </details>
      <footer><span>© Hive Marketing</span><a href="${cfg.pricing}" target="_blank" rel="noopener noreferrer">Cennik Hive</a><button type="button" id="helpBottom">Jak liczymy wynik?</button></footer>
    </${this.hasAttribute("embedded")?"div":"main"}>
    <dialog aria-labelledby="modalHeading" id="modal"><div class="modalcontent"><div class="dialogtitle"><h2 id="modalHeading"></h2><button id="close" aria-label="Zamknij">${ico("close",23)}</button></div><div id="body"></div></div></dialog>
    <section class="printview" id="printed"></section>
  </div>`;
  let mode="budget", sector="salon", channel, promo=false, demo=true, choice=0, sim=false;
  let budget=cfg.initialBudget, target=cfg.initialTarget, margin, result, track=null;
  const branch=()=>cfg.sectors[sector];
  const pack=()=>cfg.packages[channel];
  const charge=(key=channel,discount=promo)=>maths.serviceFee(cfg.packages[key].fee,discount&&cfg.promo.active?cfg.promo.percent:0);
  const words=()=>unitforms[branch()[2]];
  const references=()=>branch()[4][channel]||[];
  const valid=()=>!result.error&&!!result.count;
  const st=(id,b)=>$(id).setAttribute("aria-invalid",b?"true":"false");
  const pop=(title,html)=>{set('modalHeading',title);$('body').innerHTML=html;$('modal').showModal();$('modal').scrollTop=0;};
  const close=()=>$('modal').close();
  on('close',close);
  on('modal',e=>{if(e.target===$("modal"))close();});
  const parseInput=(id,integer=false)=>maths.parse($(id).value,integer);
  function cleanOnBlur(id,integer=()=>false){
    on(id,()=>{let x=parseInput(id,integer());if(x!==null)$(id).value=n(x/(integer()?1:100));},'blur');
    on(id,e=>e.target.select(),'focus');
  }
  cleanOnBlur("amount",()=>mode==="goal");cleanOnBlur("margin");cleanOnBlur("paid",()=>true);cleanOnBlur("past");
  function resetCase(){
    sim=false;choice=0;track=null;
    ["past","paid"].forEach(id=>$(id).value="");$("own").open=false;
    const ids=references();$("pick").replaceChildren();
    ids.forEach((v,i)=>{let b=document.createElement("button");b.type="button";b.textContent=cfg.cases[v].title;b.onclick=()=>{sim=false;choice=i;showCase();updatePrint();};$("pick").append(b);});
  }
  function changeSector(){
    sector=$("sector").value;channel=branch()[1];margin=branch()[3];demo=true;
    $("margin").value=n(margin/100);resetCase();renderMode();
  }
  function renderMode(){
    const goal=mode==="goal",input=$('amount'),r=$("slider"),u=words();
    $('budgetMode').setAttribute("aria-pressed",String(!goal));$('goalMode').setAttribute("aria-pressed",String(goal));
    input.inputMode=goal?"numeric":"decimal";
    input.value=goal?(target===null?"":n(target)):(budget===null?"":n(budget/100));
    set("amountLabel",goal?(branch()[2]==="client"?"Ilu ":"Ile ")+u[6]+" chcesz zyskać w miesiącu?":"Ile chcesz wydać miesięcznie?");
    set("amountUnit",goal?"":"zł netto");
    set("amountHelp",goal?"Wpisz tylko dodatkową sprzedaż z reklam.":"Wlicz reklamę i obsługę Hive.");
    set("marginLabel","Ile zostaje Ci na "+examples[branch()[2]]+"?");
    set("marginHelp",sector==="broker"?"Od prowizji odejmij koszty transakcji i udział agenta.":"Od ceny odejmij np. materiały i prowizje. Pomiń reklamę.");
    if(sector==="developer"||sector==="homes")set("marginHelp","Od ceny odejmij koszty realizacji. Pomiń reklamę.");
    set('subtitle',goal?"Sprawdź, ile możesz wydać na reklamę i obsługę przy swoim celu sprzedaży.":"Sprawdź, ile "+u[2]+" pokryje koszt reklamy i jej obsługi.");
    if(branch()[2]==='client'&&!goal)set("subtitle","Sprawdź, ilu dodatkowych klientów potrzeba, żeby pokryć koszt reklamy i jej obsługi.");
    set("paidLabel",(branch()[2]==="client"?"Ilu ":"Ile ")+u[6]+" przyniosła reklama?");
    r.min=goal?1:500;r.max=goal?100:10000;r.step=goal?1:50;r.setAttribute("aria-label",goal?"Twój cel w miesiącu":"Całkowity budżet miesięczny w złotych");
    sim=false;render();
  }
  function render(){
    const goal=mode==="goal",r=$('slider'),u=words(),fee=charge();
    const amt=goal?target:budget;
    r.value=goal?target||1:Math.round(budget/100);
    r.style.setProperty('--pos',((r.value-r.min)/(r.max-r.min)*100)+"%");
    r.setAttribute('aria-valuetext',goal?r.value+" szt.":n(+r.value)+" zł");
    hide("sample",!demo);
    result=maths.calculate({mode,budget,target,margin,fee,recommended:pack().min});
    const {total,count,ads,balance,error,low}=result;
    st("amount",!(amt>0));st("margin",!(margin>0)&&($('margin').value.trim()!==''||goal));
    hide("amountError",amt>0);
    set('amountError',goal?"Podaj pełną liczbę od 1 do 1 000 000.":"Podaj kwotę od 0,01 do 10 000 000 zł.");
    hide("marginError",margin>0||(!goal&&!$("margin").value.trim()));
    set("marginError",margin===0?"Przy zerowej kwocie z jednej sprzedaży reklama się nie zwróci.":"Wpisz dodatnią kwotę do 10 000 000 zł albo użyj „Jak policzyć?”.");
    set("prices",cfg.promo.active?"Cennik i rabat "+cfg.promo.percent+"%":"Cennik");
    set("adName",pack().name);set("feeName",promo?"Obsługa Hive z rabatem "+cfg.promo.percent+"%":"Obsługa Hive");
    set("monthly",goal?"Limit na cały miesiąc":"Miesięczny budżet");
    set("total",total>0?price(total):"");set("adMoney",ads>0?price(ads):"");set("feeMoney",price(fee));
    $("fill").style.width=(ads>0?100*ads/total:0)+"%";
    $("money").classList.toggle("incomplete",!!error);
    const show=(a,b,c,d)=>{
      set("answerTitle",a);set("bigval",b);set("answerUnit",c);set("why",d);
      $("visual").classList.toggle('long',b.length>4);
      $("visual").classList.toggle('verylong',b.length>8);
      $("visual").classList.toggle('empty',!b);
    };
    if(error==="fee"){
      show(goal?"Przy tym celu":"Przy tej kwocie","","Brakuje środków na reklamę",(goal?"Twój limit to "+price(total)+". ":"")+"Sama obsługa kosztuje "+price(fee)+". Na reklamę zostaje 0 zł. Razem z zalecaną kwotą na reklamę potrzeba "+price(fee+pack().min)+". Zmień pakiet lub "+(goal?"cel.":"budżet."));
    }else if(error||!count){
      const what=error==="target"?"cel":error==="budget"?"budżet":"kwotę po kosztach";
      show("Twój wynik","","Uzupełnij "+what,error==="target"?"Wpisz, ile dodatkowych sprzedaży chcesz uzyskać w miesiącu.":error==="budget"?"Uwzględnij reklamę i obsługę Hive.":margin===0?"Przy zerowej kwocie z jednej sprzedaży wydatek się nie zwróci.":"Możesz użyć przycisku „Jak policzyć?” lub sprawdzić sam podział budżetu.");
    }else if(goal){
      show("Żeby wyjść na zero, możesz wydać",price(total),"łącznie z obsługą","To górna granica wydatków, jeśli osiągniesz swój cel. "+n(count)+" × "+price(margin)+" = "+price(total)+".");
    }else{
      const moneyBack=balance>0?" Po odjęciu kosztu reklamy i obsługi zostanie Ci "+price(balance)+".":" To dokładnie pokrywa koszt reklamy i obsługi.";
      show("Żeby wyjść na zero, potrzebujesz",n(count),u[count===1?1:2],n(count)+" × "+price(margin)+" = "+price(total+balance)+"."+moneyBack);
    }
    const warnings=[];
    if(low)warnings.push("Na samą reklamę Hive zaleca od "+price(pack().min)+" miesięcznie. Z obsługą to "+price(fee+pack().min)+".");
    if(promo)warnings.push("Rabat na pierwsze "+cfg.promo.period+". Potem obsługa kosztuje "+price(charge(channel,false))+" miesięcznie.");
    if(channel==="both"&&ads>0)warnings.push("Przy równym podziale na każdą platformę przypada ok. "+price(Math.round(ads/2))+".");
    set("low",warnings.join(" "));hide("low",!warnings.length);
    set('note','Kwoty netto za miesiąc. '+(goal?'To limit wydatków przy osiągnięciu celu.':'Liczymy tylko dodatkową sprzedaż opłaconą przez klientów.'));
    $("save").disabled=!valid();
    showCase();pastUpdate();updatePrint();
  }
  function showCase(){
    const a=cfg.cases[references()[choice]];
    hide('benchData',!a);hide('noCase',!!a);hide('pick',references().length<2);
    set("benchTitle",a?"Jak wypadają podobne firmy?":"Co wiemy o tej branży?");
    if(!a){
      set("noCase",(sector==="pump"?"Dostępne dane łączą zapytania o pompy ciepła i piece na pellet. ":channel==="both"?"Każda platforma może przynieść inny rodzaj zgłoszenia. ":"")+"Dla tej usługi i wybranego pakietu brakuje porównywalnych wyników. Poniżej możesz skorzystać z danych swojej firmy.");
      return;
    }
    all("#pick button").forEach((b,i)=>b.setAttribute("aria-pressed",String(i===choice)));
    set("casePrice",price(a.price));set("caseUnit","za "+a.unit);
    set("caseDesc",a.title+". "+a.desc);set("caveat",a.caveat);
    $("source").href=a.url;set("source","Źródło: "+a.publisher);set("period",a.period);
    hide("simulation",!a.kind||!(result.ads>0));
    if(!a.kind||!(result.ads>0))return;
    const types={rezerwacje:["rezerwację","rezerwacje","rezerwacji"],kontakty:["kontakt","kontakty","kontaktów"],formularze:["formularz","formularze","formularzy"],telefony:["próbę połączenia","próby połączenia","prób połączenia"]};
    const q=result.ads/a.price,unit=types[a.kind];
    set("simulate",sim?"Ukryj przeliczenie":"Przelicz dla mojego budżetu");
    $("simulate").setAttribute("aria-expanded",String(sim));hide("scenario",!sim);
    const required=valid()?" Do pokrycia kosztów potrzeba "+n(result.count)+" "+words()[result.count===1?1:2]+".":"";
    const model=q<1?"Sama reklama kosztowałaby mniej niż podana stawka za "+a.unit+".":"Przy tej samej stawce za "+price(result.ads)+" można by uzyskać w przybliżeniu "+quantity(Math.round(q),unit)+".";
    set("scenario",model+required+" Rzeczywiste koszty i wyniki mogą się różnić.");
  }
  function pastUpdate(){
    const pa=parseInput("past"),pc=parseInput("paid",true);
    if(!$("past").value.trim()&&!$("paid").value.trim()){hide("historic",true);track=null;return;}
    hide("historic",false);
    track=maths.history(mode,result.ads,target,pa,pc,charge());
    if(!track){set("historic",pc===0?"Kampania nie przyniosła sprzedaży. Nie da się na tej podstawie wyliczyć kosztu pozyskania klienta.":!(pa>0)||!(pc>0)?"Wpisz dodatnią kwotę i pełną liczbę powyżej zera.":"Najpierw uzupełnij kalkulator powyżej.");return;}
    const sentence=mode==="goal"?"Przy tej samej skuteczności realizacja celu kosztowałaby ok. "+price(track.total)+" z obsługą.":track.count<1?"Przy tej samej skuteczności Twój budżet wystarczyłby średnio na mniej niż jedną sprzedaż.":"Przy tej samej skuteczności możesz uzyskać w przybliżeniu "+quantity(Math.round(track.count),words().slice(3,6))+"."; 
    const prevCost=pa/pc<1?"mniej niż 0,01 zł":price(Math.round(pa/pc));
    let comparison="";
    if(valid()&&mode==="goal")comparison=track.total>result.total?" Ta kwota przekracza Twój limit o "+price(track.total-result.total)+".":" Ta kwota mieści się w Twoim limicie.";
    if(valid()&&mode==="budget")comparison=" Do pokrycia kosztów potrzeba "+n(result.count)+" "+words()[result.count===1?1:2]+".";
    set("historic","W poprzedniej kampanii na jedną sprzedaż przypadało "+prevCost+" wydatków na reklamę. "+sentence+comparison);
  }
  function reset(){
    mode="budget";budget=cfg.initialBudget;target=cfg.initialTarget;promo=false;$("sector").value="salon";changeSector();
  }
  on('reset',reset);on('sector',changeSector,'change');
  on("budgetMode",()=>{mode="budget";renderMode();});
  on("goalMode",()=>{mode="goal";renderMode();});
  on("slider",()=>{const v=Number($('slider').value);if(mode==="goal")target=v;else budget=v*100;$('amount').value=n(v);render();},'input');
  on("amount",()=>{if(mode==="goal")target=parseInput("amount",true);else budget=parseInput("amount");render();},'input');
  on("margin",()=>{demo=false;margin=parseInput("margin");render();},'input');
  on("simulate",()=>{sim=!sim;showCase();updatePrint();});
  ["past","paid"].forEach(id=>on(id,()=>{pastUpdate();updatePrint();},"input"));
  on("jump",()=>{$("answer").focus({preventScroll:true});$("answer").scrollIntoView({block:"start"});});
  function packages(){
    pop("Gdzie chcesz się reklamować?",`<p>Wybierz pakiet. Ceny obejmują miesięczną obsługę Hive. Reszta Twojego budżetu trafi na reklamę.</p>
    <div class="packopts">${Object.entries(cfg.packages).map(([v,p])=>`<label class="pkg"><input type="radio" name="pack" value="${v}" ${channel===v?'checked':''}><span>${p.name}<small>Na reklamę zalecamy od ${price(p.min)}</small></span><b data-pkg="${v}"></b></label>`).join("")}</div>
    <label class="discount" ${cfg.promo.active?"":"hidden"}><input type="checkbox" id="discount" ${promo?'checked':''}><span>Sprawdź cenę z rabatem ${cfg.promo.percent}% na obsługę</span></label>
    <p class="hint">${cfg.promo.active?cfg.promo.terms+" Sprawdź dostępność w ":"Sprawdź szczegóły w "}<a target="_blank" rel="noopener noreferrer" href="${cfg.pricing}">cenniku Hive</a>.</p>
    <button class="primary" id="setPackage">Przelicz z tym pakietem</button>`);
    const refresh=()=>all("[data-pkg]").forEach(b=>b.textContent=price(charge(b.dataset.pkg,$('discount').checked)));
    on("discount",refresh,"change");refresh();
    on('setPackage',()=>{let next=root.querySelector('input[name="pack"]:checked').value;promo=cfg.promo.active&&$('discount').checked;if(channel!==next){channel=next;resetCase();}close();render();});
  }
  on('package',packages);on('prices',packages);
  function help(){
    pop("Jak to działa?",`<p><b>Mam budżet.</b> Uwzględnij wyłącznie opłacone wizyty lub zlecenia z tej reklamy. Dzielimy cały miesięczny wydatek przez kwotę, która zostaje Ci z jednej sprzedaży. Wynik zaokrąglamy w górę. To liczba dodatkowych sprzedaży potrzebna do pokrycia wydatku.</p>
    <p><b>Mam cel.</b> Mnożymy liczbę dodatkowych sprzedaży przez kwotę, która zostaje Ci z każdej z nich. To górna granica wydatków, jeśli osiągniesz swój cel. Kampania może przynieść mniej klientów.</p>
    <p><b>Co wliczamy?</b> Od całości odejmujemy koszt obsługi Hive. Pozostałe pieniądze trafiają do Google lub na Facebooka i Instagram. W standardzie korzystamy z <a href="${cfg.pricing}" target="_blank" rel="noopener noreferrer">cen netto bez rabatu</a>. Tworzenie strony i inne usługi dodatkowe są poza kalkulacją.</p>
    <p><b>Skąd pochodzą przykłady?</b> Z opublikowanych wyników kampanii. Link znajdziesz pod każdym przykładem. Te dane nie zmieniają Twojego progu opłacalności. Publikacje mogą różnie uwzględniać VAT. Stan na ${cfg.date}.</p>
    <p>Wybór branży ustawia przykładowy pakiet i kwotę po kosztach. Wpisz własną kwotę. Wartości startowe służą do demonstracji.</p><button id="gotIt" class="primary">Rozumiem</button>`);
    on("gotIt",close);
  }
  on('how',help);on('embedHelp',help);on('helpBottom',help);
  on('guide',()=>{
    pop("Ile zostaje Ci po kosztach?",`<p>Od kwoty netto, którą płaci klient, odejmij materiały, prowizje i inne wydatki związane z realizacją tej jednej usługi. Pomiń stały czynsz, reklamę i obsługę Hive.</p>
    <p class="sampletext">Jeśli klient płaci 250 zł netto, a wykonanie usługi kosztuje 100 zł netto, zostaje Ci 150 zł.</p>
    <div class="guidefields">${field('salePrice','Ile płaci klient netto?','np. 250')}${field('cost','Ile kosztuje wykonanie usługi netto?','np. 100')}</div>
    <p class="plainout" id="delta" aria-live="polite"></p><button class="primary" id="useMargin" disabled>Użyj tej kwoty</button>`);
    function update(){
      let s=parseInput("salePrice"),c=parseInput("cost"),ok=s>0&&c!==null&&s>c;
      $("useMargin").disabled=!ok;set("delta",ok?"Zostaje Ci "+price(s-c)+".":s!==null&&c!==null&&s<=c?"Cena musi być wyższa od kosztu wykonania.":"Wpisz obie kwoty. Jeśli nie masz takich kosztów, wpisz 0.");
    }
    ["salePrice","cost"].forEach(id=>{on(id,update,"input");cleanOnBlur(id);});update();
    on("useMargin",()=>{margin=parseInput("salePrice")-parseInput("cost");demo=false;$("margin").value=n(margin/100);close();render();});
  });
  function summary(){
    const rows=["Branża: "+branch()[0],"Pakiet: "+pack().name+(promo?" (symulacja rabatu na "+cfg.promo.period+")":" (cena standardowa)")];
    if(valid()){
      rows.push((mode==="goal"?"Miesięczny limit kosztów":"Budżet miesięczny")+": "+price(result.total)+" netto",
      "Sama reklama: "+price(result.ads),"Obsługa Hive: "+price(result.fee),
      "Po odjęciu kosztów wykonania: "+price(margin)+(demo?" (przykład)":""),
      (mode==="goal"?"W miesiącu chcę zyskać "+quantity(result.count,words().slice(3,6)):"Do pokrycia kosztów potrzeba "+n(result.count)+" "+words()[result.count===1?1:2])+".",
      $("why").textContent);
      if($("low").textContent)rows.push($("low").textContent);
    }else if(result.ads>0)rows.push("Budżet miesięczny: "+price(result.total)+" netto");
    return rows.join("\n");
  }
  function talk(){
    const text=summary();
    if(!this.dispatchEvent(new CustomEvent("hive:kontakt",{bubbles:true,cancelable:true,composed:true,detail:{summary:text,hasResult:valid()}})))return;
    pop("Porozmawiajmy o Twojej firmie",`<p>Podczas bezpłatnej rozmowy sprawdzimy, czy ten budżet ma sens w Twojej okolicy.</p>
    <div class="sampletext recap" id="recap"></div>
    <a class="primary" id="email">${ico("mail")}Przygotuj e-mail z wynikiem</a>
    <button type="button" class="outline" id="copy">${ico("copy",17)}Skopiuj wynik</button>
    <p id="copied" role="status"></p><p class="hint">Wiadomość otworzy się w Twojej poczcie. Wyślesz ją samodzielnie na ${cfg.email}. Możesz też wkleić wynik do <a href="${cfg.contact}" target="_blank" rel="noopener noreferrer">formularza Hive</a>.</p>`);
    set("recap",text);
    $("email").href="mailto:"+cfg.email+"?subject="+encodeURIComponent("Bezpłatna rozmowa o reklamie - "+branch()[0])+"&body="+encodeURIComponent("Dzień dobry,\nchcę omówić mój wynik i możliwości reklamy w mojej okolicy.\n\n"+text+"\n\nMiejscowość: \nTelefon: ");
    on('copy',async()=>{try{await navigator.clipboard.writeText(text);set("copied","Wynik skopiowany.");}catch{let range=document.createRange();range.selectNodeContents($("recap"));let sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);set("copied","Skopiuj zaznaczoną treść lub użyj opcji kopiowania w telefonie.");}});
  }
  on('contact',talk);on('talk',talk);
  function updatePrint(){
    const example=sim&&references()[choice]&&!$('simulation').hidden?"Przykład z innej kampanii. "+$("caseDesc").textContent+" "+$("caveat").textContent+"\n"+$("scenario").textContent+"\n"+$("source").href+"\n\n":"";
    if(!valid()){set("printed","Hive Marketing\n"+$("answerUnit").textContent+"\n"+$("why").textContent);return;}
    set('printed',"Hive Marketing  /  "+new Date().toLocaleDateString('pl-PL')+"\n\nCzy reklama mi się opłaci?\n\n"+summary()+"\n\nTo obliczenie progu zwrotu, bez gwarancji sprzedaży.\n\n"+example+(track&&$("own").open?$("historic").textContent+"\n\n":"")+cfg.email+"   |   hivemarketing.pl");
  }
  on('own',updatePrint,'toggle');
  on('save',()=>{updatePrint();window.print();});
  all('button').forEach(b=>b.type='button');
  reset();
 }
}
if(!customElements.get("hive-kalkulator"))customElements.define("hive-kalkulator",HiveCalculator);
})();
