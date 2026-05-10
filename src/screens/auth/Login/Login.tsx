import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { authService } from '@services/firebase/firebase.service';
import { ROUTES, AUTH_MESSAGES } from '@constants/index';
import { Input } from '@components/ui/Input';
import { Button } from '@components/ui/Button';
import { NotificationPopup } from '@components/common/NotificationPopup';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const Login: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onSubmit'
  });

  // Sync form errors to the notification popup
  React.useEffect(() => {
    const errorKeys = Object.keys(errors);
    if (errorKeys.length > 0) {
      const firstError = errors[errorKeys[0] as keyof LoginFormValues];
      if (firstError?.message) {
        setError(firstError.message);
      }
    }
  }, [errors]);

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setError(null);
      await authService.login(data.email, data.password);
    } catch (err: any) {
      setError(err.message || AUTH_MESSAGES.GENERIC_ERROR);
    }
  };

  return (
    <div>
      <NotificationPopup 
        isOpen={!!error}
        message={error || ''}
        type="danger"
        onClose={() => setError(null)}
      />

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
        <div style={{ 
          padding: '12px', 
          backgroundColor: '#f4f8ec', 
          borderRadius: '16px', 
          color: '#8cb02c',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <ClipboardList size={28} strokeWidth={2.5} />
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <h2 style={{ 
          fontSize: '1.5rem', 
          fontWeight: '800', 
          color: '#0f172a', 
          marginBottom: '4px', 
          letterSpacing: '-0.02em',
          fontFamily: "'Plus Jakarta Sans', sans-serif"
        }}>
          Client Portal
        </h2>
        <p style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: '500' }}>
          Access all your products in one place
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: '16px' }}>
          <Input
            label="Email"
            type="email"
            placeholder="you@company.com"
            {...register('email')}
            style={{ 
              backgroundColor: '#ffffff', 
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              padding: '10px 14px',
              fontSize: '0.875rem'
            }}
          />
        </div>
        
        <div style={{ marginBottom: '20px', position: 'relative' }}>
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            {...register('password')}
            style={{ 
              backgroundColor: '#ffffff', 
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              padding: '10px 42px 10px 14px',
              fontSize: '0.875rem'
            }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: 'absolute',
              right: '12px',
              bottom: '10px',
              background: 'none',
              border: 'none',
              padding: '4px',
              cursor: 'pointer',
              color: '#94a3b8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#749232')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <Button 
          type="submit" 
          style={{ 
            width: '100%', 
            height: '48px', 
            borderRadius: '10px', 
            fontSize: '0.9375rem', 
            backgroundColor: '#749232', 
            color: '#ffffff',
            fontWeight: '700',
            border: 'none',
            boxShadow: '0 4px 10px rgba(116, 146, 50, 0.15)',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          isLoading={isSubmitting}
        >
          Sign In
        </Button>
      </form>

      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <a href="#" style={{ fontSize: '0.8125rem', color: '#64748b', textDecoration: 'none', fontWeight: '500' }}>
          Forgot password?
        </a>
      </div>

      <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.875rem' }}>
        <span style={{ color: '#64748b', fontWeight: '500' }}>Don't have an account? </span>
        <button 
          onClick={() => navigate(ROUTES.REGISTER)}
          style={{ 
            background: 'none', 
            border: 'none', 
            color: '#749232', 
            fontWeight: '700', 
            cursor: 'pointer',
            padding: 0,
            fontSize: '0.875rem',
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }}
        >
          Register Organization
        </button>
      </div>
    </div>
  );
};

export default Login;
