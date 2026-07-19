import React from 'react';
import { Eye, EyeOff, ShieldAlert, BadgeCheck, ArrowLeft, Keyboard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LoginFormProps {
  onSubmit: (usuario: string, contrasena: string) => void;
  error?: string;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, error }) => {
  const [usuario, setUsuario] = React.useState('');
  const [contrasena, setContrasena] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [step, setStep] = React.useState<1 | 2>(1);
  const [localError, setLocalError] = React.useState<string | null>(null);

  // Clear local errors when switching inputs
  const handleUsuarioChange = (val: string) => {
    setUsuario(val);
    setLocalError(null);
  };

  const handleContrasenaChange = (val: string) => {
    setContrasena(val);
    setLocalError(null);
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usuario.trim()) {
      setLocalError('Zadejte prosím své klientské číslo nebo uživatelské jméno.');
      return;
    }
    setLocalError(null);
    setStep(2);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contrasena) {
      setLocalError('Zadejte prosím své heslo.');
      return;
    }
    setLocalError(null);
    onSubmit(usuario, contrasena);
  };

  const prefillCredentials = () => {
    setUsuario('77123456');
    setContrasena('George2026');
    setLocalError(null);
    setStep(2);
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
          src="data:image/svg+xml;base64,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NSAxMC4zNTUgMzkuOTkzNVY0NS4wMjM5QzEwLjg1NTkgNDUuNDE1OSAxMS40NzY1IDQ1LjcyMDggMTIuMjA2IDU1LjcyMDhDMTMuNzE5NSA0NS43MjA4IDE0LjI4NTcgNDQuNjIxMSAxNC4yODU3IDQyLjUxOTZDMTQuMjc0OCA0MC40Mzk5IDEzLjcxOTUgMzkuMjk2NiAxMi4yMDYgMzkuMjk2NlpNMjEuNTU5MyAzNy43NTA0QzE4LjQwMTYgMzcuNzUwNCAxNy40NDM0IDM5LjA5NjMgMTcuNDQzNCA0Mi41MTk2QzE3LjQ0MzQgNDUuMTMyOCAxOC4zOTA3IDQ3LjI4ODggMjEuNTU5MyA0Ny4yODg4QzI0LjcxNjkgNDcuMjg4OCAyNS42NzUxIDU1LjE0MzcgMjUuNjc1MSA0Mi41MTk2QzI1LjY3NTEgMyk5MDYzIDI0LjcxNjkgMzcuNzUwNCAyMS41UzgzIDM3Ljc1MDRaTTIxLjU1OTMgMzkuMTU1QzIzLjE1OTkgMzkuMTU1IDIzLjY0OTkgNDAuMzUyOCAyMy42NDk5IDQyLjUxOTZDMjMuNjQ5OSA0NC43MDgyIDIzLjE3MDggNDUuODg0MSAyMS41UzgzIDQ1Ljg4NDFDMTkuOTQ3OCA0NS44ODQwIDE5LjQ3OTYgNDQuNzA4MiAxOS40OTYgNDIuNTE5QzE5LjQ3OTYgNDAuMzI4MyAxOS45NDc4IDM5LjE1NSAyMi41NTkzIDM5LjE1NVpNMjkuMTYzIDM3LjA4NjRDMjguOTMwOCAzNy4wODY0IDI4LjgwMDEgMzcuMDEwMiAyOC41NzE1IDM2Ljc3MDZMMjcuMDAzNSAzNC45NDEzQzI2LjkwNTUgMzQuODQzMyAyNi45MDU1IDMyLjczNDUgMjYuOTA1NSAzNC42NTgySDI3Ljc2NTdDMjguMDI3MSAzNC42NTgyIDI4LjEzNTkgMzQuNzEyNyAyOC4zOTczIDM0Ljk0MTNMMzkuNDIwOCAzNS44MjMzTDMwLjQ2NjEgMzQuOTQxM0MzMC43Mjc0IDM0LjcxMjcgMzAuODM2MyAzNC42NTgyIDMxLjA4NjcgMzQuNjU4MkgzMS45NDY5QzMxLjk0NjkgMzQuNzM0NSAzMS45NDY5IDM0Ljg0MzMgMzEuODcwNyAzNC45NDEzTDMwLjI4MSAzNi43NzA2QzMwLjA1MjMgMzcuMDEwMiAyOS45MjE3IDM3LjA4NjQgMjkuNjgyMSAzNy4wODY0SDI5LjE3MDNaTTI3LjIzMjIgNDcuMTkwOVYzNy44Mzc3SDI4LjI1NTdDMjguODg3MiAzNy44Mzc3IDI5LjE0ODYgMzguMzA1OSAyOS4xOTIxIDM5LjAxMzddMjkuOTU0MyAzOC4wMjI4IDMwLjkzNDMgMzcuNzM5NyAzMS42NzQ3IDM3LjczOTdDMzIuMDEyMiAzNy43Mzk3IDMyLjM0OTggMzguMjA3OVYzOS42NjdIMzEuODg4NkMzMC40NDQzIDM5LjY2NyAyOS43NDc0IDM5Ljk3MTggMjkuMTkyMSA0MC4zNjM4VjQ3LjE5MDlIMjcuMjMyMlpNMzMuMTQ0NyAzNi44Njg1SDM1LjEwNDZWMzQuODQzM0gzMy45ODMxQzMzLjM3MzMgMzQuODQzMyAzMy4xNDQ3IDM1LjE4MDggMzMuMTQ0NyAzNS43Nzk3VjY2Ljg2ODVaTTM0LjI0NDQgMzcuODMyNkgzMy4xNDQ3VjQ3LjE5MDhIMzUuMTA0NlYzOC43NzRDMzUuMTA0NiAzOC4xNzUxIDM0Ljg2NSAzNy44Mzc2IDM0LjI0NDQgMzcuODMyNlpNMzkuNTQ3MSAzNy44Mzc3SDQxLjYzNzdWMzkuMjk2OEgzOS41NDcxVjQ0Ljc0MTFDMzkuNTQ3MSA0NS40NzA2IDM5LjYzNDIgNDUuNzUzNyA0MC4yNzY2IDQ1Ljc1MzdIDQxLjYzNzdWNDYuMjQzN0M0MS42Mzc3IDQ3LjAyNzYgNDAuOTYyNiA0Ny4yNTYzIDM5Ljg5NTUgNDcuMjU2M0MzNy43NjE0IDQ3LjI1NjMgMzcuNTc2MyA0Ni4xMTMgMzcuNTc2MyA0NC43NTE5VjM5LjMwNzdIMzYuMzQ1OVYzOC4yMTg4TDM3LjU3NjMgMzcuODQ4NkwzOC4yODQgMzYuMzQ2QzM4LjQ5MDkgMzUuOTU0IDM4LjY0MzQgMzUuNzkwNyAzOC45OTE4IDM1Ljc5MDdIMzkuNTM2MlYzNy44Mzc3SDM5LjU0NzFaTTQ5LjQ5OTIgNDYuMzA5VjRefv64SNDYuNDE3OEM0NC44NzE2IDQ1Ljc4NjQgNDQuMTIwMyA0NS4wMzUxIDQ0LjEyMDMgNDMuMDMxNkg0OS44NDc3QzQ5Ljk0NTcgNDIuMTA2MSA0OS45NDU3IDQxLjc0NjggNDkuOTQ1NyA0MS4yNzg1QzQ5Ljk0NTcgMzkuMTY2MiA0OC42NjAxIDM3LjczOTggNDYuMTg5MSAzNy43Mzk4QzQzLjExODUgMzcuNzM5OCA0Mi4wOTUgMzkuODg0OCA0Mi4wOTUgNDIuNTA4OUM0Mi4wOTUgNDUuMTIyMiA0My4wNjQxIDQuNzI4MSA0Ni4yMTA5IDQ3LjI3ODFDNDguNDc1NyA0Ny4yNzgxIDkuNDk5MiA0Ny4wODIxIDQ5LjQ5OTIgNDYuMzA5Wk00Ny45ODU3IDQuMDI4MkM0Ny45ODU3IDQxLjIzNTEgNDcuOTg1NyA0MS41NzI2IDQ3LjYzOSA0MS43MzU5SDQ0LjEzMTJDNDQuMjA3NCAzOS45MDY2IDQ0LjkwNDMgMzkuMTU1MyA2Ni4yMTA5IDM5LjE1NTNDNDcuNjI2NCAzOS4xNTUzIDQ3Ljk4NTcgNDAuMTg5NyA0Ny45ODU3IDQxLjAyODJWNDEuMDI4WlpNNTMuNDA4MiA0Ny4xOTA4SDUxLjQ0ODNWMzUuNzk3QzUxLjQ0ODMgMzUuMTgwOCA1MS42NzY5IDM0Ljg0MzMgNTIuMjg2NyAzNC44NDM0SDUzLjQwODJWNDcuMTkwOFpNNTUuNDY2MSAzNy44Mzc1VjQ3LjE5MDhINTcuNDQ3OFYzOS45ODI2QzU3Ljk3MDUgMzkuNTkwNiA1OC43IDM5LjI5NjYgNTkuNDA3OCAzOS4yOTY2QzYwLjQ1MzEgMzkuMjk2NiA2MS4xMDY0IDM5LjcxMDQgNjEuMTA2NCA0MC43MzM5VjQ3LjE5MDhINjMuMDY2M1Y0MC42NDY4QzYzLjA2NjMgMzguOTI2NCA2Mi4xMjk5IDM3LjUwNCA2MC4xODA5IDM3Ljc1MDRDNTkuMjAwOSAzNy43NTA0IDU4LjIzMTggMzguMDg4IDU3LjQyNjEgMzguOTI2NFYzOC42NDMzNTcuNDI2MSAzOC4xOTY4IDU3LjE4NjUgMzcuODM3NSA1Ni40ODk2IDM3LjgzNzVINTUuNDY2MVpNNzEuMTg5MSA0Ny4xOTFDNzAuNTE0MSA0Ny4yOTEwIDcwLjI1MjcgNDYuODMxNyA3MC4yYTI3IDQ2LjM4NTNWDQ2LjEyMzlDNjkuNDQ3IDY2Ljk2MjQgNjguNDAxNyA0Ny4yNzgxIDY3LjUxOTcgNDcuMjg4MUM2NS43NDQ5IDQuNzI4MSA2NC42MzQzIDQ2LjI1NDYgNjQuNjM0MyA0NC42NjQ5QzY0LjYzNDMgNDIuMzIzOCA2Ny4xOTMxIDQxLjY5MjMgNzAuMjQxOCA0MS41NjE2VjQwLjc3N0M3MC4yNDE4IDM5LjYwMTcgNjkuNDAzNCAzOS4yNDI0IDY4LjIwNTcgMzkuMjQyNEg2NS4zMjAyVjMyLjY5OEM2NS4zMjAyIDM3Ljc5NDIgNjYuNDQxNyAzNy43Mzk4IDY4LjUyMTUgMycuNzM5OEM3MC44NDA3IDM3LjczOTggNzIuMjAxOCAzOC43MDg5IDcyLjIwMTggNDAuNjc5N1Y0Ny4xOTFHNzEuMTkxWk03MC4yNTI3IDQyLjczNzZDMTcuNjkzOSA0Mi43NzAzIDY2LjcxNCA0My4yODIgNjYuNzE0IDQ0LjM4MThDNjYuNzE0IDQ1LjM1MDkgNjcuNDIxNyA0NS42ODg0IDY4LjM3OTkgNTUuNjg4NEM2OS4wNzY4IDQ1LjY4ODQgNjkuNzg0NSA0NS40MjcxIDcwLjI1MjcgNDUuMDEzM1YyMi43Mzc2Wk0xNC41MDM1IDEyLjYzMDNDMTQuNTAzNSAxMC45NzUyIDEzLjE0MjQgMTAuMzExIDguODc0MTQgMTAuMzExQzMuMDU5NjcgMSAuMzExIDAgMTMuNDI1MiAwIDIwLjYzMzRDMCAyNy44NjMzIDMuMDQ4NzkgMzAuOTc3NSA4Ljg3NDExIDMwLjk3NzVDMTMuMTMxNiAzMC45Nzc1IDE0LjUwMzUgMzAuMzEzMyAxNC41MDM1IDI4LjY1ODJWMjYuOTcwNUg4Ljg3NDE0QzUuNzE2NDcgMjYuOTcwNSA0LjczNjUxIDI1LjYwOTQgNC43MzY1MSAyMC42NDQzQzQuNzM2NTEgMTUuNjkgNS43MjczNiAxNC4zMTggOC44NzQxNCAxNC4zMThIMTQuNTAzNVYxMi42MzAzWk03LjE1Mzc2IDguNzc1NzdDNy41MzQ4NiA5LjIyMjE5IDcuNzYzNTEgOS4zMjAxOSA4LjE0NDYxIDkuMzIwMTlIOS4zNTMyNEM5Ljc2NyA5LjMyMDE5IDkuOTk1NjYgOS4yMjIxOSAxMC4zNzY4IDguNzc1NzdMMTMuMDMzNiA1LjUzMDk5QzEzLjE2NDIgNS4zNjc2NiAxMy4xNjQyIDUuMTgyNTUgMTMyLjE2NDIgNS4wNTE4OUgxMS4zNDU4QzEwLjg5OTQgNS4wNTE4OSAxMC43NDcgNS4xNDk4OSAxMC4yNjc5IDUuNTMwOTlMOC43NzYxNSA2LjgzNzYxTDcuMjUxNzUgNS41MzA5OUM2LjgwNTMzIDUuMTQ5ODkgNi42MjAyMiA1LjA1MTg5IDYuMjA2NDYgNS4wNTE4OUg0LjM1NTQxQzQuMzU1NDEgNS4xODI1NSA0LjM1NTQxIDUuMzc4NTUgNC40ODYwNyA1LjUzMDk5TDcuMTUzNzYgOC43NzU3N1pNMTYuMTA4MSAxMi4yMTczQzE2LjEwNDEgMTEuMDc0IDE2LjYxNTkgMTAuNDY0MyAxNy43OTE4IDEwLjQ2NDNIMjkuMzY2M1YxMi42OTY0QzI5LjM2NjMgMTMuODM5NyAyOC43NTY2IDE0LjM4NDEgMjcuNTQ4IDE0LjM4NDFIMjAuNzFWMTguNjE5OEgyOC4xOTA0VjIyLjI3ODNIMjAuNzFWMjYuOTYwNEgyOS41MTg4VjI5LjE5MjVDMykuNTE4OCAzMC4zMzU4IDI4LjkwOSAzMC44NDc2IDI3LjczMzEgMzAuODQ3NkgxNy43NzAxQzE2LjU5NDEgMzAuODQ3NiAxNi4wODIzIDMwLjIzNzggMTYuMDgyMyAyOS4wOTQ1VjEyLjIxNzNIMTYuMTA0MVpNNDQuMDk4NSAxMi41NzU5QzQ0LjA5ODUgMTAuNzU3NiA0MS43NDY2IDEwLjMxMTEgMzcuNjQxNiAxMC4zMTExQzMyLjg5NDIgMTAuMzExMSAzMC43MzgzIDEyLjY5NTcgMzAuNzI3NCAxNS43NDQ1QzMwLjcyNzQgMTkuOTMwMyAzNC4yMDUyIDIxLjQyNzQgMzYuOTYzMSAyMi42MTQ3QzM4Ljc3NTIgMjMuMzk0OCA0MC4yNzY2IDI0LjA0MTEgNDAuMjc2NiAyNS4yMjg0QzQwLjI3NjYgMjYuNDA0NCAzOS4zOTQ3IDI2Ljk4MTUgMzcuNTYzIDI2Ljk4MTVDMzAuNjczVjI4LjczNDVDMzAuNjczIDMwLjQ4NzYgMzcuNyMwLjk5OTMgMzcuMzU4NSAzMC45OTkzQzQzLjE4MzkgMzAwLjk5OTMgNDUuMTg3NCAyOC4yMzM2IDQ1LjE4NzQgMjQuOTg4OUM0NS4xODc0IDIwLjgyNSA0MS42MTE2IDE5LjM4MzUgMzguODI4OSAxOC4yNjE3QzM3LjA1NjMgMTcuNTQ3MSAzNS42MDU1IDE2Ljk2MjIgMzUuNjA1NSAxNS44ODYxQzM1LjYwNTUgMTQuODczNCAzNi4zMDIzIDE0LjMyOSAzOC4wOCAxNC4zMjlINDQuMDk4NVYxMi41NzU5Wk01MS45NDkxIDE5Ljg4MjhMMzcuODYxNiAxMS4zMjQ0QzU4LjM0MDcgMTAuNTk0OSA1OC41OTExIDEwLjQ2NDMgNTkuMjAwOSAxMC40NjQzSDYzLjQ2OTJDNjMuNDY5MiAxMC43NDc0IDYzLjQwMzkgMTEuMDA4NyA2My4xODYxIDExLjMyNDRMNTYuNjMxMiAyMC4zMjkzTDYzLjUwMTkgMjkuOTY1NkM2My42NjUyIDMwLjIxNiA2My43ODUgMzAuNTQyNyA2My43ODUgMzAuODI1OEg1OS43MTI2QzU4LjgxOTggMzAuODI1OCA1OC41MzY3IDMwLjY2MDUgNTcuOTU5NiAyOS45MDAzTDUxLjk0OTEgMjEuNDM5OVYzMC44MjU4SDQ3LjMzMjRWMTIuMjE3M0M0Ny4zMyIzIDExLjA3NCA0Ny44NDQyIDEwLjQ2NDMgNDkuMDIwMSAxMC40NjQzSDE1MTk0OTFWMTkuODgyOFpNNzYuMzYxMiAxMS4xOTNDNzYuMTY1MiAxMC40OTYyIDc1Ljc4NDEgMTAuMzk4MiA3NC45NTY2IDEwLjM5ODJINzAuNzc0QzY5Ljg0OTkgMTAuMzk4MiA2OS40NTc5IDEwLjQ5NjIgNjkuMjcyOCAxMS4xOTNMNjQuMDU3MiAzMC4wNjI4QzYzLjk5MTggMzAuMzc4NiA2My45NTkyIDMwLjYzOTkgNjMuOTU5MiAzMC44MjVINzcuNjE3N0M2OC40NDUyIDMwLjgyNSA2OC42OTU3IDMwLjc5MjQgNjguODU5IDMwLjA5NTVMNzAuMDAyMyAyNS43NjE5SDc1LjU2NjNMNzYuNzA5NiAzMC4wOTU1Qzc2LjkwNTYgMzAuNzkyNCA3Ny4xNTYxIDMwLjgyNSA3Ny45ODM2IDMwLjgyNUg4MS42NDIxQzgxLjY0MjEgMzAuNjM5OSA4MS42MDk1IDMwLjM0NTkgODEuNTQ0MSAzMC4wNjI4TDc2LjM2MTIgMTEuMTkzWk03NC43Mjc5IDIyLjY2Nkg3MC43NTM2TDcyLjY1OTEgMTUuMTY3Myg3Mi44MjI0TDc0LjcyNzkgMjIuMjY2NlpTTzczLjQzMjIgOS4zMjAxOUM3My44NDYgOS4zMjAxOSA3NC4wNjM3IDkuMjg3NTIgNzQuNDc3NSA4Ljg0MTA5TDc3LjI2NDkgNS44NDY3NUM3Ny41MTU0IDUuNTUyNzYgNzcuNTgwNyA1LjQzMjk5IDc3LjU4MDcgNS4yNjk2NkM3Ny41ODA3IDUuMTQ5ODkgNzcuNDUwMSA1LjA1MTg5IDc3LjE5OTYgNS4wNTE4OUg3NS4zODEyQzc1LjAxMSA1LjA1MTg5IDc0Ljc4MjQgNS4xNDk4OSA3NC40MDEzIDUuNTk2MzJMNzEuNzIyNyA4Ljg0MTA5QzcxLjU5MiA5LjAwNDQyIDcxLjU5MiA5LjE4OTUzIDcxLjU5MiA5LjMyMDE5SDczLjQzMjJaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K"
          className="h-10 object-contain"
          alt="Česká spořitelna"
        />
      </div>

      {/* Main White Login Card */}
      <div className="w-full max-w-[370px] bg-white rounded-2xl shadow-2xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[380px]">
        
        <div>
          {/* Header row inside card */}
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              {/* George Stylized circle 'g' logo */}
              <div className="w-12 h-12 text-[#135ee2] shrink-0">
                <svg className="w-full h-full" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M43.186 37.323c0 8.369-6.808 15.177-15.177 15.177h0v-4.793c5.726 0 10.384-4.658 10.384-10.384h0v0zm-15.196-33.824c8.369 0 15.177 6.808 15.177 15.177 0 8.369-6.808 15.177-15.177 15.177-8.369 0-16.177-6.808-16.177-15.177 0-8.369 7.808-15.177 16.177-15.177zm0 4.793c-5.726 0-10.384 4.658-10.384 10.384 0 5.726 4.658 10.384 10.384 10.384 5.726 0 10.384-4.658 10.384-10.384 0-5.726-4.658-10.384-10.384-10.384z" fill="currentColor"/>
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-[#21416c] leading-tight">George</span>
                <span className="text-xs text-slate-500 font-medium leading-tight">Přihlášení do internetového bankovnictví</span>
              </div>
            </div>
            {/* Language switch link */}
            <span className="text-sm font-bold text-[#1a67d2] hover:underline cursor-pointer select-none">EN</span>
          </div>

          {/* Validation Errors Inside Card */}
          <AnimatePresence mode="wait">
            {(localError || error) && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-3 bg-[#feebea] border border-[#cf2a1e33] text-[#cf2a1e] text-xs font-semibold rounded-lg flex gap-2 items-start"
              >
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <div className="leading-tight">
                  {localError || error}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form Content depending on Step */}
          {step === 1 ? (
            <form onSubmit={handleStep1Submit} className="space-y-5">
              <div>
                <div className="relative">
                  <input
                    type="text"
                    id="client-id"
                    placeholder="Klientské číslo / Uživatelské jméno"
                    value={usuario}
                    onChange={(e) => handleUsuarioChange(e.target.value)}
                    className="w-full h-12 border border-[#a3b5c9] rounded-xl px-4 text-base text-[#21416c] bg-white transition-all focus:border-[#1a67d2] focus:ring-1 focus:ring-[#1a67d2]/20 outline-none placeholder:text-slate-400 font-medium"
                    autoFocus
                    required
                  />
                  <Keyboard className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#135ee2] pointer-events-none opacity-80" />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full h-12 bg-[#135ee2] hover:bg-[#1657b1] text-white rounded-full font-bold text-base transition-all shadow-md hover:shadow-lg flex items-center justify-center cursor-pointer select-none"
                >
                  Pokračovat
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleStep2Submit} className="space-y-5">
              {/* Back breadcrumb showing Username */}
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-2.5 flex items-center justify-between text-xs text-[#21416c] font-medium">
                <div className="truncate pr-2">
                  Uživatel: <span className="font-bold">{usuario}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-[#135ee2] hover:underline flex items-center gap-1 font-bold text-[11px]"
                >
                  <ArrowLeft className="w-3 h-3" /> Změnit
                </button>
              </div>

              <div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    placeholder="Heslo"
                    value={contrasena}
                    onChange={(e) => handleContrasenaChange(e.target.value)}
                    className="w-full h-12 border border-[#a3b5c9] rounded-xl pl-4 pr-11 text-base text-[#21416c] bg-white transition-all focus:border-[#1a67d2] focus:ring-1 focus:ring-[#1a67d2]/20 outline-none placeholder:text-slate-400 font-medium"
                    autoFocus
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full h-12 bg-[#135ee2] hover:bg-[#1657b1] text-white rounded-full font-bold text-base transition-all shadow-md hover:shadow-lg flex items-center justify-center cursor-pointer select-none"
                >
                  Přihlásit se
                </button>
              </div>
            </form>
          )}

        </div>

        {/* Card Footer actions */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={prefillCredentials}
            className="text-xs text-[#1a67d2] hover:underline font-bold block mx-auto mb-3 select-none"
          >
            Autovyplnění (Zkušební účet)
          </button>
          
          <span className="text-xs text-[#1a67d2] hover:underline font-bold cursor-pointer select-none">
            {step === 1 ? 'Nepamatuji si uživatelské jméno' : 'Nepamatuji si heslo'}
          </span>
        </div>

      </div>
    </motion.div>
  );
};
