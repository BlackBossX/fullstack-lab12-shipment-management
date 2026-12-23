import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { STATUS_OPTIONS } from '../data/statuses';
import { addShipment, getShipmentById, updateShipment } from '../services/ShipmentService';
import type { ShipmentInput } from '../types/Shipment';
const blankForm: ShipmentInput = {senderName:'',receiverName:'',destination:'',status:'PENDING'};
export default function ShipmentFormComponent() {
  const [formData,setFormData] = useState<ShipmentInput>(blankForm);
  const [errorMessage,setErrorMessage] = useState('');
  const [saving,setSaving] = useState(false);
  const [loading,setLoading] = useState(false);
  const [loadFailed,setLoadFailed] = useState(false);
  const {id} = useParams<{id:string}>();
  const navigate = useNavigate();
  useEffect(() => {
    let active = true;
    setErrorMessage(''); setLoadFailed(false);
    if (!id) { setFormData(blankForm); setLoading(false); return; }
    setLoading(true);
    getShipmentById(id).then(shipment => {
      if (active) setFormData({senderName:shipment.senderName,receiverName:shipment.receiverName,destination:shipment.destination,status:shipment.status});
    }).catch(error => {
      console.error('Failed to load shipment:',error);
      if (active) { setErrorMessage('Could not load the shipment.'); setLoadFailed(true); }
    }).finally(() => { if(active) setLoading(false); });
    return () => {active=false;};
  },[id]);
  const handleChange = (event:ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const {name,value} = event.target;
    setFormData(prev => ({...prev,[name]:value}));
  };
  const handleSubmit = async (event:FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formData.senderName.trim() || !formData.receiverName.trim() || !formData.destination.trim()) { setErrorMessage('All fields are required!'); return; }
    setSaving(true); setErrorMessage('');
    try {
      const shipment={...formData,senderName:formData.senderName.trim(),receiverName:formData.receiverName.trim(),destination:formData.destination.trim()};
      if(id) await updateShipment(id,shipment); else await addShipment(shipment);
      navigate('/');
    } catch(error) { console.error('Failed to save shipment:',error);setErrorMessage('An error occurred while saving the shipment.'); }
    finally {setSaving(false);}
  };
  return <div>
    <h3 className="text-primary text-center">{id?'Update Shipment':'Add Shipment'}</h3>
    {errorMessage && <div className="alert alert-danger" role="alert">{errorMessage}</div>}
    {loading && <p className="text-muted">Loading shipment...</p>}
    <form onSubmit={handleSubmit} className="card p-3 shadow">
      <fieldset disabled={saving || loading || loadFailed}>
        <div className="form-group mb-3"><label htmlFor="senderName">Sender Name</label><input type="text" id="senderName" name="senderName" className="form-control" value={formData.senderName} onChange={handleChange} required /></div>
        <div className="form-group mb-3"><label htmlFor="receiverName">Receiver Name</label><input type="text" id="receiverName" name="receiverName" className="form-control" value={formData.receiverName} onChange={handleChange} required /></div>
        <div className="form-group mb-3"><label htmlFor="destination">Destination</label><input type="text" id="destination" name="destination" className="form-control" value={formData.destination} onChange={handleChange} required /></div>
        <div className="form-group mb-3"><label htmlFor="status">Status</label><select id="status" name="status" className="form-select" value={formData.status} onChange={handleChange}>{STATUS_OPTIONS.map(status => <option key={status} value={status}>{status}</option>)}</select></div>
        <button type="submit" className="btn btn-primary">{id?'Update Shipment':'Add Shipment'}</button>
      </fieldset>
      <div><button type="button" className="btn btn-secondary mt-2" disabled={saving} onClick={() => navigate('/')}>Cancel</button></div>
    </form>
  </div>;
}
