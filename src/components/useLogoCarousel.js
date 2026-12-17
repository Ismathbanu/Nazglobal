import { useEffect, useRef } from 'react'

export default function useLogoCarousel() {
  const sliderRef = useRef(null)
  const trackRef = useRef(null)

  function move(direction) {
    const track = trackRef.current
    const [first, second] = track.children
    const step = second.offsetLeft - first.offsetLeft
    const end = track.scrollWidth - track.clientWidth

    if (direction > 0 && track.scrollLeft >= end - 1) {
      track.scrollTo({ left: 0 })
    } else if (direction < 0 && track.scrollLeft <= 1) {
      track.scrollTo({ left: end })
    } else {
      track.scrollBy({ left: direction * step })
    }
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const slider = sliderRef.current
    let visible = false
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(slider)

    const timer = window.setInterval(() => {
      if (visible && !document.hidden && !slider.matches(':hover, :focus-within')) {
        move(1)
      }
    }, 3500)

    return () => {
      observer.disconnect()
      window.clearInterval(timer)
    }
  }, [])

  return { sliderRef, trackRef, move }
}
