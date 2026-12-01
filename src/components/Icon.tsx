import type { SVGProps } from 'react'

const paths = {
  logo: <><path d="M12 3 3 19h18L12 3Zm0 0v11M3 19l9-5 9 5"/><circle cx="12" cy="3" r="1.6" fill="var(--icon-node, var(--surface))"/><circle cx="3" cy="19" r="1.6" fill="var(--icon-node, var(--surface))"/><circle cx="21" cy="19" r="1.6" fill="var(--icon-node, var(--surface))"/><circle cx="12" cy="14" r="1.6" fill="var(--icon-node, var(--surface))"/></>,
  home: <><path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/></>,
  book: <><path d="M12 5C9 3 6 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Z"/><path d="M12 5v15"/></>,
  layers: <><path d="m12 3 10 6-10 6L2 9z"/><path d="m2 13 10 6 10-6M2 17l10 6 10-6"/></>,
  graph: <><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><path d="m7 5 10 0M6 7l5 10m7-10-5 10"/></>,
  roadmap: <><path d="M5 3v18M5 6h11M5 12h11M5 18h11"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></>,
  compare: <><path d="M8 4v16M16 4v16M3 9h5m8 6h5M5 7l3 2-3 2m14 2-3 2 3 2"/></>,
  flask: <><path d="M9 3h6m-5 0v8l-6 9h16l-6-9V3M7 16h10"/></>,
  chart: <><path d="M3 3v18h18M7 16l4-5 4 2 6-8"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  external: <><path d="M13 5h6v6m0-6-9 9"/><path d="M10 5H5v14h14v-5"/></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  chevron: <path d="m9 5 7 7-7 7"/>,
  code: <><path d="m8 5-6 7 6 7m8-14 6 7-6 7M14 4l-4 16"/></>,
} satisfies Record<string, React.ReactNode>

export type IconName = keyof typeof paths

export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    {paths[name]}
  </svg>
}
