import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import axios from 'axios';

const PaymentStatuses = () => {
  const [paymentStatuses, setPaymentStatuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingStatus, setEditingStatus] = useState(null);
  const [formData, setFormData] = useState({
    makstud: false,
    maksetahtaeg: '',
    makstudSumma: '',
    maksmiseKuupaev: ''
  });

  const API_BASE = 'http://localhost:5007/api/Maksestaatus';

  useEffect(() => {
    fetchPaymentStatuses();
  }, []);

  const fetchPaymentStatuses = async () => {
    try {
      const response = await axios.get(API_BASE);
      setPaymentStatuses(response.data);
    } catch (error) {
      console.error('Error fetching payment statuses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        makstud: formData.makstud,
        maksetahtaeg: new Date(formData.maksetahtaeg).toISOString(),
        makstudSumma: parseFloat(formData.makstudSumma),
        maksmiseKuupaev: formData.maksmiseKuupaev ? new Date(formData.maksmiseKuupaev).toISOString() : null
      };

      if (editingStatus) {
        await axios.put(`${API_BASE}/${editingStatus.id}`, {
          id: editingStatus.id,
          ...data
        });
      } else {
        await axios.post(API_BASE, data);
      }
      fetchPaymentStatuses();
      closeModal();
    } catch (error) {
      console.error('Error saving payment status:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this payment status?')) {
      try {
        await axios.delete(`${API_BASE}/${id}`);
        fetchPaymentStatuses();
      } catch (error) {
        console.error('Error deleting payment status:', error);
      }
    }
  };

  const openModal = (status = null) => {
    setEditingStatus(status);
    setFormData(status ? {
      makstud: status.makstud,
      maksetahtaeg: new Date(status.maksetahtaeg).toISOString().split('T')[0],
      makstudSumma: status.makstudSumma.toString(),
      maksmiseKuupaev: status.maksmiseKuupaev ? new Date(status.maksmiseKuupaev).toISOString().split('T')[0] : ''
    } : {
      makstud: false,
      maksetahtaeg: '',
      makstudSumma: '',
      maksmiseKuupaev: ''
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingStatus(null);
    setFormData({
      makstud: false,
      maksetahtaeg: '',
      makstudSumma: '',
      maksmiseKuupaev: ''
    });
  };

  const formatDate = (dateString) => {
    return dateString ? new Date(dateString).toLocaleDateString() : 'N/A';
  };

  const formatCurrency = (amount) => {
    return `€${parseFloat(amount).toFixed(2)}`;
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
          <h1 className="page-title">Payment Statuses</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            Manage payment status information and due dates
          </p>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={() => openModal()}>
            <Plus size={16} />
            Add Payment Status
          </button>
        </div>
      </div>

      {paymentStatuses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-title">No payment statuses found</div>
          <p>Get started by adding your first payment status.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Status</th>
                <th>Due Date</th>
                <th>Paid Amount</th>
                <th>Payment Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paymentStatuses.map((status) => (
                <tr key={status.id}>
                  <td>{status.id}</td>
                  <td>
                    <span className={`badge ${status.makstud ? 'badge-success' : 'badge-warning'}`}>
                      {status.makstud ? 'Paid' : 'Unpaid'}
                    </span>
                  </td>
                  <td>{formatDate(status.maksetahtaeg)}</td>
                  <td>{formatCurrency(status.makstudSumma)}</td>
                  <td>{formatDate(status.maksmiseKuupaev)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => openModal(status)}
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(status.id)}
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
                {editingStatus ? 'Edit Payment Status' : 'Add New Payment Status'}
              </h2>
              <button className="modal-close" onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">
                  <input
                    type="checkbox"
                    checked={formData.makstud}
                    onChange={(e) => setFormData({ ...formData, makstud: e.target.checked })}
                    style={{ marginRight: '0.5rem' }}
                  />
                  Paid
                </label>
              </div>

              <div className="form-group">
                <label className="form-label">Due Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.maksetahtaeg}
                  onChange={(e) => setFormData({ ...formData, maksetahtaeg: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Paid Amount (€)</label>
                <input
                  type="number"
                  step="0.01"
                  className="form-input"
                  value={formData.makstudSumma}
                  onChange={(e) => setFormData({ ...formData, makstudSumma: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Payment Date (Optional)</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.maksmiseKuupaev}
                  onChange={(e) => setFormData({ ...formData, maksmiseKuupaev: e.target.value })}
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingStatus ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentStatuses;
