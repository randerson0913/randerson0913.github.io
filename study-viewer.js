// Shared, local-file-compatible inspector. Models are fetched only when opened.
;(()=>{
const gallery=document.body.classList.contains('catalog')
const el=id=>document.getElementById(id)
document.body.insertAdjacentHTML('beforeend',`
  <dialog id="detail" aria-labelledby="study-title">
    <div class="dialog-top">
      <button id="back-to-source" hidden></button><span class="index" id="context"></span>
      <button id="close" aria-label="Close study" autofocus>×</button>
    </div>
    <div class="detail-grid">
      <div class="inspection">
        <div id="media"></div>
        <div id="model-tools" hidden>
          <div id="joint-motion" role="group" aria-label="Universal joint motion" hidden>
            <div class="drive">
              <button id="drive-play">Play motion</button>
              <button id="drive-reset" aria-label="Reset motion">Reset</button>
              <span class="ratio" title="Output speed divided by input speed">Speed ratio <strong id="drive-ratio"></strong></span>
            </div>
            <div class="drive-ranges">
              <label>Input rotation <span id="drive-phase" aria-hidden="true"></span>
                <input id="drive-turn" type="range" min="0" max="360" value="0">
              </label>
              <label>Shaft angle <span id="drive-bend" aria-hidden="true"></span>
                <input id="drive-angle" type="range" min="0" max="30" value="25">
              </label>
            </div>
          </div>
          <div class="model-controls" role="group" aria-label="Model display">
            <button data-mode="rendered" aria-pressed="true">Rendered</button>
            <button data-mode="cad" aria-pressed="false">CAD</button>
            <button id="iso">Isometric</button>
            <button id="reset" title="Reset camera" aria-label="Reset camera"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 5v6h6 M4 11a8.2 8.2 0 1 1 1 6"/></svg></button>
            <button id="expand" title="Expand viewer" aria-label="Expand viewer" aria-pressed="false"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/></svg></button>
          </div>
          <div class="model-controls">
            <span id="rotate-tip">↔ Drag to rotate</span>
            <button id="less" aria-label="Zoom out">−</button><output id="scale" aria-label="Zoom"></output><button id="more" aria-label="Zoom in">+</button>
          </div>
        </div>
        <span id="model-status" role="status"></span>
        <div id="views" role="group" aria-label="Study views"></div>
      </div>
      <div class="study-text">
        <p class="eyebrow" id="technique"></p>
        <h2 id="study-title"></h2>
        <p id="description"></p>
        <p class="index" id="caption"></p>
        <a class="social" id="related"></a>
      </div>
    </div>
    <div class="dialog-base"><button id="prev">← Previous</button><span class="index" id="page" aria-live="polite"></span><button id="next">Next →</button></div>
  </dialog>`)
const dialog=el('detail')
const controls={}
function views(item){
  const main=item.model===false?[]:[[item.id,item.model||'3D model']]
  const models=[...main,...(item.parts||[])]
    .map(([id,label,title,description,link])=>[id+'-render',label,description,title,link])
  return [...models,...(item.views||[]).filter(([id])=>!models.some(([key])=>key===id+'-render'))]
}
function asset(id){
  const paper=/^[FD]\d\d-\d+$|^B07$|^wing-|-drawing$/.test(id)
  const kind=paper?'paper':id.endsWith('-render')?'studio':'capture'
  return {kind,src:portfolio.viewImage(id)}
}
function button(text,action){
  const b=document.createElement('button')
  b.textContent=text;b.onclick=action
  return b
}
// Classic scripts keep a locally opened gallery functional without file URL fetches.
window.cadMeshes={}
const scripts=new Map()
function loadScript(file){
  if(!scripts.has(file))scripts.set(file,new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src='assets/cad/'+file+'.js'
    script.onload=resolve
    script.onerror=()=>{scripts.delete(file);script.remove();reject(Error('Cannot load '+file))}
    document.head.append(script)
  }))
  return scripts.get(file)
}
let active,revision=0
const motion=el('joint-motion'),play=el('drive-play')
const turn=el('drive-turn'),angle=el('drive-angle')
let phase=0,motionFrame=0,previousTime
function updateMotion(){
  const ratio=active.setMotion(phase,+angle.value)
  turn.value=Math.round(phase)
  el('drive-phase').textContent=turn.value+'°'
  el('drive-bend').textContent=angle.value+'°'
  turn.setAttribute('aria-valuetext',turn.value+' degrees')
  angle.setAttribute('aria-valuetext',angle.value+' degrees')
  el('drive-ratio').textContent=ratio.toFixed(2)+'×'
}
function advance(time){
  // One input turn every six seconds. Never catch up after a suspended tab.
  if(previousTime!==undefined)phase=(phase+Math.min(100,time-previousTime)*.06)%360
  previousTime=time
  updateMotion()
  motionFrame=requestAnimationFrame(advance)
}
function pause(){
  cancelAnimationFrame(motionFrame)
  motionFrame=0
  previousTime=undefined
  play.textContent='Play motion'
}
play.onclick=()=>{
  if(motionFrame)return pause()
  play.textContent='Pause'
  motionFrame=requestAnimationFrame(advance)
}
turn.onpointerdown=pause
turn.oninput=()=>{pause();phase=+turn.value;updateMotion()}
angle.oninput=updateMotion
function resetMotion(){
  pause()
  phase=0
  angle.value=angle.defaultValue
  updateMotion()
}
el('drive-reset').onclick=resetMotion
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
function expand(on){
  dialog.classList.toggle('wide',on)
  const b=el('expand')
  b.setAttribute('aria-pressed',String(on))
  b.title=on?'Restore viewer':'Expand viewer'
  b.setAttribute('aria-label',b.title)
  active?.resize()
}
function clearModel(){
  revision++
  pause()
  motion.hidden=true
  active?.dispose()
  active=null
  expand(false)
  el('model-tools').hidden=true
  el('model-status').textContent=''
  el('media').querySelector('canvas')?.remove()
}
const modes=dialog.querySelectorAll('[data-mode]')
function mode(name){
  active?.mode(name)
  modes.forEach(b=>b.setAttribute('aria-pressed',String(name===b.dataset.mode)))
}
modes.forEach(b=>b.onclick=()=>mode(b.dataset.mode))
el('reset').onclick=()=>active?.preset('hero')
el('iso').onclick=()=>active?.preset('isometric')
el('more').onclick=()=>active?.zoomBy(1.25)
el('less').onclick=()=>active?.zoomBy(.8)
el('expand').onclick=()=>expand(!dialog.classList.contains('wide'))
dialog.oncancel=e=>{
  e.preventDefault()
  if(dialog.classList.contains('wide'))expand(false)
  else controls.close()
}
dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return
  const box=dialog.getBoundingClientRect()
  if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)controls.close()
})
async function mount(item){
  const ticket=revision
  const valid=()=>ticket===revision&&dialog.open
  const fallback=()=>{
    if(!valid())return
    clearModel()
    el('media').classList.remove('live')
    el('model-status').textContent='Showing the studio render. Interactive 3D is unavailable.'
    el('caption').firstChild.textContent='Studio render  /  '
  }
  el('model-status').textContent='Loading 3D model…'
  try{
    const canvas=document.createElement('canvas')
    if(!window.DecompressionStream||!canvas.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true}))return fallback()
    await Promise.all([loadScript('viewer'),loadScript('models/'+item.id)])
    if(!valid())return
    canvas.setAttribute('aria-label',item.title+'. Arrow keys rotate, Shift and arrows pan, plus and minus zoom, R resets.')
    el('media').append(canvas)
    const model=await CadScene.mount(canvas,item.id,(_,zoom)=>{
      if(valid())el('scale').textContent=Math.round(zoom*100)+'%'
    },fallback)
    if(!valid()){model.dispose();return}
    active=model
    canvas.tabIndex=0
    if(active.setMotion){
      motion.hidden=false
      resetMotion()
    }
    mode('rendered')
    el('media').classList.add('live')
    el('model-tools').hidden=false
    el('model-status').textContent=''
  }catch(error){fallback()}
}

