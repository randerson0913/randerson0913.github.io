// Enhance the plain HTML links after the project content has rendered.
;(()=>{
  const home=!!document.getElementById('home')
  const mast=document.querySelector('.mast')
  const current=portfolio.projects.find(p=>new URL(portfolio.projectURL(p),location.href).pathname===location.pathname &&
    (p.page||new URLSearchParams(location.search).get('id')===p.id))
  if(!home){
    mast.querySelector('.backlink').remove()
    mast.insertAdjacentHTML('beforeend',`
      <nav id="navigation" aria-label="Main">
        <a href="index.html">Home</a>
        <a href="index.html#projects">Projects</a>
        <a href="cad.html">CAD gallery</a>
        <a href="index.html#experience">Experience</a>
        <a href="index.html#about">About</a>
      </nav>
      <a href="index.html#contact" class="reach">Get in touch <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></svg></a>
      <button id="menu" aria-expanded="false" aria-controls="navigation" aria-label="Menu"><i></i><i></i></button>`)
  }
  const menu=mast.querySelector('#menu')
  const nav=mast.querySelector('#navigation')
  const links=[...nav.querySelectorAll('a')]
  const projectsLink=nav.querySelector('a[href$="#projects"]')
  const picker=document.createElement('div')
  picker.className='project-picker'
  projectsLink.before(picker)
  picker.innerHTML=`<button type="button" aria-label="Choose a project" aria-expanded="false" aria-controls="project-links">
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="m3 6 5 5 5-5" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>
  </button><div id="project-links" hidden></div>`
  picker.prepend(projectsLink)
  const toggle=picker.querySelector('button')
  const list=picker.querySelector('#project-links')
  for(const project of portfolio.projects){
    const link=document.createElement('a')
    link.href=portfolio.projectURL(project)
    link.textContent=project.title
    if(project===current)link.setAttribute('aria-current','page')
    list.append(link)
  }
  if(!home){
    const selected=current?projectsLink:document.body.classList.contains('catalog')?nav.querySelector('[href="cad.html"]'):nav.querySelector('[href$="#experience"]')
    selected.setAttribute('aria-current',current?'location':'page')
  }
  if(current&&portfolio.projects.length>1){
    const projects=portfolio.projects
    const next=projects[(projects.indexOf(current)+1)%projects.length]
    const link=document.createElement('a')
    link.href=portfolio.projectURL(next)
    link.className='wrap next-project'
    link.innerHTML=`<span class="next-thumb"><img loading="lazy" alt=""></span>
      <span><small>Next project</small><strong></strong></span>
      <svg class="icon" aria-hidden="true"><use href="#arrow"/></svg>`
    link.querySelector('img').src=portfolio.cover(next)
    link.querySelector('strong').textContent=next.title
    document.getElementById('main').append(link)
  }
  function setPicker(open){
    list.hidden=!open
    toggle.setAttribute('aria-expanded',String(open))
  }
  function setMenu(open){
    nav.classList.toggle('open',open)
    menu.setAttribute('aria-expanded',String(open))
    if(!open)setPicker(false)
  }
  toggle.onclick=()=>setPicker(list.hidden)
  menu.onclick=()=>{
    const open=!nav.classList.contains('open')
    setMenu(open)
    if(open)links[0].focus({preventScroll:true})
  }
  document.addEventListener('focusin',e=>{
    if(!picker.contains(e.target))setPicker(false)
    if(!nav.contains(e.target)&&e.target!==menu)setMenu(false)
  })
  document.addEventListener('click',e=>{
    if(!menu.contains(e.target)&&!toggle.contains(e.target))setMenu(false)
  })
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return
    if(!list.hidden){setPicker(false);toggle.focus()}
    else if(nav.classList.contains('open')){setMenu(false);menu.focus()}
  })
  matchMedia('(max-width:820px)').addEventListener('change',()=>setMenu(false))
  // Keep section shortcuts in document order, independent of the order of project cards.
  const sections=[...document.querySelectorAll('main > section[data-jump]')]
  let targets=home?links.filter(a=>a.hash):[]
  if(sections.length){
    const hero=document.querySelector('main > .hero')
    hero.id ||= 'overview'
    const bar=document.createElement('div')
    bar.className='section-jumps'
    bar.setAttribute('role','navigation')
    bar.setAttribute('aria-label','On this page')
    const inner=document.createElement('div')
    inner.className='wrap'
    targets=[hero,...sections].map(section=>{
      const link=document.createElement('a')
      link.href='#'+section.id
      link.textContent=section.dataset.jump||section.dataset.overview||'Overview'
      inner.append(link)
      return link
    })
    bar.append(inner)
    hero.after(bar)
    document.documentElement.classList.add('with-jumps')
  }
  if(!targets.length)return
  const pairs=targets.map(link=>[link,document.getElementById(link.hash.slice(1))])
  let active
  function update(){
    const bottom=scrollY+innerHeight>=document.documentElement.scrollHeight-2
    const boundary=Math.max(150,innerHeight*.28)
    let next=pairs[0][0]
    for(const [link,section] of pairs){
      if(bottom||section.getBoundingClientRect().top<=boundary)next=link
    }
    if(next===active)return
    for(const link of targets)link.removeAttribute('aria-current')
    next.setAttribute('aria-current','location')
    active=next
  }
  window.addEventListener('scroll',update,{passive:true})
  window.addEventListener('resize',update)
  update()
})()
