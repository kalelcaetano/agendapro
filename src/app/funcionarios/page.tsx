'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { Sidebar } from '@/components/custom/sidebar';
import { Header } from '@/components/custom/header';
import { Plus, Clock, Mail, Phone, Edit, Trash2, Briefcase } from 'lucide-react';
import { mockEmployees } from '@/lib/mock-data';
import { Employee } from '@/lib/types';

const weekDayLabels: Record<string, string> = {
  monday: 'Seg',
  tuesday: 'Ter',
  wednesday: 'Qua',
  thursday: 'Qui',
  friday: 'Sex',
  saturday: 'Sáb',
  sunday: 'Dom',
};

export default function FuncionariosPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.push('/login');
    } else {
      setLoading(false);
    }
  }, [router]);

  const handleDeleteEmployee = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este funcionário?')) {
      setEmployees(employees.filter((e) => e.id !== id));
    }
  };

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
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Funcionários</h1>
              <p className="text-gray-600">Gerencie sua equipe de profissionais</p>
            </div>
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl">
              <Plus className="w-5 h-5" />
              Novo Funcionário
            </button>
          </div>

          {/* Grid de funcionários */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {employees.map((employee) => (
              <div
                key={employee.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="p-6">
                  {/* Cabeçalho */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-xl">
                        {employee.user?.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {employee.user?.name}
                      </h3>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Mail className="w-4 h-4" />
                          {employee.user?.email}
                        </div>
                        {employee.user?.phone && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Phone className="w-4 h-4" />
                            {employee.user.phone}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteEmployee(employee.id)}
                        className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Horário de trabalho */}
                  <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <p className="text-sm font-semibold text-blue-900">Horário de Trabalho</p>
                    </div>
                    <p className="text-sm text-blue-700">
                      {employee.work_hours_start} às {employee.work_hours_end}
                    </p>
                  </div>

                  {/* Dias de trabalho */}
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Dias de Trabalho</p>
                    <div className="flex flex-wrap gap-2">
                      {employee.work_days.map((day) => (
                        <span
                          key={day}
                          className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium"
                        >
                          {weekDayLabels[day]}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Serviços */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Briefcase className="w-4 h-4 text-gray-600" />
                      <p className="text-sm font-semibold text-gray-700">Serviços Realizados</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {employee.services?.map((service) => (
                        <span
                          key={service.id}
                          className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg text-sm"
                        >
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: service.color }}
                          ></div>
                          <span className="text-gray-700">{service.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {employees.length === 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <p className="text-gray-500">Nenhum funcionário cadastrado</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
