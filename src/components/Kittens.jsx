export function Face({mood, coat, transform}) {
  const eyes = ['M23 34v3m21-3v3','M21 36l4 2m17 0 4-2','M20 36q3-6 7 0m13 0q3-6 7 0']
  return <g transform={transform}>
    <path fill={coat} d="M7 26Q5 -3 13 5L26 16Q34 14 41 16L54 5Q62 1 59 27C83 74 -16 72 7 26Z"/>
    <path fill="var(--blush)" stroke="none" d="M12 21V12L20 19ZM48 19L55 12V22Z"/>
    <ellipse fill="var(--blush)" stroke="none" cx="16" cy="42" rx="6" ry="3"/>
    <ellipse fill="var(--blush)" stroke="none" cx="51" cy="42" rx="6" ry="3"/>
    <path className="eyes" fill="none" d={eyes[mood]}/>
    <path fill="none" d="M29 41q2 4 5 0q2 4 5 0M4 37l-6-2m6 7-6 1m65-6 5-2m-5 7 5 1"/>
  </g>
}
export default function Kittens({mood=0}) {
  return <svg className="kittens" viewBox="0 0 150 85" aria-hidden="true" stroke="var(--ink)" strokeWidth="2.3" strokeLinecap="round">
    <Face coat="var(--apricot)" mood={mood} transform="translate(9 19) rotate(-9 34 30)"/>
    <Face coat="var(--paper)" mood={mood===0?2:mood} transform="translate(74 17) rotate(9 34 30)"/>
    <path fill="var(--berry)" stroke="none" d="M75 19C52 5 69 -5 75 6C84 -6 97 5 75 19"/>
  </svg>
}
