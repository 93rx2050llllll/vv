import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, ShieldCheck } from 'lucide-react';

interface SuccessViewProps {
  onLogout: () => void;
  onShowNotification?: (message: string) => void;
}

export const SuccessView: React.FC<SuccessViewProps> = ({ onLogout }) => {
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
      <div className="w-full max-w-[370px] bg-white rounded-2xl shadow-2xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[420px] text-center">
        <div className="my-auto py-6 flex flex-col items-center">
          <div className="p-4 bg-emerald-50 rounded-full mb-5 border border-emerald-100">
            <CheckCircle className="w-14 h-14 text-emerald-500" />
          </div>
          
          <h2 className="text-2xl font-extrabold text-[#21416c] mb-3 tracking-tight">
            Ověření dokončeno!
          </h2>
          <p className="text-slate-500 text-sm max-w-xs mb-6 leading-relaxed">
            Vaše identita byla úspěšně ověřena. Vaše přístupové klíče a zabezpečené digitální podpisy byly plně synchronizovány.
          </p>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50/70 rounded-full border border-blue-100 text-xs text-blue-800 font-bold select-none">
            <ShieldCheck className="w-4 h-4 text-[#135ee2]" />
            <span>Bezpečné připojení je aktivní</span>
          </div>
        </div>

        {/* Triggers */}
        <div className="mt-6 pt-4">
          <button
            onClick={onLogout}
            className="w-full h-12 bg-[#135ee2] hover:bg-[#1657b1] text-white rounded-full font-bold text-base transition-all shadow-md hover:shadow-lg flex items-center justify-center cursor-pointer select-none"
          >
            Dokončit a odhlásit se
          </button>
        </div>
      </div>
    </motion.div>
  );
};
