import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Calendar, DollarSign, Users, TrendingUp } from 'lucide-react';

type Stats = {
  totalAppointments: number;
  pendingAppointments: number;
  confirmedAppointments: number;
  completedAppointments: number;
  cancelledAppointments: number;
  totalRevenue: number;
  totalClients: number;
};

export default function Reports() {
  const [stats, setStats] = useState<Stats>({
    totalAppointments: 0,
    pendingAppointments: 0,
    confirmedAppointments: 0,
    completedAppointments: 0,
    cancelledAppointments: 0,
    totalRevenue: 0,
    totalClients: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const { data: appointments, error: apptError } = await supabase
        .from('appointments')
        .select(`
          status,
          service:services(price)
        `);

      if (apptError) throw apptError;

      const { data: clients, error: clientError } = await supabase
        .from('profiles')
        .select('id')
        .eq('role', 'client');

      if (clientError) throw clientError;

      const totalAppointments = appointments?.length || 0;
      const pendingAppointments = appointments?.filter(a => a.status === 'pending').length || 0;
      const confirmedAppointments = appointments?.filter(a => a.status === 'confirmed').length || 0;
      const completedAppointments = appointments?.filter(a => a.status === 'completed').length || 0;
      const cancelledAppointments = appointments?.filter(a => a.status === 'cancelled').length || 0;

      const totalRevenue = appointments
        ?.filter(a => a.status === 'completed')
        .reduce((sum, a) => sum + (a.service?.price || 0), 0) || 0;

      setStats({
        totalAppointments,
        pendingAppointments,
        confirmedAppointments,
        completedAppointments,
        cancelledAppointments,
        totalRevenue,
        totalClients: clients?.length || 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
        <p className="mt-2 text-gray-600">Cargando reportes...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">Reportes y Estadísticas</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-blue-900">{stats.totalAppointments}</p>
          <p className="text-sm text-blue-700 font-medium">Total Citas</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-green-900">${stats.totalRevenue.toFixed(2)}</p>
          <p className="text-sm text-green-700 font-medium">Ingresos Totales</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-purple-900">{stats.totalClients}</p>
          <p className="text-sm text-purple-700 font-medium">Total Clientes</p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl border border-orange-200">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-orange-600" />
          </div>
          <p className="text-2xl font-bold text-orange-900">{stats.completedAppointments}</p>
          <p className="text-sm text-orange-700 font-medium">Citas Completadas</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Estado de Citas</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">Pendientes</span>
            <span className="text-lg font-bold text-yellow-700">{stats.pendingAppointments}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">Confirmadas</span>
            <span className="text-lg font-bold text-green-700">{stats.confirmedAppointments}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">Completadas</span>
            <span className="text-lg font-bold text-blue-700">{stats.completedAppointments}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">Canceladas</span>
            <span className="text-lg font-bold text-red-700">{stats.cancelledAppointments}</span>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Métricas Clave</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">Tasa de Completado</p>
            <p className="text-2xl font-bold text-gray-900">
              {stats.totalAppointments > 0
                ? ((stats.completedAppointments / stats.totalAppointments) * 100).toFixed(1)
                : 0}%
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Tasa de Cancelación</p>
            <p className="text-2xl font-bold text-gray-900">
              {stats.totalAppointments > 0
                ? ((stats.cancelledAppointments / stats.totalAppointments) * 100).toFixed(1)
                : 0}%
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Ingreso Promedio</p>
            <p className="text-2xl font-bold text-gray-900">
              ${stats.completedAppointments > 0
                ? (stats.totalRevenue / stats.completedAppointments).toFixed(2)
                : '0.00'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
