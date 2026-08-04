import { useState } from 'react';
import { Plus, Phone, Mail, MapPin, Users } from 'lucide-react';
import Modal from '../components/Modal';
import { useShelters, useAnimals } from '../hooks/useStore';
import type { Shelter } from '../types';

function generateId() {
  return `ab-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function OccupancyBar({ current, total }: { current: number; total: number }) {
  const pct = Math.min((current / total) * 100, 100);
  const color =
    pct >= 90 ? 'bg-red-500' : pct >= 70 ? 'bg-amber-500' : 'bg-emerald-500';
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-slate-500">
        <span>{current} animais</span>
        <span>Capacidade: {total}</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-slate-400 text-right">{Math.round(pct)}% ocupado</p>
    </div>
  );
}

export default function Shelters() {
  const { shelters, addShelter, updateShelter } = useShelters();
  const { animals } = useAnimals();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingShelter, setEditingShelter] = useState<Shelter | null>(null);

  const [form, setForm] = useState({
    nome: '',
    endereco: '',
    cidade: '',
    telefone: '',
    email: '',
    capacidadeTotal: '',
    ocupacaoAtual: '',
    responsavel: '',
  });

  function openNew() {
    setEditingShelter(null);
    setForm({ nome: '', endereco: '', cidade: '', telefone: '', email: '', capacidadeTotal: '', ocupacaoAtual: '', responsavel: '' });
    setIsModalOpen(true);
  }

  function openEdit(shelter: Shelter) {
    setEditingShelter(shelter);
    setForm({
      nome: shelter.nome,
      endereco: shelter.endereco,
      cidade: shelter.cidade,
      telefone: shelter.telefone,
      email: shelter.email,
      capacidadeTotal: String(shelter.capacidadeTotal),
      ocupacaoAtual: String(shelter.ocupacaoAtual),
      responsavel: shelter.responsavel,
    });
    setIsModalOpen(true);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editingShelter) {
      updateShelter({
        ...editingShelter,
        ...form,
        capacidadeTotal: parseInt(form.capacidadeTotal),
        ocupacaoAtual: parseInt(form.ocupacaoAtual),
      });
    } else {
      addShelter({
        id: generateId(),
        ...form,
        capacidadeTotal: parseInt(form.capacidadeTotal),
        ocupacaoAtual: parseInt(form.ocupacaoAtual),
        createdAt: new Date().toISOString(),
      });
    }
    setIsModalOpen(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Abrigos</h1>
          <p className="text-slate-500 mt-1">
            {shelters.length} abrigos ativos no sistema
          </p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 bg-slate-700 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
        >
          <Plus size={18} />
          Novo Abrigo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {shelters.map((shelter) => {
          const animaisNoAbrigo = animals.filter(
            (a) => a.abrigoId === shelter.id && a.status !== 'adotado' && a.status !== 'reunificado'
          );
          const disponiveis = animaisNoAbrigo.filter((a) => a.status === 'disponivel_adocao').length;
          const emTratamento = animaisNoAbrigo.filter((a) => a.status === 'em_tratamento').length;
          const pct = Math.min((shelter.ocupacaoAtual / shelter.capacidadeTotal) * 100, 100);
          const urgencia = pct >= 90 ? 'Lotado' : pct >= 70 ? 'Quase cheio' : 'Com vagas';
          const urgenciaColor = pct >= 90 ? 'text-red-600 bg-red-50' : pct >= 70 ? 'text-amber-600 bg-amber-50' : 'text-emerald-600 bg-emerald-50';

          return (
            <div
              key={shelter.id}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">{shelter.nome}</h3>
                  <p className="text-sm text-slate-500 mt-0.5">{shelter.responsavel}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${urgenciaColor}`}>
                  {urgencia}
                </span>
              </div>

              <OccupancyBar
                current={shelter.ocupacaoAtual}
                total={shelter.capacidadeTotal}
              />

              <div className="grid grid-cols-2 gap-2 mt-4 mb-4">
                <div className="bg-emerald-50 rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-emerald-700">{disponiveis}</p>
                  <p className="text-xs text-emerald-600">Para Adoção</p>
                </div>
                <div className="bg-amber-50 rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-amber-700">{emTratamento}</p>
                  <p className="text-xs text-amber-600">Em Tratamento</p>
                </div>
              </div>

              <div className="space-y-2 mb-4 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-slate-400" />
                  <span>{shelter.endereco}, {shelter.cidade}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-slate-400" />
                  <span>{shelter.telefone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={14} className="text-slate-400" />
                  <span>{shelter.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={14} className="text-slate-400" />
                  <span>{animaisNoAbrigo.length} animais cadastrados</span>
                </div>
              </div>

              <button
                onClick={() => openEdit(shelter)}
                className="w-full py-2 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50 transition-colors font-medium"
              >
                Editar Informações
              </button>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingShelter ? 'Editar Abrigo' : 'Cadastrar Novo Abrigo'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Nome do Abrigo *</label>
              <input
                required
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
                placeholder="Nome do abrigo"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Endereço *</label>
              <input
                required
                value={form.endereco}
                onChange={(e) => setForm({ ...form, endereco: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
                placeholder="Rua e número"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Cidade *</label>
              <input
                required
                value={form.cidade}
                onChange={(e) => setForm({ ...form, cidade: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
                placeholder="Cidade - RS"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Telefone</label>
              <input
                value={form.telefone}
                onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
                placeholder="(51) 3xxx-xxxx"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
                placeholder="abrigo@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Responsável *</label>
              <input
                required
                value={form.responsavel}
                onChange={(e) => setForm({ ...form, responsavel: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
                placeholder="Nome do responsável"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Capacidade Total *</label>
              <input
                required
                type="number"
                min="1"
                value={form.capacidadeTotal}
                onChange={(e) => setForm({ ...form, capacidadeTotal: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
                placeholder="Ex: 100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Ocupação Atual</label>
              <input
                type="number"
                min="0"
                value={form.ocupacaoAtual}
                onChange={(e) => setForm({ ...form, ocupacaoAtual: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
                placeholder="Ex: 75"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm text-slate-600">
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-slate-700 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              {editingShelter ? 'Salvar Alterações' : 'Cadastrar Abrigo'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
