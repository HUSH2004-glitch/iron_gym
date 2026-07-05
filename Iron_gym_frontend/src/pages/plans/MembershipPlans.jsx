import React, { useState, useEffect } from 'react';
import { Check, Plus } from 'lucide-react';
import { getMembershipPlans } from '../../services/membershipService';
import Card, { CardContent } from '../../components/common/Card';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import toast from 'react-hot-toast';

const MembershipPlans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const data = await getMembershipPlans();
        setPlans(Array.isArray(data) ? data : data.items || []);
      } catch (error) {
        console.error('Failed to fetch membership plans:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title" style={{ fontFamily: 'var(--font-heading)' }}>Membership Plans</h1>
          <p className="page-subtitle">Manage available subscription tiers</p>
        </div>
        <Button icon={<Plus size={18} />}>
          Create Plan
        </Button>
      </div>

      {loading ? (
        <Loader />
      ) : plans.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
          No membership plans available. Create one to get started.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
          {plans.map((plan, index) => {
            const isPopular = index === 1; // Dummy popular logic for visual, adjust as needed
            return (
              <Card key={plan.id} style={{ position: 'relative', border: isPopular ? '2px solid var(--accent-primary)' : 'var(--glass-border)', display: 'flex', flexDirection: 'column' }}>
                {isPopular && (
                  <span className="badge badge-active" style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'var(--accent-primary)', color: 'black', border: 'none', padding: '0.25rem 1rem' }}>
                    Most Popular
                  </span>
                )}
                <CardContent style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ textAlign: 'center', marginBottom: '2rem', marginTop: isPopular ? '1rem' : '0' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>{plan.name}</h3>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: '0.25rem' }}>
                      <span style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>${plan.price}</span>
                      <span className="text-secondary">/{plan.duration_days} days</span>
                    </div>
                  </div>

                  <div style={{ flex: 1, marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                    {plan.description || 'Access to premium gym facilities and exclusive perks.'}
                  </div>

                  <Button variant={isPopular ? 'primary' : 'outline'} className="w-100 mt-auto">
                    Edit Plan
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MembershipPlans;
