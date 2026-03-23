import { useState, useEffect } from 'react';
import api from '../api';

const CitizenDashboard = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });

  const fetchData = async () => {
    try {
      const [feedbacksRes, categoriesRes] = await Promise.all([
        api.get('/feedbacks'),
        api.get('/categories') // For the select dropdown, though usually only admins manage it, anyone can read it to submit
      ]);
      setFeedbacks(feedbacksRes.data);
      setCategories(categoriesRes.data);
      if (categoriesRes.data.length > 0) {
        setCategoryId(categoriesRes.data[0].id);
      }
    } catch (error) {
      console.error('Failed to fetch data', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage({ text: '', type: '' });

    try {
      await api.post('/feedbacks', {
        title,
        description,
        categoryId: parseInt(categoryId)
      });
      setMessage({ text: 'Feedback submitted successfully!', type: 'success' });
      setTitle('');
      setDescription('');
      fetchData(); // refresh list
    } catch (error) {
      setMessage({ text: 'Failed to submit feedback.', type: 'danger' });
    }
    setIsSubmitting(false);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING': return <span className="badge badge-pending">Pending</span>;
      case 'IN_PROGRESS': return <span className="badge badge-progress">In Progress</span>;
      case 'RESOLVED': return <span className="badge badge-resolved">Resolved</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  return (
    <div className="container animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-3">
        
        {/* Submit Form */}
        <div className="glass-panel" style={{ height: 'fit-content' }}>
          <h3>Submit Feedback</h3>
          {message.text && (
            <div style={{ color: `var(--${message.type})`, marginBottom: '1rem', padding: '0.5rem', background: `rgba(var(--${message.type}-rgb), 0.1)`, borderRadius: '4px' }}>
              {message.text}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="input-label">Category</label>
              <select 
                className="glass-input" 
                value={categoryId} 
                onChange={(e) => setCategoryId(e.target.value)}
                required
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id} style={{color: 'black'}}>{cat.name}</option>
                ))}
              </select>
            </div>
            
            <div className="input-group">
              <label className="input-label">Title</label>
              <input 
                type="text" 
                className="glass-input" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                required 
                placeholder="Brief summary"
              />
            </div>
            
            <div className="input-group">
              <label className="input-label">Description</label>
              <textarea 
                className="glass-input" 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                required 
                placeholder="Detailed description of your issue or suggestion..."
                rows="4"
              />
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isSubmitting || categories.length === 0}>
              {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
            </button>
            {categories.length === 0 && <small style={{ color: 'var(--warning)', display: 'block', mt: 1 }}>No categories available.</small>}
          </form>
        </div>

        {/* Feedback List */}
        <div className="md:col-span-2 space-y-4">
          <h3>Your Submissions</h3>
          {feedbacks.length === 0 ? (
            <div className="glass-panel" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              You haven't submitted any feedback yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2">
              {feedbacks.map(f => (
                <div key={f.id} className="glass-panel" style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <h4 style={{ margin: 0, color: 'var(--primary)' }}>{f.title}</h4>
                    {getStatusBadge(f.status)}
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    <strong>Category:</strong> {f.categoryName}
                  </p>
                  <p style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>
                    {f.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
};

export default CitizenDashboard;
