import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import axios from 'axios';

const Invoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [consumers, setConsumers] = useState([]);
  const [paymentStatuses, setPaymentStatuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [formData, setFormData] = useState({
    kuupaev: '',
    tarbimiseKogus: '',
    summa: '',
    maksestaatusId: '',
    tarbijaId: ''
  });

  const API_BASE = 'http://localhost:5007/api/Arve';
  const CONSUMERS_API = 'http://localhost:5007/api/Tarbija';
  const PAYMENT_STATUS_API = 'http://localhost:5007/api/Maksestaatus';

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [invoicesRes, consumersRes, statusRes] = await Promise.all([
        axios.get(API_BASE),
        axios.get(CONSUMERS_API),
        axios.get(PAYMENT_STATUS_API)
      ]);
      
      setInvoices(invoicesRes.data);
      setConsumers(consumersRes.data);
      setPaymentStatuses(statusRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        kuupaev: new Date(formData.kuupaev).toISOString(),
        tarbimiseKogus: parseFloat(formData.tarbimiseKogus),
        summa: parseFloat(formData.summa),
        maksestaatusId: parseInt(formData.maksestaatusId),
        tarbijaId: parseInt(formData.tarbijaId)
      };

      if (editingInvoice) {
        await axios.put(`${API_BASE}/${editingInvoice.id}`, {
          id: editingInvoice.id,
          ...data
        });
      } else {
        await axios.post(API_BASE, data);
      }
      fetchData();
      closeModal();
    } catch (error) {
      console.error('Error saving invoice:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      try {
        await axios.delete(`${API_BASE}/${id}`);
        fetchData();
      } catch (error) {
        console.error('Error deleting invoice:', error);
      }
    }
  };

  const openModal = (invoice = null) => {
    setEditingInvoice(invoice);
    setFormData(invoice ? {
      kuupaev: new Date(invoice.kuupaev).toISOString().split('T')[0],
      tarbimiseKogus: invoice.tarbimiseKogus.toString(),
      summa: invoice.summa.toString(),
      maksestaatusId: invoice.maksestaatusId.toString(),
      tarbijaId: invoice.tarbijaId.toString()
    } : {
      kuupaev: '',
      tarbimiseKogus: '',
      summa: '',
      maksestaatusId: '',
      tarbijaId: ''
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingInvoice(null);
    setFormData({
      kuupaev: '',
      tarbimiseKogus: '',
      summa: '',
      maksestaatusId: '',
      tarbijaId: ''
    });
  };

  const getConsumerName = (consumerId) => {
    const consumer = consumers.find(c => c.id === consumerId);
    return consumer ? consumer.nimi : 'N/A';
  };

  const getPaymentStatus = (statusId) => {
    const status = paymentStatuses.find(s => s.id === statusId);
    return status ? (status.makstud ? 'Paid' : 'Unpaid') : 'N/A';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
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
          <h1 className="page-title">Invoices</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            Manage invoices and billing information
          </p>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={() => openModal()}>
            <Plus size={16} />
            Add Invoice
          </button>
        </div>
      </div>

      {invoices.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-title">No invoices found</div>
          <p>Get started by creating your first invoice.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Consumer</th>
                <th>Consumption</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td>{invoice.id}</td>
                  <td>{formatDate(invoice.kuupaev)}</td>
                  <td>{getConsumerName(invoice.tarbijaId)}</td>
                  <td>{invoice.tarbimiseKogus} kWh</td>
                  <td>{formatCurrency(invoice.summa)}</td>
                  <td>
                    <span className={`badge ${getPaymentStatus(invoice.maksestaatusId) === 'Paid' ? 'badge-success' : 'badge-warning'}`}>
                      {getPaymentStatus(invoice.maksestaatusId)}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => openModal(invoice)}
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(invoice.id)}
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
                {editingInvoice ? 'Edit Invoice' : 'Add New Invoice'}
              </h2>
              <button className="modal-close" onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.kuupaev}
                  onChange={(e) => setFormData({ ...formData, kuupaev: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Consumer</label>
                <select
                  className="form-select"
                  value={formData.tarbijaId}
                  onChange={(e) => setFormData({ ...formData, tarbijaId: e.target.value })}
                  required
                >
                  <option value="">Select Consumer</option>
                  {consumers.map((consumer) => (
                    <option key={consumer.id} value={consumer.id}>
                      {consumer.nimi}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Consumption (kWh)</label>
                <input
                  type="number"
                  step="0.01"
                  className="form-input"
                  value={formData.tarbimiseKogus}
                  onChange={(e) => setFormData({ ...formData, tarbimiseKogus: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Amount (€)</label>
                <input
                  type="number"
                  step="0.01"
                  className="form-input"
                  value={formData.summa}
                  onChange={(e) => setFormData({ ...formData, summa: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Payment Status</label>
                <select
                  className="form-select"
                  value={formData.maksestaatusId}
                  onChange={(e) => setFormData({ ...formData, maksestaatusId: e.target.value })}
                  required
                >
                  <option value="">Select Payment Status</option>
                  {paymentStatuses.map((status) => (
                    <option key={status.id} value={status.id}>
                      {status.makstud ? 'Paid' : 'Unpaid'} - Due: {formatDate(status.maksetahtaeg)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingInvoice ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Invoices;
