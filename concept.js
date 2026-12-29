const one = selector => document.querySelector(selector)
const number = n => String(n).padStart(2,'0')
const {projects,projectURL,cover} = portfolio
// Make the résumé reachable from Get in touch when the section is present.
if(one('#resume')){
  const resume=document.createElement('a')
  resume.href='#resume'
  resume.textContent='Résumé ↑'
  one('#contact .links').append(resume)
}
// Local file previews open PDFs in the browser even on a download link.
if(location.protocol==='file:'&&one('#resume a[target]')){
  one('#resume a[download]')?.remove()
  one('#resume a[target]').textContent='View and save PDF ↗'
}
one('#project-count').textContent = projects.length ? '01 — '+number(projects.length) : ''
for(const [i,p] of projects.entries()){
  const card = document.createElement('article')
  card.className = 'card'
  card.innerHTML = '<span class="plate"><span class="number"></span><img alt="" loading="lazy"></span>'+
    '<h3><a><svg class="icon" aria-hidden="true"><use href="#outside"/></svg></a></h3><p></p>'
  card.querySelector('.number').textContent = number(i+1)
  card.querySelector('.plate').classList.add(p.page ? p.id : 'project-cover')
  card.querySelector('img').src = cover(p)
  card.querySelector('a').href = projectURL(p)
  card.querySelector('a').prepend(p.title)
  if(p.methods){
    const methods=document.createElement('span')
    methods.className='methods'
    methods.textContent=p.methods
    card.querySelector('h3').after(methods)
  }
  card.querySelector('p').textContent = p.summary
  if(p.highlight){
    const link=document.createElement('a')
    link.className='highlight'
    link.href=p.highlight[0]
    link.textContent=p.highlight[1]+' ↗'
    card.append(link)
  }
  one('#work').append(card)
}
