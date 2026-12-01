import { TopicPage } from '../../components/TopicPage'
import type { LessonSection } from '../../components/TopicPage'
import type { Topic } from '../../content/topics'
import { LinearSearchVisualiser } from '../../visualisations/searching/LinearSearchVisualiser'
import sourceCode from '../../algorithms/searching/linearSearch.ts?raw'

export function LinearSearchPage({ topic }: { topic: Topic }) {
  const lessonSections: LessonSection[] = [
    {
      id: 'how-it-works',
      title: 'How does linear search work?',
      content: (
        <>
          <p>
            Linear search examines the elements of a collection
            sequentially until it finds the target.
          </p>

          <ol>
            <li>Begin at the first element of the array.</li>
            <li>Compare the current element with the target.</li>
            <li>If they match, return the current index.</li>
            <li>Otherwise, continue to the next element.</li>
            <li>If no matching element exists, return -1.</li>
          </ol>

          <p>
            Unlike binary search, linear search does not require
            the array to be sorted.
          </p>
        </>
      ),
    },
    {
      id: 'implementation',
      title: 'TypeScript implementation',
      content: (
        <>
          <p>
            This implementation returns the index of the first
            matching element without modifying the original array.
          </p>

          <pre>
            <code>{sourceCode}</code>
          </pre>

          <p>
            The optional callback records comparisons for the
            interactive visualisation.
          </p>
        </>
      ),
    },
    {
      id: 'complexity',
      title: 'Time and space complexity',
      content: (
        <>
          <div className="ls-metrics">
            <div className="ls-metric">
              <span>Best case</span>
              <strong>O(1)</strong>
            </div>

            <div className="ls-metric">
              <span>Average case</span>
              <strong>O(n)</strong>
            </div>

            <div className="ls-metric">
              <span>Worst case</span>
              <strong>O(n)</strong>
            </div>

            <div className="ls-metric">
              <span>Auxiliary space</span>
              <strong>O(1)</strong>
            </div>
          </div>

          <p>
            The best case occurs when the first element matches
            the target. The worst case occurs when the target is
            absent or first appears at the final index.
          </p>

          <p>
            For uniformly distributed successful searches, the
            expected number of comparisons is (n + 1) / 2.
          </p>

          <p>
            The ordinary algorithm requires constant additional
            working memory. Recording the execution trace for
            visualisation can require O(n) additional space.
          </p>
        </>
      ),
    },
    {
      id: 'edge-cases',
      title: 'Edge cases',
      content: (
        <ul>
          <li>An empty array returns -1.</li>
          <li>An absent target returns -1.</li>
          <li>Duplicate values return the first matching index.</li>
          <li>Negative numbers can be searched normally.</li>
          <li>The array does not need to be sorted.</li>
        </ul>
      ),
    },
    {
      id: 'applications',
      title: 'When should you use linear search?',
      content: (
        <>
          <p>
            Linear search is suitable for small or unsorted
            collections, particularly when only a single search
            is required.
          </p>

          <p>
            It can also be applied to linked lists because it
            does not require random access to elements.
          </p>

          <p>
            For repeated searches over large collections, other
            approaches, such as binary search on sorted arrays
            or hash-based lookup, may be more efficient.
          </p>
        </>
      ),
    },
  ]

  return (
    <TopicPage
      topic={topic}
      visualisation={<LinearSearchVisualiser />}
      lessonSections={lessonSections}
    >
      <section className="panel prose">
        <h2>Introduction</h2>

        <p>
          Linear search is a searching algorithm that examines
          each element in a collection in turn until a matching
          value is found.
        </p>

        <p>
          Use the interactive visualisation below to explore how
          the algorithm behaves with different arrays and targets.
        </p>
      </section>
    </TopicPage>
  )
}