import { useEffect, useRef } from 'react'
import { GitHubCalendar } from 'react-github-calendar'

function Contributions() {
  const scrollRef = useRef(null)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    let done = false
    const stop = () => {
      done = true
      clearInterval(interval)
      el.removeEventListener('wheel', stop)
      el.removeEventListener('touchstart', stop)
      el.removeEventListener('pointerdown', stop)
    }
    let attempts = 0
    const interval = setInterval(() => {
      if (done) return
      const inner = el.querySelector('[class*="scroll-container"]')
      const target = inner || el
      if (target.scrollWidth > target.clientWidth) {
        target.scrollLeft = target.scrollWidth
        stop()
        return
      }
      if (++attempts > 50) stop()
    }, 100)
    el.addEventListener('wheel', stop, { passive: true })
    el.addEventListener('touchstart', stop, { passive: true })
    el.addEventListener('pointerdown', stop)
    return stop
  }, [])

  return (
    <section style={{ marginTop: '2rem', marginBottom: 0 }}>
      <h3>contributions:</h3>
      <div ref={scrollRef} className="no-scrollbar" style={{
        display: 'flex',
        justifyContent: 'flex-start',
        overflowX: 'auto',
        paddingTop: '0.5rem',
      }}>
        <GitHubCalendar
          username="VinceKLW"
          colorScheme="dark"
          blockSize={10}
          blockMargin={3}
          fontSize={12}
          theme={{
            dark: ['#1a1a1a', '#213421', '#375c2c', '#548a3a', '#7ab55c'],
          }}
          hideColorLegend
        />
      </div>
    </section>
  )
}

export default Contributions
