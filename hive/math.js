/* Ceny i obliczenia są w groszach. Plik działa w przeglądarce i w testach Node. */
(function(root){
  "use strict";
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
  function calculate({mode, budget, target, margin, fee, recommended}){
    const goal=mode==="goal";
    if(goal && (!Number.isSafeInteger(target)||target<1))return {error:"target"};
    if(goal && !(margin>0))return {error:"margin"};
    if(!goal && !(budget>0))return {error:"budget"};
    const total=goal?margin*target:budget;
    if(!Number.isSafeInteger(total))return {error:"limit"};
    const ads=total-fee;
    if(ads<=0)return {error:"fee",total,ads,fee};
    const count=goal?target:margin>0?Math.ceil(total/margin):null;
    const balance=count?count*margin-total:null;
    return {total,count,fee,ads,balance,low:ads<recommended};
  }
  function history(mode,ads,target,pastAds,paid,fee) {
    if(!(pastAds>0) || !(paid>0))return null;
    if(mode==="goal" && !(target>0))return null;
    if(mode==="budget" && !(ads>0))return null;
    return mode==="goal"?{total:Math.ceil(target*pastAds/paid)+fee}:{count:ads*paid/pastAds};
  }
  const api={parse,serviceFee,calculate,history};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.HiveMath=api;
})(globalThis);
