import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link } from 'react-router-dom';
import { authService } from '@services/firebase/firebase.service';
import { firestoreService } from '@services/firebase/firestore.service';
import { ROUTES, ROLES } from '@constants/index';
import { Input } from '@components/ui/Input';
import { Button } from '@components/ui/Button';

const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  username: z.string().min(3, 'Username must be at least 3 characters'),
  companyName: z.string().min(2, 'Company name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});


type RegisterFormValues = z.infer<typeof registerSchema>;

const Register: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      setError(null);
      // 1. Create Auth User
      const userCredential = await authService.register(data.email, data.password);
      const uid = userCredential.user.uid;
      const companyId = `comp_${Date.now()}`;

      // 2. Create Company
      await firestoreService.createCompany({
        companyId,
        companyName: data.companyName,
        companyCode: data.companyName.toUpperCase().slice(0, 3) + Math.floor(Math.random() * 1000),
        adminUid: uid,
      });

      // 3. Create User Profile
      await firestoreService.createUserProfile(uid, {
        fullName: data.fullName,
        username: data.username,
        email: data.email,
        password: data.password, // Added as requested
        role: ROLES.ADMIN,
        userRole: 'Admin',
        companyId,
        companyName: data.companyName,
        companyAdmin: true,
        isSuperAdmin: false,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        createdBy: 'self_registration',
      });

    } catch (err: any) {
      setError(err.message || 'Registration failed');
    }
  };

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '2.25rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.025em' }}>
          Create <span style={{ color: 'var(--primary)' }}>Account</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '8px', fontSize: '1rem' }}>
          Join Logic Panda and scale your business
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
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Input
            label="Full Name"
            type="text"
            placeholder="John Doe"
            {...register('fullName')}
            error={errors.fullName?.message}
            style={{ backgroundColor: 'var(--glass-bg)', border: '1px solid var(--border)' }}
          />

          <Input
            label="Username"
            type="text"
            placeholder="johndoe123"
            {...register('username')}
            error={errors.username?.message}
            style={{ backgroundColor: 'var(--glass-bg)', border: '1px solid var(--border)' }}
          />
        </div>

        <Input
          label="Company Name"
          type="text"
          placeholder="Acme Corp"
          {...register('companyName')}
          error={errors.companyName?.message}
          style={{ backgroundColor: 'var(--glass-bg)', border: '1px solid var(--border)' }}
        />


        <Input
          label="Email"
          type="email"
          placeholder="john@example.com"
          {...register('email')}
          error={errors.email?.message}
          style={{ backgroundColor: 'var(--glass-bg)', border: '1px solid var(--border)' }}
        />
        
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          {...register('password')}
          error={errors.password?.message}
          style={{ backgroundColor: 'var(--glass-bg)', border: '1px solid var(--border)' }}
        />

        <Input
          label="Confirm Password"
          type="password"
          placeholder="••••••••"
          {...register('confirmPassword')}
          error={errors.confirmPassword?.message}
          style={{ backgroundColor: 'var(--glass-bg)', border: '1px solid var(--border)' }}
        />

        <Button 
          type="submit" 
          style={{ width: '100%', height: '48px', borderRadius: '12px', fontSize: '1rem', marginTop: '16px' }}
          isLoading={isSubmitting}
        >
          Get Started
        </Button>
      </form>


      <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.875rem' }}>
        <span style={{ color: 'var(--text-muted)' }}>Already have an account? </span>
        <Link to={ROUTES.LOGIN} style={{ fontWeight: 600 }}>Sign in</Link>
      </div>
    </div>
  );
};

export default Register;
