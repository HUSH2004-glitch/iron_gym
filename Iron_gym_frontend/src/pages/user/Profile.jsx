import React, { useState } from 'react';
import { User, Mail, Camera } from 'lucide-react';

const Profile = () => {
  const [formData, setFormData] = useState({
    name: 'Admin User',
    email: 'admin@ironcore.gym',
    bio: 'Senior Gym Manager at IronCore.'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="page-header">
        <h1 className="page-title">My Profile</h1>
        <p className="page-subtitle">Manage your personal information</p>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="d-flex align-center gap-2">
          <div className="avatar" style={{ width: '80px', height: '80px', fontSize: '2rem', position: 'relative' }}>
            AD
            <button className="btn btn-primary btn-sm" style={{ position: 'absolute', bottom: '-10px', right: '-10px', borderRadius: '50%', padding: '0.5rem' }}>
              <Camera size={14} />
            </button>
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Admin User</h3>
            <span className="text-secondary">Administrator</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div className="form-group">
            <label className="text-sm font-medium mb-1 d-flex">Full Name</label>
            <div className="input-with-icon" style={{ width: '100%' }}>
              <User className="input-icon" size={18} />
              <input type="text" name="name" value={formData.name} onChange={handleChange} />
            </div>
          </div>
          <div className="form-group">
            <label className="text-sm font-medium mb-1 d-flex">Email Address</label>
            <div className="input-with-icon" style={{ width: '100%' }}>
              <Mail className="input-icon" size={18} />
              <input type="email" name="email" value={formData.email} onChange={handleChange} />
            </div>
          </div>
        </div>
        
        <div className="form-group">
          <label className="text-sm font-medium mb-1 d-flex">Bio</label>
          <textarea 
            name="bio"
            value={formData.bio} 
            onChange={handleChange}
            style={{ 
              width: '100%', 
              minHeight: '100px', 
              padding: '1rem',
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--border-radius-md)',
              color: 'var(--text-primary)',
              resize: 'vertical'
            }} 
          />
        </div>

        <div className="d-flex justify-between mt-4">
          <button className="btn btn-outline">Cancel</button>
          <button className="btn btn-primary">Save Changes</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
