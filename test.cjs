const test=require('node:test'),assert=require('node:assert/strict')
const {compare,cents}=require('./model.js')
test('网页与本地测试使用相同算法',()=>{
 const fs=require('fs')
 assert(fs.readFileSync(__dirname+'/index.html','utf8').includes(fs.readFileSync(__dirname+'/model.js','utf8').trim()))
})
test('精确到分并拒绝负数、空串、过大值和多余小数',()=>{
 assert.equal(cents('0.01'),1);assert.equal(cents('145.7'),14570);assert.equal(cents('0'),0)
 for(const val of ['','-1','+1','NaN','145元','2.345','1000000','1e3'])assert.equal(cents(val),null)
})
test('三个月示例会改变更便宜的方案',()=>{
 const r=compare([12000,16000,0],[14500,14500,0],20)
 assert.equal(r.length,12);assert.equal(r[1].diff,-1000)
 assert.deepEqual(r[2],{m:3,A:44000,B:43500,dayA:44000/60,dayB:725,diff:500,winner:'B'})
})
test('每月费用、先持平再翻转、固定同价和边界',()=>{
 const r=compare([0,1000,100],[600,600,0],31)
 assert.equal(r[1].winner,'');assert.equal(r[2].winner,'B');assert.equal(r[11].A,12200)
 assert(compare([0,0,0],[0,0,0],1).every(v=>v.diff===0))
 for(const d of [0,32,1.5])assert.throws(()=>compare([0,1,2],[0,1,2],d))
})
