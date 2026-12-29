const photos=[
  ['airframe','The finished airframe','The side view shows the low nose profile and the transition from the canopy to the fuselage. I finished the twin fins in blue with a checkerboard stripe.'],
  ['nose','Nose cone','The pointed nose was a separate print. Its open base meets the forward section of the fuselage.'],
  ['sections','Printing in sections','I printed the airframe as smaller pieces. Here the individual sections are laid out beside the printer before assembly.'],
  ['assembly','Fitting the airframe','The black nose and white printed sections show where the forward fuselage joins the rest of the airframe.'],
  ['wiring','Inside the fuselage','The opening under the canopy gives access to the wiring and power connectors.'],
  ['servo','Rudder linkage','A small servo beside the vertical fin drives the rudder through a short linkage.'],
  ['tail','Tail assembly','The rear view shows the exhaust outlet between the fins and the hinge lines on both sides of the tail.'],
  ['canopy','Canopy detail','The finished nose carries a painted canopy and my signature. Fine print lines are still visible along the fuselage.']
]
const lightbox=document.querySelector('#lightbox')
const thumbs=document.querySelector('.thumbs')
const count=i=>String(i+1).padStart(2,'0')
let current=0
function selectPhoto(i){
  current=(i+photos.length)%photos.length
  const [name,title,description]=photos[current]
  for(const img of document.querySelectorAll('.photo')){
    if(img.closest('dialog')&&!lightbox.open)continue
    img.src='assets/build/'+name+'.webp'
    img.alt=title+' — '+description
  }
  document.querySelector('.caption h3').textContent=title
  document.querySelector('.caption p').textContent=description
  document.querySelector('.count').textContent=count(current)+' / '+count(photos.length-1)
  lightbox.querySelector('.index').textContent=count(current)+' / '+title
  ;[...thumbs.children].forEach((button,j)=>button.setAttribute('aria-pressed',String(current===j)))
}
photos.forEach(([name,title],i)=>{
  const button=document.createElement('button')
  button.setAttribute('aria-label',title)
  button.innerHTML='<img alt="" loading="lazy" src="assets/build/'+name+'-sm.webp">'
  button.onclick=()=>selectPhoto(i)
  thumbs.append(button)
})
document.querySelectorAll('.prev,.next').forEach(button=>{
  button.onclick=()=>selectPhoto(current+(button.classList.contains('next')?1:-1))
})
document.querySelector('.photo-stage').onclick=()=>{lightbox.showModal();selectPhoto(current)}
lightbox.querySelector('.dismiss').onclick=()=>lightbox.close()
lightbox.onclick=e=>{if(e.target===lightbox)lightbox.close()}
for(const parent of [lightbox,document.querySelector('.journal')]){
  parent.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    selectPhoto(current+(e.key==='ArrowRight'?1:-1))
    if(thumbs.contains(e.target))thumbs.children[current].focus()
  })
}
const videos=document.querySelectorAll('video')
for(const video of videos)video.onplay=()=>videos.forEach(other=>{if(video!==other)other.pause()})
selectPhoto(0)
