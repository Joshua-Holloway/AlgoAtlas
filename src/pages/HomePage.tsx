import { sectionIds, sections, topics } from '../content/topics'
import { TopicArt } from '../components/TopicArt'
import { Icon } from '../components/Icon'
import { topicPages } from './topicPages'

export function HomePage() {
  const available = topics.filter(topic => topicPages[topic.id]).length
  return <>
    <section className="hero">
      <div className="eyebrow"><span className="signal-dot"/> The computer science atlas</div>
      <h1>Understand the algorithm.<br/><span>Not just the code.</span></h1>
      <p>Explore data structures, algorithms and foundational concepts through practical implementations, step-by-step explanations and interactive visualisations.</p>
      <div className="hero-actions">
        <a className="button primary" href="#/foundations">Start learning <Icon name="arrow"/></a>
        <a className="button secondary" href="#/roadmap">View learning roadmap</a>
      </div>
      <div className="hero-meta"><span>TypeScript first</span><span>Learn by building</span><span>Open source project</span></div>
    </section>
    <section aria-labelledby="explore-heading" className="home-section">
      <div className="section-heading"><div><div className="eyebrow">The library</div><h2 id="explore-heading">Explore the atlas</h2></div><span className="subtle-text">{available} of {topics.length} planned topics available</span></div>
      <div className="category-grid">
        {sectionIds.map((id, index) => <a key={id} className={'category-card panel category-' + id} href={'#/' + id}>
          <div className="card-top"><span>0{index+1}</span><Icon name="arrow"/></div>
          <TopicArt section={id}/>
          <h3>{sections[id].title}</h3>
          <p>{sections[id].description}</p>
          <span className="card-footer">Browse topics <Icon name="chevron"/></span>
        </a>)}
      </div>
    </section>
    <section className="home-section" aria-labelledby="next-heading">
      <div className="section-heading"><div><div className="eyebrow">Where to begin</div><h2 id="next-heading">The first milestones</h2></div></div>
      <div className="panel next-list">
        {[
          { id:'arrays', label:'01', detail:'Start with indexed collections.' },
          { id:'linear-search', label:'02', detail:'Implement your first searching algorithm.' },
          { id:'binary-search', label:'03', detail:'Learn how a sorted search space changes the approach.' },
        ].map(item => {
          const topic = topics.find(t => t.id === item.id)
          if (!topic) return null
          return <a key={topic.id} href={'#/' + topic.section + '/' + topic.id} className="next-row">
            <span className="row-index">{item.label}</span><div><strong>{topic.title}</strong><p>{item.detail}</p></div>
            <span className="tag">{topicPages[topic.id] ? 'Available' : 'Planned'}</span><Icon name="arrow"/>
          </a>
        })}
      </div>
    </section>
  </>
}
