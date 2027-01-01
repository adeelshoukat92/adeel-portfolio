import { useRef, useState } from 'react'

/** Tracks which slide of a horizontal scroll-snap list is at the start. */
export default function useCarousel(count) {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)

  const slideStep = () => {
    const [first, second] = trackRef.current.children
    return second.offsetLeft - first.offsetLeft
  }

  const onScroll = () => {
    const index = Math.round(trackRef.current.scrollLeft / slideStep())
    setActive(Math.min(count - 1, Math.max(0, index)))
  }

  const goTo = (index) => trackRef.current.scrollTo({ left: index * slideStep() })

  return { trackRef, active, onScroll, goTo }
}
