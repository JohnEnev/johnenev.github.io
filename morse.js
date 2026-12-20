document.querySelectorAll('[data-gallery]').forEach(choice => {
 const id = choice.dataset.gallery
 const frame = document.getElementById(id+'outline')
 const detail = document.getElementById(id+'detail')
 const image = detail.querySelector('image')
 const w = Number(image.getAttribute('width')), h = Number(image.getAttribute('height'))
 function show(){
  const item = choice.selectedOptions[0]
  const [x,y,a,b] = JSON.parse(item.value)
  Object.assign(frame.style,{left:100*x/w+'%',top:100*y/h+'%',width:100*(a-x)/w+'%',height:100*(b-y)/h+'%'})
  const pad=40
  detail.setAttribute('viewBox',[x-pad,y-pad,a-x+2*pad,b-y+2*pad].join(' '))
  detail.setAttribute('aria-label','Detail of '+item.textContent)
  document.getElementById(id+'original').href='https://www.wikidata.org/wiki/'+item.dataset.q
 }
 choice.addEventListener('change',show)
 show()
})
