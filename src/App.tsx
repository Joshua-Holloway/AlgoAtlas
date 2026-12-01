import { useEffect, useRef, useState } from 'react'
import type { FormEvent, MouseEvent } from 'react'
import { Icon } from './components/Icon'
import type { IconName } from './components/Icon'
import { TopicPage } from './components/TopicPage'
import { sectionIds, sections, topics, topicPath } from './content/topics'
import { HomePage } from './pages/HomePage'
import { CataloguePage } from './pages/CataloguePage'
import { UtilityPage, utilityPages } from './pages/UtilityPage'
import { topicPages } from './pages/topicPages'
import './App.css'

const navigation: { title: string; links: { label: string; path: string; icon: IconName }[] }[] = [
  { title: 'Overview', links: [{ label:'Home', path:'/', icon:'home' }, { label:'Learning roadmap', path:'/roadmap', icon:'roadmap' }] },
  { title: 'Learn', links: [{ label:'Foundations', path:'/foundations', icon:'book' }, { label:'Data structures', path:'/data-structures', icon:'layers' }, { label:'Algorithms', path:'/algorithms', icon:'graph' }] },
  { title: 'Tools', links: [{ label:'Playground', path:'/playground', icon:'flask' }, { label:'Compare algorithms', path:'/compare', icon:'compare' }, { label:'Complexity explorer', path:'/complexity-explorer', icon:'chart' }] },
]

function readRoute() {
  const hash = window.location.hash.slice(1)
  return hash.startsWith('/') ? hash.replace(/\/+$/, '') || '/' : '/'
}

function App() {
  const [route, setRoute] = useState(readRoute)
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    function onHashChange() {
      setRoute(readRoute())
      setMenuOpen(false)
      setQuery('')
      window.scrollTo(0, 0)
      mainRef.current?.focus()
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const currentTopic = topics.find(topic => topicPath(topic) === route)
  const currentSection = sectionIds.find(section => '/' + section === route)
  const utility = Object.hasOwn(utilityPages, route) ? route as keyof typeof utilityPages : undefined
  const pageTitle = currentTopic?.title ?? (currentSection ? sections[currentSection].title : utility ? utilityPages[utility].title : route === '/' ? 'Explore. Understand. Implement.' : 'Page not found')

  useEffect(() => { document.title = pageTitle + ' | AlgoAtlas' }, [pageTitle])

  const searchTerm = query.trim().toLowerCase()
  const matches = searchTerm ? topics.filter(topic => (topic.title + ' ' + topic.description + ' ' + topic.group + ' ' + sections[topic.section].title).toLowerCase().includes(searchTerm)).slice(0, 8) : []

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (matches.length) {
      window.location.hash = topicPath(matches[0])
      setQuery('')
    }
  }

  function skipToContent(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    mainRef.current?.focus()
  }

  let content
  if (route === '/') content = <HomePage/>
  else if (currentSection) content = <CataloguePage section={currentSection}/>
  else if (currentTopic) {
    const Lesson = topicPages[currentTopic.id]
    content = Lesson ? <Lesson topic={currentTopic}/> : <TopicPage topic={currentTopic}>
      <div className="panel empty-state"><Icon name="code"/><h2>Lesson in development</h2><p>This topic is on the AlgoAtlas roadmap. Explanations, implementations, tests and visualisations will be added as the project grows.</p><a className="button secondary" href={'#/' + currentTopic.section}>Back to {sections[currentTopic.section].title.toLowerCase()} <Icon name="arrow"/></a></div>
    </TopicPage>
  } else if (utility) content = <UtilityPage route={utility}/>
  else content = <div className="panel empty-state"><h1>Page not found</h1><p>This route is not part of the atlas.</p><a className="button primary" href="#/">Back to home</a></div>

  return <div className="app-shell">
    <a className="skip-link" href="#main-content" onClick={skipToContent}>Skip to content</a>
    <header className="topbar">
      <div className="brand-area">
        <button className="icon-button menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="sidebar" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'}/></button>
        <a className="brand" href="#/" onClick={() => setMenuOpen(false)}><Icon name="logo"/><span>Algo<span className="brand-accent">Atlas</span></span></a>
      </div>
      <div className="header-content">
        <form className="search-form" role="search" onSubmit={submitSearch}>
          <div className="search-input"><Icon name="search"/><input aria-label="Search topics" type="search" placeholder="Search algorithms, structures, concepts..." value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event => { if (event.key === 'Escape') setQuery('') }}/>{query && <button type="button" className="icon-button search-clear" aria-label="Clear search" onClick={() => setQuery('')}><Icon name="close"/></button>}</div>
          {searchTerm && <div className="search-results" aria-label="Search results">
            <div className="panel-label">{matches.length ? 'Matching topics' : 'No matching topics'}</div>
            {matches.map(topic => <a key={topic.id} href={'#' + topicPath(topic)} onClick={() => { setQuery(''); setMenuOpen(false) }}><div><strong>{topic.title}</strong><span>{sections[topic.section].title} / {topic.group}</span></div><Icon name="arrow"/></a>)}
          </div>}
        </form>
        <a className="github-link" href="https://github.com/Joshua-Holloway/AlgoAtlas" target="_blank" rel="noreferrer">GitHub <Icon name="external"/></a>
      </div>
    </header>
    <aside id="sidebar" className={'sidebar' + (menuOpen ? ' is-open' : '')}>
      <nav aria-label="Main navigation">
        {navigation.map(group => <div className="nav-group" key={group.title}><p className="nav-label">{group.title}</p>
          {group.links.map(link => {
            const active = route === link.path || (link.path !== '/' && route.startsWith(link.path + '/'))
            return <a className={'nav-link' + (active ? ' active' : '')} key={link.path} href={'#' + link.path} aria-current={route === link.path ? 'page' : undefined} onClick={() => setMenuOpen(false)}><Icon name={link.icon}/><span>{link.label}</span></a>
          })}
        </div>)}
      </nav>
      <div className="sidebar-footer"><span className="signal-dot"/><div><strong>Atlas in development</strong><p>Built one topic at a time.</p></div></div>
    </aside>
    <main id="main-content" className="main-area" tabIndex={-1} ref={mainRef}>
      <div className="content-area">{content}</div>
      <footer className="site-footer"><span>AlgoAtlas / Explore. Understand. Implement.</span><a href="https://github.com/Joshua-Holloway/AlgoAtlas">View source <Icon name="external"/></a></footer>
    </main>
  </div>
}

export default App
