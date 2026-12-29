;(()=>{
  const root=document.querySelector('.viewer')
  const find=s=>root.querySelector(s)
  const drawing=find('.drawing')
  const poster=find('#jet-render')
  const canvas=document.createElement('canvas')
  canvas.hidden=true
  canvas.setAttribute('aria-label','Rotate the RC jet with arrow keys. Shift and arrows pan. Plus and minus zoom. R resets.')
  drawing.append(canvas)
  drawing.insertAdjacentHTML('beforeend',`
    <span class="rotate-cue" aria-hidden="true">
      <svg viewBox="0 0 48 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 21C-7 15 4 5 24 5s31 10 10 16M10 14l5 7-8 3m31-10-5 7 8 3"/>
        <circle cx="24" cy="14" r="2" fill="currentColor" stroke="none"/>
      </svg>
      Drag to rotate
    </span>`)
  const modes=['Rendered','CAD']
  const angles={hero:'Three-quarter',plan:'Top',side:'Side',front:'Front'}
  const icon=d=>'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="'+d+'"/></svg>'
  function button(id,label,d){
    return '<button type="button" class="tool '+id+'" title="'+label+'" aria-label="'+label+'">'+icon(d)+'</button>'
  }
  const angleMenu=`<select aria-label="Camera angle" title="Camera angle">
    ${Object.entries(angles).map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join('')}
    <option value="custom" disabled>Custom</option>
  </select>`
  const isoButton='<button type="button" class="tool isometric" title="Center the jet in isometric view">'+
    icon('M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5M12 12v10')+'Isometric</button>'
  find('figcaption').innerHTML=`
    <div class="viewer-row">
      <div class="angles modes" role="group" aria-label="Model display">
        ${modes.map((name,i)=>'<button aria-pressed="'+(i===0)+'" data-mode="'+name.toLowerCase()+'">'+name+'</button>').join('')}
      </div>
      <div class="tools">
        ${isoButton}
        ${button('reset','Reset camera','M4 5v6h6 M4 11a8.2 8.2 0 1 1 1 6')}
        ${button('enlarge','Expand viewer','M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5')}
      </div>
    </div>
    <div class="viewer-row hint-row">
      <span class="hint" role="status">Loading 3D model…</span>
      <div class="tools zoom">
        ${button('less','Zoom out','M5 12h14')}<output aria-label="Zoom">100%</output>
        ${button('more','Zoom in','M5 12h14M12 5v14')}
      </div>
    </div>`
  const expand=find('.enlarge'),hint=find('.hint')
  let selector
  const buttons=[...root.querySelectorAll('[data-mode]')]
  const modal=document.createElement('dialog')
  modal.id='large'
  modal.setAttribute('aria-label','RC jet model viewer')
  modal.innerHTML='<div class="viewer-head"><span>RC Jet &nbsp; / &nbsp; Final Draft</span>'+
    button('dismiss','Close viewer','M5 5l14 14M5 19L19 5')+'</div>'
  document.body.append(modal)
  let model,mode='rendered'
  let draft=3
  const choices=[...root.querySelectorAll('[data-draft]')]
  const inspect=[...document.querySelectorAll('[data-inspect]')]
  if(choices.length)window.jetDrafts={}
  const draftName=n=>n===3?'Final Draft':'Draft '+n
  const paint=window.jetPaint
  const still=(n,angle)=>'assets/jet'+(n===3?(paint?'-painted':''):'-draft'+n)+'-'+angle+'.webp'
  function busy(on){
    for(const b of [...choices,...inspect])b.disabled=on
    root.setAttribute('aria-busy',String(on))
  }
  function updatePoster(angle){
    poster.src=still(draft,angle)
    poster.alt=angles[angle]+' view of the RC jet, '+draftName(draft)
  }
  async function selectDraft(next){
    if(draft===next||root.getAttribute('aria-busy')==='true')return
    const previous=hint.textContent
    busy(true)
    hint.textContent='Loading '+draftName(next)+'…'
    try{
      if(model){
        if(next!==3&&!window.jetDrafts[next])await new Promise((resolve,reject)=>{
          const script=document.createElement('script')
          script.src='assets/jet-draft'+next+'.js'
          script.onload=()=>window.jetDrafts[next]?resolve():reject()
          script.onerror=reject
          document.head.append(script)
        })
        await model?.replaceJet(window.jetDrafts[next])
      }
      draft=next
      updatePoster(selector?.value||'hero')
      for(const b of choices)b.setAttribute('aria-pressed',String(Number(b.dataset.draft)===draft))
      modal.querySelector('.viewer-head span').textContent='RC Jet / '+draftName(draft)
      hint.textContent=selector?'3D unavailable. Select a camera angle to see the stills.':previous
    }catch{
      hint.textContent='Could not load '+draftName(next)+'. Try again.'
    }finally{busy(false)}
  }
  choices.forEach(b=>b.onclick=async()=>{
    await selectDraft(Number(b.dataset.draft))
    if(document.activeElement===document.body||document.activeElement===modal)b.focus({preventScroll:true})
  })
  inspect.forEach(b=>b.onclick=async()=>{
    const next=Number(b.dataset.inspect)
    root.scrollIntoView({block:'center'})
    await selectDraft(next)
    choices[next-1].focus({preventScroll:true})
  })
  busy(true)
  const locationMarker=document.createComment('Jet viewer')
  root.before(locationMarker)
  expand.onclick=()=>{
    modal.append(root)
    modal.showModal()
    model?.resize()
    if(model)canvas.focus({preventScroll:true})
  }
  modal.querySelector('.dismiss').onclick=()=>modal.close()
  modal.addEventListener('close',()=>{
    locationMarker.after(root)
    model?.resize()
    expand.focus({preventScroll:true})
  })
  function changed(angle,zoom){
    drawing.dataset.angle=angle
    if(selector)selector.value=angle
    find('output').textContent=Math.round(zoom*100)+'%'
  }
  function setAngle(angle){
    if(model)model.preset(angle)
    else {
      changed(angle,1)
      updatePoster(angle)
    }
  }
  function setMode(name){
    if(!model)return
    mode=name
    root.dataset.mode=mode
    buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.mode===mode)))
    model.mode(mode)
  }
  function fallback(){
    busy(false)
    model=null
    const focused=document.activeElement===canvas
    canvas.hidden=true
    root.classList.remove('live')
    delete root.dataset.mode
    root.classList.add('static')
    if(!selector){
      find('.isometric').outerHTML=angleMenu
      selector=find('select')
      selector.onchange=()=>setAngle(selector.value)
    }
    hint.textContent='3D unavailable. Select a camera angle to see the stills.'
    setAngle(angles[selector.value]?selector.value:'hero')
    if(focused)selector.focus({preventScroll:true})
  }
  find('.isometric').onclick=()=>model?.preset('isometric')
  find('.reset').onclick=()=>setAngle('hero')
  find('.less').onclick=()=>model?.zoomBy(1/1.25)
  find('.more').onclick=()=>model?.zoomBy(1.25)
  buttons.forEach((btn,i)=>{
    btn.onclick=()=>setMode(btn.dataset.mode)
    btn.onkeydown=e=>{
      if(!['ArrowRight','ArrowLeft'].includes(e.key))return
      e.preventDefault()
      const target=buttons[(i+(e.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length]
      target.focus();target.click()
    }
  })
  async function start(){
    // Reuse the scene's canvas and context. Avoid fetching the jet on still-only devices.
    try{
      if(!window.DecompressionStream||!canvas.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true}))return fallback()
    }catch{return fallback()}
    const script=document.createElement('script')
    script.src='assets/jet.js'
    script.onerror=fallback
    script.onload=async()=>{
      try{
        canvas.hidden=false
        model=await Jet3D.create(canvas,changed,fallback,undefined,paint)
        canvas.tabIndex=0
        root.classList.add('live')
        setMode(mode)
        const zoomHint=matchMedia('(pointer:coarse)').matches
          ?'Pinch to zoom · Two fingers to pan'
          :'Scroll to zoom · Shift + drag to pan'
        hint.textContent=zoomHint
        busy(false)
      }catch(error){console.error(error);fallback()}
    }
    document.head.append(script)
  }
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();start()}
    },{rootMargin:'300px'})
    observer.observe(root)
  }else start()
})()
