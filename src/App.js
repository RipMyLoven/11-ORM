import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Articles from './components/Articles/Articles';
import Consumers from './components/Consumers/Consumers';
import Invoices from './components/Invoices/Invoices';
import Contacts from './components/Contacts/Contacts';
import Locations from './components/Locations/Locations';
import PaymentStatuses from './components/PaymentStatuses/PaymentStatuses';
import Devices from './components/Devices/Devices';

function App() {
  return (
    <Router>
      <div className="App">
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/consumers" element={<Consumers />} />
            <Route path="/invoices" element={<Invoices />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/payment-statuses" element={<PaymentStatuses />} />
            <Route path="/devices" element={<Devices />} />
          </Routes>
        </Layout>
      </div>
    </Router>
  );
}

export default App;
