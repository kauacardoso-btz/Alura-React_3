import { useLayoutEffect, useRef, useState } from 'react'
import { Tag } from './Tag'

export const TagList = ({ tags }) => {
  const containerRef = useRef(null)
  const measurementRef = useRef(null)
  const [needsWrap, setNeedsWrap] = useState(false)

  useLayoutEffect(() => {
    const container = containerRef.current
    const measurement = measurementRef.current
    const updateLayout = () => {
      setNeedsWrap(measurement.getBoundingClientRect().width > container.clientWidth)
    }

    // Measure the natural row independently of the current layout to avoid
    // switching back and forth when the visible tags wrap.
    const observer = new ResizeObserver(updateLayout)
    observer.observe(container)
    observer.observe(measurement)
    updateLayout()

    return () => observer.disconnect()
  }, [tags])

  return (
    <div ref={containerRef} className="relative min-w-0 w-full mx-1">
      <div aria-hidden="true" className="pointer-events-none invisible absolute inset-x-0 top-0 h-0 overflow-hidden">
        <div ref={measurementRef} className="flex w-max gap-2">
          {tags.map(text => <Tag key={text} text={text} className="shrink-0" />)}
        </div>
      </div>

      <div className={`flex gap-2 ${needsWrap ? 'mx-auto max-w-64 flex-wrap justify-center' : 'justify-start'}`}>
        {tags.map(text => (
          <Tag
            key={text}
            text={text}
            className={needsWrap ? 'basis-[calc(50%-0.25rem)]' : 'shrink-0'}
          />
        ))}
      </div>
    </div>
  )
}
