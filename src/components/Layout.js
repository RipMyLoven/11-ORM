import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Home,
  FileText,
  Users,
  Receipt,
  Phone,
  MapPin,
  CreditCard,
  Settings
} from 'lucide-react';

const Layout = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/articles', label: 'Articles', icon: FileText },
    { path: '/consumers', label: 'Consumers', icon: Users },
    { path: '/invoices', label: 'Invoices', icon: Receipt },
    { path: '/contacts', label: 'Contacts', icon: Phone },
    { path: '/locations', label: 'Locations', icon: MapPin },
    { path: '/payment-statuses', label: 'Payment Status', icon: CreditCard },
    { path: '/devices', label: 'Devices', icon: Settings }
  ];

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1 className="sidebar-title">
            <Settings size={24} />
            ORM Manager
          </h1>
        </div>
        <nav>
          <ul className="nav-menu">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <li key={item.path} className="nav-item">
                  <Link
                    to={item.path}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                  >
                    <IconComponent size={20} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
