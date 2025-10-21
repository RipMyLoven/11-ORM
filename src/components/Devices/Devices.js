import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import axios from 'axios';

const Devices = () => {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingDevice, setEditingDevice] = useState(null);
  const [formData, setFormData] = useState({
    nimetus: '',
    tootja: '',
    jargmineHooldusaeg: '',
    jaakmaksumus: '',
    soetusmaksumus: '',
    aktiivne: true
  });

  const API_BASE = 'http://localhost:5007/api/Seaded';

  useEffect(() => {
    fetchDevices();
  }, []);

  const fetchDevices = async () => {
    try {
      const response = await axios.get(API_BASE);
      setDevices(response.data);
    } catch (error) {
      console.error('Error fetching devices:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        nimetus: formData.nimetus,
        tootja: formData.tootja,
        jargmineHooldusaeg: new Date(formData.jargmineHooldusaeg).toISOString(),
        jaakmaksumus: parseFloat(formData.jaakmaksumus),
        soetusmaksumus: parseFloat(formData.soetusmaksumus),
        aktiivne: formData.aktiivne
      };

      if (editingDevice) {
        await axios.put(`${API_BASE}/${editingDevice.id}`, {
          id: editingDevice.id,
          ...data
        });
      } else {
        await axios.post(API_BASE, data);
      }
      fetchDevices();
      closeModal();
    } catch (error) {
      console.error('Error saving device:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this device?')) {
      try {
        await axios.delete(`${API_BASE}/${id}`);
        fetchDevices();
      } catch (error) {
        console.error('Error deleting device:', error);
      }
    }
  };

  const openModal = (device = null) => {
    setEditingDevice(device);
    setFormData(device ? {
      nimetus: device.nimetus,
      tootja: device.tootja,
      jargmineHooldusaeg: new Date(device.jargmineHooldusaeg).toISOString().split('T')[0],
      jaakmaksumus: device.jaakmaksumus.toString(),
      soetusmaksumus: device.soetusmaksumus.toString(),
      aktiivne: device.aktiivne
    } : {
      nimetus: '',
      tootja: '',
      jargmineHooldusaeg: '',
      jaakmaksumus: '',
      soetusmaksumus: '',
      aktiivne: true
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingDevice(null);
    setFormData({
      nimetus: '',
      tootja: '',
      jargmineHooldusaeg: '',
      jaakmaksumus: '',
      soetusmaksumus: '',
      aktiivne: true
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatCurrency = (amount) => {
    return `€${parseFloat(amount).toFixed(2)}`;
  };

  const isMaintenanceDue = (maintenanceDate) => {
    const today = new Date();
    const maintenance = new Date(maintenanceDate);
    const daysDiff = Math.ceil((maintenance - today) / (1000 * 60 * 60 * 24));
    return daysDiff <= 30; // Warning if maintenance is due within 30 days
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Devices</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            Manage devices, maintenance schedules, and asset values
          </p>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={() => openModal()}>
            <Plus size={16} />
            Add Device
          </button>
        </div>
      </div>

      {devices.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-title">No devices found</div>
          <p>Get started by adding your first device.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Manufacturer</th>
                <th>Next Maintenance</th>
                <th>Remaining Value</th>
                <th>Purchase Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {devices.map((device) => (
                <tr key={device.id}>
                  <td>{device.id}</td>
                  <td>{device.nimetus}</td>
                  <td>{device.tootja}</td>
                  <td>
                    <span className={isMaintenanceDue(device.jargmineHooldusaeg) ? 'text-warning' : ''}>
                      {formatDate(device.jargmineHooldusaeg)}
                      {isMaintenanceDue(device.jargmineHooldusaeg) && ' ⚠️'}
                    </span>
                  </td>
                  <td>{formatCurrency(device.jaakmaksumus)}</td>
                  <td>{formatCurrency(device.soetusmaksumus)}</td>
                  <td>
                    <span className={`badge ${device.aktiivne ? 'badge-success' : 'badge-secondary'}`}>
                      {device.aktiivne ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => openModal(device)}
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(device.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                {editingDevice ? 'Edit Device' : 'Add New Device'}
              </h2>
              <button className="modal-close" onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Device Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.nimetus}
                  onChange={(e) => setFormData({ ...formData, nimetus: e.target.value })}
                  placeholder="e.g., Smart Meter Model X"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Manufacturer</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.tootja}
                  onChange={(e) => setFormData({ ...formData, tootja: e.target.value })}
                  placeholder="e.g., Siemens"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Next Maintenance Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.jargmineHooldusaeg}
                  onChange={(e) => setFormData({ ...formData, jargmineHooldusaeg: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Remaining Value (€)</label>
                <input
                  type="number"
                  step="0.01"
                  className="form-input"
                  value={formData.jaakmaksumus}
                  onChange={(e) => setFormData({ ...formData, jaakmaksumus: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Purchase Price (€)</label>
                <input
                  type="number"
                  step="0.01"
                  className="form-input"
                  value={formData.soetusmaksumus}
                  onChange={(e) => setFormData({ ...formData, soetusmaksumus: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <input
                    type="checkbox"
                    checked={formData.aktiivne}
                    onChange={(e) => setFormData({ ...formData, aktiivne: e.target.checked })}
                    style={{ marginRight: '0.5rem' }}
                  />
                  Active
                </label>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingDevice ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Devices;
