import { useState } from 'react'
import type { FormEvent } from 'react'
import { linearSearch } from '../../algorithms/searching/linearSearch'
import './LinearSearchVisualiser.css'

interface SearchRun {
  array: number[]
  target: number
  comparisons: number[]
  result: number
}

function createSearchRun(array: number[], target: number): SearchRun {
  const comparisons: number[] = []

  const result = linearSearch(array, target, (index) => {
    comparisons.push(index)
  })

  return { array, target, comparisons, result }
}

export function LinearSearchVisualiser() {
  const [arrayInput, setArrayInput] = useState('14, 7, 23, 9, 31, 5')
  const [targetInput, setTargetInput] = useState('23')

  const [run, setRun] = useState(() =>
    createSearchRun([14, 7, 23, 9, 31, 5], 23)
  )

  const [step, setStep] = useState(0)
  const [error, setError] = useState('')

  const complete = step === run.comparisons.length
  const currentIndex = run.comparisons[step - 1]

  function loadInput(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const tokens = arrayInput.trim() === ''
      ? []
      : arrayInput.split(',').map(value => value.trim())

    const array = tokens.map(Number)
    const target = Number(targetInput)

    if (
      tokens.some(value => value === '') ||
      array.some(value => !Number.isFinite(value)) ||
      targetInput.trim() === '' ||
      !Number.isFinite(target) ||
      array.length > 20
    ) {
      setError('Enter up to 20 valid numbers and a numerical target.')
      return
    }

    setRun(createSearchRun(array, target))
    setStep(0)
    setError('')
  }

  let message = 'Ready to begin the search.'

  if (complete) {
    message = run.result === -1
      ? 'Target not found. Return -1.'
      : `Target found at index ${run.result}. Return ${run.result}.`
  } else if (step > 0) {
    message = `${run.array[currentIndex]} does not equal ${run.target}.`
  }

  return (
    <div className="ls-visualiser">
      <form className="ls-form" onSubmit={loadInput}>
        <label className="ls-field">
          Input array
          <input
            value={arrayInput}
            onChange={event => setArrayInput(event.target.value)}
            placeholder="4, 8, 12, 16"
          />
        </label>

        <label className="ls-field">
          Target
          <input
            value={targetInput}
            onChange={event => setTargetInput(event.target.value)}
          />
        </label>

        <button className="button primary" type="submit">
          Load input
        </button>
      </form>

      {error && <p className="ls-error" role="alert">{error}</p>}

      <div className="ls-array">
        {run.array.length === 0 && <p>Empty array</p>}

        {run.array.map((value, index) => {
          let status = 'waiting'

          if (complete && index === run.result) {
            status = 'found'
          } else if (!complete && step > 0 && index === currentIndex) {
            status = 'current'
          } else if (index < step) {
            status = 'checked'
          }

          return (
            <div
              className={`ls-cell ls-${status}`}
              key={index}
            >
              <span className="ls-value">{value}</span>
              <span className="ls-index">Index {index}</span>
              <span className="ls-cell-status">{status}</span>
            </div>
          )
        })}
      </div>

      <div className="ls-controls">
        <button
          className="button secondary"
          onClick={() => setStep(0)}
        >
          Reset
        </button>

        <button
          className="button secondary"
          disabled={step === 0}
          onClick={() => setStep(previous => previous - 1)}
        >
          Back
        </button>

        <button
          className="button primary"
          disabled={complete}
          onClick={() => setStep(previous => previous + 1)}
        >
          Next step
        </button>
      </div>

      <div className="ls-metrics">
        <div className="ls-metric">
          <span>Target</span>
          <strong>{run.target}</strong>
        </div>

        <div className="ls-metric">
          <span>Comparisons</span>
          <strong>{step}</strong>
        </div>

        <div className="ls-metric">
          <span>Return value</span>
          <strong>{complete ? run.result : '—'}</strong>
        </div>
      </div>

      <p className="ls-message" role="status">
        {message}
      </p>
    </div>
  )
}