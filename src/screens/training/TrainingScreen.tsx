import React from 'react';
import { Video, Play, Clock, BookOpen, Search, Star } from 'lucide-react';

const TrainingScreen: React.FC = () => {
  const courses = [
    { id: 1, title: 'Introduction to Logic Panda', duration: '45m', lessons: 12, rating: 4.8, category: 'Onboarding' },
    { id: 2, title: 'Advanced Form Building', duration: '2h 30m', lessons: 24, rating: 4.9, category: 'Technical' },
    { id: 3, title: 'Data Security Best Practices', duration: '1h 15m', lessons: 8, rating: 4.7, category: 'Security' },
    { id: 4, title: 'Team Collaboration Tools', duration: '30m', lessons: 5, rating: 4.5, category: 'Productivity' },
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '8px' }}>Training & Learning</h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>Upskill your team with curated courses and interactive modules.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '32px' }}>
        <div>
          <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', overflowX: 'auto', paddingBottom: '8px' }}>
            <CategoryTab label="All Courses" active />
            <CategoryTab label="Technical" />
            <CategoryTab label="Security" />
            <CategoryTab label="Soft Skills" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {courses.map(course => (
              <div key={course.id} style={{ 
                backgroundColor: 'white', 
                borderRadius: '16px', 
                border: '1px solid #e5e7eb', 
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <div style={{ height: '160px', backgroundColor: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Video size={48} color="#9ca3af" />
                </div>
                <div style={{ padding: '20px' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '8px', textTransform: 'uppercase' }}>{course.category}</div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '12px', lineHeight: 1.4 }}>{course.title}</h3>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#6b7280' }}>
                      <Clock size={14} /> {course.duration}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#6b7280' }}>
                      <BookOpen size={14} /> {course.lessons} Lessons
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem', fontWeight: '600' }}>
                      <Star size={16} color="#f59e0b" fill="#f59e0b" /> {course.rating}
                    </div>
                    <button className="btn btn-primary" style={{ padding: '8px 16px', borderRadius: '8px' }}>
                      <Play size={14} fill="white" /> Start
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e5e7eb' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '16px' }}>Your Progress</h3>
            <div style={{ height: '8px', backgroundColor: '#f3f4f6', borderRadius: '4px', marginBottom: '12px', overflow: 'hidden' }}>
              <div style={{ width: '65%', height: '100%', backgroundColor: 'var(--primary)' }} />
            </div>
            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>You have completed <strong>8 of 12</strong> modules this month.</p>
          </div>

          <div style={{ backgroundColor: 'var(--primary)', padding: '24px', borderRadius: '16px', color: 'white' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '12px' }}>Certification</h3>
            <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '20px' }}>Complete the Data Security course to earn your 2024 compliance badge.</p>
            <button style={{ width: '100%', padding: '12px', backgroundColor: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '8px', color: 'white', fontWeight: '600', cursor: 'pointer' }}>
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CategoryTab: React.FC<{ label: string; active?: boolean }> = ({ label, active }) => (
  <button style={{ 
    padding: '10px 20px', 
    borderRadius: '10px', 
    backgroundColor: active ? 'var(--primary)' : 'white', 
    color: active ? 'white' : '#6b7280', 
    border: active ? 'none' : '1px solid #e5e7eb',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  }}>
    {label}
  </button>
);

export default TrainingScreen;
