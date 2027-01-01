import { useState } from 'react'

/** Steps through job stages, with arrow, Home and End keys for the tab list. */
export default function useJobStage(stages) {
  const [index, setIndex] = useState(0)
  const lastIndex = stages.length - 1

  const onKeyDown = (event) => {
    const next = {
      ArrowRight: Math.min(lastIndex, index + 1),
      ArrowLeft: Math.max(0, index - 1),
      Home: 0,
      End: lastIndex,
    }[event.key]
    if (next === undefined) return

    event.preventDefault()
    setIndex(next)
    event.currentTarget.children[next].focus()
  }

  return { index, stage: stages[index], isLast: index === lastIndex, setIndex, onKeyDown }
}