function show(item,view,onView){
  if(!dialog.open)dialog.showModal()
  const all=views(item)
  el('context').textContent=[item.context,item.credit].filter(Boolean).join('  /  ')
  el('technique').textContent=item.tags.join(' / ')
  const project=portfolio.projects.find(p=>p.study===item.id)
  const related=item.link || (project && [portfolio.projectURL(project),project.title])
  function display(n){
    clearModel()
    const [id,label,description,title,link=related]=all[n],{src,kind}=asset(id)
    const viewID=id.replace(/-render$/,'')
    const target=link&&new URL(link[0],location.href)
    el('related').hidden=!target||(!gallery&&target.pathname===location.pathname&&target.search===location.search)
    if(!el('related').hidden){
      el('related').href=link[0]
      el('related').textContent=link[1]+' →'
    }
    el('study-title').textContent=title||item.title
    el('description').textContent=description||item.text
    el('media').className='picture '+kind
    const img=new Image()
    img.src=src;img.alt=(title||item.title)+' — '+label
    el('media').replaceChildren(img)
    el('caption').textContent=label
    if(kind==='studio')mount({id:id.replace(/-render$/,''),title:title||item.title})
    const a=document.createElement('a')
    a.href=src;a.target='_blank';a.rel='noopener';a.textContent=kind==='studio'?'Studio render ↗':'Full size ↗'
    el('caption').append('  /  ',a)
    Array.from(el('views').children).forEach((b,k)=>b.setAttribute('aria-pressed',k===n))
    return viewID
  }
  el('views').replaceChildren(...(all.length>1?all.map(([,label],n)=>button(label,()=>{
    onView(display(n))
  })):[]))
  dialog.scrollTop=0
  return display(Math.max(0,all.findIndex(([id])=>id===view+'-render'||id===view)))
}

