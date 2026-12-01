export type Section = 'foundations' | 'data-structures' | 'algorithms'
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced'

export interface Topic {
  id: string
  title: string
  section: Section
  group: string
  description: string
  difficulty: Difficulty
}

export const sections: Record<Section, { title: string; description: string; eyebrow: string }> = {
  foundations: {
    title: 'Foundations',
    description: 'Build the mental models behind efficient, correct software.',
    eyebrow: '01 / The fundamentals',
  },
  'data-structures': {
    title: 'Data structures',
    description: 'Explore the ways information can be organised, accessed and modified.',
    eyebrow: '02 / Organising data',
  },
  algorithms: {
    title: 'Algorithms',
    description: 'Understand problem-solving techniques, their behaviour and trade-offs.',
    eyebrow: '03 / Solving problems',
  },
}

export const sectionIds: Section[] = ['foundations', 'data-structures', 'algorithms']

// The catalogue is a roadmap, not a claim that these lessons are complete.
// A topic becomes available only when its page is registered in pages/topicPages.ts.
export const topics: Topic[] = [
  { id: 'complexity', title: 'Time & space complexity', section: 'foundations', group: 'Analysis', description: 'Reason about how resource requirements grow with input size.', difficulty: 'Beginner' },
  { id: 'recursion', title: 'Recursion', section: 'foundations', group: 'Programming concepts', description: 'Understand self-referential functions and the call stack.', difficulty: 'Beginner' },
  { id: 'memory', title: 'Memory & references', section: 'foundations', group: 'Programming concepts', description: 'Explore memory, references, mutability and allocation.', difficulty: 'Beginner' },
  { id: 'invariants', title: 'Loop invariants', section: 'foundations', group: 'Correctness', description: 'Reason about the correctness of iterative algorithms.', difficulty: 'Intermediate' },
  { id: 'arrays', title: 'Arrays', section: 'data-structures', group: 'Linear', description: 'Indexed collections and their fundamental operations.', difficulty: 'Beginner' },
  { id: 'linked-lists', title: 'Linked lists', section: 'data-structures', group: 'Linear', description: 'Collections connected through node references.', difficulty: 'Beginner' },
  { id: 'stacks', title: 'Stacks', section: 'data-structures', group: 'Linear', description: 'Last-in, first-out collections.', difficulty: 'Beginner' },
  { id: 'queues', title: 'Queues', section: 'data-structures', group: 'Linear', description: 'First-in, first-out collections and their applications.', difficulty: 'Beginner' },
  { id: 'hash-tables', title: 'Hash tables', section: 'data-structures', group: 'Hash-based', description: 'Map keys to values through hashing.', difficulty: 'Intermediate' },
  { id: 'binary-trees', title: 'Binary trees', section: 'data-structures', group: 'Trees & heaps', description: 'Hierarchical data organised into nodes and branches.', difficulty: 'Intermediate' },
  { id: 'heaps', title: 'Heaps', section: 'data-structures', group: 'Trees & heaps', description: 'Maintain priority through an ordered tree representation.', difficulty: 'Intermediate' },
  { id: 'graphs', title: 'Graphs', section: 'data-structures', group: 'Graphs', description: 'Represent relationships through vertices and edges.', difficulty: 'Intermediate' },
  { id: 'linear-search', title: 'Linear search', section: 'algorithms', group: 'Searching', description: 'Locate a target by examining elements sequentially.', difficulty: 'Beginner' },
  { id: 'binary-search', title: 'Binary search', section: 'algorithms', group: 'Searching', description: 'Reduce a sorted search space with each comparison.', difficulty: 'Beginner' },
  { id: 'insertion-sort', title: 'Insertion sort', section: 'algorithms', group: 'Sorting', description: 'Build a sorted collection one element at a time.', difficulty: 'Beginner' },
  { id: 'selection-sort', title: 'Selection sort', section: 'algorithms', group: 'Sorting', description: 'Select successive minimum elements.', difficulty: 'Beginner' },
  { id: 'bubble-sort', title: 'Bubble sort', section: 'algorithms', group: 'Sorting', description: 'Reorder values using adjacent comparisons.', difficulty: 'Beginner' },
  { id: 'merge-sort', title: 'Merge sort', section: 'algorithms', group: 'Sorting', description: 'Divide a collection and merge sorted results.', difficulty: 'Intermediate' },
  { id: 'quick-sort', title: 'Quick sort', section: 'algorithms', group: 'Sorting', description: 'Partition a collection around a pivot.', difficulty: 'Intermediate' },
  { id: 'breadth-first-search', title: 'Breadth-first search', section: 'algorithms', group: 'Graph algorithms', description: 'Explore a graph layer by layer.', difficulty: 'Intermediate' },
  { id: 'depth-first-search', title: 'Depth-first search', section: 'algorithms', group: 'Graph algorithms', description: 'Explore paths before backtracking.', difficulty: 'Intermediate' },
  { id: 'dijkstra', title: 'Dijkstra’s algorithm', section: 'algorithms', group: 'Graph algorithms', description: 'Find shortest paths with non-negative edge weights.', difficulty: 'Advanced' },
  { id: 'dynamic-programming', title: 'Dynamic programming', section: 'algorithms', group: 'Design techniques', description: 'Reuse solutions to overlapping subproblems.', difficulty: 'Advanced' },
  { id: 'backtracking', title: 'Backtracking', section: 'algorithms', group: 'Design techniques', description: 'Explore choices and abandon invalid partial solutions.', difficulty: 'Intermediate' },
]

export const topicPath = (topic: Topic) => '/' + topic.section + '/' + topic.id
