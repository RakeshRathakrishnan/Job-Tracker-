import { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { Briefcase, LayoutDashboard, List, Menu } from './Icons'
import './Layout.css'

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/applications', label: 'Applications', icon: List },
  ]

  return (
    <div className="app-container">
      <button className="mobile-menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
        <Menu />
      </button>

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="logo">
          <div className="logo-icon"><Briefcase /></div>
          JobTracker
        </div>

        <nav>
          {navItems.map(item => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon /> {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="sidebar-stats">
          <div className="sidebar-stats-label">Quick Stats</div>
          <div className="sidebar-stats-value">8</div>
          <div className="sidebar-stats-sublabel">Total tracked</div>
        </div>
      </aside>

      <main className="main-content">
        {children}
      </main>
    </div>
  )
}
