import React, { useState, useEffect } from 'react';
import { FileText, Users, Receipt, Settings } from 'lucide-react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    articles: 0,
    consumers: 0,
    invoices: 0,
    devices: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [articlesRes, consumersRes, invoicesRes, devicesRes] = await Promise.all([
          axios.get('http://localhost:5007/api/Article'),
          axios.get('http://localhost:5007/api/Tarbija'),
          axios.get('http://localhost:5007/api/Arve'),
          axios.get('http://localhost:5007/api/Seaded')
        ]);

        setStats({
          articles: articlesRes.data.length,
          consumers: consumersRes.data.length,
          invoices: invoicesRes.data.length,
          devices: devicesRes.data.length
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">
          Welcome to your ORM management system. Here's an overview of your data.
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-title">Total Articles</div>
            <div className="stat-icon primary">
              <FileText size={16} />
            </div>
          </div>
          <div className="stat-value">{stats.articles}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-title">Total Consumers</div>
            <div className="stat-icon secondary">
              <Users size={16} />
            </div>
          </div>
          <div className="stat-value">{stats.consumers}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-title">Total Invoices</div>
            <div className="stat-icon accent">
              <Receipt size={16} />
            </div>
          </div>
          <div className="stat-value">{stats.invoices}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-title">Total Devices</div>
            <div className="stat-icon primary">
              <Settings size={16} />
            </div>
          </div>
          <div className="stat-value">{stats.devices}</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Quick Actions</h2>
        </div>
        <div className="card-body">
          <p>Use the navigation menu to manage your data:</p>
          <ul style={{ marginTop: '1rem', paddingLeft: '1.5rem' }}>
            <li>Create and manage articles</li>
            <li>Add new consumers and update their information</li>
            <li>Track invoices and payment statuses</li>
            <li>Manage devices and their maintenance schedules</li>
            <li>Update contact information and locations</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
