const {projects,cover,studyURL,projectURL}=portfolio
const slug=new URLSearchParams(location.search).get('id')
const project=projects.find(item=>item.id===slug)
if(project?.page) location.replace(projectURL(project))
else if(project) renderProject(project)

function renderProject(p){
  document.title=p.title+' — Ryan Anderson'
  document.querySelector('meta[name=description]').content=p.summary
  document.querySelector('.eyebrow').append(p.context || 'Engineering project')
  const dot=document.createElement('span')
  dot.textContent='.'
  document.querySelector('h1').replaceChildren(p.title,dot)
  document.querySelector('.overview').textContent=p.overview||p.summary
  const image=document.querySelector('.project-cover img')
  const frame=image.parentElement
  frame.hidden=false
  if(p.replay) renderReplay(frame,p.replay)
  else{
    image.src=cover(p)
    image.alt=p.alt
  }
  if(p.study){
    const link=document.getElementById('explore')
    link.href=studyURL(p)
    link.parentElement.hidden=false
  }
  for(const part of p.sections){
    const section=document.createElement('section')
    section.className='wrap block split'
    if(part.id&&part.jump){
      section.id=part.id
      section.dataset.jump=part.jump
    }
    section.innerHTML='<div class="bio"><h2></h2></div>'
    section.querySelector('h2').textContent=part.heading
    const body=section.querySelector('.bio')
    const visual=document.createElement('div')
    visual.className='visual'
    if(part.chart||part.image){
      section.classList.add('illustrated')
      section.append(visual)
    }else{
      section.prepend(section.querySelector('h2'))
    }
    for(const paragraph of [part.text].flat()){
      const text=document.createElement('p')
      text.textContent=paragraph
      body.append(text)
    }
    if(part.chart==='piston')visual.append(pistonChart())
    if(part.image){
      const figure=document.createElement('figure')
      const img=new Image()
      img.loading='lazy'
      img.alt=part.alt
      img.src=part.image
      const full=document.createElement('a')
      full.href=part.image
      full.append(img)
      figure.append(full)
      if(part.caption){
        const caption=document.createElement('figcaption')
        caption.textContent=part.caption
        figure.append(caption)
      }
      visual.append(figure)
    }
    if(part.link){
      const link=document.createElement('a')
      link.className='detail-link'
      link.href=part.link[0]
      link.textContent=part.link[1]+' ↗'
      body.append(link)
    }
    document.getElementById('main').append(section)
  }
}

function renderReplay(frame,replay){
  const video=document.createElement('video')
  video.muted=true
  video.loop=true
  video.playsInline=true
  video.poster=replay.poster
  video.preload='none'
  video.setAttribute('aria-label',replay.description)
  const toggle=document.createElement('button')
  toggle.type='button'
  const label=document.createElement('figcaption')
  label.textContent=replay.label
  frame.className='motion-cover'
  label.append(toggle)
  frame.replaceChildren(video,label)
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const update=()=>{toggle.textContent=video.paused?'Play motion':'Pause motion'}
  const play=()=>video.play().catch(update)
  toggle.onclick=()=>video.paused?play():video.pause()
  video.onplay=video.onpause=update
  video.onerror=()=>{
    toggle.remove()
    label.textContent='CATIA motion study · Still frame'
  }
  video.src=replay.src
  update()
  if(!motion.matches)play()
  motion.addEventListener('change',()=>{if(motion.matches)video.pause()})
}
