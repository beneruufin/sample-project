import {useState} from 'react'
import {content} from '../content'
const key='urihanjang-waitlist'
function read(){
  const list=JSON.parse(localStorage.getItem(key) ?? '[]')
  if(!Array.isArray(list)) throw Error()
  return list
}
export default function Waitlist({children}){
  const t=content.waitlist
  const [status,setStatus]=useState('')
  const [count,setCount]=useState(()=>{try{return read().length}catch{return 0}})
  function submit(event){
    event.preventDefault()
    const form=event.currentTarget
    const value=form.elements.email.value.trim().toLowerCase()
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return setStatus('error')
    try{
      const list=read()
      setCount(list.length)
      if(list.includes(value)) return setStatus('duplicate')
      list.push(value)
      localStorage.setItem(key,JSON.stringify(list))
      setCount(list.length)
      setStatus('done')
      form.reset()
    }catch{setStatus('failed')}
  }
  return <section id="waitlist">
    {children}<h2>{t.title}</h2><p>{t.desc}</p>
    <form noValidate onSubmit={submit}>
      <input name="email" type="email" aria-label={t.label} placeholder={t.placeholder} onChange={()=>setStatus('')}/>
      <button>{t.button}</button>
    </form>
    <div role="status">{t[status]}</div><small>{t.count(count)}</small>
  </section>
}
