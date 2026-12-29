import { Routes, Route } from 'react-router';
import { Header, Footer, Behaviour } from './components/Shell.jsx';
import Home from './pages/Home.jsx';
import Studios from './pages/Studios.jsx';
import { About, Shows, Culture, Careers, Missing } from './pages/Inner.jsx';
import Contact from './pages/Contact.jsx';
export default function App() {
  return <><Header /><main id="main" tabIndex={-1}><Routes>
    <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/shows" element={<Shows />} />
    <Route path="/studios" element={<Studios />} /><Route path="/culture" element={<Culture />} /><Route path="/careers" element={<Careers />} />
    <Route path="/contact" element={<Contact />} /><Route path="*" element={<Missing />} />
  </Routes></main><Footer /><Behaviour /></>;
}
