import React from 'react'
import './Navbar.css'
import homepage from '../assets/images/homepage.jpg'
const Navbar = () => {
  return (
    <div>
      <ul>
        <li><a href='#home'>Home</a></li>
        <li><a href='#login'>Login</a></li>
        <li><a href='#about'>About</a></li>
        <li><a href='#contact'>Contact</a></li>
        <li><a href='#profile'>Profile</a></li>
    

      </ul>

     <div id='home'>
        <h1>Welcome to the Dashboard</h1>
        <img src={homepage} style={{marginLeft:'340px'}} />
    

     </div>  


     <div id='login' style={{marginLeft:'420px',border:'2px solid black',width:'fit-content',padding:'45px',marginTop:'25px'}}>
        <h1>Login in your Account</h1>
        <form className="login-form">
    <input type="email" placeholder="Email" required /><br/>
    <input type="password" placeholder="Password" required /><br/>
    <button type="submit">Login</button>
    <p><a href="#">Forgot password?</a></p>
  </form>
     </div>  

     
     <div id='about'>
        <h1>About Me</h1>
        <p>
        Hello! I'm <strong>Vaibhavi</strong>, a creative and curious Full Stack Developer based in India. 
        I enjoy building websites that are both beautiful and functional. Whether it's designing clean UIs 
        or solving backend challenges, I like every part of the development journey.
      </p>
      <p>
        I'm currently diving deeper into React.js, Node.js, MongoDB, and Express, and I'm constantly 
        learning new ways to improve my skills.
      </p>
     </div>  

     
     <div id='contact'>
        <h1>Phone number:721868</h1>
     </div>  


     <div id='profile'>
        <h1>Profile of Vaibhavi</h1>
     </div>  

    </div>
  )
}

export default Navbar
