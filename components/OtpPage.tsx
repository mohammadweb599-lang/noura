import React, { useState, useRef, useEffect } from 'react';
import { MailIcon } from './icons';

interface OtpPageProps {
  onVerify: () => void;
  onBack: () => void;
}

const CORRECT_OTP = "123456";

const OtpPage: React.FC<OtpPageProps> = ({ onVerify, onBack }) => {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [error, setError] = useState<string | null>(null);
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return; // Only allow numbers

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Take only the last digit
    setOtp(newOtp);
    setError(null);

    // Move to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Move to previous input on backspace if current is empty
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };
  
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').trim().slice(0, 6);
    if (/^\d{6}$/.test(pasteData)) {
      const newOtp = pasteData.split('');
      setOtp(newOtp);
      inputRefs.current[5]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredOtp = otp.join("");
    if (enteredOtp.length < 6) {
        setError("کد تایید باید ۶ رقمی باشد.");
        return;
    }
    if (enteredOtp === CORRECT_OTP) {
        onVerify();
    } else {
        setError("کد وارد شده صحیح نمی‌باشد.");
    }
  };
  
  const handleResend = () => {
    // In a real app, this would trigger an API call
    console.log("Resending OTP...");
    setTimer(60);
    setOtp(Array(6).fill(""));
    setError(null);
    inputRefs.current[0]?.focus();
  }

  return (
    <div className="flex items-center justify-center min-h-[70vh] py-12">
      <div className="w-full max-w-md mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 md:p-12 text-center border border-slate-200 dark:border-slate-700">
        <div className="mx-auto w-16 h-16 bg-sky-100 dark:bg-sky-900/50 rounded-full flex items-center justify-center mb-6">
            <MailIcon className="w-8 h-8 text-sky-500" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-2">تایید کد یکبار مصرف</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8">
            کد ۶ رقمی ارسال شده به ایمیل خود را وارد کنید. (کد تست: <span className="font-bold tracking-widest">123456</span>)
        </p>

        <form onSubmit={handleSubmit}>
          <div className="flex justify-center gap-2 mb-6" dir="ltr">
            {otp.map((digit, index) => (
              <input
                key={index}
                // FIX: The ref callback was implicitly returning a value, which is not allowed. Changed to a block body to ensure it returns undefined.
                ref={el => { inputRefs.current[index] = el; }}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={index === 0 ? handlePaste : undefined}
                className="w-12 h-14 text-center text-2xl font-bold bg-slate-100 dark:bg-slate-700 rounded-lg border-2 focus:border-sky-500 focus:outline-none transition-colors"
              />
            ))}
          </div>

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

          <button type="submit" className="w-full bg-sky-600 text-white p-3 rounded-full font-semibold tracking-wide hover:bg-sky-700">
            تایید کد
          </button>
        </form>

        <div className="mt-6 text-sm text-slate-500 dark:text-slate-400">
            {timer > 0 ? (
                <span>ارسال مجدد کد تا {timer} ثانیه دیگر</span>
            ) : (
                <button onClick={handleResend} className="text-sky-600 hover:text-sky-500 font-semibold">
                    ارسال مجدد کد
                </button>
            )}
        </div>
        <button onClick={onBack} className="mt-4 text-xs text-slate-400 hover:text-sky-500">
          &rarr; بازگشت به صفحه ورود
        </button>
      </div>
    </div>
  );
};

export default OtpPage;
