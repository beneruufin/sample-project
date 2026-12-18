import Kittens from './components/Kittens'
import {useState} from 'react'
import {createRoot} from 'react-dom/client'
import {content as c} from './content'
import Waitlist from './components/Waitlist'
import './index.css'
import './App.css'

import summer from './summer.png'

function QuestionCard({index,select}){
  const h=c.hero
  const [question,setQuestion]=useState(1)
  const moment=h.moments[index]
  return <section className="question" id="about">
    <div><Kittens mood={index}/><h2>{h.prompt}</h2>
    <div role="group" aria-label={h.prompt}>
      {h.moments.map(([name],i)=><button key={name} aria-pressed={i===index}
        onClick={()=>{select(i);setQuestion(1)}}>{name}</button>)}
    </div>
    </div><div><p aria-live="polite">{moment[question]}</p>
    <button onClick={()=>setQuestion(q=>q%(moment.length-1)+1)}><span aria-hidden="true">↻</span> {h.next}</button></div>
  </section>
}
function Steps(){
  return <section id="steps" className="split">
    <h2>{c.steps.title}</h2>
    <ol>{c.steps.items.map(([title,desc],i)=>
      <li key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div></li>
    )}</ol>
  </section>
}
function App(){
  const [menuOpen,setMenuOpen]=useState(false)
  const [index,select]=useState(0)
  const h=c.hero
  return <>
    <header onKeyDown={event=>{
      if(event.key==='Escape' && menuOpen){
        setMenuOpen(false)
        event.currentTarget.querySelector('.toggle').focus()
      }
    }} onBlur={event=>{
      if(!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
    }}>
      <nav onClick={event=>{if(event.target.closest('a')) setMenuOpen(false)}}><a className="logo" href="#"><svg width="32" height="28" viewBox="0 0 34 28" aria-hidden="true" stroke="currentColor" strokeWidth="1.7">
      <rect x="2" y="4" width="30" height="21" rx="4" fill="var(--rose)"/>
      <path d="M3 6L17 17L31 6" fill="none"/>
      <path d="M17 21C1 10 15 8 17 13C21 7 31 12 17 21" stroke="none" fill="var(--berry)"/>
    </svg>{c.brand}</a>
      <button className="toggle" aria-label="메뉴" aria-expanded={menuOpen}
        aria-controls="links" onClick={()=>setMenuOpen(!menuOpen)}>
        <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d={menuOpen?'M5 5L19 19M19 5L5 19':'M3 5H21M3 12H21M3 19H21'}/>
        </svg>
      </button>
      <div id="links">
      {Object.entries(c.nav).map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}
      </div>
      <a className="btn" href="#waitlist">{c.cta}</a></nav></header>
    <main>
      <div className="hero">
        <div className="intro">
          <h1>{h.title}<br/>{h.accent}</h1>
          <p>{h.subtitle}</p>
          <a href="#about">{h.start} <span aria-hidden="true">↓</span></a>
        </div>
        <div className="photo">
          <img src={summer} alt={h.alt}/>
          <Kittens mood={index}/>
          <svg className="doodle" viewBox="0 0 90 76" aria-hidden="true" fill="none" stroke="var(--berry)" strokeWidth="4" strokeLinecap="round">
            <path d="M9 64Q13 21 37 17C52 15 48 44 34 40C19 36 51 12 78 21M68 9L81 21L64 30"/>
          </svg>
        </div>
      </div>
      <QuestionCard index={index} select={select}/>
      <Steps/>
      <section id="faq" className="split"><h2>{c.faq.title}</h2>
        <div>{c.faq.items.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <Waitlist/>
    </main>
    <footer><b>{c.brand}</b><a href="#">{c.top} ↑</a></footer>
  </>
}
createRoot(document.getElementById('root')).render(<App/>)
