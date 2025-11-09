import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Role, User } from '../types';

interface LoginPageProps {
  onBack: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onBack }) => {
  const [role, setRole] = useState<Role>(Role.Student);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useContext(AuthContext);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Demo mode: password is not checked by the mock API
      const user = await login(username, role, password);
      if (!user) {
        setError('Usuario o rol incorrecto. Inténtalo de nuevo.');
      }
      // On success, the App component will automatically render the dashboard.
    } catch (err) {
      setError('Ocurrió un error al iniciar sesión.');
    } finally {
      setIsLoading(false);
    }
  };

  const setDemoCredentials = (demoUser: string, demoRole: Role) => {
    setUsername(demoUser);
    setRole(demoRole);
    setPassword('123');
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">Iniciar Sesión</h2>
          <p className="text-gray-500 mt-2">Accede a tu cuenta de EduConecta</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="roleSelect" className="block text-sm font-medium text-gray-700">Tu Rol</label>
            <select
              id="roleSelect"
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value={Role.Student}>Estudiante</option>
              <option value={Role.Teacher}>Profesor/Maestra</option>
              <option value={Role.Admin}>Administrador</option>
            </select>
          </div>
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">Usuario</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="ej. Elsy, MariaG"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="password"className="block text-sm font-medium text-gray-700">Contraseña</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña (demo: 123)"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <div>
            <button
              type="submit"
              disabled={isLoading || !username || !password}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300"
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </button>
          </div>
        </form>
        <div className="text-center text-sm text-gray-500">
          <p>Modo Demo: Usa usuarios precargados para prueba rápida.</p>
          <div className="mt-2 flex justify-center gap-2 flex-wrap">
            <button onClick={() => setDemoCredentials('Elsy', Role.Teacher)} className="text-blue-600 hover:underline">Profesor</button>
            <button onClick={() => setDemoCredentials('MariaG', Role.Student)} className="text-blue-600 hover:underline">Estudiante</button>
            <button onClick={() => setDemoCredentials('admin', Role.Admin)} className="text-blue-600 hover:underline">Admin</button>
          </div>
        </div>
        <div className="pt-4 border-t">
          <button onClick={onBack} className="w-full text-center text-sm text-gray-600 hover:text-gray-800">
            &larr; Volver
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;