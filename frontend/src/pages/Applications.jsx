import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Edit, Trash, ExternalLink, Inbox } from '../components/Icons'
import JobModal from '../components/JobModal'
import { jobApi } from '../services/api'
import toast from 'react-hot-toast'
import './Applications.css'

const statusLabels = {
  applied: 'Applied',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
  saved: 'Saved'
}

const statusBg = {
  applied: '#1a365d',
  interview: '#2e1065',
  offer: '#064e3b',
  rejected: '#450a0a',
  saved: '#451a03'
}

const statusText = {
  applied: '#60a5fa',
  interview: '#a78bfa',
  offer: '#34d399',
  rejected: '#f87171',
  saved: '#fbbf24'
}

const filters = ['all', 'applied', 'interview', 'offer', 'rejected', 'saved']

export default function Applications() {
  const [jobs, setJobs] = useState([])
  const [filter, setFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [editingJob, setEditingJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    loadJobs()
  }, [])

  const loadJobs = async () => {
    try {
      const response = await jobApi.getAll()
      setJobs(response.data)
    } catch (error) {
      toast.error('Failed to load jobs')
    } finally {
      setLoading(false)
    }
  }

  const filteredJobs = useMemo(() => {
    if (filter === 'all') return jobs
    return jobs.filter(j => j.status === filter)
  }, [jobs, filter])

  const handleAdd = () => {
    setEditingJob(null)
    setShowModal(true)
  }

  const handleEdit = (job) => {
    setEditingJob(job)
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this application?')) return
    try {
      await jobApi.delete(id)
      setJobs(prev => prev.filter(j => j.id !== id))
      toast.success('Application deleted')
    } catch (error) {
      toast.error('Failed to delete')
    }
  }

  const handleSave = async (formData) => {
    try {
      if (editingJob) {
        const response = await jobApi.update(editingJob.id, formData)
        setJobs(prev => prev.map(j => j.id === editingJob.id ? response.data : j))
        toast.success('Application updated')
      } else {
        const response = await jobApi.create(formData)
        setJobs(prev => [...prev, response.data])
        toast.success('Application added')
      }
      setShowModal(false)
    } catch (error) {
      toast.error('Failed to save')
    }
  }

  const handleStatusChange = async (id, newStatus) => {
    try {
      const job = jobs.find(j => j.id === id)
      await jobApi.update(id, { ...job, status: newStatus })
      setJobs(prev => prev.map(j => j.id === id ? { ...j, status: newStatus } : j))
    } catch (error) {
      toast.error('Failed to update status')
    }
  }

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div className="section">
      <div className="section-header">
        <h3 className="section-title">All Applications</h3>
        <button className="btn btn-primary" onClick={handleAdd}><Plus /> Add Application</button>
      </div>

      <div className="filters">
        {filters.map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'All' : statusLabels[f]}
          </button>
        ))}
      </div>

      {filteredJobs.length === 0 ? (
        <div className="empty-state">
          <Inbox />
          <p>No applications found. Add your first job application!</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Position</th>
                <th>Link</th>
                <th>Date Applied</th>
                <th>Status</th>
                <th>Follow-up</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.map(job => (
                <tr key={job.id}>
                  <td><strong>{job.company}</strong></td>
                  <td>{job.title}</td>
                  <td className="link-cell">
                    {job.link && (
                      <a href={job.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink /> View
                      </a>
                    )}
                  </td>
                  <td>{job.dateApplied}</td>
                  <td>
                    <select
                      className="status-select"
                      value={job.status}
                      onChange={(e) => handleStatusChange(job.id, e.target.value)}
                    >
                      {Object.entries(statusLabels).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </td>
                  <td>{job.followUpDate || '-'}</td>
                  <td>
                    <div className="actions">
                      <button className="action-btn" onClick={() => handleEdit(job)} title="Edit"><Edit /></button>
                      <button className="action-btn delete" onClick={() => handleDelete(job.id)} title="Delete"><Trash /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <JobModal
          job={editingJob}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}
    </div>
  )
}
