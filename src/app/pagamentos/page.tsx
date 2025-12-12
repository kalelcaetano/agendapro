'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { Sidebar } from '@/components/custom/sidebar';
import { Header } from '@/components/custom/header';
import { DollarSign, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { mockAppointments } from '@/lib/mock-data';

export default function PagamentosPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.push('/login');
    } else {
      setLoading(false);
    }
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const pendingPayments = mockAppointments.filter((apt) => apt.payment_status === 'pending');
  const paidPayments = mockAppointments.filter((apt) => apt.payment_status === 'paid');

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <div className="md:ml-64">
        <Header />

        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Pagamentos</h1>
            <p className="text-gray-600">Gerencie pagamentos e recebimentos</p>
          </div>

          {/* Cards de resumo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <Clock className="w-6 h-6 text-yellow-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Pendentes</h3>
              </div>
              <p className="text-3xl font-bold text-gray-900">{pendingPayments.length}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-green-50 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Pagos</h3>
              </div>
              <p className="text-3xl font-bold text-gray-900">{paidPayments.length}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-indigo-50 rounded-lg">
                  <DollarSign className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Total</h3>
              </div>
              <p className="text-3xl font-bold text-gray-900">
                R$ {mockAppointments.reduce((sum, apt) => sum + (apt.payment_amount || 0), 0).toFixed(2)}
              </p>
            </div>
          </div>

          {/* Lista de pagamentos pendentes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Pagamentos Pendentes</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {pendingPayments.map((apt) => (
                  <div key={apt.id} className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                    <div>
                      <h3 className="font-semibold text-gray-900">{apt.client?.name}</h3>
                      <p className="text-sm text-gray-600">{apt.service?.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{apt.appointment_date} às {apt.start_time}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">R$ {apt.payment_amount?.toFixed(2)}</p>
                      <button className="mt-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                        Marcar como Pago
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
