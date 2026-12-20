const choice=document.querySelector('#work'), frame=document.querySelector('#outline'), detail=document.querySelector('#detail')
function show(){
 const [x,y,a,b]=JSON.parse(choice.selectedOptions[0].value)
 Object.assign(frame.style,{left:x/25+'%',top:y/17.11+'%',width:(a-x)/25+'%',height:(b-y)/17.11+'%'})
 const pad=40
 detail.setAttribute('viewBox',[x-pad,y-pad,a-x+2*pad,b-y+2*pad].join(' '))
 detail.setAttribute('aria-label','Detail of '+choice.selectedOptions[0].textContent)
 document.querySelector('#original').href='https://www.wikidata.org/wiki/'+choice.selectedOptions[0].dataset.q
}
choice.onchange=show
show()
