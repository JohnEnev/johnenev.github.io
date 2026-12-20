{
 const slider=document.getElementById('cutoff'),pairs=JSON.parse(slider.dataset.pairs)
 function renderCounts(){
  const cm=Number(slider.value)
  document.getElementById('rise').textContent=cm+' cm'
  document.getElementById('rises').innerHTML=['Known sites','Nearby comparisons'].map((name,k)=>{
   const n=pairs.filter(r=>100*r[k]>=cm).length
   return '<div style="margin-top:12px">'+name+' · '+n+' of '+pairs.length+'<div style="height:16px;background:#e8e1d3"><div style="height:100%;width:'+100*n/pairs.length+'%;background:'+(k?'#bc410b':'#12655c')+'"></div></div></div>'
  }).join('')
 }
 slider.oninput=renderCounts
 renderCounts()
}
