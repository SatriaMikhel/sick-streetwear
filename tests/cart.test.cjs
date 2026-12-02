const {test}=require('node:test');
const assert=require('node:assert/strict');
const {restore,serialize,totals,MAX}=require('../cart-state.js');
const catalog={tee:{title:'Tee',price:399000,desc:'Demo',images:['tee.webp'],sizes:['S','M']}};
test('restore uses catalog price, not stored price',()=>{const b=restore(JSON.stringify([{key:'tee',size:'M',qty:2,price:1}]),catalog);assert.deepEqual(totals(b),{count:2,total:798000})});
test('invalid JSON and unknown keys are rejected',()=>{assert.deepEqual(restore('bad',catalog),[]);assert.deepEqual(restore(JSON.stringify([{key:'__proto__',size:'S',qty:1}]),catalog),[])});
test('invalid size and quantity are rejected',()=>assert.deepEqual(restore(JSON.stringify([{key:'tee',size:'XL',qty:2},{key:'tee',size:'S',qty:-1}]),catalog),[]));
test('duplicate items merge and are capped',()=>assert.equal(restore(JSON.stringify([{key:'tee',size:'S',qty:90},{key:'tee',size:'S',qty:90}]),catalog)[0].qty,MAX));
test('serialized data contains identifiers only',()=>assert.deepEqual(JSON.parse(serialize(restore('[{"key":"tee","size":"S","qty":1}]',catalog))),[{key:'tee',size:'S',qty:1}]));
