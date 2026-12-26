const menu=document.querySelector('.menu')
const nav=document.querySelector('nav')
function toggle(open){
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
  menu.querySelector('span').textContent=open?'Close':'Menu'
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}
})

const levels=[
 ['Learn the moves','A slower introduction with room to ask questions, practice technique and take breaks.'],
 ['Build a rhythm','Strength and conditioning together, with a steady pace and time to reset between rounds.'],
 ['Turn up the heat','Demanding circuits and faster transitions for people with a solid training base.'],
 ['The hardest class in the gym','Advanced conditioning for experienced athletes. Talk with the trainer about readiness before joining.']
]
function describe(index){
  document.querySelectorAll('[data-level]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
  const target=document.querySelector('#class-copy')
  const h=document.createElement('h3'),p=document.createElement('p')
  h.textContent=levels[index][0];p.textContent=levels[index][1]
  target.replaceChildren(h,p)
}
const controls=document.querySelectorAll('[data-level]')
controls.forEach((button,index)=>button.onclick=()=>describe(index))
if(controls.length)describe(0)

const choices=[...document.querySelectorAll('[data-feature]')]
function feature(){
 const selected=choices.find(b=>b.dataset.feature===location.hash.slice(1))||choices[0]
 choices.forEach(b=>b.setAttribute('aria-pressed',String(b===selected)))
 const active=document.getElementById(selected.dataset.feature)
 document.querySelectorAll('figure').forEach(el=>el.hidden=el!==active)
 const description=active.querySelector('figcaption')
 document.querySelector('#caption').replaceChildren(...[...description.children].map(child=>child.cloneNode(true)))
}
if(choices.length){
 choices.forEach(b=>b.onclick=()=>{
   history.replaceState(null,'','#'+b.dataset.feature)
   feature()
 })
 feature()
}
