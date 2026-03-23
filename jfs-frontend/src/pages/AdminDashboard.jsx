import { useState, useEffect } from 'react';
import api from '../api';

const AdminDashboard = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [categories, setCategories] = useState([]);
  
  // Category Form
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');

  const fetchData = async () => {
    try {
      const [feedbacksRes, categoriesRes] = await Promise.all([
        api.get('/feedbacks'),
        api.get('/categories')
      ]);
      setFeedbacks(feedbacksRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      console.error('Error fetching admin data', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await api.patch(`/feedbacks/${id}/status`, { status: newStatus });
      fetchData();
    } catch (error) {
      console.error('Failed to update status', error);
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      await api.post('/categories', { name: catName, description: catDesc });
      setCatName('');
      setCatDesc('');
      fetchData();
    } catch (error) {
      console.error('Failed to create category', error);
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm('Are you sure? This might fail if there are feedbacks using this category.')) {
      try {
        await api.delete(`/categories/${id}`);
        fetchData();
      } catch (error) {
        alert('Failed to delete category. It might be in use.');
      }
    }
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
      <h2 className="text-gradient">Admin Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3" style={{ marginTop: '2rem' }}>
        
        {/* Categories Management */}
        <div className="glass-panel" style={{ height: 'fit-content' }}>
          <h3>Service Categories</h3>
          
          <form onSubmit={handleCreateCategory} style={{ marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)' }}>
            <div className="input-group">
              <input 
                type="text" 
                className="glass-input" 
                value={catName} 
                onChange={(e) => setCatName(e.target.value)} 
                required 
                placeholder="Category Name"
              />
            </div>
            <div className="input-group">
              <input 
                type="text" 
                className="glass-input" 
                value={catDesc} 
                onChange={(e) => setCatDesc(e.target.value)} 
                placeholder="Description"
              />
            </div>
            <button type="submit" className="btn btn-outline" style={{ width: '100%' }}>Add Category</button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {categories.map(cat => (
              <div key={cat.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: '8px' }}>
                <span style={{ fontWeight: 500 }}>{cat.name}</span>
                <button onClick={() => handleDeleteCategory(cat.id)} style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontWeight: 'bold' }}>&times;</button>
              </div>
            ))}
            {categories.length === 0 && <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No categories created.</span>}
          </div>
        </div>

        {/* Feedbacks Management */}
        <div className="md:col-span-2">
          <h3>All Platform Feedbacks</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {feedbacks.length === 0 ? (
              <div className="glass-panel" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                No feedback submissions yet.
              </div>
            ) : feedbacks.map(f => (
              <div key={f.id} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ margin: 0, color: 'var(--primary)', marginBottom: '0.25rem' }}>{f.title}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>By: {f.userName} ({f.userEmail}) | Category: {f.categoryName}</span>
                  </div>
                  {getStatusBadge(f.status)}
                </div>
                
                <p style={{ fontSize: '0.95rem', lineHeight: '1.5', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                  {f.description}
                </p>
                
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', alignItems: 'center', marginTop: '0.5rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Update Status:</span>
                  <select 
                    className="glass-input" 
                    style={{ padding: '0.4rem 0.75rem', width: 'auto' }}
                    value={f.status}
                    onChange={(e) => handleUpdateStatus(f.id, e.target.value)}
                  >
                    <option value="PENDING" style={{color: 'black'}}>Pending</option>
                    <option value="IN_PROGRESS" style={{color: 'black'}}>In Progress</option>
                    <option value="RESOLVED" style={{color: 'black'}}>Resolved</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default AdminDashboard;
