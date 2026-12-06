
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import './App.css';
import Products from './components/Products';
import WhyChooseUs from './components/WhyChooseUs';
import Supply from './components/Supply';
import { Contact } from 'lucide-react';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Products/>
        <WhyChooseUs/>
        <Supply/>
        <Contact/>
      </main>
      <Footer/>
    </>
  );
}

export default App;
