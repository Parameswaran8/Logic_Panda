import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { authService } from '@services/firebase/firebase.service';
import { firestoreService } from '@services/firebase/firestore.service';
import { ROUTES, ROLES } from '@constants/index';
import { Input } from '@components/ui/Input';
import { Button } from '@components/ui/Button';

const step1Schema = z.object({
  email: z.string().email('Invalid email address'),
});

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

import { NotificationPopup } from '@components/common/NotificationPopup';
import { RegistrationStepper } from './components/RegistrationStepper';
import * as AllIcons from 'lucide-react';

const IconMap: { [key: string]: any } = {};
Object.keys(AllIcons).forEach(key => {
  const icon = (AllIcons as any)[key];
  if (typeof icon === 'function' || (typeof icon === 'object' && (icon as any).$$typeof)) {
    const nonIconExports = ['createLucideIcon', 'LucideReact', 'Icon', 'LucideIcon', 'LucideProps', 'default', 'React'];
    if (/^[A-Z]/.test(key) && !nonIconExports.includes(key) && key.length > 2) {
      IconMap[key] = icon;
    }
  }
});

import { ThemeToggle } from '@components/common/ThemeToggle';
import { MainLoader } from '@components/common/MainLoader';
import { OTPInput } from './components/OTPInput';

