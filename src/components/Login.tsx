import { useState } from 'react';
import { Lock, User, LogIn } from 'lucide-react';

interface LoginProps {
  onLogin: (username: string, password: string) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulating authentication
    setTimeout(() => {
      if (username.trim() && password.trim()) {
        onLogin(username, password);
      } else {
        setError('Por favor, preencha todos os campos');
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/20 mb-4">
              <LogIn size={32} />
            </div>
            <h1 className="text-3xl font-bold">PDV Limas Bar</h1>
            <p className="text-indigo-100 mt-2">Sistema de Gerenciamento</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm font-medium">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Usuário
              </label>
              <div className="relative">
                <User
                  size={20}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Digite seu usuário"
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition outline-none"
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Senha
              </label>
              <div className="relative">
                <Lock
                  size={20}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha"
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition outline-none"
                  disabled={loading}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                  Autenticando...
                </>
              ) : (
                <>
                  <LogIn size={20} />
                  Acessar Sistema
                </>
              )}
            </button>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-gray-600 text-sm text-center mb-3">Teste com:</p>
              <div className="bg-gray-50 p-3 rounded-lg text-xs space-y-1">
                <p>
                  <span className="font-semibold text-gray-700">Usuário:</span>{' '}
                  <span className="text-gray-600 font-mono">admin</span>
                </p>
                <p>
                  <span className="font-semibold text-gray-700">Senha:</span>{' '}
                  <span className="text-gray-600 font-mono">123456</span>
                </p>
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <p className="text-white text-center mt-6 text-sm">
          © 2024 PDV Limas Bar. Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
}
