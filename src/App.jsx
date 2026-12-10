

import './App.css';

import Navbar from './component/navbar';
import Hero from './component/hero';
import FeaturedFlowers from './component/feature-flower';
import About from './component/about';
import WhyChooseUs from './component/whychooseus';
import Contact from './component/contact';
import Footer from './component/footer';


function App() {
  return (
    <div className="app">
      <Navbar />

      <div id="home">
        <Hero />
      </div>

      <div id="flowers">
        <FeaturedFlowers />
      </div>

      <div id="about">
        <About />
      </div>

      <WhyChooseUs />

      <div id="contact">
        <Contact />
      </div>

      <Footer />
    </div>
  );
}

export default App;
