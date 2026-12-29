const fs=require('node:fs')
const target=__dirname+'/index.html'
const html=fs.readFileSync(target,'utf8')
const model=fs.readFileSync(__dirname+'/model.js','utf8').trim()
const begin='/* BEGIN MODEL */',end='/* END MODEL */'
const a=html.indexOf(begin),b=html.indexOf(end)
if(a<0||b<=a||model.toLowerCase().includes('</script'))throw Error('模型或标记无效')
fs.writeFileSync(target,html.slice(0,a+begin.length)+'\n'+model+'\n'+html.slice(b))
