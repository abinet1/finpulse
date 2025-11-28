import { useState, useEffect } from 'react'

function App() {
  const [apiStatus, setApiStatus] = useState<string>('checking...')

  useEffect(() => {
    fetch('http://localhost:8000/api/health/')
      .then((res) => res.json())
      .then((data) => setApiStatus(data.status))
      .catch(() => setApiStatus('offline'))
  }, [])

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      fontFamily: 'system-ui, sans-serif',
      backgroundColor: '#0f172a',
      color: '#e2e8f0'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>💰 FinPulse</h1>
      <p style={{ fontSize: '1.25rem', color: '#94a3b8' }}>
        Smart Expense Tracking from Bank Messages
      </p>
      <div style={{ 
        marginTop: '2rem', 
        padding: '1rem 2rem', 
        backgroundColor: '#1e293b',
        borderRadius: '0.5rem'
      }}>
        <p>
          API Status:{' '}
          <span style={{ 
            color: apiStatus === 'healthy' ? '#4ade80' : '#f87171',
            fontWeight: 'bold'
          }}>
            {apiStatus}
          </span>
        </p>
      </div>
    </div>
  )
}

export default App