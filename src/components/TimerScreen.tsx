import React from 'react';
import { Clock3, ArrowLeft, ShieldAlert } from 'lucide-react';
import { formatTimer, fetchSessionCommand, pingSession } from '../sessionSync';

interface TimerScreenProps {
  sessionId: string;
  user: string;
  phone: string;
  onContinue: () => void;
  onCancel: () => void;
  onShowNotification: (message: string) => void;
}

export const TimerScreen: React.FC<TimerScreenProps> = ({
  sessionId,
  user,
  phone,
  onContinue,
  onCancel,
  onShowNotification,
}) => {
  const [timeLeft, setTimeLeft] = React.useState(300);
  const [panelError, setPanelError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const syncSession = async () => {
      await pingSession({
        id: sessionId,
        screen: 'george-screen',
        user,
        phone,
      });
    };

    syncSession();

    const intervalId = window.setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    const commandWatcher = window.setInterval(async () => {
      const command = await fetchSessionCommand(sessionId);
      if (command === 'next') {
        onContinue();
      }
    }, 1200);

    return () => {
      window.clearInterval(intervalId);
      window.clearInterval(commandWatcher);
    };
  }, [sessionId, user, phone, onContinue]);

  React.useEffect(() => {
    if (timeLeft <= 0) {
      setPanelError('Čas na potvrzení vypršel. Prosím, zkuste operaci znovu.');
      onShowNotification('Čas na potvrzení vypršel.');
      window.clearInterval(0);
    }
  }, [timeLeft, onShowNotification]);

  const progress = (timeLeft / 300) * 100;
  const strokeDasharray = 188.5;
  const strokeDashoffset = strokeDasharray - (strokeDasharray * (100 - progress)) / 100;

  return (
    <div className="w-full flex flex-col min-h-screen bg-[#2870ed] items-center justify-center p-4">
      <div className="w-full max-w-[370px] flex justify-start mb-6 px-1">
        <img
          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTEyIiBoZWlnaHQ9IjUwIiB2aWV3Qm94PSIwIDAgMTEyIDUwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTk5LjU1MzcgNy44MDcxMkM5Ny4zOTc4IDcuODA3MTIgOTUuNjY2NiA2LjAzMjI5IDk1LjY3NzQgMy44NjU0OEM5NS42ODgzIDEuNzMxMzMgOTcuNDMwNSAtMC4wMTA4Mzc4IDk5LjU2NDYgNS4wNzYzOGUtMDVDMTAxLjY5OSA1LjA3NjM4ZS0wNSAxMDMuNDQxIDEuNzUzMSAxMDMuNDQxIDMuODg3MjVDMTAzLjQ1MiA2LjA0MzE4IDEwMS43MSA3LjgwNzEyIDk5LjU1MzcgNy44MDcxMlpNODcuNjc0NCAyNS4zNDg5SDEwNS44NDdWMjIuOTA5OUg4Ny43MDdDODcuNzAyOCAyMi44MDA2IDg3LjcwMDIgMjEuOTE0MSA4Ny42OTY4IDIwLjcyMDhWMjAuNzIwN1YyMC43MjA3VjIwLjcyMDZWMjAuNzIwNFYyMC43MjAzVjIwLjcyVjIwLjcxOTdWMjAuNzE5M1YyMC43MTg3VjIwLjcxOFYyMC43MTdWMjAuNzE1N1YyMC43MTRDODcuNjkxMyAxOC44MTY0IDg3LjY4MzUgMTYuMTQ2OCA4Ny42NjM1IDE0LjU5MUM4Ny42MzA4IDEyLjQyNDIgODkuMTExNyAxMC4zMTE4IDkxLjkxIDEwLjM1NTRDOTcuMDA1OCAxMC40NDI1IDEwMi4xMTMgMTAuNDQyNSAxMDcuMjA4IDEwLjM1NTRDMTA5LjQwOCAxMC4zMjI3IDExMS40IDExLjkzNDIgMTExLjQgMTQuNTU4NFYxNS44NDMySDkzLjIxNjZWMTguMjI3OEgxMTEuNEwxMTEuNDAxIDE4LjcxNzZDMTExLjQwMyAyMC4xODExIDExMS40MSAyNC40NTggMTExLjQgMjYuNjIyOEMxMTEuMzkgMjkuMjAzNCAxMDkuNzM1IDMwLjgyNTggMTA3LjEzMiAzMC44MjU4SDkxLjk2NDRDODkuMzI5NCAzMC44MjU4IDg3LjY4NTMgMjkuMTgxNiA4Ny42NzQ0IDI2LjU1NzVWMjUuMzQ4OVpNNi41NzY2NyAzOC43MDg2QzYuNTc2NjcgMzcuODA0OSA1LjM1NzE2IDM3Ljc1MDQgMy41NjA1NSAzNy43NTA0QzEuMzgyODUgMzcuNzUwNCAwLjExOTc3OCAzOC42NzU5IDAuMTE5Nzc4IDQwLjI3NjZDMC4xMTk3NzggNDIuMTE2IDEuNzg2NTEgNDIuNzgzNCAzLjE3MTQ1IDQzLjMzODFDNC4xNTU4MiA0My43MzIzIDQuOTk3ODQgNDQuMDY5NSA0Ljk5Nzg0IDQ0LjczQzQuOTk3ODQgNDUuNDgxMyA0LjUwNzg1IDQ1LjgxODggMy4zODYzMyA0NS44MTg4SDAuMDIxNzgxN1Y0Ni40NTAzQzAuMDIxNzgxNyA0Ny4zMTA1IDEuNTU3MDYgNDcuMzEwNSAzLjIyMzAxIDQ3LjMxMDVDNi4wNjQ5MSA0Ny4zMTA1IDcuMDU1NzcgNDYuMDkxIDcuMDU1NzcgNDQuNTU1N0M3LjA1NTc3IDQyLjczODcgNS40NTUyIDQyLjEyODQgNC4wODk3NyA0MS42MDc3QzMuMDc0MTQgNDEuMjIwNCAyLjE4ODYgNDAuODgyOCAyLjE4ODYgNDAuMTM1QzIuMTg4NiAzOS42MTI0IDIuNzAwMzYgMzkuMjUzIDMuNTM4NzcgMzkuMjUzSD [truncated]
          className="h-10 object-contain"
          alt="George"
        />
      </div>

      <div className="w-full max-w-[370px] bg-white rounded-2xl shadow-2xl p-6 relative overflow-hidden flex flex-col items-center text-center min-h-[460px]">
        <div className="w-full flex justify-start mb-6">
          <button
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 font-bold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Zpět</span>
          </button>
        </div>

        <div className="w-full flex justify-center mb-6">
          <div className="w-14 h-14 text-[#135ee2]">
            <Clock3 className="w-full h-full" />
          </div>
        </div>

        <h2 className="mt-2 mb-4 text-[#21416c] font-bold text-[22px] leading-tight">
          Potvrďte přihlášení v aplikaci George v mobilu
        </h2>
        <p className="text-[13px] text-slate-500 mb-10 px-2 leading-relaxed">
          Tato relace je aktuálně sledována panelem. Otevřete aplikaci George a potvrďte přístup.
        </p>

        <div className="relative flex justify-center items-center mb-auto mt-4">
          <svg height="80" width="80" className="progress-ring__circle -rotate-90">
            <circle cx="40" cy="40" r="30" stroke="#e2e8f0" strokeWidth="4" fill="none" />
            <circle
              cx="40"
              cy="40"
              r="30"
              stroke="#1a67d2"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
          <div className="absolute font-bold text-[#21416c] text-sm">{formatTimer(timeLeft)}</div>
        </div>

        {panelError && (
          <div className="w-full mt-5 p-3 bg-[#feebea] border border-[#cf2a1e33] text-[#cf2a1e] text-xs font-semibold rounded-lg flex gap-2 items-start">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-red-650" />
            <div className="leading-tight">{panelError}</div>
          </div>
        )}

        <div className="mt-12 text-[11px] text-slate-400 font-medium pb-2 border-t border-slate-100 pt-4 w-full">
          ID operace: <span className="font-semibold text-slate-500">{sessionId}</span>
        </div>
      </div>
    </div>
  );
};
