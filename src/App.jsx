import React from 'react'
import Sidebar from './Sidebar'
import Feed from './Feed'
import Suggesstions from './Suggesstions'
import Login from './Login'
function App() {
  return (
    <div className='d-flex vh-100%' style={{ backgroundColor: 'black', color: 'white' }}>
      <Login/>
    </div>
  )
}

export default App