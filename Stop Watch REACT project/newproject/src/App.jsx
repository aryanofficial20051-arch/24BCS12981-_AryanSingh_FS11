import { useState } from 'react'
import { useEffect } from 'react'

function App() {
  const [time, setTime] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    let interval
    if (running) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10)
      }, 10)
    } else {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [running])

  const hours = Math.floor(time / 3600000)
  const minutes = Math.floor((time % 3600000) / 60000)
  const seconds = Math.floor((time % 60000) / 1000)
  const milliseconds = time % 1000

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        background: '#20232a',
        color: 'white',
      }}
    >
      <h1 className="text-4xl font-bold text-violet-600"> Timer Stopwatch !</h1>
      <h1>React Stopwatch</h1>

      <h1 style={{ fontSize: '60px' }}>
        {String(hours).padStart(2, '0')} : {String(minutes).padStart(2, '0')} :{' '}
        {String(seconds).padStart(2, '0')} : {String(milliseconds).padStart(3, '0')}
      </h1>

      <div style={{ marginTop: '30px' }}>
        <button
          onClick={() => setRunning(true)}
          style={{ margin: '10px', padding: '10px 20px' }}
        >
          Start
        </button>

        <button
          onClick={() => setRunning(false)}
          style={{ margin: '10px', padding: '10px 20px' }}
        >
          Stop
        </button>

        <button
          onClick={() => {
            setRunning(false)
            setTime(0)
          }}
          style={{ margin: '10px', padding: '10px 20px' }}
        >
          Reset
        </button>
      </div>
    </div>
    
  )
}

export default App