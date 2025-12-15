import { Calendar, Clock, CheckCircle, Users } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: 'login' | 'register') => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      <nav className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-xl">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Sistema de Citas</h1>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => onNavigate('login')}
                className="px-5 py-2 text-gray-700 hover:text-gray-900 font-medium transition"
              >
                Iniciar Sesión
              </button>
              <button
                onClick={() => onNavigate('register')}
                className="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition shadow-sm"
              >
                Registrarse
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Gestiona tus citas de forma
            <span className="text-blue-600"> simple y eficiente</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Plataforma completa para la gestión de citas médicas.
            Agenda, reprograma y gestiona tus citas en un solo lugar.
          </p>
          <button
            onClick={() => onNavigate('register')}
            className="px-8 py-4 bg-blue-600 text-white text-lg rounded-xl font-medium hover:bg-blue-700 transition shadow-lg hover:shadow-xl"
          >
            Comenzar Ahora
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Agenda Fácil</h3>
            <p className="text-gray-600 text-sm">
              Reserva tus citas en pocos clics. Selecciona fecha, hora y servicio.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Horarios Flexibles</h3>
            <p className="text-gray-600 text-sm">
              Amplia disponibilidad de horarios para adaptarse a tu agenda.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <CheckCircle className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Confirmación Inmediata</h3>
            <p className="text-gray-600 text-sm">
              Recibe confirmación al instante y gestiona tus citas online.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Panel Personal</h3>
            <p className="text-gray-600 text-sm">
              Accede a tu historial y gestiona toda tu información.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            ¿Listo para empezar?
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Únete a cientos de usuarios que ya gestionan sus citas de manera eficiente con nuestra plataforma.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={() => onNavigate('register')}
              className="px-8 py-4 bg-blue-600 text-white text-lg rounded-xl font-medium hover:bg-blue-700 transition shadow-md"
            >
              Crear Cuenta Gratis
            </button>
            <button
              onClick={() => onNavigate('login')}
              className="px-8 py-4 bg-gray-100 text-gray-900 text-lg rounded-xl font-medium hover:bg-gray-200 transition"
            >
              Ya tengo cuenta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
