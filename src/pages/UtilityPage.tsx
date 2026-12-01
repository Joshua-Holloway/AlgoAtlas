import { Icon } from '../components/Icon'
import { topics, topicPath } from '../content/topics'
import { topicPages } from './topicPages'

export const utilityPages = {
  '/roadmap': { title: 'Learning roadmap', description: 'Follow a dependency-aware path from fundamentals to advanced algorithms.' },
  '/playground': { title: 'Playground', description: 'Experiment with custom inputs and explore data structure operations.' },
  '/compare': { title: 'Compare algorithms', description: 'Compare algorithms on identical inputs and understand the trade-offs.' },
  '/complexity-explorer': { title: 'Complexity explorer', description: 'Explore how time and space requirements scale with input size.' },
}

const stages = [
  { name:'01 / Foundations & searching', ids:['arrays','linear-search','binary-search','complexity'] },
  { name:'02 / Linear structures & sorting', ids:['stacks','queues','linked-lists','insertion-sort','recursion','selection-sort','bubble-sort','merge-sort','quick-sort','hash-tables'] },
  { name:'03 / Trees & graphs', ids:['binary-trees','heaps','graphs','breadth-first-search','depth-first-search'] },
  { name:'04 / Advanced techniques', ids:['backtracking','dynamic-programming','dijkstra'] },
]

export function UtilityPage({ route }: { route: keyof typeof utilityPages }) {
  const info = utilityPages[route]
  return <>
    <header className="page-heading"><div className="eyebrow">The workspace</div><h1>{info.title}</h1><p>{info.description}</p></header>
    {route === '/roadmap' ? stages.map(stage => <section key={stage.name} className="home-section">
      <div className="section-heading"><h2>{stage.name}</h2></div>
      <div className="panel next-list">{stage.ids.map(id => {
        const topic = topics.find(t => t.id === id)
        if (!topic) return null
        return <a key={id} href={'#'+topicPath(topic)} className="next-row"><Icon name="book"/><div><strong>{topic.title}</strong><p>{topic.description}</p></div><span className="tag">{topicPages[id] ? 'Available' : 'Planned'}</span><Icon name="arrow"/></a>
      })}</div>
    </section>) : <div className="panel empty-state"><Icon name="flask"/><h2>Planned workspace</h2><p>This tool is part of the roadmap. It will be developed once the first independently tested algorithms and visualisations are in place.</p><a className="button secondary" href="#/roadmap">Explore the roadmap <Icon name="arrow"/></a></div>}
  </>
}
