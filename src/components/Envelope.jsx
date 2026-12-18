import {useState} from 'react'
import {content} from '../content'

export default function Envelope(){
  const [open,setOpen]=useState(false)
  const t=content.demo
  return <button className="mail" aria-expanded={open} onClick={()=>setOpen(!open)}>
    <span className="flap"/>
    <span className="paper" aria-hidden={!open}>{t.note}</span>
    <span className="pocket" aria-hidden="true">♥</span>
    <span>{open?t.close:t.open}</span>
  </button>
}
