import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Mail, Phone, Calendar, Award, Activity } from 'lucide-react';
import { getMember, deleteMember } from '../../services/memberService';
import Card, { CardContent } from '../../components/common/Card';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import toast from 'react-hot-toast';

const MemberDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMemberDetails = async () => {
      try {
        const data = await getMember(id);
        setMember(data);
      } catch (error) {
        console.error('Failed to fetch member details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMemberDetails();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        await deleteMember(id);
        toast.success('Member deleted successfully');
        navigate('/members');
      } catch (error) {
        console.error('Failed to delete member:', error);
      }
    }
  };

  if (loading) return <Loader fullScreen />;
  if (!member) return <div style={{ textAlign: 'center', padding: '3rem' }}>Member not found.</div>;

  return (
    <div className="members-container">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Button variant="outline" size="sm" onClick={() => navigate('/members')}>
            <ArrowLeft size={16} /> Back
          </Button>
          <h1 className="page-title" style={{ fontFamily: 'var(--font-heading)' }}>Member Profile</h1>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button variant="outline" icon={<Edit size={16} />}>Edit</Button>
          <Button variant="danger" icon={<Trash2 size={16} />} onClick={handleDelete}>Delete</Button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem' }}>
        {/* Profile Card */}
        <Card style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '2rem' }}>
          <div className="avatar" style={{ width: '100px', height: '100px', fontSize: '2.5rem', marginBottom: '1rem' }}>
            {member.name.charAt(0).toUpperCase()}
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)' }}>{member.name}</h2>
          <span className={`badge ${member.is_active !== false ? 'badge-active' : 'badge-inactive'} mt-1 mb-4`}>
            {member.is_active !== false ? 'Active' : 'Inactive'}
          </span>
          
          <div style={{ width: '100%', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Mail size={18} style={{ color: 'var(--text-secondary)' }} />
              <span>{member.email}</span>
            </div>
            {member.phone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Phone size={18} style={{ color: 'var(--text-secondary)' }} />
                <span>{member.phone}</span>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Calendar size={18} style={{ color: 'var(--text-secondary)' }} />
              <span>Joined {new Date(member.created_at || Date.now()).toLocaleDateString()}</span>
            </div>
          </div>
        </Card>

        {/* Stats & Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
            <Card>
              <CardContent>
                <div style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Award size={18}/> Membership Plan</div>
                <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)' }}>{member.plan?.name || 'Standard'}</h3>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <div style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Activity size={18}/> Status</div>
                <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)' }}>{member.is_active !== false ? 'Good Standing' : 'Suspended'}</h3>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardContent>
              <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Recent Activity</h3>
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)', background: 'var(--bg-elevated)', borderRadius: 'var(--border-radius-md)' }}>
                No recent activity logs available.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MemberDetails;
