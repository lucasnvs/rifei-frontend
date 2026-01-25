import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  Eye,
  X,
  Chrome,
} from 'lucide-react';

import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { WineraLogo } from '../components/icons';

interface AuthSidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function AuthSidebar({ open, onClose }: AuthSidebarProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuth();
  const { success, error } = useToast();

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      error('Preencha todos os campos');
      return;
    }

    try {
      setLoading(true);
      await login(email, password);
      success('Login realizado com sucesso!');
      navigate('/app');
    } catch (err: any) {
      error(err.message || 'Erro ao entrar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/40"
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside className="fixed top-0 right-0 z-50 h-screen w-full max-w-md bg-white shadow-2xl animate-slide-in">
        <div className="relative h-full px-8 py-10 flex flex-col">

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-gray-400 hover:text-gray-700"
          >
            <X size={22} />
          </button>

          {/* Header */}
          <div className="mb-10">
            <h1 className="flex gap-3 text-2xl font-bold text-gray-900 mb-2">
              <WineraLogo />
              Entrar
            </h1>
            <p className="text-gray-600 text-sm">
              Entre na sua conta para continuar sua jornada
            </p>

          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="
                    w-full pl-11 pr-4 py-3
                    rounded-lg border-2 border-blue-200
                    focus:outline-none focus:border-blue-500
                  "
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="password"
                  placeholder="Sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="
                    w-full pl-11 pr-10 py-3
                    rounded-lg border-2 border-blue-200
                    focus:outline-none focus:border-blue-500
                  "
                />
                <Eye
                  size={18}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Options */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember(!remember)}
                  className="accent-blue-600"
                />
                Lembrar-me
              </label>

              <a
                href="#"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Esqueceu a senha?
              </a>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8 text-gray-400 text-sm">
            <div className="flex-1 h-px bg-gray-200" />
            ou
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Google */}
          <Button
            onClick={loginWithGoogle}
            variant="outline"
            size="lg"
            className="w-full justify-center gap-3"
            disabled={loading}
          >
            <Chrome size={18} />
            Entrar com Google
          </Button>

          {/* Footer */}
          <div className="mt-auto pt-10 text-center text-sm text-gray-600">
            Não tem uma conta?{' '}
            <a
              href="#"
              className="text-blue-600 hover:underline font-medium"
            >
              Cadastre-se aqui
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
