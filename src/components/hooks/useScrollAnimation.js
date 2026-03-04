import { useEffect, useRef } from 'react'

const useScrollAnimation = (options = {}) => {
  const elementRef = useRef(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const defaultOptions = {
      threshold: 0.1,
      root: null,
      rootMargin: '0px',
      ...options
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
          // Optional: unobserve after animation
          // observer.unobserve(entry.target)
        }
      })
    }, defaultOptions)

    observer.observe(element)

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [options])

  return elementRef
}

export default useScrollAnimation