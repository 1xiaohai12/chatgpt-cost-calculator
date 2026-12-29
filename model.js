function cents(s) {
  const text=String(s).trim()
  if(!/^\d{1,6}(\.\d{1,2})?$/.test(text))return null
  const [whole,fraction='']=text.split('.')
  return Number(whole)*100+Number(fraction.padEnd(2,'0'))
}
function compare(a,b,days){
  if(!Number.isInteger(days)||days<1||days>31||[a,b].some(x=>x.length!==3||!x.every(n=>Number.isSafeInteger(n)&&n>=0&&n<=99999999))) throw Error('检查报价与天数')
  return Array.from({length:12},(_,i)=>{
    const m=i+1, sum=([first,renew,fee])=>first+i*renew+m*fee
    const A=sum(a),B=sum(b)
    return {m,A,B,dayA:A/(m*days),dayB:B/(m*days),diff:A-B,winner:A===B?'':A<B?'A':'B'}
  })
}
if(typeof module!=='undefined')module.exports={compare,cents}
