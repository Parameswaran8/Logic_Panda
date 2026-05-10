import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@constants/index';
import { Button } from '@components/ui/Button';
import { ThemeToggle } from '@components/common/ThemeToggle';
import { ArrowRight, Zap, Shield, BarChart3, Globe, ClipboardList } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div style={{ 
      backgroundColor: '#f8fafc', 
      color: '#0f172a', 
      minHeight: '100vh',
      fontFamily: "'Inter', sans-serif"
    }}>
      {/* Navigation */}
      <nav style={{
        padding: '16px 5%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'fixed',
        width: '100%',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(12px)',
        backgroundColor: 'rgba(248, 250, 252, 0.8)',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ 
            padding: '8px', 
            backgroundColor: '#f4f8ec', 
            borderRadius: '10px', 
            color: '#8cb02c',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <ClipboardList size={20} strokeWidth={2.5} />
          </div>
          <div style={{ 
            fontSize: '1.25rem', 
            fontWeight: '800', 
            color: '#0f172a',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            letterSpacing: '-0.02em'
          }}>
            Logic Panda
          </div>
        </div>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <ThemeToggle />
          <Link to={ROUTES.LOGIN} style={{ 
            fontWeight: 600, 
            color: '#64748b', 
            textDecoration: 'none',
            fontSize: '0.9rem'
          }}>
            Login
          </Link>

          <Link to={ROUTES.REGISTER} style={{ textDecoration: 'none' }}>
            <Button style={{ 
              backgroundColor: '#749232', 
              color: 'white', 
              borderRadius: '10px',
              padding: '8px 20px',
              fontSize: '0.9rem',
              fontWeight: '700',
              border: 'none'
            }}>
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        padding: '160px 5% 100px',
        textAlign: 'center',
        background: 'radial-gradient(circle at 50% 50%, rgba(140, 176, 44, 0.08), transparent)'
      }}>
        <div style={{ 
          display: 'inline-flex', 
          padding: '6px 16px', 
          backgroundColor: '#f4f8ec', 
          borderRadius: '100px',
          color: '#749232',
          fontSize: '0.875rem',
          fontWeight: '700',
          marginBottom: '24px',
          fontFamily: "'Plus Jakarta Sans', sans-serif"
        }}>
          Now in Beta • Enterprise v2.0
        </div>
        <h1 style={{ 
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', 
          fontWeight: '800', 
          lineHeight: 1.15,
          marginBottom: '28px',
          letterSpacing: '-0.04em',
          color: '#0f172a',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          maxWidth: '1000px',
          margin: '0 auto 28px'
        }}>
          Powering the next <span style={{ color: '#8cb02c' }}>Logic</span> <br />
          of enterprise solutions.
        </h1>
        <p style={{ 
          fontSize: '1.2rem', 
          color: '#64748b', 
          maxWidth: '640px', 
          margin: '0 auto 48px',
          lineHeight: 1.6,
          fontWeight: '500'
        }}>
          Streamline your workflow, secure your data, and scale your business with Logic Panda's advanced portal architecture.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <Link to={ROUTES.REGISTER} style={{ textDecoration: 'none' }}>
            <Button size="lg" style={{ 
              padding: '16px 36px', 
              fontSize: '1rem', 
              fontWeight: '700',
              backgroundColor: '#749232',
              borderRadius: '14px',
              border: 'none',
              boxShadow: '0 10px 15px -3px rgba(116, 146, 50, 0.2)'
            }} rightIcon={<ArrowRight size={20} />}>
              Start for Free
            </Button>
          </Link>
          <Button variant="secondary" style={{ 
            padding: '16px 36px', 
            fontSize: '1rem', 
            fontWeight: '700',
            backgroundColor: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: '14px',
            color: '#0f172a'
          }}>
            Book a Demo
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section style={{ padding: '80px 5% 120px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '24px' 
        }}>
          <FeatureCard 
            icon={<Zap size={24} color="#8cb02c" />} 
            title="Blazing Fast" 
            description="Optimized with Vite and React for near-instant load times and smooth transitions."
          />
          <FeatureCard 
            icon={<Shield size={24} color="#8cb02c" />} 
            title="Enterprise Security" 
            description="Robust authentication powered by Firebase with multi-layer security protocols."
          />
          <FeatureCard 
            icon={<BarChart3 size={24} color="#8cb02c" />} 
            title="Real-time Analytics" 
            description="Visualize your business growth with our advanced dashboard and tracking tools."
          />
          <FeatureCard 
            icon={<Globe size={24} color="#8cb02c" />} 
            title="Global Scale" 
            description="Built to scale across regions with consistent performance and high availability."
          />
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        padding: '60px 5%', 
        borderTop: '1px solid #e2e8f0',
        textAlign: 'center',
        color: '#94a3b8',
        fontSize: '0.875rem',
        fontWeight: '500'
      }}>
        © 2026 Logic Panda Global Inc. All rights reserved.
      </footer>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({
  icon, title, description
}) => (
  <div style={{ 
    padding: '40px', 
    backgroundColor: 'white',
    borderRadius: '24px',
    border: '1px solid #f1f5f9',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)',
    transition: 'all 0.3s ease'
  }}>
    <div style={{ 
      marginBottom: '24px',
      width: '48px',
      height: '48px',
      backgroundColor: '#f8fafc',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>{icon}</div>
    <h3 style={{ 
      marginBottom: '12px', 
      fontSize: '1.25rem', 
      fontWeight: '700',
      color: '#0f172a',
      fontFamily: "'Plus Jakarta Sans', sans-serif"
    }}>{title}</h3>
    <p style={{ color: '#64748b', lineHeight: 1.6, fontSize: '0.95rem', fontWeight: '500' }}>{description}</p>
  </div>
);

export default Home;
