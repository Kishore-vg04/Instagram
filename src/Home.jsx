import React from 'react'
import Sidebar from './Sidebar'
import Feed from './Feed'
import Suggesstions from './Suggesstions'
function Home() {
  return (
    <div className='d-flex vh-100%' style={{ backgroundColor: 'black', color: 'white' }}>
      <div className='w-20'><Sidebar/></div>
      <div className='w-50 '><Feed/></div>
      <div className='w-30'><Suggesstions/></div>
    </div>
  )
}

export default Home