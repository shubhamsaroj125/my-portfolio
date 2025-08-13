import React from 'react';
import './App.css';

// Import all components
import {
  Header,
  Hero,
  Services,
  About,
  Portfolio,
  // Testimonials,
  Contact,
  Footer
} from './components';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Services />
      <About />
      <Portfolio />
      {/* <Testimonials /> */}
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
