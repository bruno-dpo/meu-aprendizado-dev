import { useState } from 'react';
import { Plus, SearchCheck, Phone, Mail, MapPin, Calendar } from 'lucide-react';
import Modal from '../components/Modal';
import Badge from '../components/Badge';
import { useReunificationRequests } from '../hooks/useStore';
import type { ReunificationRequest, AnimalSpecies } from '../types';

function generateId() {
  return `reu-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const statusConfig = {
  aberto: { label: 'Aberto', variant: 'blue' as const },
  em_andamento: { label: 'Em Andamento', variant: 'yellow' as const },
  resolvido: { label: 'Resolvido', variant: 'green' as const },
};

const tipoConfig = {
  tutor_buscando: { label: 'Tutor buscando animal', color: 'bg-blue-50 border-blue-100', icon: '🔍' },
  animal_encontrado: { label: 'Animal encontrado', color: 'bg-emerald-50 border-emerald-100', icon: '📍' },
};

export default function Reunification() {
  const { requests, addRequest, updateRequest } = useReunificationRequests();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'todos' | ReunificationRequest['status']>('todos');
  const [filterTipo, setFilterTipo] = useState<'todos' | ReunificationRequest['tipo']>('todos');

  const [form, setForm] = useState({
    tipo: 'tutor_buscando' as ReunificationRequest['tipo'],
    nomeAnimal: '',
    especieAnimal: 'cachorro' as AnimalSpecies,
    racaAnimal: '',
    descricaoAnimal: '',
    corPelagem: 'outro' as ReunificationRequest['corPelagem'],
    microchip: '',
    nomeContato: '',
    telefoneContato: '',
    emailContato: '',
    localUltimoAvistamento: '',
    dataOcorrencia: new Date().toISOString().split('T')[0],
  });

  const filtered = requests.filter((r) => {
    if (filterStatus !== 'todos' && r.status !== filterStatus) return false;
    if (filterTipo !== 'todos' && r.tipo !== filterTipo) return false;
    return true;
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newRequest: ReunificationRequest = {
      id: generateId(),
      ...form,
      status: 'aberto',
      createdAt: new Date().toISOString(),
    };
    addRequest(newRequest);
    setIsModalOpen(false);
    setForm({
      tipo: 'tutor_buscando',
      nomeAnimal: '',
      especieAnimal: 'cachorro',
      racaAnimal: '',
      descricaoAnimal: '',
      corPelagem: 'outro',
      microchip: '',
      nomeContato: '',
      telefoneContato: '',
      emailContato: '',
      localUltimoAvistamento: '',
      dataOcorrencia: new Date().toISOString().split('T')[0],
    });
  }

  function handleStatusChange(
    req: ReunificationRequest,
    newStatus: ReunificationRequest['status']
  ) {
    updateRequest({ ...req, status: newStatus });
  }

  const abertos = requests.filter((r) => r.status === 'aberto').length;
  const emAndamento = requests.filter((r) => r.status === 'em_andamento').length;
  const resolvidos = requests.filter((r) => r.status === 'resolvido').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Reunificação</h1>
          <p className="text-slate-500 mt-1">
            Ajudando tutores a reencontrar seus animais
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
        >
          <Plus size={18} />
          Novo Registro
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Casos Abertos', value: abertos, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Em Andamento', value: emAndamento, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Resolvidos', value: resolvidos, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ].map((stat) => (
          <div key={stat.label} className={`${stat.bg} rounded-2xl p-5 text-center`}>
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-sm text-slate-600 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 px-3 py-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
            className="text-sm text-slate-600 focus:outline-none bg-transparent"
          >
            <option value="todos">Todos os Status</option>
            <option value="aberto">Aberto</option>
            <option value="em_andamento">Em Andamento</option>
            <option value="resolvido">Resolvido</option>
          </select>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 px-3 py-2">
          <select
            value={filterTipo}
            onChange={(e) => setFilterTipo(e.target.value as typeof filterTipo)}
            className="text-sm text-slate-600 focus:outline-none bg-transparent"
          >
            <option value="todos">Todos os Tipos</option>
            <option value="tutor_buscando">Tutor buscando animal</option>
            <option value="animal_encontrado">Animal encontrado</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <SearchCheck size={48} className="mx-auto mb-3 opacity-30" />
          <p className="font-medium">Nenhum registro encontrado</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((req) => {
            const tipo = tipoConfig[req.tipo];
            const status = statusConfig[req.status];
            return (
              <div
                key={req.id}
                className={`border rounded-2xl p-5 ${tipo.color}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{tipo.icon}</span>
                    <div>
                      <p className="font-bold text-slate-800">
                        {req.nomeAnimal ? req.nomeAnimal : 'Animal sem nome'} —{' '}
                        <span className="font-normal text-slate-600">
                          {req.especieAnimal} {req.racaAnimal && `(${req.racaAnimal})`}
                        </span>
                      </p>
                      <p className="text-xs text-slate-500">{tipo.label}</p>
                    </div>
                  </div>
                  <Badge variant={status.variant}>{status.label}</Badge>
                </div>

                <p className="text-sm text-slate-700 mb-3">{req.descricaoAnimal}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-500 mb-4">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={12} />
                    {req.localUltimoAvistamento}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} />
                    {new Date(req.dataOcorrencia).toLocaleDateString('pt-BR')}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone size={12} />
                    {req.nomeContato} — {req.telefoneContato}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mail size={12} />
                    {req.emailContato}
                  </div>
                </div>

                {req.microchip && (
                  <p className="text-xs text-slate-500 mb-3">
                    Microchip: <span className="font-mono font-medium">{req.microchip}</span>
                  </p>
                )}

                {req.status !== 'resolvido' && (
                  <div className="flex gap-2 flex-wrap">
                    {req.status === 'aberto' && (
                      <button
                        onClick={() => handleStatusChange(req, 'em_andamento')}
                        className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-medium transition-colors"
                      >
                        Marcar Em Andamento
                      </button>
                    )}
                    <button
                      onClick={() => handleStatusChange(req, 'resolvido')}
                      className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-medium transition-colors"
                    >
                      Marcar como Resolvido
                    </button>
                  </div>
                )}

                {req.status === 'resolvido' && (
                  <div className="flex items-center gap-2 text-emerald-700 text-sm font-medium">
                    <span>✅</span>
                    <span>Caso resolvido — animal reunificado com sucesso!</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Registrar Caso de Reunificação"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Tipo de Registro</label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'tutor_buscando', label: '🔍 Sou tutor e estou buscando meu animal' },
                { value: 'animal_encontrado', label: '📍 Encontrei um animal e quero ajudar' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setForm({ ...form, tipo: opt.value as ReunificationRequest['tipo'] })}
                  className={`p-3 text-left rounded-xl border-2 text-sm transition-all ${
                    form.tipo === opt.value
                      ? 'border-blue-400 bg-blue-50 text-blue-700 font-medium'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {form.tipo === 'tutor_buscando' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nome do Animal</label>
                <input
                  value={form.nomeAnimal}
                  onChange={(e) => setForm({ ...form, nomeAnimal: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                  placeholder="Nome do seu animal"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Espécie</label>
              <select
                value={form.especieAnimal}
                onChange={(e) => setForm({ ...form, especieAnimal: e.target.value as AnimalSpecies })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                <option value="cachorro">Cachorro</option>
                <option value="gato">Gato</option>
                <option value="outro">Outro</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Raça</label>
              <input
                value={form.racaAnimal}
                onChange={(e) => setForm({ ...form, racaAnimal: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Ex: SRD, Labrador..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Cor da Pelagem</label>
              <select
                value={form.corPelagem}
                onChange={(e) => setForm({ ...form, corPelagem: e.target.value as ReunificationRequest['corPelagem'] })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                <option value="preto">Preto</option>
                <option value="branco">Branco</option>
                <option value="caramelo">Caramelo</option>
                <option value="cinza">Cinza</option>
                <option value="malhado">Malhado</option>
                <option value="outro">Outro / Misto</option>
              </select>
            </div>
            {form.tipo === 'tutor_buscando' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Microchip (se houver)</label>
                <input
                  value={form.microchip}
                  onChange={(e) => setForm({ ...form, microchip: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                  placeholder="Número do microchip"
                />
              </div>
            )}
            <div className={form.tipo === 'tutor_buscando' ? '' : 'col-span-2'}>
              <label className="block text-sm font-medium text-slate-700 mb-1">Data da Ocorrência</label>
              <input
                type="date"
                value={form.dataOcorrencia}
                onChange={(e) => setForm({ ...form, dataOcorrencia: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Descrição Detalhada do Animal *
              </label>
              <textarea
                required
                rows={2}
                value={form.descricaoAnimal}
                onChange={(e) => setForm({ ...form, descricaoAnimal: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Descreva características físicas, coleira, marcas especiais, comportamento..."
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Local do Último Avistamento / Local Encontrado *
              </label>
              <input
                required
                value={form.localUltimoAvistamento}
                onChange={(e) => setForm({ ...form, localUltimoAvistamento: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Bairro, cidade e referências"
              />
            </div>

            <div className="col-span-2 border-t border-slate-100 pt-4">
              <p className="text-sm font-semibold text-slate-700 mb-3">Dados de Contato</p>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Nome *</label>
              <input
                required
                value={form.nomeContato}
                onChange={(e) => setForm({ ...form, nomeContato: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Telefone *</label>
              <input
                required
                value={form.telefoneContato}
                onChange={(e) => setForm({ ...form, telefoneContato: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="(51) 9xxxx-xxxx"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">E-mail *</label>
              <input
                required
                type="email"
                value={form.emailContato}
                onChange={(e) => setForm({ ...form, emailContato: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="seu@email.com"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm text-slate-600">
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              Registrar Caso
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
