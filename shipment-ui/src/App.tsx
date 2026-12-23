import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ListShipmentComponent from './components/ListShipmentComponent';
import ShipmentFormComponent from './components/ShipmentFormComponent';
export default function App() {
  return <BrowserRouter><Header/><div className="container mt-4 mb-5 pb-5"><Routes>
    <Route path="/" element={<ListShipmentComponent/>}/>
    <Route path="/add-shipment" element={<ShipmentFormComponent/>}/>
    <Route path="/update-shipment/:id" element={<ShipmentFormComponent/>}/>
    <Route path="*" element={<h3 className="text-center text-danger">Page not found</h3>}/>
  </Routes></div><Footer/></BrowserRouter>;
}
