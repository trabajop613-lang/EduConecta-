import React from 'react';

interface LandingPageProps {
  onShowLogin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onShowLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-hidden md:flex">
        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            <span className="text-blue-600">🎓 EduConecta</span>
          </h1>
          <p className="text-gray-600 mb-6 text-lg">
            Plataforma 100% gratuita para liceos y colegios. Mantén a profesores, estudiantes y administradores conectados en tiempo real.
          </p>
          <ul className="space-y-3 text-gray-700 mb-8">
            <li className="flex items-center"><span className="text-2xl mr-3">📢</span> Anuncios y noticias instantáneos</li>
            <li className="flex items-center"><span className="text-2xl mr-3">📝</span> Gestión de tareas y asistencia automática</li>
            <li className="flex items-center"><span className="text-2xl mr-3">🛡️</span> Filtros de contenido seguro con IA</li>
            <li className="flex items-center"><span className="text-2xl mr-3">🏫</span> Multi-institución: ¡Cualquier escuela puede unirse!</li>
          </ul>
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={onShowLogin}
              className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition duration-300 shadow-md transform hover:scale-105"
            >
              Iniciar Sesión
            </button>
            <button 
              onClick={() => alert('Función de registro de institución próximamente.')}
              className="w-full bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg hover:bg-gray-300 transition duration-300"
            >
              Registrar Institución
            </button>
          </div>
           <p className="text-sm text-gray-500 mt-6 text-center">
            Ejemplo: Use credenciales precargadas como 'Elsy' (Profesor) o 'MariaG' (Estudiante) en la siguiente pantalla.
          </p>
        </div>
        <div className="hidden md:block md:w-1/2 bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/800/1000?image=24')` }}>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;