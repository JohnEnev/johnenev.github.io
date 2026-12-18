const el=id=>document.getElementById(id);
let key='W120', timer;
const frames={};
for(const [id,list] of Object.entries(exposures)){
 frames[id]=list.map(row=>{let img=new Image();img.src=row.src;return img});
}
function show(i){
 const f=exposures[key][i], a=key==='W120';
 el('step').value=i;el('count').textContent=(i+1)+' / 6';
 el('frame').src=f.src;el('frame').alt=key+' exposure '+(i+1)+' of six, north up. The faint point moves up and to the right.';
 el('ring').style.left=f.x+'%';el('ring').style.top=f.y+'%';
 el('time').textContent=f.utc.slice(11)+' UTC';
 el('caption').textContent=(a?'20 Feb 2021':'19 Mar 2017')+' · DECam '+f.band+' · '+(a?'13.2':'9.4')+'″ across';
 el('source').textContent='Displayed exposure · '+f.file+' · '+f.utc.replace('T',' ')+' UTC';
}
function stop(){clearInterval(timer);timer=null;el('play').textContent='▶ Play'}
el('play').onclick=()=>{if(timer)return stop();el('play').textContent='Ⅱ Pause';timer=setInterval(()=>show((Number(el('step').value)+1)%6),850)};
el('step').oninput=e=>{stop();show(+e.target.value)};
el('toggle').onchange=e=>el('ring').hidden=!e.target.checked;
document.querySelectorAll('[data-key]').forEach(btn=>btn.onclick=()=>{
 stop();key=btn.dataset.key;
 document.querySelectorAll('[data-key]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 show(0)
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
window.addEventListener('beforeprint',()=>{stop()});
show(0);
const visits=[[2003,2003,2013,2013,2015,2016,2016,2021,2026,2026,2026,2026,2026],[2009,2009,2020,2020,2022,2026,2026,2026,2026]];
let chart='<svg viewBox="0 0 760 145" width="100%" role="img" aria-label="W120 was observed on 13 nights in six years. W133 was observed on nine nights in four years. Both have long gaps." font-family="monospace" font-size="15" fill="#172c32">';
for(let y=2003;y<=2026;y++){
 let x=82+(y-2003)*28;
 chart+='<path d="M'+x+' 10v108" stroke="#deded5"/>';
 if([2003,2009,2013,2016,2020,2023,2026].includes(y))chart+='<text x="'+x+'" y="139" text-anchor="middle">'+y+'</text>'
}
visits.forEach((v,j)=>{
 let y=56+j*56;chart+='<text x="0" y="'+(y+5)+'">'+(j?'W133':'W120')+'</text><path d="M70 '+y+'h670" stroke="#bcc6c1"/>';
 v.forEach((yr,i)=>chart+='<circle cx="'+(82+(yr-2003)*28)+'" cy="'+(y-10*(i-v.indexOf(yr)))+'" r="4.3" fill="'+(j?'#146563':'#bf461a')+'"><title>'+yr+'</title></circle>')
});
el('years').innerHTML=chart+'</svg>';
