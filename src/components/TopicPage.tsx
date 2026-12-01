import type { ReactNode } from 'react'
import { sections } from '../content/topics'
import type { Topic } from '../content/topics'
import { Icon } from './Icon'

export interface LessonSection {
  id: string
  title: string
  content: ReactNode
}

interface TopicPageProps {
  topic: Topic
  children?: ReactNode
  visualisation?: ReactNode
  lessonSections?: LessonSection[]
}

export function TopicPage({ topic, children, visualisation, lessonSections = [] }: TopicPageProps) {
  return <article className="lesson">
    <div className="breadcrumb"><a href={'#/' + topic.section}>{sections[topic.section].title}</a><Icon name="chevron" /> <span>{topic.group}</span></div>
    <header className="page-heading">
      <div className="eyebrow">Topic / {topic.id}</div>
      <h1>{topic.title}</h1>
      <p>{topic.description}</p>
      <span className="tag">{topic.difficulty}</span>
    </header>
    {children}
    {visualisation !== undefined && <section className="panel lab-panel" aria-label="Interactive visualisation">
      <div className="panel-label"><Icon name="chart" /> Interactive visualisation</div>
      {visualisation}
    </section>}
    {lessonSections.length > 0 && <div className="lesson-sections">
      {lessonSections.map(section => <section key={section.id} id={section.id} className="panel prose">
        <h2>{section.title}</h2>{section.content}
      </section>)}
    </div>}
  </article>
}
