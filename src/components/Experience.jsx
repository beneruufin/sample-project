import {useRef,useState} from 'react'
import {content} from '../content'
import Scene from './Scene'
import photos from '../memories.png'
import summer from '../summer.png'

const {hero:h,demo:t}=content

export default function Experience({index,select}){
  const [question,setQuestion]=useState(1)
  const [drafts,setDrafts]=useState({})
  const [letter,setLetter]=useState(null)
  const [page,setPage]=useState(0)
  const touch=useRef(null)
  const preview=useRef(null)
  const input=useRef(null)
  const moment=h.moments[index]
  const prompt=moment[question]
  const answer=drafts[prompt] || ''
  const cards=letter?[letter.card,...t.photos]:t.photos
  const [alt,title,body]=cards[page]
  const photo=letter && !page?letter.photo:t.photos.indexOf(cards[page])
  const move=delta=>setPage((page+delta+cards.length)%cards.length)

  function shuffle(){
    const options=moment.length-1
    setQuestion(1+(question+Math.floor(Math.random()*(options-1)))%options)
  }
  function showLetter(){
    setLetter({photo:index,card:[t.photos[index][0],prompt,answer.trim()]})
    setPage(0)
    preview.current.focus()
    preview.current.scrollIntoView({block:'start'})
  }
  function edit(){
    if(letter){
      select(letter.photo)
      setQuestion(h.moments[letter.photo].indexOf(letter.card[1]))
    }
    input.current.focus()
  }
  return <>
    <section className="question" id="about">
      <div><h2>{h.prompt}</h2>
        <div role="group" aria-label={h.prompt}>
          {h.moments.map(([name],i)=><button key={name} aria-pressed={i===index}
            onClick={()=>{select(i);setQuestion(1)}}>
            <Scene mood={i}/>{name}
          </button>)}
        </div>
      </div>
      <div className="prompt">
        <p key={prompt} aria-live="polite">{prompt}</p>
        <button onClick={shuffle}><span aria-hidden="true">↻</span> {h.next}</button>
        <textarea ref={input} aria-label={t.answer} value={answer} maxLength={150}
          rows={3} placeholder={t.hint} onChange={e=>setDrafts({...drafts,[prompt]:e.target.value})}/>
        <div className="actions"><small>{answer.length} / 150</small>
          <button className="btn" disabled={!answer.trim()} onClick={showLetter}>{t.submit} →</button>
        </div>
        <small>{t.privacy}</small>
      </div>
    </section>
    <section id="preview" ref={preview} tabIndex={-1}>
      <div>
        <h2>{letter?t.mine:t.preview}</h2>
        <p>{letter?t.userGuide:t.guide}</p>
        <button className="btn" onClick={edit}>{letter?t.edit:t.try}</button>
        {letter && <button className="clear" onClick={()=>{setDrafts({});setLetter(null);setPage(0)}}>{t.clear}</button>}
      </div>
      <div className="phone" onTouchStart={e=>{touch.current=e.touches[0]}}
        onTouchEnd={e=>{
          if(!touch.current)return
          const end=e.changedTouches[0]
          const dx=end.clientX-touch.current.clientX
          if(Math.abs(dx)>Math.max(48,Math.abs(end.clientY-touch.current.clientY)))move(dx<0?1:-1)
          touch.current=null
        }}>
        <div className="pager">
          <button aria-label={t.previous} onClick={()=>move(-1)}>←</button>
          <b>{letter&&!page?t.own:t.sample} · {page+1} / {cards.length}</b>
          <button aria-label={t.next} onClick={()=>move(1)}>→</button>
        </div>
        <article key={page} aria-live="polite">
          <div className="memory"><img loading="lazy" draggable="false" className={'crop'+photo} src={photo===1?summer:photos} alt={alt}/></div>
          <h3>{title}</h3><p>{body}</p>
        </article>
      </div>
    </section>
  </>
}
