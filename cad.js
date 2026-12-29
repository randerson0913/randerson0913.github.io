// One card for each distinct model or static exhibit. The study still owns
// the complete set of views, so a part can always be inspected in context.
const {featured,studies}=portfolio
const {views,asset,button,controls}=CadStudy
const el=id=>document.getElementById(id)
const dialog=el('detail'),search=el('find-study'),typeFilter=el('type-filter')
const items=[]
const seen=new Set()
const ordered=[...new Set([...featured.map(id=>studies.find(s=>s.id===id)),...studies])].filter(Boolean)
function add(study,view,title,type,detail=''){
  if(seen.has(view))return
  seen.add(view)
  const id=view.replace(/-render$/,'')
  const text=[title,type,study.title,study.context,...study.tags,detail].join(' ').toLowerCase()
  items.push({id,study,view,title,type,text})
}
// Add top-level models before nested parts to prefer each part's own study.
for(const s of ordered){
  if(s.model!==false)add(s,s.id+'-render',s.title,s.tags[0],s.subtitle)
}
for(const s of ordered){
  for(const [id,label,title] of s.parts||[]){
    add(s,id+'-render',title,portfolio.exhibits[id]?.[0]||s.tags[0],label)
  }
}
// Keep supplementary models behind the main CAD work, including individual parts.
items.sort((a,b)=>Number(!!a.study.supplementary)-Number(!!b.study.supplementary))
for(const s of ordered){
  for(const [id,label] of s.views||[]){
    const [type,title]=portfolio.exhibits[id]||['Drawings',s.title+' · '+label]
    add(s,id,title,type,label)
  }
}
for(const type of [...new Set(items.map(item=>item.type))].sort()){
  typeFilter.add(new Option(type+' ('+items.filter(item=>item.type===type).length+')',type))
}
let visible=[],index=0,currentView='',collection,term
function filter(type,value){
  collection=type
  term=value
  typeFilter.value=type
  if(search.value!==term)search.value=term
  const words=term.trim().toLowerCase().split(/\s+/)
  visible=items.filter(item=>(!type||item.type===type)&&words.every(word=>item.text.includes(word)))
  el('no-results').hidden=visible.length>0
  el('clear-search').hidden=!type&&!term
  el('count').textContent=(visible.length===items.length?items.length:visible.length+' of '+items.length)+' items'
  el('studies').replaceChildren(...visible.map((item,i)=>{
    const {kind,src}=asset(item.view)
    const card=button('',()=>{
      openStudy(i)
      saveRoute(true)
    })
    card.dataset.id=item.id
    card.setAttribute('aria-haspopup','dialog')
    card.innerHTML='<span class="picture '+kind+'"><img loading="lazy" alt="">'+(kind==='studio'?'<span class="badge">3D</span>':'')+'</span>'+
      '<strong><span aria-hidden="true">↗</span></strong><span class="metadata"></span>'
    card.querySelector('img').src=src
    card.querySelector('strong').prepend(item.title+' ')
    const meta=card.querySelector('.metadata')
    const study=item.study
    meta.textContent=item.id===study.id?study.subtitle||item.type:study.title
    if(study.credit){
      const credit=document.createElement('span')
      credit.className='source-credit'
      credit.textContent=study.credit
      card.querySelector('.picture').append(credit)
    }
    const count=views(study).length
    if(count>1){
      const badge=document.createElement('span')
      badge.className='view-count'
      badge.textContent=count+' views'
      meta.append(badge)
    }
    return card
  }))
}
function openStudy(i,view){
  index=(i+visible.length)%visible.length
  const item=visible[index]
  el('page').textContent=(index+1)+' / '+visible.length
  el('next').hidden=el('prev').hidden=visible.length===1
  currentView=CadStudy.show(item.study,view||item.id,id=>{
    currentView=id
    saveRoute()
  })
}
function moveStudy(step){
  if(visible.length<2)return
  openStudy(index+step)
  saveRoute()
}
el('prev').onclick=()=>moveStudy(-1)
el('next').onclick=()=>moveStudy(1)
dialog.onkeydown=e=>{
  if(e.defaultPrevented||e.target.matches('canvas,input')||e.altKey||e.metaKey||e.ctrlKey)return
  if(e.key==='ArrowLeft')moveStudy(-1)
  if(e.key==='ArrowRight')moveStudy(1)
}

// File URLs permit hash-only history changes. One entry per opened item.
function saveRoute(push=false){
  const query=new URLSearchParams({filter:collection})
  if(term)query.set('q',term)
  if(dialog.open){
    query.set('study',visible[index].id)
    query.set('view',currentView)
  }
  const state={fromGrid:dialog.open&&(push||!!history.state?.fromGrid)}
  history[push?'pushState':'replaceState'](state,'','#'+query)
}
function dismiss(){
  CadStudy.dismiss()
  const card=el('studies').children[index]
  if(card){
    card.focus({preventScroll:true})
    card.scrollIntoView({block:'nearest',behavior:'instant'})
  }
}
controls.close=()=>{
  if(history.state?.fromGrid)history.back()
  else{
    dismiss()
    saveRoute()
  }
}
function restore(){
  const params=new URLSearchParams(location.hash.startsWith('#filter=')?location.hash.slice(1):location.search)
  const id=params.get('study')
  const type=items.some(item=>item.type===params.get('filter'))?params.get('filter'):''
  const value=(params.get('q')||'').slice(0,80)
  if(collection!==type||term!==value)filter(type,value)
  // Legacy links can point at the study containing a drawing rather than a model.
  let requested=visible.findIndex(item=>item.id===id)
  if(requested<0)requested=visible.findIndex(item=>item.study.id===id)
  if(requested>=0)openStudy(requested,params.get('view'))
  else if(dialog.open)dismiss()
}
typeFilter.onchange=search.oninput=()=>{
  filter(typeFilter.value,search.value)
  saveRoute()
}
el('clear-search').onclick=()=>{
  filter('','')
  saveRoute()
  search.focus()
}
// Keep the current collection when following the page's skip or back-to-top link.
document.querySelectorAll('a[href="#main"]').forEach(link=>link.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  const main=el('main')
  main.tabIndex=-1
  main.focus({preventScroll:true})
  main.scrollIntoView()
}))
window.addEventListener('popstate',restore)
restore()
