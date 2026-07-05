import React, { useState, useEffect } from 'react';
import { Plus, Clock, Dumbbell, BarChart } from 'lucide-react';
import { getWorkoutPlans } from '../../services/workoutService';
import Card, { CardContent } from '../../components/common/Card';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

const WorkoutPlans = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const data = await getWorkoutPlans();
        setWorkouts(Array.isArray(data) ? data : data.items || []);
      } catch (error) {
        console.error('Failed to fetch workout plans:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchWorkouts();
  }, []);

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title" style={{ fontFamily: 'var(--font-heading)' }}>Workout Plans</h1>
          <p className="page-subtitle">Manage training programs and routines</p>
        </div>
        <Button icon={<Plus size={18} />}>
          New Program
        </Button>
      </div>

      {loading ? (
        <Loader />
      ) : workouts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
          No workout plans available. Create one to get started.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {workouts.map(workout => (
            <Card key={workout.id} style={{ display: 'flex', flexDirection: 'column' }}>
              <CardContent style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)' }}>{workout.name}</h3>
                  <Button variant="outline" size="sm">Edit</Button>
                </div>
                
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flex: 1 }}>
                  {workout.description || 'No description provided.'}
                </p>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                    <Clock size={16} /> <span style={{ fontSize: '0.875rem' }}>{workout.duration_weeks ? `${workout.duration_weeks} Weeks` : 'Ongoing'}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                    <BarChart size={16} /> <span style={{ fontSize: '0.875rem' }}>{workout.difficulty_level || 'All Levels'}</span>
                  </div>
                </div>
                
                <Button variant="outline" className="w-100 mt-auto">View Full Routine</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorkoutPlans;
