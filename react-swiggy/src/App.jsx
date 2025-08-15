// import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="main">
      {/* Navbar */}
      <div className="navbar">
        {/* Left section */}
        <div className="header">
          <img src="/img/logo.jpg" alt="Swiggy Logo" className="logo" />
          <p className="title">Swiggy</p>
        </div>

        {/* Right section */}
        <div className="nav-links">
          <a href="#">Swiggy Corporate</a>
          <a href="#">Partner with us</a>
          <a href="#" className="box">Get the app</a>
          <a href="#" className="box1">Sign in</a>
        </div>
      </div>

      {/* Heading Section */}
      <div className="heading">
        <h1>
          Order food & groceries. Discover best restaurants. Swiggy it!
        </h1>

        {/* Input boxes */}
        <div className="input1">
          <input type="text" placeholder="Enter your delivery location" />
          <input
            type="text"
            placeholder="Search for restaurant, item or more"
          />
        </div>

        {/* Cards Section */}
        <div className="boxes">
          <div className="part">
            <div className="text-section">
              <h2>FOOD DELIVERY</h2>
              <p className="subpart">FROM RESTAURANTS</p>
              <span className="offer">UPTO 60% OFF</span>
              <div className="arrow">➜</div>
            </div>
          </div>

          <div className="part">
            <div className="text-section">
              <h2>INSTAMART</h2>
              <p className="subpart">INSTANT GROCERY</p>
              <span className="offer">UPTO 60% OFF</span>
              <div className="arrow">➜</div>
            </div>
          </div>

          <div className="part">
            <div className="text-section">
              <h2>DINEOUT</h2>
              <p className="subpart">EAT OUT & SAVE MORE</p>
              <span className="offer">UPTO 50% OFF</span>
              <div className="arrow">➜</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
