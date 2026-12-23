import { BrowserRouter } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
export default function App() {
  return <BrowserRouter><Header/><div className="container mt-4 mb-5 pb-5"><p>Page content goes here.</p></div><Footer/></BrowserRouter>;
}
