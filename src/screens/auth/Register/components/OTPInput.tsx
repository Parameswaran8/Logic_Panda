import React, { useRef, useEffect } from 'react';

interface OTPInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const OTPInput: React.FC<OTPInputProps> = ({ value, onChange, disabled }) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const otpArray = value.split('').concat(Array(6 - value.length).fill(''));

  useEffect(() => {
    // Fill refs array
    inputRefs.current = inputRefs.current.slice(0, 6);
  }, []);

  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (isNaN(Number(val))) return;

    const newOtp = value.split('');
    // Take only the last character if user types more than 1
    newOtp[index] = val.slice(-1);
    const combinedOtp = newOtp.join('');
    onChange(combinedOtp);

    // Move to next input if value was entered
    if (val && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpArray[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (isNaN(Number(pastedData))) return;
    
    onChange(pastedData);
    
    // Focus the last input or the next empty one
    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      gap: '20px',
      marginTop: '10px'
    }}>
      {otpArray.map((digit, index) => (
        <input
          key={index}
          ref={el => inputRefs.current[index] = el}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={e => handleChange(index, e)}
          onKeyDown={e => handleKeyDown(index, e)}
          onPaste={handlePaste}
          disabled={disabled}
          style={{
            width: '42px',
            height: '45px',
            textAlign: 'center',
            fontSize: '1.125rem',
            fontWeight: '700',
            border: '1.5px solid #e2e8f0',
            borderRadius: '10px',
            backgroundColor: '#ffffff',
            color: '#0f172a',
            transition: 'all 0.2s ease',
            outline: 'none',
            fontFamily: "'Inter', sans-serif"
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#749232';
            e.target.style.boxShadow = '0 0 0 4px rgba(116, 146, 50, 0.1)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#e2e8f0';
            e.target.style.boxShadow = 'none';
          }}
        />
      ))}
    </div>
  );
};
