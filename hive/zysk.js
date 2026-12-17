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
  const api={parse,serviceFee,estimate};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.HiveZysk=api;
})(globalThis);
