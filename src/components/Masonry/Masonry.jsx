import React from 'react'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'

import './Masonry.css'

const useMedia = (queries, values, defaultValue) => {
  const get = () => values[queries.findIndex(query => window.matchMedia(query).matches)] ?? defaultValue

  const [value, setValue] = useState(get)

  useEffect(() => {
    const handler = () => setValue(get)
    queries.forEach(query => window.matchMedia(query).addEventListener('change', handler))

    return () => {
      queries.forEach(query => window.matchMedia(query).removeEventListener('change', handler))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queries])

  return value
}

const useMeasure = () => {
  const ref = useRef(null)
  const [size, setSize] = useState({ width: 0, height: 0 })

  useLayoutEffect(() => {
    if (!ref.current) return undefined

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setSize({ width, height })
    })

    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [])

  return [ref, size]
}

const preloadImages = async urls => {
  await Promise.all(
    urls.map(
      src =>
        new Promise(resolve => {
          const image = new Image()
          image.src = src
          image.onload = image.onerror = () => resolve()
        })
    )
  )
}

const Masonry = ({
  items,
  ease = 'power3.out',
  duration = 0.6,
  stagger = 0.05,
  animateFrom = 'bottom',
  scaleOnHover = true,
  hoverScale = 0.95,
  blurToFocus = true,
  colorShiftOnHover = false,
  preloadDelayMs = 0
}) => {
  const columns = useMedia(
    ['(min-width:1500px)', '(min-width:1000px)', '(min-width:600px)', '(min-width:400px)'],
    [5, 4, 3, 2],
    1
  )

  const [containerRef, { width }] = useMeasure()
  const [imagesReady, setImagesReady] = useState(false)
  const hasMounted = useRef(false)

  const getInitialPosition = item => {
    const containerRect = containerRef.current?.getBoundingClientRect()

    if (!containerRect) {
      return { x: item.x, y: item.y }
    }

    let direction = animateFrom

    if (animateFrom === 'random') {
      const directions = ['top', 'bottom', 'left', 'right']
      direction = directions[Math.floor(Math.random() * directions.length)]
    }

    switch (direction) {
      case 'top':
        return { x: item.x, y: -200 }
      case 'bottom':
        return { x: item.x, y: window.innerHeight + 200 }
      case 'left':
        return { x: -200, y: item.y }
      case 'right':
        return { x: window.innerWidth + 200, y: item.y }
      case 'center':
        return {
          x: containerRect.width / 2 - item.w / 2,
          y: containerRect.height / 2 - item.h / 2
        }
      default:
        return { x: item.x, y: item.y + 100 }
    }
  }

  useEffect(() => {
    let cancelled = false
    let timeoutId = null
    let idleId = null

    const startPreload = () => {
      preloadImages(items.map(item => item.img)).then(() => {
        if (!cancelled) {
          setImagesReady(true)
        }
      })
    }

    if (preloadDelayMs > 0) {
      timeoutId = window.setTimeout(startPreload, preloadDelayMs)
    } else if (window.requestIdleCallback) {
      idleId = window.requestIdleCallback(startPreload, { timeout: 1200 })
    } else {
      timeoutId = window.setTimeout(startPreload, 180)
    }

    return () => {
      cancelled = true

      if (timeoutId != null) {
        window.clearTimeout(timeoutId)
      }

      if (idleId != null && window.cancelIdleCallback) {
        window.cancelIdleCallback(idleId)
      }
    }
  }, [items, preloadDelayMs])

  const grid = useMemo(() => {
    if (!width) return []

    const columnHeights = new Array(columns).fill(0)
    const columnWidth = width / columns

    return items.map(child => {
      const column = columnHeights.indexOf(Math.min(...columnHeights))
      const x = columnWidth * column
      const height = child.height / 2
      const y = columnHeights[column]

      columnHeights[column] += height

      return { ...child, x, y, w: columnWidth, h: height }
    })
  }, [columns, items, width])

  useLayoutEffect(() => {
    if (!imagesReady) return

    grid.forEach((item, index) => {
      const selector = `[data-key="${item.id}"]`
      const animationProps = {
        x: item.x,
        y: item.y,
        width: item.w,
        height: item.h
      }

      if (!hasMounted.current) {
        const initialPos = getInitialPosition(item)

        gsap.fromTo(
          selector,
          {
            opacity: 0,
            x: initialPos.x,
            y: initialPos.y,
            width: item.w,
            height: item.h,
            ...(blurToFocus ? { filter: 'blur(10px)' } : {})
          },
          {
            opacity: 1,
            ...animationProps,
            ...(blurToFocus ? { filter: 'blur(0px)' } : {}),
            duration: 0.8,
            ease: 'power3.out',
            delay: index * stagger
          }
        )
      } else {
        gsap.to(selector, {
          ...animationProps,
          duration,
          ease,
          overwrite: 'auto'
        })
      }
    })

    hasMounted.current = true
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grid, imagesReady, stagger, animateFrom, blurToFocus, duration, ease])

  const handleMouseEnter = (event, item) => {
    const selector = `[data-key="${item.id}"]`

    if (scaleOnHover) {
      gsap.to(selector, {
        scale: hoverScale,
        duration: 0.3,
        ease: 'power2.out'
      })
    }

    if (colorShiftOnHover) {
      const overlay = event.currentTarget.querySelector('.color-overlay')

      if (overlay) {
        gsap.to(overlay, {
          opacity: 0.3,
          duration: 0.3
        })
      }
    }
  }

  const handleMouseLeave = (event, item) => {
    const selector = `[data-key="${item.id}"]`

    if (scaleOnHover) {
      gsap.to(selector, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      })
    }

    if (colorShiftOnHover) {
      const overlay = event.currentTarget.querySelector('.color-overlay')

      if (overlay) {
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.3
        })
      }
    }
  }

  return (
    <div ref={containerRef} className="list">
      {grid.map(item => (
        <div
          key={item.id}
          data-key={item.id}
          className="item-wrapper"
          onClick={() => {
            if (item.url && item.url !== '#') {
              window.open(item.url, '_blank', 'noopener,noreferrer')
            }
          }}
          onMouseEnter={event => handleMouseEnter(event, item)}
          onMouseLeave={event => handleMouseLeave(event, item)}
        >
          <div className="item-img" style={{ backgroundImage: `url(${item.img})` }}>
            {colorShiftOnHover ? <div className="color-overlay" aria-hidden="true" /> : null}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Masonry