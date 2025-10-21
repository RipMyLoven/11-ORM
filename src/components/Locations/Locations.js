import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import axios from 'axios';

const Locations = () => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingLocation, setEditingLocation] = useState(null);
  const [formData, setFormData] = useState({
    tanav: '',
    maja: '',
    linn: '',
    postiindeks: ''
  });

  const API_BASE = 'http://localhost:5007/api/Asukoht';

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const response = await axios.get(API_BASE);
      setLocations(response.data);
    } catch (error) {
      console.error('Error fetching locations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingLocation) {
        await axios.put(`${API_BASE}/${editingLocation.id}`, {
          id: editingLocation.id,
          ...formData
        });
      } else {
        await axios.post(API_BASE, formData);
      }
      fetchLocations();
      closeModal();
    } catch (error) {
      console.error('Error saving location:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this location?')) {
      try {
        await axios.delete(`${API_BASE}/${id}`);
        fetchLocations();
      } catch (error) {
        console.error('Error deleting location:', error);
      }
    }
  };

  const openModal = (location = null) => {
    setEditingLocation(location);
    setFormData(location ? {
      tanav: location.tanav,
      maja: location.maja,
      linn: location.linn,
      postiindeks: location.postiindeks
    } : {
      tanav: '',
      maja: '',
      linn: '',
      postiindeks: ''
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingLocation(null);
    setFormData({
      tanav: '',
      maja: '',
      linn: '',
      postiindeks: ''
    });
  };

  const formatAddress = (location) => {
    return `${location.tanav} ${location.maja}, ${location.linn} ${location.postiindeks}`;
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
          <h1 className="page-title">Locations</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            Manage addresses and location information
          </p>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={() => openModal()}>
            <Plus size={16} />
            Add Location
          </button>
        </div>
      </div>

      {locations.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-title">No locations found</div>
          <p>Get started by adding your first location.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Street</th>
                <th>House</th>
                <th>City</th>
                <th>Postal Code</th>
                <th>Full Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {locations.map((location) => (
                <tr key={location.id}>
                  <td>{location.id}</td>
                  <td>{location.tanav}</td>
                  <td>{location.maja}</td>
                  <td>{location.linn}</td>
                  <td>{location.postiindeks}</td>
                  <td>{formatAddress(location)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => openModal(location)}
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(location.id)}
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
                {editingLocation ? 'Edit Location' : 'Add New Location'}
              </h2>
              <button className="modal-close" onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Street</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.tanav}
                  onChange={(e) => setFormData({ ...formData, tanav: e.target.value })}
                  placeholder="e.g., Narva mnt"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">House Number</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.maja}
                  onChange={(e) => setFormData({ ...formData, maja: e.target.value })}
                  placeholder="e.g., 123A"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">City</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.linn}
                  onChange={(e) => setFormData({ ...formData, linn: e.target.value })}
                  placeholder="e.g., Tallinn"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Postal Code</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.postiindeks}
                  onChange={(e) => setFormData({ ...formData, postiindeks: e.target.value })}
                  placeholder="e.g., 10120"
                  required
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingLocation ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Locations;
