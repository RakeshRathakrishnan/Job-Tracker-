import { useState, useEffect, useMemo } from 'react'
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'
import { Doughnut, Bar } from 'react-chartjs-2'
import { Bell, Clock } from '../components/Icons'
import StatCard from '../components/StatCard'
import { jobApi } from '../services/api'
import toast from 'react-hot-toast'
import './Dashboard.css'

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend)

const statusConfig = {
  applied: { label: 'Applied', color: '#3b82f6' },
  interview: { label: 'Interview', color: '#8b5cf6' },
  offer: { label: 'Offer', color: '#10b981' },
  rejected: { label: 'Rejected', color: '#ef4444' },
  saved: { label: 'Saved', color: '#f59e0b' }
}

export default function Dashboard() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadJobs()
  }, [])

  const loadJobs = async () => {
    try {
      const response = await jobApi.getAll()
      setJobs(response.data)
    } catch (error) {
      toast.error('Failed to load jobs')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const stats = useMemo(() => {
    const total = jobs.length
    const interviews = jobs.filter(j => j.status === 'interview').length
    const rejections = jobs.filter(j => j.status === 'rejected').length
    const offers = jobs.filter(j => j.status === 'offer').length
    const oneWeekAgo = new Date()
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
    const thisWeek = jobs.filter(j => new Date(j.dateApplied) >= oneWeekAgo).length
    return { total, interviews, rejections, offers, thisWeek }
  }, [jobs])

  const reminders = useMemo(() => {
    const threeDaysFromNow = new Date()
    threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3)
    return jobs.filter(j => {
      if (!j.followUpDate) return false
      const followUp = new Date(j.followUpDate)
      return followUp <= threeDaysFromNow && j.status !== 'rejected' && j.status !== 'offer'
    }).sort((a, b) => new Date(a.followUpDate) - new Date(b.followUpDate))
  }, [jobs])

  const doughnutData = {
    labels: ['Applied', 'Interview', 'Offer', 'Rejected', 'Saved'],
    datasets: [{
      data: [
        jobs.filter(j => j.status === 'applied').length,
        jobs.filter(j => j.status === 'interview').length,
        jobs.filter(j => j.status === 'offer').length,
        jobs.filter(j => j.status === 'rejected').length,
        jobs.filter(j => j.status === 'saved').length,
      ],
      backgroundColor: ['#3b82f6', '#8b5cf6', '#10b981', '#ef4444', '#f59e0b'],
      borderWidth: 0,
    }]
  }

  const barData = {
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
    datasets: [{
      label: 'Applications',
      data: [1, 0, 2, 3, 1, 1],
      backgroundColor: '#3b82f6',
      borderRadius: 6,
    }]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#94a3b8', padding: 15, font: { size: 11 } } }
    },
    cutout: '65%'
  }

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, ticks: { color: '#94a3b8', stepSize: 1 }, grid: { color: '#334155' } },
      x: { ticks: { color: '#94a3b8' }, grid: { display: false } }
    }
  }

  const daysUntil = (dateStr) => {
    const diff = Math.ceil((new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24))
    if (diff < 0) return 'Overdue'
    if (diff === 0) return 'Today'
    if (diff === 1) return 'Tomorrow'
    return `${diff} days`
  }

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div>
      <div className="stats-grid">
        <StatCard label="Total Applications" value={stats.total} color="#3b82f6" change="+2 this week" changeType="positive" />
        <StatCard label="Interviews" value={stats.interviews} color="#8b5cf6" change="1 scheduled" changeType="positive" />
        <StatCard label="Offers" value={stats.offers} color="#10b981" change="1 pending" changeType="positive" />
        <StatCard label="Rejections" value={stats.rejections} color="#ef4444" />
        <StatCard label="This Week" value={stats.thisWeek} color="#f59e0b" change="Active" changeType="positive" />
      </div>

      <div className="charts-row">
        <div className="section">
          <h3 className="section-title">Status Distribution</h3>
          <div className="chart-container">
            <Doughnut data={doughnutData} options={chartOptions} />
          </div>
        </div>
        <div className="section">
          <h3 className="section-title">Application Timeline</h3>
          <div className="chart-container">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>

      {reminders.length > 0 && (
        <div className="section">
          <div className="section-header">
            <h3 className="section-title"><Bell /> Follow-up Reminders</h3>
          </div>
          {reminders.map(job => (
            <div key={job.id} className="reminder-card">
              <div className="reminder-icon"><Clock /></div>
              <div className="reminder-info">
                <h4>{job.company} — {job.title}</h4>
                <p>{job.notes?.substring(0, 60)}...</p>
              </div>
              <div className="reminder-date">{daysUntil(job.followUpDate)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
