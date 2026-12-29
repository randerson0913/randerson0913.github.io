const variants=document.querySelectorAll('.plate-options button')
const previews=document.querySelectorAll('.plate-demo img')
const caption=document.querySelector('.plate-demo figcaption')
variants.forEach((button,index)=>{
  button.addEventListener('click',()=>{
    variants.forEach((item,i)=>{
      item.setAttribute('aria-pressed',String(index===i))
      previews[i].hidden=index!==i
    })
    caption.replaceChildren('Part '+button.firstChild.textContent,button.querySelector('span').cloneNode(true))
  })
})
