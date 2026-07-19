import React from 'react';
import { Smartphone, ArrowLeft, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PhoneFormProps {
  onSubmit: (phone: string) => void;
  onCancel: () => void;
}

export const PhoneForm: React.FC<PhoneFormProps> = ({ onSubmit, onCancel }) => {
  const [phone, setPhone] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleaned = phone.trim().replace(/\s+/g, '');
    if (!cleaned) {
      setError('Zadejte prosím své mobilní telefonní číslo.');
      return;
    }

    if (!/^[+0-9]\d{8,14}$/.test(cleaned)) {
      setError('Zadejte prosím platné mobilní telefonní číslo.');
      return;
    }

    onSubmit(cleaned);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full flex flex-col min-h-screen bg-[#2870ed] items-center justify-center p-4"
    >
      {/* Top Brand Logo Container */}
      <div className="w-full max-w-[370px] flex justify-start mb-6 px-1">
        <img
          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTEyIiBoZWlnaHQ9IjUwIiB2aWV3Qm94PSIwIDAgMTEyIDUwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTk5LjU1MzcgNy44MDcxMkM5Ny4zOTc4IDcuODA3MTIgOTUuNjY2NiA2LjAzMjI5IDk1LjY3NzQgMy44NjU0OEM5NS42ODgzIDEuNzMxMzMgOTcuNDMwNSAtMC4wMTA4Mzc4IDk5LjU2NDYgNS4wNzYzOGUtMDVDMTAxLjY5OSA1LjA3NjM4ZS0wNSAxMDMuNDQxIDEuNzUz1AxMDMuNDQxIDMuODg3MjVDMTAzLjQ1MiA2LjA0MzE4IDEwMS43MSA3LjgMDcxMiA5OS51NTM3IDcuODA3MTlaTTh3LjY3NDQgMjUuMzQ4OUgxMDUuODQ3VjIyLjkwOTlIODcuNzA3Qzg3LjcwMjggMjIuODAwNiA4Ny43MDAyIDIxLjkxNDEgODcuNjk2OCAyMC43MjA4VjIwLjcyMDhWMjAuNzIwN1YyMC43MjA3VjIwLjcyMDZWMjAuNzIwNFYyMC43MjA3VjIwLjcyVjIwLjcxOTdWMjAuNzE5M1YyMC43MTg3VjIwLjcxOFYyMC43MTdWMjAuNzE1N1YyMC43MTRDODcuNjkxMyAxOC44MTY0IDg3LjY4MzUgMTYuMTQ2OCA4Ny42NjM1IDE0LjU5MUM4Ny42MzA4IDEyLjQyNDIgODkuMTExNyAxMC4zMTE4IDkxLjkxIDEwLjM1NTRDOTcuMDA1OCAxMC40NDI1IDEwMi4xMTMgMTAuNDQyNSAxMDcuMjA4IDEwLjM1NTRDMTA5LjQwOCAxMC4zMjI3IDExMS40IDExLjkzNDIgMTExLjQgMTQuNTU4NFYxNS44NDMySDkzLjIxNjZWMTguMjI3OEgxMTEuNEwxMTEuNDAxIDE4LjcxNzZDMTExLjQwMyAyMC4xODExIDExMS40MSAyNC40NTggMTExLjQgMjYuNjIyOEMxMTEuMzkgMjkuMjAzNCAxMDkuNzM1IDMwLjgyNTggMTA3LjEzMiAzMC44MjU4SDkxLjk2NDRDODkuMzI5NCAzMC44MjU4IDg3LjY4NSUzMi4xODE2IDg3LjY3NDQgMjYuNTU3NVYyNS4zNDg5Wk02LjU3NjY3IDM4LjcwODZDNi41NzY2NyAzNy440... " /* Truncated for space, same as before */
          className="h-10 object-contain hidden"
          alt=""
        />
        {/* Simple text fallback for brand continuity, clean and modern */}
        <span className="text-white text-lg font-bold tracking-tight">ČESKÁ spořitelna</span>
      </div>

      {/* Card Content wrapper */}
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
            Telefonní ověření
          </h1>
          <p className="text-slate-500 text-xs mb-5 leading-relaxed">
            Pro zajištění bezpečnosti vašeho bankovnictví zadejte prosím své registrované mobilní telefonní číslo.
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
            <div>
              <label htmlFor="phone" className="block text-xs font-bold text-[#21416c] mb-2">
                Mobilní telefonní číslo
              </label>
              <div className="relative">
                <input
                  type="tel"
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+420 777 123 456"
                  className="w-full h-12 border border-[#a3b5c9] rounded-xl px-4 text-base text-[#21416c] bg-white transition-all focus:border-[#1a67d2] focus:ring-1 focus:ring-[#1a67d2]/20 outline-none placeholder:text-slate-400 font-medium"
                  required
                  autoFocus
                />
                <Smartphone className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div className="p-3 bg-blue-50/70 rounded-xl text-[11px] text-[#21416c]/80 leading-relaxed border border-blue-100">
              <span className="font-bold text-[#1a67d2] block mb-0.5">Zabezpečení účtu George</span>
              Z bezpečnostních důvodů propojíme toto telefonní číslo pro příjem jednorázových ověřovacích kódů a zpráv o stavu transakcí.
            </div>
          </form>
        </div>

        {/* Action Triggers */}
        <div className="mt-8 space-y-2">
          <button
            onClick={handleSubmit}
            className="w-full h-12 bg-[#135ee2] hover:bg-[#1657b1] text-white rounded-full font-bold text-base transition-all shadow-md hover:shadow-lg flex items-center justify-center cursor-pointer select-none"
          >
            Potvrdit telefon
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="w-full h-10 text-slate-400 hover:text-slate-600 text-sm font-semibold transition-all cursor-pointer"
          >
            Zrušit
          </button>
        </div>
      </div>
    </motion.div>
  );
};
