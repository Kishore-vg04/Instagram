import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
Link

function Message() {
  const [profile, setprofile] = useState(null);
  const [suggestions, setsuggestion] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/profile')
      .then((data) => data.json())
      .then((data) => setprofile(data))
      .catch((error) => console.log(error));

    fetch('http://localhost:3000/suggestions')
      .then((data) => data.json())
      .then((data) => setsuggestion(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="vh-100 d-flex" style={{ backgroundColor: 'black', color: 'white' }}>
      
      {/* --- Sidebar --- */}
      <div
        className="d-flex flex-column justify-content-center align-items-center"
        style={{ borderRight: '1px solid grey', width: '5%', gap: '20px'}}
      >
        <i className="bi bi-instagram fs-4 pb-5"></i>
        <Link to='/home' ><i className="bi bi-house-door-fill fs-4" style={{color:'white'}}></i></Link>
        <i className="bi bi-search fs-4"></i>
        <i className="bi bi-compass fs-4"></i>
        <i className="bi bi-camera-reels fs-4"></i>
        <Link to='/message'><i className="bi bi-chat-dots fs-4" style={{color:'white'}}></i></Link>
        <i className="bi bi-chat-square-heart-fill fs-4"></i>
        <i className="bi bi-plus-square fs-4"></i>
        <Link to='/profile'><i className="bi bi-person-circle fs-4" style={{color:'white'}}></i></Link>
        <i className="bi bi-threads fs-4 pt-5"></i>
        <i className="bi bi-list fs-4"></i>
      </div>

      {/* --- Chat List Panel --- */}
      <div
        className="d-flex flex-column"
        style={{ borderRight: '1px solid grey', width: '26%', height: '100vh' }}
      >
        {/* Profile Header */}
        <div style={{ padding: '30px' }}>
          <div className="d-flex justify-content-between">
            <div>
              <h4 className="d-inline">{profile?.username}</h4>
              <i className="bi bi-arrow-down-short"></i>
            </div>
            <i className="bi bi-chat-left-dots-fill fs-5"></i>
          </div>
        </div>

        {/* Search Box */}
        <input type="text" placeholder="Search" className="inputmess ms-5" />

        {/* Notes Section */}
        <div className="px-3 pt-2">
          <p>Notes</p>
        </div>

        {/* Notes Horizontal Scroll */}
        <div
          className="d-flex flex-row"
          style={{
            gap: '20px',
            overflowX: 'auto',
            padding: '20px',
            scrollbarWidth: 'none',
          }}
        >
          {suggestions.map((suggestion) => (
            <div key={suggestion.id} className="d-flex flex-column align-items-center">
              <img
                src={suggestion.profilePic}
                alt="profile"
                className="rounded-circle"
                style={{ width: '70px', height: '70px', objectFit: 'cover' }}
              />
              <small className="text-truncate" style={{ maxWidth: '70px' }}>
                {suggestion.username}
              </small>
            </div>
          ))}
        </div>

        {/* Messages List */}
        <div className="flex-grow-1 overflow-auto">
          <div className="d-flex flex-row justify-content-between">
            <h5 className="p-2">Messages</h5>
            <h5 className="p-2" style={{ color: 'grey' }}>
              Request
            </h5>
          </div>
          {suggestions.map((suggestion) => (
            <div key={suggestion.id} className="d-flex align-items-center px-3 mb-3">
              <img
                src={suggestion.profilePic}
                alt=""
                className="rounded-circle me-3"
                style={{ width: '70px', height: '70px', objectFit: 'cover' }}
              />
              <div>
                <p className="mb-0 fw-bold text-truncate" style={{ maxWidth: '150px' }}>
                  {suggestion.username}
                </p>
                <small className="text-muted">Last message preview…</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- Chat Window --- */}
      <div
  className="d-flex flex-column justify-content-center align-items-center flex-grow-1"
  style={{ width: '65%', height: '100vh', backgroundColor: '#121212' }}
>
  <i className="bi bi-envelope-open fs-1 mb-3"></i>
  <p className="mb-3">Send private photos and messages to a friend or group.</p>
  <h3 className="btn btn-primary">Send Messages</h3>
</div>

    </div>
  );
}

export default Message;
