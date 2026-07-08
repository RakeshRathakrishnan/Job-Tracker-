import { useState, useEffect } from 'react'
import { X } from './Icons'
import './JobModal.css'

const statusOptions = [
  { value: 'applied', label: 'Applied' },
  { value: 'interview', label: 'Interview' },
  { value: 'offer', label: 'Offer' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'saved', label: 'Saved' }
]

export default function JobModal({ job, onClose, onSave }) {
  const today = new Date().toISOString().split('T')[0]
  const [formData, setFormData] = useState({
    company: '', title: '', link: '', dateApplied: today,
    status: 'applied', notes: '', followUpDate: ''
  })

  useEffect(() => {
    if (job) {
      setFormData({ ...job })
    }
  }, [job])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{job ? 'Edit Application' : 'Add New Application'}</h2>
          <button className="close-btn" onClick={onClose}><X /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Company Name *</label>
            <input className="form-input" required value={formData.company}
              onChange={e => setFormData({...formData, company: e.target.value})}
              placeholder="e.g. Google" />
          </div>

          <div className="form-group">
            <label className="form-label">Job Title *</label>
            <input className="form-input" required value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              placeholder="e.g. Senior Frontend Engineer" />
          </div>

          <div className="form-group">
            <label className="form-label">Job Link</label>
            <input className="form-input" type="url" value={formData.link}
              onChange={e => setFormData({...formData, link: e.target.value})}
              placeholder="https://..." />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Date Applied *</label>
              <input className="form-input" type="date" required value={formData.dateApplied}
                onChange={e => setFormData({...formData, dateApplied: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-select" value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value})}>
                {statusOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Follow-up Date</label>
            <input className="form-input" type="date" value={formData.followUpDate}
              onChange={e => setFormData({...formData, followUpDate: e.target.value})} />
          </div>

          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea className="form-textarea" value={formData.notes}
              onChange={e => setFormData({...formData, notes: e.target.value})}
              placeholder="Interview details, contacts, reminders..." />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{job ? 'Update' : 'Add'} Application</button>
          </div>
        </form>
      </div>
    </div>
  )
}
