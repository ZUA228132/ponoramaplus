import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: (login: string, pass: string) => boolean;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const success = onLogin(login, password);
      if (!success) {
        setError('Неправильний логін або пароль');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-900 animate-fade-in">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-fuchsia-500">
            Panorama+
          </h1>
          <p className="mt-2 text-gray-400">Заробляйте, покращуючи карти</p>
        </div>
        <form className="mt-8 space-y-6 bg-slate-800/50 p-8 rounded-2xl border border-slate-700 shadow-2xl" onSubmit={handleLogin}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="login-field" className="sr-only">Логін</label>
              <input
                id="login-field"
                name="login"
                type="text"
                required
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                className="appearance-none relative block w-full px-3 py-3 border border-slate-700 bg-slate-800 text-white placeholder-gray-500 rounded-md focus:outline-none focus:ring-violet-500 focus:border-violet-500 sm:text-sm"
                placeholder="Логін (123)"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Пароль</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none relative block w-full px-3 py-3 border border-slate-700 bg-slate-800 text-white placeholder-gray-500 rounded-md focus:outline-none focus:ring-violet-500 focus:border-violet-500 sm:text-sm"
                placeholder="Пароль (123)"
              />
            </div>
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 focus:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Входимо...' : 'Увійти'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;