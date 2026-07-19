import React from 'react';
import { Smartphone, RefreshCw, ShieldAlert, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OtpVerificationProps {
  onVerify: (code: string) => void;
  onCancel: () => void;
  error?: string;
  isLoading?: boolean;
  onShowNotification: (message: string) => void;
}

export const OtpVerification: React.FC<OtpVerificationProps> = ({
  onVerify,
  onCancel,
  error,
  isLoading,
  onShowNotification,
}) => {
  const [otp, setOtp] = React.useState<string[]>(Array(6).fill(''));
  const [timeLeft, setTimeLeft] = React.useState(119); // 1 min 59 secs
  const [localError, setLocalError] = React.useState<string | null>(null);
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

  React.useEffect(() => {
    if (timeLeft <= 0) return;
    const intervalId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setLocalError(null);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length < 6) {
      setLocalError('Zadejte prosím celý 6místný jednorázový bezpečnostní kód.');
      return;
    }
    if (timeLeft === 0) {
      setLocalError('Platnost bezpečnostního kódu vypršela. Vyžádejte si prosím nový kód.');
      return;
    }
    onVerify(code);
  };

  const handleResend = () => {
    setTimeLeft(119);
    setOtp(Array(6).fill(''));
    setLocalError(null);
    onShowNotification('Nový bezpečnostní SMS kód byl úspěšně odeslán.');
    setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full flex flex-col min-h-screen bg-[#2870ed] items-center justify-center p-4"
    >
      {/* Top Brand Logo Container */}
      <div className="w-full max-w-[370px] flex justify-start mb-4 px-1">
        <span className="text-white text-lg font-bold tracking-tight">ČESKÁ spořitelna</span>
      </div>

      {/* Main card panel */}
      <div className="w-full max-w-[370px] bg-white rounded-2xl shadow-2xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[460px]">
        <div>
          {/* Back Trigger */}
          <div className="mb-4">
            <button
              onClick={onCancel}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 font-bold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Zpět</span>
            </button>
          </div>

          <h1 className="text-xl font-extrabold text-[#21416c] mb-2 tracking-tight">
            SMS Ověření
          </h1>
          <p className="text-slate-500 text-xs mb-5 leading-relaxed">
            Zadejte prosím jednorázový bezpečnostní kód zaslaný v SMS zprávě na vaše registrované mobilní telefonní číslo.
          </p>

          {/* Validation Errors inside Card */}
          <AnimatePresence>
            {(localError || error) && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-3 bg-[#feebea] border border-[#cf2a1e33] text-[#cf2a1e] text-xs font-semibold rounded-lg flex gap-2 items-start"
              >
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-red-650" />
                <div className="leading-tight">
                  {localError || error}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Code input grid */}
          <div className="space-y-5">
            <div className="flex justify-between items-center gap-2">
              {otp.map((char, index) => (
                <input
                  key={index}
                  type="text"
                  pattern="[0-9]*"
                  inputMode="numeric"
                  maxLength={1}
                  value={char}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-11 h-12 text-center text-lg font-bold text-[#21416c] bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#1a67d2] focus:ring-1 focus:ring-[#1a67d2]/20 transition-all focus:bg-white"
                  autoFocus={index === 0}
                />
              ))}
            </div>

            {/* Timer countdown representation */}
            <div className="flex items-center justify-between text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div className="text-slate-500 font-medium">Kód vyprší za:</div>
              <div className="font-mono font-bold text-xs text-[#135ee2] bg-blue-50 px-2.5 py-1 rounded">
                {formatTime(timeLeft)}
              </div>
            </div>

            {/* Resend Action */}
            <div className="text-center">
              <button
                type="button"
                onClick={handleResend}
                disabled={timeLeft > 90}
                className={`text-xs font-bold inline-flex items-center gap-1.5 transition-all ${timeLeft > 90 ? 'text-slate-300 cursor-not-allowed' : 'text-[#1a67d2] hover:underline'}`}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Zaslat kód znovu</span>
              </button>
            </div>
          </div>
        </div>

        {/* Triggers */}
        <div className="mt-8 space-y-2">
          <button
            type="button"
            onClick={handleVerify}
            disabled={isLoading}
            className={`w-full h-12 text-base font-bold rounded-full transition-all cursor-pointer shadow-md hover:shadow-lg flex items-center justify-center ${isLoading ? 'bg-slate-300 text-slate-100 cursor-not-allowed' : 'bg-[#135ee2] hover:bg-[#1657b1] text-white'}`}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <RefreshCw className="w-5 h-5 animate-spin" />
                Ověřování...
              </span>
            ) : (
              'Potvrdit a dokončit'
            )}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="w-full h-8 text-slate-400 hover:text-slate-600 text-xs font-semibold transition-all cursor-pointer"
          >
            Zrušit
          </button>
        </div>
      </div>
    </motion.div>
  );
};
