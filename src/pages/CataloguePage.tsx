import { sections, topics, topicPath } from '../content/topics'
import type { Section, Topic } from '../content/topics'
import { Icon } from '../components/Icon'
import { TopicArt } from '../components/TopicArt'
import { topicPages } from './topicPages'

function TopicCard({ topic }: { topic: Topic }) {
  return <a className="panel topic-card" href={'#' + topicPath(topic)}>
    <div className="card-top"><span className="tag">{topic.difficulty}</span><span className="status-label">{topicPages[topic.id] ? 'Available' : 'Planned'}</span></div>
    <h3>{topic.title}</h3><p>{topic.description}</p>
    <span className="card-footer">{topicPages[topic.id] ? 'Open lesson' : 'View topic'} <Icon name="arrow"/></span>
  </a>
}

export function CataloguePage({ section }: { section: Section }) {
  const items = topics.filter(topic => topic.section === section)
  const groups = Array.from(new Set(items.map(topic => topic.group)))
  const info = sections[section]
  return <>
    <header className="page-heading catalogue-heading">
      <div><div className="eyebrow">{info.eyebrow}</div><h1>{info.title}</h1><p>{info.description}</p></div>
      <div className={'catalogue-art category-' + section}><TopicArt section={section}/></div>
    </header>
    <p className="catalogue-note">{items.filter(topic => topicPages[topic.id]).length} available / {items.length} planned. The atlas will grow as lessons are implemented.</p>
    {groups.map(group => <section className="home-section" key={group}>
      <div className="section-heading"><h2>{group}</h2><span className="subtle-text">{items.filter(topic => topic.group === group).length} topics</span></div>
      <div className="topic-grid">{items.filter(topic => topic.group === group).map(topic => <TopicCard key={topic.id} topic={topic}/>)}</div>
    </section>)}
  </>
}
