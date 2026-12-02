/* Pure cart helpers. Prices and images are always resolved from the catalog. */
(function(root){
  'use strict';
  const MAX=99;
  function restore(raw,catalog){
    let rows;
    try { rows=JSON.parse(raw || '[]'); } catch { return []; }
    if (!Array.isArray(rows)) return [];
    const output=[];
    for(const row of rows){
      if(!row || typeof row.key!=='string' || !Object.hasOwn(catalog,row.key)) continue;
      const p=catalog[row.key];
      if(!p.sizes.includes(row.size) || !Number.isInteger(row.qty) || row.qty<1) continue;
      const existing=output.find(x=>x.key===row.key&&x.size===row.size);
      if(existing){existing.qty=Math.min(MAX,existing.qty+row.qty);continue;}
      output.push({key:row.key,name:p.title,price:p.price,desc:p.desc,image:p.images[0],size:row.size,qty:Math.min(MAX,row.qty)});
    }
    return output;
  }
  function serialize(bag){return JSON.stringify(bag.map(({key,size,qty})=>({key,size,qty})));}
  function totals(bag){return bag.reduce((a,x)=>({count:a.count+x.qty,total:a.total+x.price*x.qty}),{count:0,total:0});}
  const api={MAX,restore,serialize,totals};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SickCart=api;
})(typeof globalThis!=='undefined'?globalThis:this);
