import React from 'react';
import './ProfileCard.css';

const ProfileCard = () => {
  return (
    <div className="profile-container">
      <h2>Student Profile Page Design </h2>
      <p className="subtitle">A responsive student profile page design.</p>

      <div className="profile-main">
        {/* Left: Image and Basic Info */}
        <div className="profile-left">
          <img
            src="https://i.imgur.com/8Km9tLL.png"
            alt="Student"
            className="profile-pic"
          />
          
          <div className="basic-info">
            <input type="Name" placeholder="Name"/> <br></br>
          <input type="email" placeholder="Email" /> <br></br>
          <input type="password" placeholder="Password" /> <br></br>
          </div>
        </div>

        
        <div className="profile-right">
          <div className="info-card">
            <h4>📋 General Information</h4>
          
            
              <input type="Roll Number" placeholder="Roll Number"/> <br></br>
          <input type="age" placeholder="Age" /> <br></br>
          <input type="password" placeholder="Password" /> <br></br>
          <input type="Hobbies" placeholder="Hobby"/> <br></br>
          <input type="Domain" placeholder="Domain" /> <br></br>
          <input type="password" placeholder="Password" /> <br></br>
  
          </div>

          <div className="info-card">
            <h4>🗒 Other Information</h4>
            <p>
              <input type="Something about you"placeholder="Something about your self"></input>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
