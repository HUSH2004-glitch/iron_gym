import React, { useState, useEffect } from 'react';
import { Search, Plus, Filter, Eye, Edit, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { getMembers, deleteMember } from '../../services/memberService';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Table from '../../components/common/Table';
import Loader from '../../components/common/Loader';
import toast from 'react-hot-toast';
import './members.css';

const Members = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const data = await getMembers(page, 10, searchTerm);
      // Assuming API returns array or { items, total }
      setMembers(Array.isArray(data) ? data : data.items || []);
    } catch (error) {
      console.error('Failed to fetch members:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchMembers();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, page]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        await deleteMember(id);
        toast.success('Member deleted successfully');
        fetchMembers();
      } catch (error) {
        console.error('Failed to delete member:', error);
      }
    }
  };

  const columns = [
    {
      header: 'Member',
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '0.8rem' }}>{row.name.charAt(0).toUpperCase()}</div>
          <span style={{ fontWeight: 500, fontFamily: 'var(--font-heading)' }}>{row.name}</span>
        </div>
      )
    },
    {
      header: 'Contact',
      render: (row) => <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{row.email}</span>
    },
    {
      header: 'Status',
      render: (row) => (
        <span className={`badge ${row.is_active !== false ? 'badge-active' : 'badge-inactive'}`}>
          {row.is_active !== false ? 'Active' : 'Inactive'}
        </span>
      )
    },
    {
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
          <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); navigate(`/members/${row.id}`); }}>
            <Eye size={16} />
          </Button>
          <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); /* handle edit */ }}>
            <Edit size={16} />
          </Button>
          <Button variant="danger" size="sm" onClick={(e) => handleDelete(row.id, e)}>
            <Trash2 size={16} />
          </Button>
        </div>
      )
    }
  ];

  return (
    <div className="members-container">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title" style={{ fontFamily: 'var(--font-heading)' }}>Members</h1>
          <p className="page-subtitle">Manage your elite gym members</p>
        </div>
        <Button icon={<Plus size={18} />}>
          Add Member
        </Button>
      </div>

      <Card>
        <div className="members-toolbar" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)' }}>
          <div className="search-bar" style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-elevated)', padding: '0.5rem 1rem', borderRadius: 'var(--border-radius-full)', width: '300px' }}>
            <Search size={18} style={{ color: 'var(--text-secondary)', marginRight: '0.5rem' }} />
            <input 
              type="text" 
              placeholder="Search members..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', color: 'var(--text-primary)', width: '100%' }}
            />
          </div>
          <Button variant="outline" icon={<Filter size={18} />}>
            Filters
          </Button>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <>
            <Table 
              columns={columns} 
              data={members} 
              onRowClick={(row) => navigate(`/members/${row.id}`)}
              emptyText="No members found matching your search."
            />
            
            <div className="pagination" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Page {page}
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>Previous</Button>
                <Button variant="outline" size="sm" onClick={() => setPage(p => p + 1)}>Next</Button>
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  );
};

export default Members;
