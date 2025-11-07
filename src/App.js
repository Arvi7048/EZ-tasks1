import React from 'react';
import ContactForm from './components/ContactForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="logo">
        <span className="logo-checkmark">✓</span>
        <span className="logo-text">Films</span>
      </div>
      <div className="main-container">
        <div className="left-section">
          <div className="content-text">
            <p>Whether you have an idea, a question, or simply want</p>
            <p>to explore how V can work together, V're just a</p>
            <p>message away.</p>
            <p className="spacing">Let's catch up over coffee.</p>
            <p>Great stories always begin with a good conversation</p>
          </div>
        </div>
        <div className="right-section">
          <ContactForm />
        </div>
      </div>
      <div className="mandala-bottom-left"></div>
      <div className="mandala-top-right"></div>
    </div>
  );
}

export default App;

