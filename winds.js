(()=>{
 const range=document.querySelector('#wind-date'), play=document.querySelector('#wind-play')
 const rows=JSON.parse(document.querySelector('#wind-data').textContent)
 const body=document.querySelector('#wind-body'), map=document.querySelector('#wind-layer')
 const ns='http://www.w3.org/2000/svg'
 let clock=null
 function stop(){clearInterval(clock);clock=null;play.textContent='Play'}
 function draw(){
  const date=new Date(Date.UTC(1783,4,1+Number(range.value)))
  const label=date.toLocaleDateString('en-GB',{day:'numeric',month:'long',timeZone:'UTC'})
  range.setAttribute('aria-valuetext',label)
  const day=rows.filter(r=>r.date===date.toISOString().slice(0,10))
  document.querySelector('#wind-label').textContent=label+' · '+day.length+' reports'
  map.replaceChildren();body.replaceChildren()
  for (const r of day){
   const g=document.createElementNS(ns,'g')
   g.setAttribute('transform','translate('+((86+Number(r.longitude))*6.5)+' '+((70-r.latitude)*10)+')')
   const flag=r.visibility!=='neither'
   const c=document.createElementNS(ns,'circle')
   for(const [k,v] of Object.entries({r:7,fill:flag?'#ffb56a':'#10383f',stroke:flag?'#261f15':'#d7f0eb','stroke-width':2}))c.setAttribute(k,v)
   g.append(c)
   let detail=r.wind_state
   if(r.wind_from_true_degrees!==''){
    const a=document.createElementNS(ns,'path')
    a.setAttribute('d','M0 -9V-31M-5 -25L0 -31L5 -25')
    a.setAttribute('stroke','#fff');a.setAttribute('fill','none')
    a.setAttribute('stroke-width',2.4);a.setAttribute('transform','rotate('+(180+Number(r.wind_from_true_degrees))+')')
    g.append(a)
    detail=Number(r.wind_from_true_degrees)+'° ± '+Number(r.estimated_error_deg)+'°'
   }
   const title=document.createElementNS(ns,'title');title.textContent=r.ship+' · '+detail;g.append(title)
   map.append(g)
   const tr=document.createElement('tr')
   for(const val of [r.ship.toLowerCase(),flag?r.visibility.replace('+',' + '):'neither',detail,r.speed_m_s===''?'—':Number(r.speed_m_s).toFixed(1)]){
    const td=document.createElement('td');td.textContent=val;tr.append(td)
   }
   tr.tabIndex=0
   function highlight(on){g.setAttribute('opacity','1');c.setAttribute('r',on?11:7);c.setAttribute('stroke',on?'white':flag?'#261f15':'#d7f0eb');tr.classList.toggle('picked',on)}
   for(const el of [tr,g]){
    for(const ev of ['focus','mouseenter'])el.addEventListener(ev,()=>highlight(true))
    for(const ev of ['blur','mouseleave'])el.addEventListener(ev,()=>highlight(false))
   }
   body.append(tr)
  }
 }
 range.oninput=()=>{stop();draw()}
 play.onclick=()=>{if(clock){stop();return}
  if(range.value===range.max)range.value=0
  draw();play.textContent='Pause'
  clock=setInterval(()=>{range.stepUp();draw();if(range.value===range.max)stop()},1250)
 }
 document.querySelector('#wind-reset').onclick=()=>{stop();range.value=62;draw()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 draw()
})()
