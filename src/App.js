import React from 'react';

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const Home = () => <div style={cardStyle}><h1>Home Page</h1></div>;
const About = () => <div style={cardStyle}><h1>About Page</h1></div>;
const Contact = () => <div style={cardStyle}><h1>Contact Page</h1></div>;

function App() {
  return (
    <BrowserRouter>
      <div style={containerStyle}>
        
        {/* 2. Navigation Menu (Simple Pink Design) */}
        <nav style={navStyle}>
          <Link style={linkStyle} to="/">Home</Link>
          <Link style={linkStyle} to="/about">About</Link>
          <Link style={linkStyle} to="/contact">Contact</Link>
        </nav>

        {/* 3. Routing Logic */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        
      </div>
    </BrowserRouter>
  );
}

// 4. Simple Pink Styles
const containerStyle = {
  backgroundColor: '#fff0f3',
  minHeight: '100vh',
  fontFamily: 'sans-serif',
  textAlign: 'center'
};

const navStyle = {
  backgroundColor: '#ffb6c1',
  padding: '15px',
  display: 'flex',
  justifyContent: 'center',
  gap: '30px'
};

const linkStyle = {
  textDecoration: 'none',
  color: 'white',
  fontWeight: 'bold'
};

const cardStyle = {
  marginTop: '50px',
  padding: '20px',
  color: '#d63384'
};

export default App;