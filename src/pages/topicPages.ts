import type { ComponentType } from 'react'
import type { Topic } from '../content/topics'
import { LinearSearchPage } from './topics/LinearSearchPage'

export const topicPages: Partial<
    Record<string, ComponentType<{ topic: Topic }>>
> = {
    'linear-search': LinearSearchPage
}
