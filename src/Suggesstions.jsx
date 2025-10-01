import React, { useState,useEffect } from 'react'

function Suggesstions() {
  const [profile,setprofile] = useState(null);
  const [suggestions,setsuggestions] = useState([]);
  const [follow,setfollow] =useState('Follow');
      useEffect(()=>{
          fetch('http://localhost:3000/profile')
          .then((data)=> data.json())
          .then((data)=>{setprofile(data)})
          .catch((error)=>{console.log(error)})

          fetch('http://localhost:3000/suggestions')
          .then((data)=> data.json())
          .then((data)=>{setsuggestions(data)})
          .catch((error)=>{console.log(error)})
      },[]);
      function handleFollow(id) {
        setsuggestions(prev =>
        prev.map(s =>
        s.id === id ? { ...s, isFollowed: !s.isFollowed } : s
          )
      );
  }
  return (
    <div className='mainclass'>
      <div className='suggestions w-50 m-4'>
        {profile ?
      <div className='d-flex'>
        <img className='rounded-circle dp' src={profile.profilePic} alt="profilepic" />
        <h6 className='my-2'>{profile.username}</h6>
        <p className='ms-auto my-2 text-primary'><small>Switch</small></p>
      </div>
      :
      <p>Loading</p>}

      <div className='d-flex my-4'>
        <p>Suggested For You</p>
        <p className='ms-auto'><b>See all</b></p>
      </div>

      {suggestions.length > 0 ? (
      <div>
        {suggestions.map((suggestion)=>(
            <div  className='my-1' key={suggestion.id}>
                <div className='d-flex my-2'>
                    <img className='rounded-circle dp' src={suggestion.profilePic} alt="profilepic" />
                    <h5 className='my-2'>{suggestion.username}</h5>
                    <p className=' ms-auto my-1' style={{
    cursor: 'pointer',
    color: suggestion.isFollowed ? "grey" : "blue"   // gray for Unfollow, blue for Follow
  }} onClick={() => handleFollow(suggestion.id)}                  >
                    {suggestion.isFollowed ? 'Unfollow' : 'Follow'}
                  </p>
                </div>
            </div>
        ))}
      </div>
    ) : (
      <div>
        Loading
      </div>
    )}
      </div>
      <div className='chat'>
        <input type="text" placeholder='Chats' />
      </div>
    </div>
    
  )
}

export default Suggesstions