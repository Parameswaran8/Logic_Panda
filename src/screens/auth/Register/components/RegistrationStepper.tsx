import React from 'react';
import { Mail, ClipboardList, CheckCircle2 } from 'lucide-react';

interface RegistrationStepperProps {
  currentStep: number;
  registrationScreens: string[];
}

export const RegistrationStepper: React.FC<RegistrationStepperProps> = ({ currentStep, registrationScreens }) => {
  const steps = [
    { id: 1, label: 'Verify Email', icon: <Mail size={16} /> },
    ...registrationScreens.map((screenName, index) => ({
      id: index + 2,
      label: screenName,
      icon: <ClipboardList size={16} />
    })),
    { id: registrationScreens.length + 2, label: 'Complete', icon: <CheckCircle2 size={16} /> },
  ];

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      gap: '8px',
      flexWrap: 'nowrap'
    }}>
      <style>{`
        .stepper-step {
          white-space: nowrap;
        }
        @media (max-width: 955px) {
          .stepper-step { display: none !important; }
          .stepper-step.active { display: flex !important; }
          .stepper-divider { display: none !important; }
        }
      `}</style>

      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          <div 
            className={`stepper-step ${currentStep === step.id ? 'active' : ''}`}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '100px',
              backgroundColor: currentStep === step.id ? '#f4f8ec' : '#f1f5f9',
              border: currentStep === step.id ? '1px solid #749232' : '1px solid transparent',
              color: currentStep === step.id ? '#749232' : '#64748b',
              fontSize: '0.75rem',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              fontFamily: "'Inter', sans-serif"
            }}
          >
            <span style={{ 
              opacity: currentStep === step.id ? 1 : 0.5,
              display: 'flex',
              alignItems: 'center'
            }}>
              {step.icon}
            </span>
            {step.label}
          </div>
          {index < steps.length - 1 && (
            <div 
              className="stepper-divider"
              style={{ 
                width: '16px', 
                height: '1px', 
                backgroundColor: '#e2e8f0' 
              }} 
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
