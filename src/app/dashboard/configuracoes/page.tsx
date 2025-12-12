'use client';

import { useState, useEffect } from 'react';
import { getSession } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Building2, Palette, Clock, Bell, Shield, Save } from 'lucide-react';

export default function ConfiguracoesPage() {
  const [user, setUser] = useState<any>(null);
  const [estabelecimento, setEstabelecimento] = useState({
    nome: '',
    telefone: '',
    endereco: '',
    corTema: '#6366f1',
  });

  const [horarios, setHorarios] = useState({
    abertura: '08:00',
    fechamento: '18:00',
    intervalo: '12:00-13:00',
  });

  const [notificacoes, setNotificacoes] = useState({
    email: true,
    sms: false,
    whatsapp: true,
  });

  useEffect(() => {
    const session = getSession();
    if (session) {
      setUser(session.user);
      // Carregar dados salvos do localStorage se existirem
      const savedConfig = localStorage.getItem('estabelecimento_config');
      if (savedConfig) {
        try {
          const config = JSON.parse(savedConfig);
          if (config.estabelecimento) setEstabelecimento(config.estabelecimento);
          if (config.horarios) setHorarios(config.horarios);
          if (config.notificacoes) setNotificacoes(config.notificacoes);
        } catch (e) {
          console.error('Erro ao carregar configurações:', e);
        }
      }
    }
  }, []);

  const handleSalvar = () => {
    // Salvar no localStorage
    const config = {
      estabelecimento,
      horarios,
      notificacoes,
    };
    localStorage.setItem('estabelecimento_config', JSON.stringify(config));
    alert('Configurações salvas com sucesso!');
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Configurações</h1>
        <p className="text-gray-600">Gerencie as configurações do seu estabelecimento</p>
      </div>

      <div className="space-y-6">
        {/* Informações do Estabelecimento */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-50 rounded-lg">
              <Building2 className="w-5 h-5 text-indigo-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Informações do Estabelecimento</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="nome">Nome do Estabelecimento</Label>
              <Input
                id="nome"
                value={estabelecimento.nome}
                onChange={(e) => setEstabelecimento({ ...estabelecimento, nome: e.target.value })}
                placeholder="Ex: Barbearia do João"
              />
            </div>

            <div>
              <Label htmlFor="telefone">Telefone</Label>
              <Input
                id="telefone"
                value={estabelecimento.telefone}
                onChange={(e) => setEstabelecimento({ ...estabelecimento, telefone: e.target.value })}
                placeholder="(11) 99999-9999"
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="endereco">Endereço</Label>
              <Input
                id="endereco"
                value={estabelecimento.endereco}
                onChange={(e) => setEstabelecimento({ ...estabelecimento, endereco: e.target.value })}
                placeholder="Rua, número, bairro, cidade"
              />
            </div>
          </div>
        </div>

        {/* Personalização */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-purple-50 rounded-lg">
              <Palette className="w-5 h-5 text-purple-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Personalização</h2>
          </div>

          <div>
            <Label htmlFor="corTema">Cor do Tema</Label>
            <div className="flex items-center gap-4 mt-2">
              <Input
                id="corTema"
                type="color"
                value={estabelecimento.corTema}
                onChange={(e) => setEstabelecimento({ ...estabelecimento, corTema: e.target.value })}
                className="w-20 h-12 cursor-pointer"
              />
              <span className="text-sm text-gray-600">{estabelecimento.corTema}</span>
              <div className="flex gap-2 ml-auto">
                {['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'].map((cor) => (
                  <button
                    key={cor}
                    onClick={() => setEstabelecimento({ ...estabelecimento, corTema: cor })}
                    className="w-8 h-8 rounded-full border-2 border-gray-200 hover:scale-110 transition-transform"
                    style={{ backgroundColor: cor }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Horário de Funcionamento */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Horário de Funcionamento</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <Label htmlFor="abertura">Abertura</Label>
              <Input
                id="abertura"
                type="time"
                value={horarios.abertura}
                onChange={(e) => setHorarios({ ...horarios, abertura: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="fechamento">Fechamento</Label>
              <Input
                id="fechamento"
                type="time"
                value={horarios.fechamento}
                onChange={(e) => setHorarios({ ...horarios, fechamento: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="intervalo">Intervalo</Label>
              <Input
                id="intervalo"
                value={horarios.intervalo}
                onChange={(e) => setHorarios({ ...horarios, intervalo: e.target.value })}
                placeholder="12:00-13:00"
              />
            </div>
          </div>
        </div>

        {/* Notificações */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-green-50 rounded-lg">
              <Bell className="w-5 h-5 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Notificações</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">Notificações por E-mail</h3>
                <p className="text-sm text-gray-600">Receba atualizações por e-mail</p>
              </div>
              <button
                onClick={() => setNotificacoes({ ...notificacoes, email: !notificacoes.email })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notificacoes.email ? 'bg-indigo-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notificacoes.email ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">Notificações por SMS</h3>
                <p className="text-sm text-gray-600">Receba mensagens de texto</p>
              </div>
              <button
                onClick={() => setNotificacoes({ ...notificacoes, sms: !notificacoes.sms })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notificacoes.sms ? 'bg-indigo-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notificacoes.sms ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">Notificações por WhatsApp</h3>
                <p className="text-sm text-gray-600">Receba mensagens no WhatsApp</p>
              </div>
              <button
                onClick={() => setNotificacoes({ ...notificacoes, whatsapp: !notificacoes.whatsapp })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notificacoes.whatsapp ? 'bg-indigo-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notificacoes.whatsapp ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Segurança */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-50 rounded-lg">
              <Shield className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Segurança</h2>
          </div>

          <div className="space-y-4">
            <Button variant="outline" className="w-full justify-start">
              Alterar Senha
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Autenticação em Dois Fatores
            </Button>
          </div>
        </div>

        {/* Botão Salvar */}
        <div className="flex justify-end">
          <Button onClick={handleSalvar} size="lg" className="gap-2">
            <Save className="w-5 h-5" />
            Salvar Configurações
          </Button>
        </div>
      </div>
    </div>
  );
}
