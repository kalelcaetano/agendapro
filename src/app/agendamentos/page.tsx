'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { Sidebar } from '@/components/custom/sidebar';
import { Header } from '@/components/custom/header';
import { 
  Plus, 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight,
  Clock,
  User,
  Filter
} from 'lucide-react';
import { mockAppointments, mockEmployees } from '@/lib/mock-data';
import { Appointment } from '@/lib/types';
import { format, addDays, startOfWeek, addWeeks, subWeeks } from 'date-fns';
import { ptBR } from 'date-fns/locale';

type ViewMode = 'day' | 'week' | 'month';

export default function AgendamentosPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [viewMode, setViewMode] = useState<ViewMode>('week');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEmployee, setSelectedEmployee] = useState<string>('all');

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.push('/login');
    } else {
      setLoading(false);
    }
  }, [router]);

  const handlePrevious = () => {
    if (viewMode === 'week') {
      setCurrentDate(subWeeks(currentDate, 1));
    } else {
      setCurrentDate(addDays(currentDate, -1));
    }
  };

  const handleNext = () => {
    if (viewMode === 'week') {
      setCurrentDate(addWeeks(currentDate, 1));
    } else {
      setCurrentDate(addDays(currentDate, 1));
    }
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const getWeekDays = () => {
    const start = startOfWeek(currentDate, { locale: ptBR });
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  };

  const timeSlots = Array.from({ length: 10 }, (_, i) => {
    const hour = 9 + i;
    return `${hour.toString().padStart(2, '0')}:00`;
  });

  const filteredAppointments = appointments.filter(
    (apt) =>
      selectedEmployee === 'all' || apt.employee_id === selectedEmployee
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <div className="md:ml-64">
        <Header />

        <main className="p-6">
          {/* Cabeçalho */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Agendamentos</h1>
              <p className="text-gray-600">Gerencie todos os agendamentos</p>
            </div>
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl">
              <Plus className="w-5 h-5" />
              Novo Agendamento
            </button>
          </div>

          {/* Controles */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Navegação de data */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrevious}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <button
                  onClick={handleToday}
                  className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium hover:bg-indigo-100 transition-colors"
                >
                  Hoje
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
                <div className="flex items-center gap-2 ml-4">
                  <CalendarIcon className="w-5 h-5 text-gray-600" />
                  <span className="font-semibold text-gray-900">
                    {format(currentDate, "MMMM 'de' yyyy", { locale: ptBR })}
                  </span>
                </div>
              </div>

              {/* Filtros e visualização */}
              <div className="flex items-center gap-3">
                {/* Filtro de funcionário */}
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-600" />
                  <select
                    value={selectedEmployee}
                    onChange={(e) => setSelectedEmployee(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="all">Todos os funcionários</option>
                    {mockEmployees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.user?.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Modo de visualização */}
                <div className="flex items-center bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('day')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      viewMode === 'day'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Dia
                  </button>
                  <button
                    onClick={() => setViewMode('week')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      viewMode === 'week'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Semana
                  </button>
                  <button
                    onClick={() => setViewMode('month')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      viewMode === 'month'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Mês
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Calendário - Visualização Semanal */}
          {viewMode === 'week' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <div className="min-w-[800px]">
                  {/* Cabeçalho dos dias */}
                  <div className="grid grid-cols-8 border-b border-gray-200">
                    <div className="p-4 bg-gray-50"></div>
                    {getWeekDays().map((day, index) => {
                      const isToday = format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
                      return (
                        <div
                          key={index}
                          className={`p-4 text-center border-l border-gray-200 ${
                            isToday ? 'bg-indigo-50' : 'bg-gray-50'
                          }`}
                        >
                          <p className="text-xs text-gray-600 uppercase">
                            {format(day, 'EEE', { locale: ptBR })}
                          </p>
                          <p
                            className={`text-lg font-bold mt-1 ${
                              isToday ? 'text-indigo-600' : 'text-gray-900'
                            }`}
                          >
                            {format(day, 'd')}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Grade de horários */}
                  <div className="divide-y divide-gray-200">
                    {timeSlots.map((time) => (
                      <div key={time} className="grid grid-cols-8">
                        <div className="p-4 bg-gray-50 border-r border-gray-200">
                          <p className="text-sm font-medium text-gray-600">{time}</p>
                        </div>
                        {getWeekDays().map((day, dayIndex) => {
                          const dayAppointments = filteredAppointments.filter(
                            (apt) =>
                              apt.appointment_date === format(day, 'yyyy-MM-dd') &&
                              apt.start_time === time
                          );

                          return (
                            <div
                              key={dayIndex}
                              className="p-2 border-l border-gray-200 min-h-[80px] hover:bg-gray-50 transition-colors"
                            >
                              {dayAppointments.map((apt) => (
                                <div
                                  key={apt.id}
                                  className="p-2 rounded-lg mb-2 cursor-pointer hover:shadow-md transition-shadow"
                                  style={{
                                    backgroundColor: apt.service?.color + '20',
                                    borderLeft: `3px solid ${apt.service?.color}`,
                                  }}
                                >
                                  <p className="text-xs font-semibold text-gray-900 mb-1">
                                    {apt.client?.name}
                                  </p>
                                  <p className="text-xs text-gray-600">{apt.service?.name}</p>
                                  <div className="flex items-center gap-1 mt-1">
                                    <Clock className="w-3 h-3 text-gray-500" />
                                    <p className="text-xs text-gray-500">
                                      {apt.start_time} - {apt.end_time}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Lista de agendamentos (visualização alternativa) */}
          {viewMode === 'day' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="space-y-4">
                {filteredAppointments
                  .filter(
                    (apt) =>
                      apt.appointment_date === format(currentDate, 'yyyy-MM-dd')
                  )
                  .map((apt) => (
                    <div
                      key={apt.id}
                      className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div
                        className="w-2 h-16 rounded-full"
                        style={{ backgroundColor: apt.service?.color }}
                      ></div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {apt.client?.name}
                        </h3>
                        <p className="text-sm text-gray-600">{apt.service?.name}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {apt.start_time} - {apt.end_time}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {apt.employee?.user?.name}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">
                          R$ {apt.payment_amount?.toFixed(2)}
                        </p>
                        <span
                          className={`inline-block px-2 py-1 text-xs font-medium rounded-full mt-1 ${
                            apt.payment_status === 'paid'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {apt.payment_status === 'paid' ? 'Pago' : 'Pendente'}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