import { formsService } from '@services/firebase/forms.service';
// ... other imports ...

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [registrationForm, setRegistrationForm] = useState<any>(null);
  const [registrationScreens, setRegistrationScreens] = useState<string[]>([]);

  useEffect(() => {
    const fetchForm = async () => {
      try {
        setIsLoading(true);
        // Look for any form with type 'registration'
        const forms = await formsService.getFormsByType('registration');
        const form = forms && forms.length > 0 ? forms[0] : null;
        
        if (form) {
          setRegistrationForm(form);
          const screenNames = form.structure.screenIds.map(
            (id: string) => form.structure.screens[id].name
          );
          setRegistrationScreens(screenNames);
        } else {
          setError('Registration form not found.');
        }
      } catch (err) {
        console.error('Failed to fetch registration form', err);
        setError('Error loading registration structure.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchForm();
  }, []);

  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<any>(null);
  const [verificationCode, setVerificationCode] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const { register, handleSubmit, watch, setValue, control, trigger, reset, formState: { errors } } = useForm<any>({
    mode: 'onSubmit',
    shouldUnregister: false
  });

  const emailValue = watch('email');

  // Sync form errors to the notification popup
  React.useEffect(() => {
    const errorKeys = Object.keys(errors);
    if (errorKeys.length > 0) {
      const firstError = errors[errorKeys[0] as keyof any];
      if (firstError?.message) {
        setError(firstError.message);
      } else if (firstError?.type === 'required') {
        setError('Please fill in all required fields.');
      }
    }
  }, [errors]);

  // Click outside listener for custom dropdowns
  useEffect(() => {
    const handleClickOutside = () => setOpenDropdownId(null);
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleResendOtp = async () => {
    setIsLoading(true);
    const testOTP = Math.floor(100000 + Math.random() * 900000).toString();
    console.log('--- RESENT OTP ---');
    console.log(`New Verification Code for ${emailValue}: ${testOTP}`);
    console.log('------------------');
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    setResendTimer(30);
    setSuccess('New verification code sent!');
  };

  const renderLabelIcon = (field: any) => {
    if (field.showIcon && field.icon && IconMap[field.icon]) {
      const IconComp = IconMap[field.icon];
      return <IconComp size={field.iconSize || 18} style={{ marginRight: '6px', color: '#64748b', flexShrink: 0 }} />;
    }
    return null;
  };

  const renderField = (fieldId: string) => {
    const field = registrationForm.structure.fields[fieldId];
    if (!field) return null;

    const hasError = !!errors[fieldId];
    
    const inputStyle = {
      height: '42px',
      fontSize: '0.8125rem',
      width: '100%',
      borderRadius: '10px',
      border: hasError ? '1px solid #ef4444' : '1px solid #e2e8f0',
      padding: '0 12px',
      backgroundColor: '#ffffff',
      color: '#0f172a',
      outline: 'none',
      transition: 'all 0.2s ease',
      boxSizing: 'border-box' as const,
      boxShadow: hasError ? '0 0 0 4px rgba(239, 68, 68, 0.1)' : 'none',
    };

    const isShrink = field.shrink && !field.moveToNewLine;
    const gridSpan = isShrink ? 1 : 2;
    const fieldType = field.type || 'text';
    
    const parseOptions = (options: any) => {
      if (!options) return [];
      if (Array.isArray(options)) return options;
      if (typeof options === 'string') {
        return options.split('\n').filter(opt => opt.trim() !== '').map(opt => ({
          label: opt.trim(),
          value: opt.trim()
        }));
      }
      return [];
    };

    const options = parseOptions(field.options);

    return (
      <div key={fieldId} className="form-field" style={{ gridColumn: `span ${gridSpan}` }}>
        {fieldType !== 'heading' && fieldType !== 'paragraph' && (
          <label style={{ 
            display: 'flex', 
            alignItems: 'center',
            fontSize: '0.675rem', 
            fontWeight: '500', 
            color: '#64748b', 
            marginBottom: '6px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            {renderLabelIcon(field)}
            {field.label} {field.required && <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span>}
          </label>
        )}
        
        {(fieldType === 'select' || fieldType === 'dropdown') ? (
          <Controller
            name={fieldId}
            control={control}
            defaultValue=""
            rules={{ required: field.required }}
            render={({ field: { onChange, value } }) => {
              const isOpen = openDropdownId === fieldId;
              const selectedValue = value || field.defaultValue || '';
              
              return (
                <div style={{ position: 'relative', width: '100%' }} onClick={(e) => e.stopPropagation()}>
                  <div 
                    onClick={() => setOpenDropdownId(isOpen ? null : fieldId)}
                    style={{ 
                      ...inputStyle, 
                      backgroundColor: '#ffffff', 
                      height: '42px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      cursor: 'pointer', 
                      justifyContent: 'space-between', 
                      padding: '0 12px', 
                      border: hasError ? '1px solid #ef4444' : isOpen ? '1px solid #749232' : '1px solid #e2e8f0', 
                      borderRadius: '10px', 
                      boxShadow: hasError ? '0 0 0 4px rgba(239, 68, 68, 0.1)' : isOpen ? '0 0 0 4px rgba(116, 146, 50, 0.1)' : 'none', 
                      transition: 'all 0.2s' 
                    }}
                  >
                    <span style={{ color: selectedValue ? '#334155' : '#94a3b8', fontWeight: '400' }}>
                      {selectedValue || field.placeholder || 'Please Select'}
                    </span>
                    {IconMap.ChevronDown && React.createElement(IconMap.ChevronDown, { 
                      size: 14, 
                      color: isOpen ? '#749232' : '#94a3b8', 
                      style: { transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' } 
                    })}
                  </div>
                  
                  {isOpen && (
                    <div style={{ 
                      position: 'absolute', 
                      top: 'calc(100% + 6px)', 
                      left: 0, 
                      right: 0, 
                      backgroundColor: 'white', 
                      borderRadius: '12px', 
                      boxShadow: '0 15px 30px -10px rgba(0,0,0,0.1)', 
                      border: '1px solid #f1f5f9', 
                      zIndex: 100,
                      padding: '6px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1px',
                      maxHeight: '220px',
                      overflowY: 'auto'
                    }}>
                      {options.map((opt: any, i: number) => {
                        const optValue = opt.value || opt;
                        const isSelected = optValue === selectedValue;
                        return (
                          <div 
                            key={i} 
                            onClick={() => {
                              onChange(optValue);
                              setOpenDropdownId(null);
                            }}
                            style={{ 
                              padding: '10px 12px', 
                              borderRadius: '8px', 
                              cursor: 'pointer', 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: '10px',
                              backgroundColor: isSelected ? '#749232' : 'transparent',
                              color: isSelected ? 'white' : '#475569',
                              fontSize: '0.79rem',
                              fontWeight: isSelected ? '400' : '400',
                              transition: 'all 0.1s ease'
                            }}
                          >
                            <div style={{ width: '16px', display: 'flex', alignItems: 'center' }}>
                              {isSelected && IconMap.Check && React.createElement(IconMap.Check, { size: 14, strokeWidth: 3 })}
                            </div>
                            {opt.label || opt}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }}
          />
        ) : fieldType === 'textarea' ? (
          <textarea 
            placeholder={field.placeholder || field.label}
            {...register(fieldId, { required: field.required })}
            style={{ ...inputStyle, height: 'auto', minHeight: '100px', padding: '10px 12px', resize: 'vertical', backgroundColor: '#ffffff' }}
          />
        ) : fieldType === 'radio' || fieldType === 'checkbox' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
            {options.map((opt: any, i: number) => (
              <label key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.8125rem', color: '#374151' }}>
                <input type={fieldType} value={opt.value || opt} {...register(fieldId, { required: field.required })} style={{ width: '16px', height: '16px', accentColor: '#749232' }} />
                {opt.label || opt}
              </label>
            ))}
          </div>
        ) : fieldType === 'heading' ? (
          <div style={{ textAlign: field.alignment as any, marginBottom: '16px', marginTop: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: field.alignment === 'center' ? 'center' : field.alignment === 'right' ? 'flex-end' : 'flex-start' }}>
              {renderLabelIcon(field)}
              <h2 style={{ fontSize: field.size === 'large' ? '1.5rem' : '1.25rem', fontWeight: '700', color: '#0f172a', margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {field.label}
              </h2>
            </div>
            {field.subheader && <p style={{ color: '#6b7280', marginTop: '2px', fontSize: '0.875rem' }}>{field.subheader}</p>}
          </div>
        ) : fieldType === 'paragraph' ? (
          <p style={{ fontSize: '0.875rem', color: '#4b5563', lineHeight: '1.6', marginBottom: '16px', textAlign: field.alignment as any }}>
            {field.label}
          </p>
        ) : (
          <Input 
            type={fieldType === 'number' ? 'number' : 'text'} 
            placeholder={field.placeholder || field.label} 
            {...register(fieldId, { required: field.required })}
            style={{ ...inputStyle, backgroundColor: '#ffffff' }}
          />
        )}
      </div>
    );
  };

  const onSubmit = async (data: any) => {
    if (!isOtpSent) {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsLoading(false);
      setIsOtpSent(true);
      setResendTimer(30);
      setSuccess('Code sent! Check your inbox.');
      return;
    }

    if (step === 1) {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsLoading(false);
      setStep(2);
      setSuccess('Email verified successfully!');
      return;
    }

    if (step < registrationScreens.length + 1) {
      setStep(step + 1);
      return;
    }

    setIsLoading(true);
    try {
      const regId = await firestoreService.saveRegistration({ 
        ...data, 
        email: emailValue, 
        organizationRole: 'Admin' 
      });
      setSubmittedData({ ...data, registrationId: regId });
      setIsLoading(false);
      setIsSubmitted(true);
    } catch (err: any) {
      setIsLoading(false);
      setError('Failed to save registration.');
    }
  };

  const currentDynamicStepIndex = step - 2;
  const currentScreenId = registrationForm?.structure?.screenIds[currentDynamicStepIndex];
  const currentScreen = currentScreenId ? registrationForm?.structure?.screens[currentScreenId] : null;

  return (
    <div style={{ minHeight: '100vh', width: '100%', backgroundColor: '#f9fafb', display: 'flex', flexDirection: 'column', fontFamily: "'Inter', sans-serif" }}>
      <NotificationPopup 
        isOpen={!!error || !!success}
        message={error || success || ''}
        type={error ? 'danger' : 'success'}
        onClose={() => { setError(null); setSuccess(null); }}
      />
      <MainLoader isLoading={isLoading} title={isOtpSent ? "Verifying" : "Processing"} subtitle="Please wait..." />

      <nav style={{ 
        padding: '12px 40px', 
        backgroundColor: 'rgba(255, 255, 255, 0.7)', 
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(241, 245, 249, 0.5)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        position: 'absolute', 
        top: 0, 
        left: 0,
        right: 0,
        zIndex: 100 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '220px' }}>
          <div style={{ padding: '6px', backgroundColor: '#f4f8ec', borderRadius: '8px', color: '#749232' }}>
             {IconMap.CheckCircle2 && React.createElement(IconMap.CheckCircle2, { size: 18, strokeWidth: 2.5 })}
          </div>
          <div style={{ fontSize: '0.9375rem', fontWeight: '800', color: '#0f172a', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Logic Panda</div>
        </div>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <RegistrationStepper 
            currentStep={isSubmitted ? registrationScreens.length + 2 : step} 
            registrationScreens={registrationScreens} 
          />
        </div>
        <div style={{ minWidth: '220px' }}></div>
      </nav>

      <main style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: '20px', 
        paddingTop: '70px',
        backgroundColor: 'transparent' 
      }}>
        {isSubmitted ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{ width: '100%', maxWidth: '600px', textAlign: 'center' }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px', position: 'relative' }}>
              {/* Concentric Rings */}
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 0 }}>
                <div style={{ width: '80px', height: '80px', border: '1px solid rgba(101, 163, 13, 0.1)', borderRadius: '50%' }} />
                <div style={{ position: 'absolute', top: '-15px', left: '-15px', width: '110px', height: '110px', border: '1px solid rgba(101, 163, 13, 0.05)', borderRadius: '50%' }} />
                <div style={{ position: 'absolute', top: '-30px', left: '-30px', width: '140px', height: '140px', border: '1px solid rgba(101, 163, 13, 0.03)', borderRadius: '50%' }} />
              </div>
              
              <div style={{ 
                width: '52px', 
                height: '52px', 
                backgroundColor: '#65a30d', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: '#ffffff',
                boxShadow: '0 6px 12px -3px rgba(101, 163, 13, 0.3)',
                position: 'relative',
                zIndex: 1
              }}>
                {IconMap.Check && React.createElement(IconMap.Check, { size: 24, strokeWidth: 3 })}
              </div>
            </div>
            
            <h1 style={{ 
              fontSize: '1.5rem', 
              fontWeight: '800', 
              color: '#1e293b', 
              marginBottom: '8px', 
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              letterSpacing: '-0.02em'
            }}>
              You're All Set!
            </h1>
            
            <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '32px', fontWeight: '500' }}>
              Your registration for <span style={{ color: '#65a30d', fontWeight: '700' }}>{submittedData?.companyName || submittedData?.['company-name'] || 'your company'}</span> has been submitted successfully.
            </p>
            
            <div style={{ 
              backgroundColor: '#ffffff', 
              borderRadius: '24px', 
              padding: '20px', 
              boxShadow: '0 20px 40px -12px rgba(0,0,0,0.03)', 
              border: '1px solid #f1f5f9',
              textAlign: 'left',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '32px',
              position: 'relative'
            }}>
              <div style={{ 
                width: '72px', 
                height: '72px', 
                backgroundColor: '#f4f8ec', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: '#65a30d', 
                flexShrink: 0 
              }}>
                <div style={{ position: 'relative' }}>
                  {IconMap.Mail && React.createElement(IconMap.Mail, { size: 32, strokeWidth: 1.5 })}
                  <div style={{ position: 'absolute', bottom: '-2px', right: '-2px', backgroundColor: '#ffffff', borderRadius: '50%', padding: '2px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    {IconMap.Clock && React.createElement(IconMap.Clock, { size: 14, color: '#65a30d', strokeWidth: 2.5 })}
                  </div>
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '0.9375rem', fontWeight: '800', color: '#1e293b', marginBottom: '4px' }}>Verification in progress</h3>
                <p style={{ fontSize: '0.8125rem', color: '#64748b', lineHeight: '1.5' }}>
                  Our team is reviewing your application. You will receive a secure onboarding link via email within <span style={{ color: '#65a30d', fontWeight: '700' }}>24-48 business hours</span>.
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <Button 
                onClick={() => {
                  reset();
                  setIsSubmitted(false);
                  setIsOtpSent(false);
                  setStep(1);
                }}
                style={{ 
                  backgroundColor: '#65a30d', 
                  color: '#ffffff', 
                  padding: '0 24px', 
                  height: '42px', 
                  borderRadius: '10px',
                  fontWeight: '700',
                  fontSize: '0.875rem',
                  boxShadow: '0 8px 12px -2px rgba(101, 163, 13, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   {IconMap.Plus && React.createElement(IconMap.Plus, { size: 10, strokeWidth: 3 })}
                </div>
                Submit Another Registration
              </Button>

              <div style={{ color: '#64748b', fontSize: '0.79rem', fontWeight: '500' }}>
                Need help? <button style={{ background: 'none', border: 'none', padding: 0, color: '#65a30d', fontWeight: '700', cursor: 'pointer', transition: 'color 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.color = '#4d7c0f'} onMouseOut={(e) => e.currentTarget.style.color = '#65a30d'}>Contact our support team.</button>
              </div>
            </div>
          </motion.div>
        ) : step === 1 ? (
          <div style={{ width: '100%', maxWidth: '440px', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
              <div style={{ padding: '18px', backgroundColor: '#f4f8ec', borderRadius: '20px', color: '#8cb02c' }}>
                {IconMap.Sparkles && React.createElement(IconMap.Sparkles, { size: 32 })}
              </div>
            </div>
            <h2 className="auth-heading" style={{ fontSize: '1.375rem', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>Welcome Aboard!</h2>
            <div className="auth-form-card" style={{ backgroundColor: '#ffffff', padding: '36px', borderRadius: '20px', boxShadow: '0 15px 30px -10px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9', textAlign: 'left' }}>
              <form onSubmit={handleSubmit(onSubmit)}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '0.675rem', fontWeight: '700', color: '#94a3b8', marginBottom: '10px' }}>EMAIL ADDRESS</label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', display: 'flex', alignItems: 'center' }}>
                      {IconMap.Mail && React.createElement(IconMap.Mail, { size: 18 })}
                    </div>
                    <Input type="email" placeholder="your@company.com" {...register('email')} readOnly={isOtpSent} style={{ paddingLeft: '42px' }} />
                  </div>
                </div>
                {isOtpSent && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
                    <OTPInput value={verificationCode} onChange={setVerificationCode} disabled={isLoading} />
                  </motion.div>
                )}
                <Button type="submit" isLoading={isLoading} style={{ width: '100%', gap: '10px', backgroundColor: '#749232', fontWeight: '500' }}>
                  {isOtpSent ? (
                    <>{IconMap.CheckCircle2 && React.createElement(IconMap.CheckCircle2, { size: 18 })} Verify & Continue</>
                  ) : (
                    <>{IconMap.ArrowRight && React.createElement(IconMap.ArrowRight, { size: 18 })} Send Code</>
                  )}
                </Button>
                {isOtpSent && (
                  <div style={{ textAlign: 'center', fontSize: '0.79rem', marginTop: '20px' }}>
                    {resendTimer > 0 ? (
                      <div style={{ color: '#94a3b8', fontWeight: '500' }}>
                        Resend in <span style={{ fontWeight: '600' }}>{resendTimer}s</span>
                      </div>
                    ) : (
                      <div style={{ color: '#64748b', fontWeight: '500' }}>
                        Didn't receive code?{' '}
                        <button
                          type="button"
                          onClick={handleResendOtp}
                          disabled={isLoading}
                          style={{ 
                            background: 'none', 
                            border: 'none', 
                            padding: 0, 
                            color: '#749232', 
                            fontWeight: '700', 
                            cursor: 'pointer',
                            textDecoration: 'underline'
                          }}
                        >
                          Resend OTP
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </form>
            </div>
          </div>
        ) : currentScreen ? (
          <div style={{ 
            width: '100%', 
            maxWidth: '640px', 
            textAlign: 'center',
            animation: 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1)' 
          }}>
            <h2 className="auth-heading" style={{ 
              fontSize: '1.375rem', 
              fontWeight: '700', 
              color: '#0f172a', 
              marginBottom: '8px', 
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              letterSpacing: '-0.02em'
            }}>
              {currentScreen.title}
            </h2>
            <p style={{ fontSize: '1rem', color: '#64748b', marginBottom: '27px', fontWeight: '700' }}>
              Tell us about your company
            </p>

            <div 
              className="form-card"
              style={{ 
                backgroundColor: '#ffffff', 
                padding: '40px', 
                borderRadius: '24px',
                boxShadow: '0 20px 40px -12px rgba(0, 0, 0, 0.05)',
                border: '1px solid #f1f5f9',
                textAlign: 'left'
              }}
            >
              <form onSubmit={handleSubmit(onSubmit)}>
                {currentScreen.sectionIds.map((sectionId: string) => {
                  const section = registrationForm.structure.sections[sectionId];
                  return (
                    <div key={sectionId} style={{ marginBottom: '32px' }}>
                      <div style={{ 
                        fontSize: '0.75rem', 
                        fontWeight: '800', 
                        color: '#749232', 
                        marginBottom: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        letterSpacing: '0.05em'
                      }}>
                        {section.icon && IconMap[section.icon] ? (
                          React.createElement(IconMap[section.icon], { size: 16, strokeWidth: 2.5 })
                        ) : (
                          <div style={{ width: '4px', height: '14px', backgroundColor: '#749232', borderRadius: '2px' }} />
                        )}
                        {section.title}
                      </div>
                      <div className="form-grid" style={{ 
                        display: 'grid', 
                        gridTemplateColumns: '1fr 1fr', 
                        gap: '24px' 
                      }}>
                        {section.fieldIds.map(renderField)}
                      </div>
                    </div>
                  );
                })}

                <Button 
                  type="submit" 
                  style={{ 
                    width: '100%', 
                    height: '50px', 
                    borderRadius: '12px', 
                    fontSize: '0.9375rem', 
                    backgroundColor: '#749232', 
                    color: '#ffffff',
                    fontWeight: '500',
                    marginTop: '10px'
                  }}
                  isLoading={isLoading}
                >
                  {step === registrationScreens.length + 1 ? 'Complete Registeration' : 'Continue to Next Step'}
                </Button>
              </form>
            </div>
          </div>
        ) : null}


      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .form-card, .auth-form-card {
            padding: 20px !important;
            border-radius: 16px !important;
          }
          .form-field {
            grid-column: span 1 !important;
          }
          .auth-heading {
            font-size: 1.125rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Register;
