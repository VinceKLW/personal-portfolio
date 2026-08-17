import { GitHubCalendar } from 'react-github-calendar'

function Contributions() {
  return (
    <section style={{ marginTop: '2rem' }}>
      <h3>contributions:</h3>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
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
            dark: ['#1a1a1a', '#3f3f46', '#71717a', '#a1a1aa', '#fafafa'],
          }}
          hideColorLegend
          hideMonthLabels={false}
        />
      </div>
    </section>
  )
}

export default Contributions
