import React from 'react'
import { Link } from 'react-router-dom'

function Sidebar() {
  return (
    <div className='m-3 fw position-fixed' style={{color:'white'}}>
        <div className='d-flex flex-column gap-4'>
            <img className='logo-text' src='src\assets\instagram_text.jpg' alt="" />
            <div><i className="bi bi-house-door-fill"></i><Link style={{textDecoration:'none',color:'white'}} to={"/home"}>Home</Link></div>
            <div><i className="bi bi-search"></i>Search</div>
            <div><i className="bi bi-compass"></i>Explore</div>
            <div><i className="bi bi-camera-reels"></i>Reels</div>
            <div><i className="bi bi-chat-dots"></i><Link style={{textDecoration:'none',color:'white'}} to={"/message"}>Messages</Link></div>
            <div><i className="bi bi-chat-square-heart-fill"></i>Notifications</div>
            <div><i className="bi bi-plus-square"></i>Create</div>
            <div><i className="bi bi-person-circle"></i><Link style={{textDecoration:'none',color:'white'}} to={"/Profile"}>Profile</Link></div>
        </div>
        <div className='d-flex flex-column gap-4 position-fixed bottom-0 mb-4'>
            <div><i className="bi bi-threads"></i>Threads</div>
            <div><i className="bi bi-list"></i>More</div>
        </div>
    </div>
  )
}

export default Sidebar