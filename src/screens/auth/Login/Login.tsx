import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link } from 'react-router-dom';
import { authService } from '@services/firebase/firebase.service';
import { ROUTES, AUTH_MESSAGES } from '@constants/index';
import { Input } from '@components/ui/Input';
import { Button } from '@components/ui/Button';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const Login: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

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
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '2.25rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.025em' }}>
          Client <span style={{ color: 'var(--primary)' }}>Portal</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '8px', fontSize: '1rem' }}>
          Access all your products in one place
        </p>
      </div>
      
      {error && (
        <div style={{ 
          padding: '12px', 
          backgroundColor: 'rgba(239, 68, 68, 0.1)', 
          border: '1px solid var(--error)',
          borderRadius: '8px',
          color: 'var(--error)',
          fontSize: '0.875rem',
          marginBottom: '20px'
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Email"
          type="email"
          placeholder="rohit@ceoitbox.in"
          {...register('email')}
          error={errors.email?.message}
          style={{ backgroundColor: 'var(--glass-bg)', border: '1px solid var(--border)' }}
        />
        
        <Input
          label="Password"
          type="password"
          placeholder="•••••"
          {...register('password')}
          error={errors.password?.message}
          style={{ backgroundColor: 'var(--glass-bg)', border: '1px solid var(--border)' }}
        />


        <div style={{ textAlign: 'right', marginBottom: '24px' }}>
          <a href="#" style={{ fontSize: '0.875rem', color: 'var(--primary)', fontWeight: '500' }}>Forgot password?</a>
        </div>

        <Button 
          type="submit" 
          style={{ width: '100%', height: '48px', borderRadius: '12px', fontSize: '1rem' }}
          isLoading={isSubmitting}
        >
          Sign In
        </Button>
      </form>


      <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.875rem' }}>
        <span style={{ color: 'var(--text-muted)' }}>Don't have an account? </span>
        <Link to={ROUTES.REGISTER} style={{ fontWeight: 600 }}>Create an account</Link>
      </div>

      {/* Temporary Seed Button for Development */}
      {import.meta.env.DEV && (
        <div style={{ marginTop: '40px', borderTop: '1px dashed var(--border)', paddingTop: '20px' }}>
          <Button 
            variant="secondary" 
            style={{ width: '100%', opacity: 0.5 }}
            onClick={async () => {
              const email = 'superadmin@logicpanda.com';
              const password = 'password123';
              try {
                const { firestoreService } = await import('@services/firebase/firestore.service');
                const { ROLES } = await import('@constants/index');
                
                // Register in Auth
                const userCredential = await authService.register(email, password);
                
                // Create SuperAdmin profile in Firestore
                await firestoreService.createUserProfile(userCredential.user.uid, {
                  fullName: 'System SuperAdmin',
                  username: 'superadmin',
                  email: email,
                  password: password,
                  role: ROLES.SUPER_ADMIN,
                  userRole: 'SuperAdmin',
                  companyId: 'system_root',
                  companyName: 'Logic Panda Global',
                  companyAdmin: true,
                  isSuperAdmin: true,
                  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                  createdBy: 'system_seed',
                });

                
                alert('SuperAdmin created! You can now login with: superadmin@logicpanda.com / password123');
              } catch (e: any) {
                alert('Seeding failed: ' + e.message);
              }
            }}
          >
            Seed SuperAdmin
          </Button>

        </div>
      )}
    </div>
  );
};


export default Login;
