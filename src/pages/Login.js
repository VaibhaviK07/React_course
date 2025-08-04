import React from 'react'
import '../pages/Login.css'
//import Pages from './Login'//
const Login = () => {
    return (
        <div className="login-box">
      
      <h1>Social Media Login</h1>

      <input type="email" placeholder="Email" /> <br></br>
      <input type="password" placeholder="Password" /> <br></br>

      <button className="login-btn">Login</button> <br></br>

      <button className="facebook-btn"> <br></br>
        <i className="fab fa-facebook-f"></i> Login with Facebook 
      </button> <br></br>
      <button className="twitter-btn">
        <i className="fab fa-twitter"></i> Login with Twitter
      </button> <br></br>
      <button className="google-btn">
        <i className="fab fa-google"></i> Login with Google 
      </button> <br></br>
      <button className="instagram-btn">
        <i className="fab fa-instagram"></i> Login with Instagram 
      </button> <br></br>
    </div>


    );
};

export default Login;
