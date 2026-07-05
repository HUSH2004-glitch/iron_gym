import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Activity, 
  DollarSign, 
  UserPlus 
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { getDashboardSummary, getChartData } from '../../services/dashboardService';
import { useAuth } from '../../context/AuthContext';
import Card, { CardHeader, CardContent } from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import './dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [summaryData, chartsData] = await Promise.all([
          getDashboardSummary(),
          getChartData('7m')
        ]);
        setSummary(summaryData);
        setChartData(chartsData);
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <Loader text="Loading dashboard..." fullScreen />;
  }

  // Fallbacks if data fails to load
  const stats = summary || { total_members: 0, active_workouts: 0, monthly_revenue: 0, new_signups: 0 };
  const data = chartData.length > 0 ? chartData : [
    { name: 'Jan', revenue: 0, members: 0 },
    { name: 'Feb', revenue: 0, members: 0 },
    { name: 'Mar', revenue: 0, members: 0 }
  ];

  return (
    <div className="dashboard-container">
      <div className="page-header">
        <h1 className="page-title" style={{ fontFamily: 'var(--font-heading)' }}>Dashboard</h1>
        <p className="page-subtitle">Welcome back, {user?.name || 'Admin'}! Here's what's happening today.</p>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Members" value={stats.total_members} icon={<Users />} trend="+12%" positive />
        <StatCard title="Active Workouts" value={stats.active_workouts} icon={<Activity />} trend="+5%" positive />
        <StatCard title="Monthly Revenue" value={`$${stats.monthly_revenue.toLocaleString()}`} icon={<DollarSign />} trend="+18%" positive />
        <StatCard title="New Signups" value={stats.new_signups} icon={<UserPlus />} trend="-2%" positive={false} />
      </div>

      <div className="quick-links-grid">
        <Card className="quick-link-card">
          <CardHeader>
            <h3 style={{ fontFamily: 'var(--font-heading)' }}>Quick Access</h3>
          </CardHeader>
          <CardContent>
            <div className="quick-links">
              <Link className="btn btn-outline" to="/members">Members</Link>
              <Link className="btn btn-outline" to="/membership-plans">Memberships</Link>
              <Link className="btn btn-outline" to="/workout-plans">Workouts</Link>
              <Link className="btn btn-outline" to="/profile">Profile</Link>
              <Link className="btn btn-outline" to="/settings">Settings</Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="charts-grid">
        <Card className="chart-card">
          <CardHeader>
            <h3 style={{ fontFamily: 'var(--font-heading)' }}>Revenue Overview</h3>
          </CardHeader>
          <CardContent style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-color)' }}
                  itemStyle={{ color: 'var(--accent-primary)' }}
                />
                <Line type="monotone" dataKey="revenue" stroke="var(--accent-primary)" strokeWidth={3} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="chart-card">
          <CardHeader>
            <h3 style={{ fontFamily: 'var(--font-heading)' }}>Member Growth</h3>
          </CardHeader>
          <CardContent style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-color)' }}
                  cursor={{ fill: 'var(--bg-surface-hover)' }}
                />
                <Bar dataKey="members" fill="var(--accent-secondary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, trend, positive }) => (
  <Card className="stat-card">
    <div className="stat-header" style={{ padding: '1.25rem 1.5rem 0 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span className="stat-title" style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500 }}>{title}</span>
      <div className="stat-icon" style={{ color: 'var(--accent-primary)' }}>{icon}</div>
    </div>
    <div className="stat-body" style={{ padding: '1rem 1.5rem 1.5rem 1.5rem' }}>
      <h2 className="stat-value" style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{value}</h2>
      <span className={`stat-trend ${positive ? 'positive' : 'negative'}`} style={{ color: positive ? 'var(--status-success)' : 'var(--status-error)', fontSize: '0.875rem' }}>
        {trend} from last month
      </span>
    </div>
  </Card>
);

export default Dashboard;
