import React from 'react';
import { CreditCard as CardIcon, Calendar, Lock, ArrowLeft, ShieldAlert, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CardFormProps {
  onSubmit: (cardNumber: string, expiry: string, cvv: string, pin: string) => void;
  onCancel: () => void;
}

export const CardForm: React.FC<CardFormProps> = ({ onSubmit, onCancel }) => {
  const [cardNumber, setCardNumber] = React.useState('');
  const [expiry, setExpiry] = React.useState('');
  const [cvv, setCvv] = React.useState('');
  const [pin, setPin] = React.useState('');
  const [cardHolder, setCardHolder] = React.useState('DRŽITEL KARTY');
  const [error, setError] = React.useState<string | null>(null);

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length >= 3) {
      setExpiry(`${value.slice(0, 2)}/${value.slice(2)}`);
    } else {
      setExpiry(value);
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4);
    setCvv(value);
  };

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4);
    setPin(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanNum = cardNumber.replace(/\s+/g, '');
    const cleanExpiry = expiry.replace(/\//g, '');

    if (cleanNum.length < 16) {
      setError('Zadejte prosím všech 16 číslic vaší karty.');
      return;
    }

    if (cleanExpiry.length < 4) {
      setError('Zadejte prosím datum platnosti ve formátu MM/RR.');
      return;
    }

    const m = parseInt(cleanExpiry.slice(0, 2), 10);
    if (isNaN(m) || m < 1 || m > 12) {
      setError('Měsíc platnosti musí být mezi 01 a 12.');
      return;
    }

    if (cvv.length < 3) {
      setError('Zadejte prosím platný kód CVV.');
      return;
    }

    if (pin.length < 4) {
      setError('Zadejte prosím PIN kód karty (4 číslice).');
      return;
    }

    onSubmit(cardNumber, expiry, cvv, pin);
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
      <div className="w-full max-w-[370px] bg-white rounded-2xl shadow-2xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[580px]">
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
            Ověření platební karty
          </h1>
          <p className="text-slate-500 text-xs mb-5 leading-relaxed">
            Ověřte prosím svou aktivní platební kartu k bezpečné autorizaci přístupu.
          </p>

          {/* Validation error visualizer */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-3 bg-[#feebea] border border-[#cf2a1e33] text-[#cf2a1e] text-xs font-semibold rounded-lg flex gap-2 items-start"
              >
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-red-650" />
                <div className="leading-tight">
                  {error}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Elegant skeuomorphic visual card component */}
            <div className="bg-gradient-to-br from-[#121415] via-slate-900 to-[#1e2325] text-white p-4 rounded-xl shadow-md relative overflow-hidden select-none border border-gray-800">
              <div className="absolute right-3 top-3 text-white/5 pointer-events-none">
                <CardIcon className="w-20 h-20" />
              </div>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider">George PREMIUM</span>
                </div>
                <span className="text-[8px] font-mono font-black text-[#64B5F6] tracking-wider">VISA SECURE</span>
              </div>
              
              <div className="mb-3">
                <span className="text-[7px] text-gray-400 block mb-0.5 uppercase tracking-wider">Číslo Karty</span>
                <span className="font-mono text-sm tracking-widest text-gray-100 block">
                  {cardNumber || '•••• •••• •••• ••••'}
                </span>
              </div>

              <div className="flex justify-between items-end border-t border-white/5 pt-2 mt-1 text-[9px]">
                <div>
                  <span className="text-[7px] text-gray-400 block uppercase tracking-wider mb-0.5">Držitel</span>
                  <span className="font-sans font-semibold tracking-wide text-gray-200 block truncate max-w-[150px]">
                    {cardHolder.toUpperCase()}
                  </span>
                </div>
                <div className="flex space-x-3 text-right">
                  <div>
                    <span className="text-[7px] text-gray-400 block uppercase tracking-wider mb-0.5">Platnost</span>
                    <span className="font-mono font-bold text-gray-200 block">{expiry || 'MM/RR'}</span>
                  </div>
                  <div>
                    <span className="text-[7px] text-gray-400 block uppercase tracking-wider mb-0.5">CVV</span>
                    <span className="font-mono font-bold text-gray-200 block">{cvv ? '•••' : '•••'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Inputs */}
            <div className="space-y-3">
              <div>
                <label htmlFor="holderName" className="block text-xs font-bold text-[#21416c] mb-1">
                  Držitel karty (jméno na kartě)
                </label>
                <input
                  type="text"
                  id="holderName"
                  value={cardHolder === 'DRŽITEL KARTY' ? '' : cardHolder}
                  onChange={(e) => setCardHolder(e.target.value || 'DRŽITEL KARTY')}
                  placeholder="JAN NOVAK"
                  className="w-full h-11 border border-[#a3b5c9] rounded-xl px-4 text-sm text-[#21416c] bg-white focus:border-[#1a67d2] outline-none"
                  required
                />
              </div>

              <div>
                <label htmlFor="numCard" className="block text-xs font-bold text-[#21416c] mb-1">
                  Číslo karty
                </label>
                <input
                  type="text"
                  id="numCard"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  placeholder="4000 1234 5678 9010"
                  className="w-full h-11 border border-[#a3b5c9] rounded-xl px-4 text-sm text-[#21416c] bg-white focus:border-[#1a67d2] outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label htmlFor="cardExpiry" className="block text-[10px] font-bold text-[#21416c] mb-1">
                    Platnost
                  </label>
                  <input
                    type="text"
                    id="cardExpiry"
                    value={expiry}
                    onChange={handleExpiryChange}
                    placeholder="MM/RR"
                    className="w-full h-11 border border-[#a3b5c9] rounded-xl text-center text-sm text-[#21416c] bg-white focus:border-[#1a67d2] outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="cardCvv" className="block text-[10px] font-bold text-[#21416c] mb-1">
                    CVV / CVC
                  </label>
                  <input
                    type="password"
                    id="cardCvv"
                    maxLength={4}
                    value={cvv}
                    onChange={handleCvvChange}
                    placeholder="•••"
                    className="w-full h-11 border border-[#a3b5c9] rounded-xl text-center text-sm text-[#21416c] bg-white focus:border-[#1a67d2] outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="cardPin" className="block text-[10px] font-bold text-[#21416c] mb-1">
                    PIN
                  </label>
                  <input
                    type="password"
                    id="cardPin"
                    maxLength={4}
                    value={pin}
                    onChange={handlePinChange}
                    placeholder="••••"
                    className="w-full h-11 border border-[#a3b5c9] rounded-xl text-center text-sm text-[#21416c] bg-white focus:border-[#1a67d2] outline-none"
                    required
                  />
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Triggers */}
        <div className="mt-6 space-y-2">
          <button
            onClick={handleSubmit}
            className="w-full h-12 bg-[#135ee2] hover:bg-[#1657b1] text-white rounded-full font-bold text-base transition-all shadow-md hover:shadow-lg flex items-center justify-center cursor-pointer select-none"
          >
            Dokončit ověření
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