function dismiss(){
  clearModel()
  dialog.close()
}
el('close').onclick=()=>controls.close()
if(gallery){
  window.CadStudy={views,asset,button,show,dismiss,controls}
  return
}

// Keep each page's original address and scroll position. Opening a preview adds
// one same-document history entry. Changing the component only updates that entry.
const back=el('back-to-source')
back.hidden=false
el('context').hidden=true
dialog.querySelector('.dialog-base').hidden=true
const source=document.getElementById('home')?'portfolio':(document.querySelector('h1')?.innerText||'project').replace(/\s+/g,' ').replace(/\.$/,'')
back.textContent='← Back to '+source
controls.close=back.onclick=()=>history.back()
const links=()=>[...document.querySelectorAll('a[href^="cad.html?study="]')]
let origin,returnY
for(const link of links())link.setAttribute('aria-haspopup','dialog')
function open(preview){
  const item=portfolio.studies.find(s=>s.id===preview.study)
  if(!item)return
  origin=links()[preview.trigger]
  returnY=preview.y??scrollY
  show(item,preview.view||item.coverView||item.id,view=>{
    history.replaceState({cadPreview:{...preview,view}},'')
  })
}
document.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  const link=event.target.closest('a[href^="cad.html?study="]')
  if(!link||link.target||link.hasAttribute('download'))return
  const params=new URL(link.href).searchParams
  const study=params.get('study')
  if(!portfolio.studies.some(s=>s.id===study))return
  event.preventDefault()
  const preview={study,view:params.get('view'),trigger:links().indexOf(link),y:scrollY}
  history.pushState({cadPreview:preview},'')
  open(preview)
})
function restore(){
  if(history.state?.cadPreview)open(history.state.cadPreview)
  else if(dialog.open){
    dismiss()
    // Chrome can reapply the section anchor after popstate. Restore the reading position last.
    const y=returnY
    requestAnimationFrame(()=>{
      if(dialog.open)return
      origin?.focus({preventScroll:true})
      window.scrollTo({top:y,behavior:'instant'})
    })
  }
}
window.addEventListener('popstate',restore)
restore()
})()
