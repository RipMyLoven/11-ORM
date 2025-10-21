import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import axios from 'axios';

const Consumers = () => {
  const [consumers, setConsumers] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingConsumer, setEditingConsumer] = useState(null);
  const [formData, setFormData] = useState({
    nimi: '',
    kontaktandmedId: '',
    asukohtId: ''
  });

  const API_BASE = 'http://localhost:5007/api/Tarbija';
  const CONTACTS_API = 'http://localhost:5007/api/Kontaktandmed';
  const LOCATIONS_API = 'http://localhost:5007/api/Asukoht';

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [consumersRes, contactsRes, locationsRes] = await Promise.all([
        axios.get(API_BASE),
        axios.get(CONTACTS_API),
        axios.get(LOCATIONS_API)
      ]);
      
      setConsumers(consumersRes.data);
      setContacts(contactsRes.data);
      setLocations(locationsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!formData.nimi.trim()) {
        return;
      }
      if (!formData.kontaktandmedId || formData.kontaktandmedId === '') {
        return;
      }
      if (!formData.asukohtId || formData.asukohtId === '') {
        return;
      }

      const data = {
        nimi: formData.nimi.trim(),
        kontaktandmedId: parseInt(formData.kontaktandmedId),
        asukohtId: parseInt(formData.asukohtId)
      };

      if (isNaN(data.kontaktandmedId) || isNaN(data.asukohtId)) {
        return;
      }

      console.log('Sending data:', data);

      if (editingConsumer) {
        await axios.put(`${API_BASE}/${editingConsumer.id}`, {
          id: editingConsumer.id,
          ...data
        });
      } else {
        await axios.post(API_BASE, data);
      }
      fetchData();
      closeModal();
    } catch (error) {
      console.error('Error saving consumer:', error);
      console.error('Error details:', error.response?.data);
      if (error.response?.data?.errors) {
        console.error('Validation errors:', error.response.data.errors);
        const errorMessages = Object.entries(error.response.data.errors)
          .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
          .join('\n');
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this consumer?')) {
      try {
        await axios.delete(`${API_BASE}/${id}`);
        fetchData();
      } catch (error) {
        console.error('Error deleting consumer:', error);
      }
    }
  };

  const openModal = (consumer = null) => {
    setEditingConsumer(consumer);
    setFormData(consumer ? {
      nimi: consumer.nimi,
      kontaktandmedId: consumer.kontaktandmedId.toString(),
      asukohtId: consumer.asukohtId.toString()
    } : {
      nimi: '',
      kontaktandmedId: '',
      asukohtId: ''
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingConsumer(null);
    setFormData({ nimi: '', kontaktandmedId: '', asukohtId: '' });
  };

  const getContactDisplay = (contactId) => {
    const contact = contacts.find(c => c.id === contactId);
    return contact ? `${contact.email} | ${contact.telefon}` : 'N/A';
  };

  const getLocationDisplay = (locationId) => {
    const location = locations.find(l => l.id === locationId);
    return location ? `${location.tanav} ${location.maja}, ${location.linn}` : 'N/A';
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
          <h1 className="page-title">Consumers</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            Manage consumer information and their details
          </p>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={() => openModal()}>
            <Plus size={16} />
            Add Consumer
          </button>
        </div>
      </div>

      {consumers.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-title">No consumers found</div>
          <p>Get started by adding your first consumer.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Contact Info</th>
                <th>Location</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {consumers.map((consumer) => (
                <tr key={consumer.id}>
                  <td>{consumer.id}</td>
                  <td>{consumer.nimi}</td>
                  <td>{getContactDisplay(consumer.kontaktandmedId)}</td>
                  <td>{getLocationDisplay(consumer.asukohtId)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => openModal(consumer)}
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(consumer.id)}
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
                {editingConsumer ? 'Edit Consumer' : 'Add New Consumer'}
              </h2>
              <button className="modal-close" onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.nimi}
                  onChange={(e) => setFormData({ ...formData, nimi: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Contact</label>
                <select
                  className="form-select"
                  value={formData.kontaktandmedId}
                  onChange={(e) => setFormData({ ...formData, kontaktandmedId: e.target.value })}
                  required
                >
                  <option value="">Select Contact</option>
                  {contacts.map((contact) => (
                    <option key={contact.id} value={contact.id}>
                      {contact.email} | {contact.telefon}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Location</label>
                <select
                  className="form-select"
                  value={formData.asukohtId}
                  onChange={(e) => setFormData({ ...formData, asukohtId: e.target.value })}
                  required
                >
                  <option value="">Select Location</option>
                  {locations.map((location) => (
                    <option key={location.id} value={location.id}>
                      {location.tanav} {location.maja}, {location.linn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingConsumer ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Consumers;
