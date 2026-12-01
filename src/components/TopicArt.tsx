import type { Section } from '../content/topics'

// Abstract technical line art; these are illustrations, not execution traces.
export function TopicArt({ section }: { section: Section }) {
  return <svg className="topic-art" viewBox="0 0 180 82" fill="none" aria-hidden="true">
    {section === 'foundations' && <>
      <path d="M20 12v54h142M20 48h142M20 30h142M55 12v54M90 12v54M125 12v54" stroke="currentColor" opacity=".16"/>
      <path d="M24 61 55 50 90 38 125 25 158 13" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" opacity=".5"/>
      <path d="M24 61C63 60 102 49 158 13" stroke="currentColor" strokeWidth="2"/>
      <circle cx="158" cy="13" r="3" fill="currentColor"/>
    </>}
    {section === 'data-structures' && <>
      <path d="M90 15 48 41m42-26 42 26M48 41 27 66m21-25 21 25m63-25-21 25m21-25 21 25" stroke="currentColor" opacity=".6" strokeWidth="1.5"/>
      {[[90,15],[48,41],[132,41],[27,66],[69,66],[111,66],[153,66]].map(([x,y], i) => <circle key={i} cx={x} cy={y} r="7" fill="var(--surface)" stroke="currentColor" strokeWidth="1.5"/>)}
      <circle cx="90" cy="15" r="3" fill="currentColor"/>
    </>}
    {section === 'algorithms' && <>
      <path d="M15 69h150" stroke="currentColor" opacity=".4"/>
      {[19,37,29,53,43,64,36].map((height, i) => <rect key={i} x={20+i*21} y={68-height} width="15" height={height} rx="2" stroke="currentColor" fill={i===3 ? 'currentColor' : 'none'} fillOpacity=".22" strokeWidth="1.5"/>)}
      <path d="M80 11h27m-5-4 5 4-5 4" stroke="currentColor" strokeWidth="1.5"/>
    </>}
  </svg>
}
