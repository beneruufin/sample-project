import {Face} from './Kittens'

export default function Scene({mood}){
  const walking=mood===0
  return <svg viewBox="0 0 178 116" aria-hidden="true" stroke="var(--ink)" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="89" cy="105" rx="78" ry="6" fill="var(--wash)" stroke="none"/>
    {['var(--apricot)','var(--paper)'].map((coat,i)=>
      <g key={coat} transform={i?'translate(178) scale(-1 1)':undefined} fill={coat}>
        <path d="M40 92Q6 97 12 72Q16 66 20 74Q20 87 37 82"/>
        <path d={walking?'M38 57Q28 72 33 89L24 99Q24 113 45 99L56 94L66 105Q79 110 73 96L68 64Z':'M40 56Q21 93 37 102H69Q82 100 72 93L66 57Z'}/>
        <Face coat={coat} mood={mood} transform={mood===1?'translate(12 7) rotate(-14 34 30)':'translate(19 6) rotate(6 34 30)'}/>
        <path d={mood===1 && !i?'M45 71Q30 90 52 86':'M62 72Q93 60 89 74Q86 81 65 83'}/>
      </g>)}
    {mood===2?<g>
      <rect x="62" y="78" width="54" height="26" rx="6" fill="var(--rose)"/>
      <path fill="var(--paper)" d="M62 87V79Q89 70 116 79V87Q109 95 102 87Q95 95 88 87Q81 95 75 87Q68 95 62 87Z"/>
      <path d="M89 76V63"/><path fill="var(--apricot)" d="M89 49Q78 63 89 63Q98 63 89 49Z"/>
    </g>:mood===1?<path fill="var(--rose)" d="M89 71q-17-6-6-14q11-8 6 14M89 71q20-5 14 4q-7 10-14-4"/>:
      <path stroke="var(--berry)" fill="none" d="M10 37V18L23 14M10 37a6 4 0 1 0-1 1M160 17l6 7m-9 1 9-9"/>}
  </svg>
}
