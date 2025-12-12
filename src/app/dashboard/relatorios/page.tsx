'use client';

import { useState } from 'react';
import { BarChart3, TrendingUp, DollarSign, Users, Calendar, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function RelatoriosPage() {
  const [periodo, setPeriodo] = useState('mes');

  const relatorios = [
    {
      titulo: 'Receita Total',
      valor: 'R$ 45.280,00',
      variacao: '+15%',
      icon: DollarSign,
      cor: 'bg-green-50 text-green-600',
    },
    {
      titulo: 'Agendamentos',
      valor: '342',
      variacao: '+8%',
      icon: Calendar,
      cor: 'bg-blue-50 text-blue-600',
    },
    {
      titulo: 'Novos Clientes',
      valor: '28',
      variacao: '+12%',
      icon: Users,
      cor: 'bg-purple-50 text-purple-600',
    },
    {
      titulo: 'Taxa de Ocupação',
      valor: '78%',
      variacao: '+5%',
      icon: TrendingUp,
      cor: 'bg-orange-50 text-orange-600',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Relatórios</h1>
        <p className="text-gray-600">Análise detalhada do desempenho do seu negócio</p>
      </div>

      {/* Filtro de Período */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-sm font-medium text-gray-700">Período:</span>
          <div className="flex gap-2">
            {['hoje', 'semana', 'mes', 'ano'].map((p) => (
              <Button
                key={p}
                variant={periodo === p ? 'default' : 'outline'}
                size="sm"
                onClick={() => setPeriodo(p)}
              >
                {p === 'hoje' ? 'Hoje' : p === 'semana' ? 'Semana' : p === 'mes' ? 'Mês' : 'Ano'}
              </Button>
            ))}
          </div>
          <Button variant="outline" size="sm" className="ml-auto">
            <Download className="w-4 h-4 mr-2" />
            Exportar PDF
          </Button>
        </div>
      </div>

      {/* Cards de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {relatorios.map((relatorio, index) => {
          const Icon = relatorio.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${relatorio.cor}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-green-600">{relatorio.variacao}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{relatorio.valor}</h3>
              <p className="text-sm text-gray-600">{relatorio.titulo}</p>
            </div>
          );
        })}
      </div>

      {/* Gráfico de Receita */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Receita por Período</h2>
          <BarChart3 className="w-5 h-5 text-gray-400" />
        </div>
        <div className="h-64 flex items-end justify-between gap-2">
          {[65, 45, 78, 52, 88, 72, 95, 68, 82, 58, 90, 75].map((altura, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div
                className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-lg hover:from-indigo-700 hover:to-indigo-500 transition-all cursor-pointer"
                style={{ height: `${altura}%` }}
              ></div>
              <span className="text-xs text-gray-500">{index + 1}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Serviços Mais Vendidos */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Serviços Mais Vendidos</h2>
        <div className="space-y-4">
          {[
            { nome: 'Corte Masculino', quantidade: 145, receita: 'R$ 7.250,00', cor: '#6366f1' },
            { nome: 'Barba', quantidade: 98, receita: 'R$ 2.940,00', cor: '#8b5cf6' },
            { nome: 'Corte + Barba', quantidade: 87, receita: 'R$ 6.960,00', cor: '#ec4899' },
            { nome: 'Hidratação', quantidade: 52, receita: 'R$ 3.120,00', cor: '#f59e0b' },
          ].map((servico, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="w-2 h-12 rounded-full" style={{ backgroundColor: servico.cor }}></div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{servico.nome}</h3>
                <p className="text-sm text-gray-600">{servico.quantidade} agendamentos</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">{servico.receita}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
