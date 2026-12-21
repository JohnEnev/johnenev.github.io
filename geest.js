(()=>{
 const sel=document.getElementById('geest')
 function choose(){
  const corners=JSON.parse(sel.value), x=corners.map(v=>v[0]),y=corners.map(v=>v[1])
  const a=Math.min(...x),b=Math.min(...y),w=Math.max(...x)-a,h=Math.max(...y)-b
  document.querySelector('#workshape').setAttribute('points',corners.map(v=>v.join(',')).join(' '))
  const detail=document.querySelector('#closeup')
  detail.setAttribute('viewBox',[a-15,b-15,w+30,h+30].join(' '))
  detail.setAttribute('aria-label','Detail of '+sel.selectedOptions[0].textContent)
  document.querySelector('#paintingref').href='https://www.wikidata.org/wiki/'+sel.selectedOptions[0].dataset.q
 }
 sel.onchange=choose
 choose()
})()
