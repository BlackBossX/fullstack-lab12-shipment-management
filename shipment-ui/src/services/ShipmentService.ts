import axios from 'axios';
import type { Shipment, ShipmentInput } from '../types/Shipment';
const API_URL = 'http://localhost:8080/api/shipments';
export const getShipments = async (): Promise<Shipment[]> => (await axios.get<Shipment[]>(API_URL)).data;
export const getShipmentById = async (id: string): Promise<Shipment> => (await axios.get<Shipment>(`${API_URL}/${id}`)).data;
export const addShipment = async (shipment: ShipmentInput): Promise<Shipment> => (await axios.post<Shipment>(API_URL, shipment)).data;
export const updateShipment = async (id: string, shipment: ShipmentInput): Promise<Shipment> => (await axios.put<Shipment>(`${API_URL}/${id}`, shipment)).data;
export const deleteShipment = async (id: string): Promise<void> => { await axios.delete(`${API_URL}/${id}`); };
