import React from 'react'
import { SiLinkedin } from "react-icons/si";
import { FaGithub } from "react-icons/fa";
import './Footer.css'
const Footer = () => {
  return (
    <div>
      <h1 style={{textAlign:'center',backgroundColor:'black',color:'lightblue',margin:0,height:'155px'}}>
        All Rights reserved &copy; Vaibhavi  <br/><br/>
       <span><SiLinkedin /></span>  <span><FaGithub /></span>


        
      </h1>
    </div>
  )
}

export default Footer