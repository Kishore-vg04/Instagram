import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom';
function Stories() {  
  const navigate=useNavigate();
  const [stories,setstories] = useState([]);
  let tot=0;
  useEffect(()=>{
    fetch('http://localhost:3000/story')
    .then((data)=>data.json())
    .then((data)=>{setstories(data)})
    .catch(err=>console.log(err))
  },[]);
  return (
    <div className='story d-flex'>
      <div className='d-none'>{tot = stories.length}</div>
      {stories.length > 0 ? (
        stories.map((story)=>(
          <div key={story.id} className='mx-2' onClick={()=>{navigate(`/story/${story.id}/${tot}`)}}>
            <div className='gradient-border'>
              <img src={story.user.profilePic} className='story-dp rounded-circle' alt="dp"/>
            </div>
            <p className='text-truncate' style={{width:'50px'}}>{story.user.username}</p>
          </div>
        ))
       ) : (
        <p>Loading...</p>
      )}
    </div>
  )
}

export default Stories