import React from 'react'
import MouseTracker from './components/MouseTracker'

const App = () => {
  return (
    <div style={{textAlign:"center",padding:"15px",margin:"auto 75px"}}>
      <h1>Mouse Position Tracker</h1>
      <MouseTracker />
    </div>
    
  )
}

export default App