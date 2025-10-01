import React, { useEffect, useState } from 'react';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState({}); // track likes per post

  function handleLike(postId) {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const isLiked = likedPosts[postId];
          return {
            ...post,
            likes: isLiked ? post.likes - 1 : post.likes + 1, // increment/decrement
          };
        }
        return post;
      })
    );

    setLikedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId], // toggle like state
    }));
  }

  useEffect(() => {
    fetch('http://localhost:3000/posts')
      .then((data) => data.json())
      .then((data) => setPosts(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <>
      <div className="d-flex justify-content-center">
        {posts.length > 0 ? (
          <div>
            {posts.map((post) => (
              <div className="my-3" key={post.id}>
                <div className="d-flex my-2">
                  <img className="rounded-circle dp" src={post.user.profilePic} alt="profilepic" />
                  <h5 className="my-2">{post.user.username}</h5>
                </div>
                <div className="image">
                  <img src={post.image} alt="" />
                </div>
                <div className="d-flex pt-2">
                  <div onClick={() => handleLike(post.id)} style={{ cursor: 'pointer' }}>
                    {likedPosts[post.id] ? (
                      <h4><i className="bi bi-heart-fill" style={{ color: 'red' }}></i></h4>
                    ) : (
                      <h4><i className="bi bi-heart"></i></h4>
                    )}
                  </div>
                  <h4><i className="bi bi-chat"></i></h4>
                  <h4><i className="bi bi-send"></i></h4>
                </div>
                <div>
                  <b>{post.likes} Likes</b>
                </div>
                <p>{post.caption}</p>
              </div>
            ))}
          </div>
        ) : (
          <div>Loading Posts.....</div>
        )}
      </div>
    </>
  );
}

export default Posts;
