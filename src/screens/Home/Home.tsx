import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES, APP_NAME } from '@constants/index';
import { Button } from '@components/ui/Button';
import { ThemeToggle } from '@components/common/ThemeToggle';
import { ArrowRight, Zap, Shield, BarChart3, Globe } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-main)', minHeight: '100vh' }}>
      {/* Navigation */}
      <nav style={{
        padding: '24px 5%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'fixed',
        width: '100%',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--border)'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)' }}>{APP_NAME}</div>
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          <ThemeToggle />
          <Link to={ROUTES.LOGIN} style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Login</Link>

          <Link to={ROUTES.REGISTER}>
            <Button>Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        padding: '160px 5% 100px',
        textAlign: 'center',
        background: 'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.15), transparent)'
      }}>
        <h1 style={{ 
          fontSize: 'clamp(2.5rem, 8vw, 5rem)', 
          fontWeight: '900', 
          lineHeight: 1.1,
          marginBottom: '24px',
          letterSpacing: '-0.05em'
        }}>
          Powering the next <span style={{ color: 'var(--primary)' }}>Logic</span> <br />
          of enterprise solutions.
        </h1>
        <p style={{ 
          fontSize: '1.25rem', 
          color: 'var(--text-muted)', 
          maxWidth: '700px', 
          margin: '0 auto 40px',
          lineHeight: 1.6
        }}>
          Streamline your workflow, secure your data, and scale your business with Logic Panda's advanced portal architecture.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <Link to={ROUTES.REGISTER}>
            <Button size="lg" style={{ padding: '16px 32px', fontSize: '1.1rem' }} rightIcon={<ArrowRight size={20} />}>
              Start for Free
            </Button>
          </Link>
          <Button variant="secondary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
            Book a Demo
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section style={{ padding: '100px 5%' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '32px' 
        }}>
          <FeatureCard 
            icon={<Zap color="var(--primary)" />} 
            title="Blazing Fast" 
            description="Optimized with Vite and React for near-instant load times and smooth transitions."
          />
          <FeatureCard 
            icon={<Shield color="var(--primary)" />} 
            title="Enterprise Security" 
            description="Robust authentication powered by Firebase with multi-layer security protocols."
          />
          <FeatureCard 
            icon={<BarChart3 color="var(--primary)" />} 
            title="Real-time Analytics" 
            description="Visualize your business growth with our advanced dashboard and tracking tools."
          />
          <FeatureCard 
            icon={<Globe color="var(--primary)" />} 
            title="Global Scale" 
            description="Built to scale across regions with consistent performance and high availability."
          />
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        padding: '60px 5%', 
        borderTop: '1px solid var(--glass-border)',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.875rem'
      }}>
        © 2026 {APP_NAME} Inc. All rights reserved.
      </footer>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({
  icon, title, description
}) => (
  <div className="glass-card" style={{ padding: '32px', transition: 'transform 0.3s ease' }}>
    <div style={{ marginBottom: '20px' }}>{icon}</div>
    <h3 style={{ marginBottom: '12px', fontSize: '1.25rem' }}>{title}</h3>
    <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{description}</p>
  </div>
);

export default Home;
