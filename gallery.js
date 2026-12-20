const get=id=>document.getElementById(id)
for(const group of document.querySelectorAll('.switcher')){
 const buttons=[...group.querySelectorAll('button')]
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
  group.querySelectorAll('.pane').forEach((x,j)=>x.hidden=i!==j)
 })
}
if(get('day')){
 const display=()=>{
  const idx=+get('day').value,point=tracks[1922][idx],x=l=>42+9.9*(l+50),y=b=>50-53*(b+34.5)
  get('stamp').textContent=new Date(point[0]).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})+' · '+point[0].slice(11,16)+' UTC'
  let svg='<rect width="640" height="286" fill="#10313a"/>', legend=''
  for(let lon=-50;lon<=0;lon+=10)svg+='<path d="M'+x(lon)+' 0v244" stroke="#315158"/><text x="'+x(lon)+'" y="270" text-anchor="middle">'+Math.abs(lon)+'°'+(lon?'W':'')+'</text>'
  for(let lat=-35;lat>=-38;lat--)svg+='<path d="M0 '+y(lat)+'h570" stroke="#315158"/><text x="575" y="'+(y(lat)+6)+'">'+Math.abs(lat)+'°S</text>'
  for(const [id,title,c] of [[1922,'Sailing','#ffab65'],[2115,'Drift from 11 Jan','#80e6d0'],[2009,'Immediate drift','#e6daf7']]){
   const t=tracks[id],q=t[idx]
   svg+='<polyline stroke="'+c+'" stroke-width="3" fill="none" points="'+t.slice(0,idx+1).map(z=>x(z[1])+','+y(z[2])).join(' ')+'"/><circle cx="'+x(q[1])+'" cy="'+y(q[2])+'" r="6" fill="'+c+'"/>'
   legend+='<div><b style="color:'+c+'">'+title+'</b><strong>'+q[3].toFixed(1)+' nm</strong></div>'
  }
  get('route').querySelector('svg').innerHTML=svg+'<text x="32" y="32">Estimated start</text><circle cx="415.1" cy="185.2" r="8" fill="none" stroke="white" stroke-width="2"/><text x="415" y="224" text-anchor="middle">Tristan da Cunha</text>'
  get('distances').innerHTML=legend
 }
 get('day').max=tracks[1922].length-1;get('day').oninput=display
 get('sighting').onclick=()=>{get('day').value=30;display()};display()
}
if(get('terrain')){
 const ctx=get('terrain').getContext('2d')
 const layer=(n,colors)=>{
  const c=document.createElement('canvas');c.width=c.height=n
  c.getContext('2d').putImageData(new ImageData(Uint8ClampedArray.from(colors),n,n),0,0)
  return c
 }
 const map=layer(126,Array.from({length:126*126},(_,j)=>[...tile.map.slice(j*3,j*3+3),255]).flat())
 const terrain=layer(100,tile.relief.flatMap((row,y)=>row.flatMap((z,x)=>{
  const v=(row[x-1]??z)-(row[x+1]??z)+(tile.relief[y-1]?.[x]??z)-(tile.relief[y+1]?.[x]??z)
  const b=127+76*Math.tanh(v*2)+42*Math.tanh(z)
  return [b-22,b+10,b,255]
 })))
 const render=()=>{
  ctx.globalAlpha=1;ctx.drawImage(map,0,0,600,600)
  ctx.globalAlpha=get('mix').value/100;ctx.drawImage(terrain,0,0,600,600);ctx.globalAlpha=1
  const ring=([y,x],radius,color,label)=>{
   ctx.beginPath();ctx.arc((x+.5)*1.5,(y+.5)*1.5,radius,0,2*Math.PI);ctx.lineWidth=7;ctx.strokeStyle='#122f38';ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle=color;ctx.stroke()
   if(label){ctx.fillStyle='#122f38';ctx.fill();ctx.fillStyle='white';ctx.font='bold 22px system-ui';ctx.textAlign='center';ctx.fillText(label,x*1.5+1,y*1.5+8)}
  }
  if(get('peaks').ariaPressed==='true')tile.peaks.slice(0,3).forEach((p,i)=>ring(p,18,'#ffb568',i+1))
  get('reveal').hidden=get('answer').ariaPressed!=='true'
  if(!get('reveal').hidden)ring(tile.target,45,'white')
 }
 for(const id of ['peaks','answer'])get(id).onclick=e=>{e.target.ariaPressed=e.target.ariaPressed==='true'?'false':'true';render()}
 get('mix').oninput=render;render()
}
