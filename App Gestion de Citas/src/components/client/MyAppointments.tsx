import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Calendar, Clock, AlertCircle, XCircle, CheckCircle } from 'lucide-react';

type AppointmentWithService = {
  id: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  notes: string | null;
  service: {
    name: string;
    duration_minutes: number;
    price: number;
  };
};

export default function MyAppointments() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<AppointmentWithService[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  useEffect(() => {
    loadAppointments();
  }, [user]);

  const loadAppointments = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('appointments')
        .select(`
          id,
          appointment_date,
          appointment_time,
          status,
          notes,
          service:services(name, duration_minutes, price)
        `)
        .eq('client_id', user.id)
        .order('appointment_date', { ascending: true })
        .order('appointment_time', { ascending: true });

      if (error) throw error;
      setAppointments(data as AppointmentWithService[]);
    } catch (error) {
      console.error('Error loading appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const cancelAppointment = async (id: string) => {
    if (!confirm('¿Estás seguro de que quieres cancelar esta cita?')) return;

    setCancellingId(id);
    try {
      const { error } = await supabase
        .from('appointments')
        .update({ status: 'cancelled' })
        .eq('id', id);

      if (error) throw error;
      await loadAppointments();
    } catch (error) {
      console.error('Error cancelling appointment:', error);
      alert('Error al cancelar la cita');
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: { label: 'Pendiente', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      confirmed: { label: 'Confirmada', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      cancelled: { label: 'Cancelada', className: 'bg-red-100 text-red-800', icon: XCircle },
      completed: { label: 'Completada', className: 'bg-blue-100 text-blue-800', icon: CheckCircle },
    };
    const badge = badges[status as keyof typeof badges] || badges.pending;
    const Icon = badge.icon;

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badge.className}`}>
        <Icon className="w-3 h-3 mr-1" />
        {badge.label}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-2 text-gray-600">Cargando citas...</p>
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className="text-center py-12">
        <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No tienes citas agendadas</h3>
        <p className="text-gray-600">Agenda tu primera cita desde la pestaña "Agendar Cita"</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Mis Citas</h2>

      {appointments.map((appointment) => (
        <div
          key={appointment.id}
          className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition"
        >
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                {appointment.service.name}
              </h3>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {new Date(appointment.appointment_date).toLocaleDateString('es-ES', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {appointment.appointment_time}
                </div>
              </div>
            </div>
            {getStatusBadge(appointment.status)}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="text-sm text-gray-600">
              <span className="font-medium">${appointment.service.price}</span>
              <span className="mx-2">•</span>
              <span>{appointment.service.duration_minutes} minutos</span>
            </div>

            {(appointment.status === 'pending' || appointment.status === 'confirmed') && (
              <button
                onClick={() => cancelAppointment(appointment.id)}
                disabled={cancellingId === appointment.id}
                className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-50"
              >
                {cancellingId === appointment.id ? 'Cancelando...' : 'Cancelar Cita'}
              </button>
            )}
          </div>

          {appointment.notes && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-sm text-gray-600">
                <AlertCircle className="w-4 h-4 inline mr-1" />
                <span className="font-medium">Notas:</span> {appointment.notes}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
