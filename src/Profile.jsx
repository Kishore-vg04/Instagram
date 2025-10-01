import React, { useEffect, useState } from 'react'
import './index.css'
import Sidebar from './Sidebar'
function Profile() {
    const [profile,setprofile] = useState(null);
    useEffect(()=>{
              fetch('http://localhost:3000/profile')
              .then((data)=> data.json())
              .then((data)=>{setprofile(data)})
              .catch((error)=>{console.log(error)})
          },[]);
    const [follow,setfollow] =useState('Follow');
    function handleFollow(){
        if(follow==='Follow'){
            setfollow('UnFollow');
            let chancol=document.getElementById('followbtn').style.backgroundColor
        }else{
            setfollow('Follow');
        }
    }

  return (
    <div style={{backgroundColor:'black',color:'white'}} className='vh-100'>
        <Sidebar/>
        <div className='d-flex justify-content-center profile gap-5' style={{width:'70%',alignItems:'center',margin:'auto'}}>
            <div style={{padding:'50px'}}>
                {profile ? 
                    <div className='d-flex'>
                        <img className='rounded-circle' src={profile.profilePic} alt="profilepic"/>
                    </div> : 
                        <p>Loading...</p>
                }
            </div>
            
            {profile ?
            <div style={{color:'whitesmoke',marginTop:'50px'}}>
                <h4>{profile.username}</h4>
                <h5>{profile.username}</h5>
                <br />
                <h6>About</h6>
                <div className='d-flex gap-5'>
                    <p>x posts</p>
                    <p>xx followers</p>
                    <p>xx following</p>
                </div>
            </div> : <p>Loading</p>}
        </div>
        <div className='d-flex justify-content-center gap-5 ml-4'>
            <button className='btn m-1 btnbtnbtn'><b>Edit Profile</b></button>
            <button className='btn btnbtnbtn m-1'><b>View Archive</b></button>
        </div>
        <div className='d-flex justify-content-start mt-5  highlight' style={{width:'50%',alignItems:'center',margin:'auto',gap:'30px',paddingLeft:'40px'}}>
            <div><img src="src/assets/images (1).jpg" alt="" className='rounded-circle'/><p><small>XXXXXXX</small></p></div>
            <div><img src="src/assets/images (2).jpg" alt="" className='rounded-circle'/><p><small>YYYYYYY</small></p></div>
            <div><img src="src/assets/images.jpg" alt="" className='rounded-circle'/><p><small>ZZZZZZ</small></p></div>
        </div>
        <div className='content' style={{width:'50%',alignItems:'center',margin:'auto',gap:'30px'}}>
            <h2><i class="bi bi-grid-3x3"></i></h2>
            <h2><i class="bi bi-play-btn"></i></h2>
            <h2><i class="bi bi-person-square"></i></h2>
        </div>
        <hr style={{width:'50%',margin:'auto',marignTop:'20px'}}/>

    </div>
  )
}

export default Profile