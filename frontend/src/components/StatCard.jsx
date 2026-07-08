import { TrendingUp } from './Icons'
import './StatCard.css'

export default function StatCard({ label, value, color, change, changeType }) {
  return (
    <div className="stat-card" style={{ '--accent-color': color }}>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {change && (
        <div className={`stat-change ${changeType}`}>
          <TrendingUp /> {change}
        </div>
      )}
    </div>
  )
}
