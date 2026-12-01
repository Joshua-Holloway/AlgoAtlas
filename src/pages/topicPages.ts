import type { ComponentType } from 'react'
import type { Topic } from '../content/topics'

// Register your own finished lesson components here.
// Keys must match an id in content/topics.ts.
// The empty registry is intentional: the learner will implement the lessons.
export const topicPages: Partial<Record<string, ComponentType<{ topic: Topic }>>> = {}
