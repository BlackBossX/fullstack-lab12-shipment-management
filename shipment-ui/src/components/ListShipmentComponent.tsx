import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteShipment, getShipments } from '../services/ShipmentService';
import type { Shipment } from '../types/Shipment';
const badgeClass = (status: string) => status === 'DELIVERED' ? 'bg-success' : status === 'IN_TRANSIT' ? 'bg-warning text-dark' : 'bg-secondary';
export default function ListShipmentComponent() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const navigate = useNavigate();
  useEffect(() => {
    let active = true;
    getShipments().then(data => { if (active) setShipments(data); }).catch(error => {
      console.error('Failed to fetch shipments:', error);
      if (active) setErrorMessage('Could not load the shipments. Is the back end running?');
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this shipment?')) return;
    setDeletingId(id); setErrorMessage('');
    try { await deleteShipment(id); setShipments(prev => prev.filter(shipment => shipment.id !== id)); }
    catch (error) { console.error('Failed to delete shipment:', error); setErrorMessage('Could not delete the shipment.'); }
    finally { setDeletingId(null); }
  };
  return <div>
    <h3 className="text-primary">Shipment List <span className="badge bg-secondary">{shipments.length}</span></h3>
    <button className="btn btn-primary mb-3" onClick={() => navigate('/add-shipment')}>Add Shipment</button>
    {errorMessage && <div className="alert alert-danger" role="alert">{errorMessage}</div>}
    {loading ? <p className="text-muted">Loading shipments...</p> : shipments.length === 0 && !errorMessage ? <p className="text-muted">No shipments found.</p> : <div className="table-responsive"><table className="table table-bordered table-striped"><thead className="table-dark"><tr><th>ID</th><th>Sender</th><th>Receiver</th><th>Destination</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      {shipments.map(shipment => <tr key={shipment.id}><td>{shipment.id}</td><td>{shipment.senderName}</td><td>{shipment.receiverName}</td><td>{shipment.destination}</td><td><span className={`badge ${badgeClass(shipment.status)}`}>{shipment.status}</span></td><td className="text-nowrap"><button className="btn btn-sm btn-primary me-2" onClick={() => navigate(`/update-shipment/${shipment.id}`)}>Update</button><button className="btn btn-sm btn-danger" disabled={deletingId === shipment.id} onClick={() => handleDelete(shipment.id)}>Delete</button></td></tr>)}
    </tbody></table></div>}
  </div>;
}
