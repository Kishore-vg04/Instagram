import React from 'react'
import { Link } from 'react-router-dom'

function Login() {
  return (
    <div style={{ backgroundColor: "#000000ff", minHeight: "100vh" }} className="d-flex justify-content-center align-items-center login">
        <div className='d-flex flex-column'>
            <div className="card p-4 m-4" style={{ width: "400px",height:'430px', backgroundColor:'black', border:'1px solid white'}}>
                <div className="text-center mb-3">
                    <img
                    src="src/assets/instagram_text.jpg" 
                    alt="Instagram Logo" 
                    className="img-fluid" 
                    style={{ height: "70px", width:'300px', paddingLeft:'50px'}}
                    />
                </div>
                <form className='inputforma'>
                    <input 
                        type="text" 
                        className="form-control mb-2" 
                        placeholder="Phone number, username, or email" 
                        style={{backgroundColor:'black',opacity:'1',color:'white'}}
                    />
                    <input 
                        type="password" 
                        className="form-control mb-3" 
                        placeholder="Password" 
                         style={{backgroundColor:'black',opacity:'1',color:'white'}}
                    />
                    <button className="btn btn-primary w-100 mb-3"><Link to={`http://localhost:5173/home`}  style={{color:'white',textDecoration:'none'}}>Log In</Link></button>
                </form>
                <div className="d-flex align-items-center my-3">
                    <hr className="flex-grow-1" style={{color:'whitesmoke'}}/>
                    <span className="mx-2" style={{color:'whitesmoke'}}>OR</span>
                    <hr className="flex-grow-1" style={{color:'whitesmoke'}}/>
                </div>
                <div className="text-center">
                    <a href="#" className="text-primary fw-bold d-block mb-2">Log in with Facebook</a>
                    <a href="#" className="small text-secondary">Forgot password?</a>
                </div>
            </div>
            <div className='container m-4 text-center extra' style={{
               width:'400px', backgroundColor:'black', color:'white', border:'1px solid white'}}>
                <h6>Don't have an account? <span className='text-info '>Sign up</span></h6>
            </div>
            <div className='text-center'>
                <p>Get the app</p>
                <div className='d-flex justify-content-around'>
                    <img src="src/assets/play-store.png" alt=""  style={{border:'1px solid white', width:'130px', height:'40px',padding:'2px',borderRadius:'20px'}}/>
                    <img src="src/assets/app-store.png" alt=""  style={{border:'1px solid white', width:'130px', height:'40px',borderRadius:'20px'}} className='image-fluid'/>
                </div>

            </div>
        </div>
    </div>


  )
}

export default Login