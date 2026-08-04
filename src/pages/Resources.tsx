import { useState } from 'react';
import { Plus, AlertTriangle, Package, CheckCircle2 } from 'lucide-react';
import Modal from '../components/Modal';
import Badge from '../components/Badge';
import { useResources, useDonations, useShelters } from '../hooks/useStore';
import type { Resource, Donation, ResourceCategory } from '../types';

function generateId() {
  return `rc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const categoryLabels: Record<ResourceCategory, string> = {
  racao: '🥩 Ração',
  medicamento: '💊 Medicamento',
  higiene: '🧴 Higiene',
  transporte: '📦 Transporte',
  cama_cobertor: '🛏️ Cama/Cobertor',
  outro: '📋 Outro',
};

const resourceStatusConfig = {
  disponivel: { label: 'Disponível', variant: 'green' as const },
  necessario: { label: 'Necessário', variant: 'yellow' as const },
  critico: { label: 'Crítico', variant: 'red' as const },
};

const donationStatusConfig = {
  pendente: { label: 'Pendente', variant: 'yellow' as const },
  recebido: { label: 'Recebido', variant: 'blue' as const },
  distribuido: { label: 'Distribuído', variant: 'green' as const },
};

export default function Resources() {
  const { resources, addResource, updateResource } = useResources();
  const { donations, addDonation, updateDonation } = useDonations();
  const { shelters } = useShelters();
  const [activeTab, setActiveTab] = useState<'recursos' | 'doacoes'>('recursos');
  const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [filterAbrigo, setFilterAbrigo] = useState('todos');
  const [filterStatus, setFilterStatus] = useState<'todos' | Resource['status']>('todos');

  const [resourceForm, setResourceForm] = useState({
    nome: '',
    categoria: 'racao' as ResourceCategory,
    abrigoId: shelters[0]?.id || '',
    quantidade: '',
    unidade: 'kg',
    status: 'disponivel' as Resource['status'],
  });

  const [donationForm, setDonationForm] = useState({
    doadorNome: '',
    doadorContato: '',
    itemNome: '',
    categoria: 'racao' as ResourceCategory,
    quantidade: '',
    unidade: 'kg',
    abrigoDestinoId: shelters[0]?.id || '',
  });

  const criticalResources = resources.filter((r) => r.status === 'critico');
  const neededResources = resources.filter((r) => r.status === 'necessario');

  const filteredResources = resources.filter((r) => {
    if (filterAbrigo !== 'todos' && r.abrigoId !== filterAbrigo) return false;
    if (filterStatus !== 'todos' && r.status !== filterStatus) return false;
    return true;
  });

  function handleResourceSubmit(e: React.FormEvent) {
    e.preventDefault();
    addResource({
      id: generateId(),
      ...resourceForm,
      quantidade: parseInt(resourceForm.quantidade),
      dataAtualizacao: new Date().toISOString(),
    });
    setIsResourceModalOpen(false);
    setResourceForm({
      nome: '',
      categoria: 'racao',
      abrigoId: shelters[0]?.id || '',
      quantidade: '',
      unidade: 'kg',
      status: 'disponivel',
    });
  }

  function handleDonationSubmit(e: React.FormEvent) {
    e.preventDefault();
    addDonation({
      id: `don-${Date.now()}`,
      ...donationForm,
      quantidade: parseInt(donationForm.quantidade),
      status: 'pendente',
      dataDoacoa: new Date().toISOString(),
    });
    setIsDonationModalOpen(false);
    setDonationForm({
      doadorNome: '',
      doadorContato: '',
      itemNome: '',
      categoria: 'racao',
      quantidade: '',
      unidade: 'kg',
      abrigoDestinoId: shelters[0]?.id || '',
    });
  }

  function handleDonationStatus(donation: Donation, newStatus: Donation['status']) {
    updateDonation({ ...donation, status: newStatus });
  }

  function handleResourceStatus(resource: Resource, newStatus: Resource['status']) {
    updateResource({ ...resource, status: newStatus, dataAtualizacao: new Date().toISOString() });
  }

  function getShelterName(id: string) {
    return shelters.find((s) => s.id === id)?.nome ?? id;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Recursos e Doações</h1>
          <p className="text-slate-500 mt-1">
            Gestão de suprimentos e recebimento de doações
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsDonationModalOpen(true)}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
          >
            <Plus size={18} />
            Registrar Doação
          </button>
          <button
            onClick={() => setIsResourceModalOpen(true)}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
          >
            <Plus size={18} />
            Novo Recurso
          </button>
        </div>
      </div>

      {criticalResources.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={18} className="text-red-500" />
            <h3 className="font-bold text-red-700">
              {criticalResources.length}{' '}
              {criticalResources.length === 1 ? 'recurso em nível crítico' : 'recursos em nível crítico'}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {criticalResources.map((r) => (
              <span key={r.id} className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full font-medium">
                {r.nome} — {getShelterName(r.abrigoId)}
              </span>
            ))}
          </div>
        </div>
      )}

      {neededResources.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Package size={18} className="text-amber-500" />
            <h3 className="font-bold text-amber-700">
              {neededResources.length}{' '}
              {neededResources.length === 1 ? 'recurso necessário' : 'recursos necessários'}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {neededResources.map((r) => (
              <span key={r.id} className="bg-amber-100 text-amber-700 text-xs px-3 py-1 rounded-full font-medium">
                {r.nome} — {getShelterName(r.abrigoId)}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 w-fit">
        {(['recursos', 'doacoes'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab === 'recursos' ? 'Estoque' : 'Doações'}
          </button>
        ))}
      </div>

      {activeTab === 'recursos' && (
        <>
          <div className="flex gap-3">
            <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 px-3 py-2">
              <select
                value={filterAbrigo}
                onChange={(e) => setFilterAbrigo(e.target.value)}
                className="text-sm text-slate-600 focus:outline-none bg-transparent"
              >
                <option value="todos">Todos os Abrigos</option>
                {shelters.map((s) => (
                  <option key={s.id} value={s.id}>{s.nome}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 px-3 py-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
                className="text-sm text-slate-600 focus:outline-none bg-transparent"
              >
                <option value="todos">Todos os Status</option>
                <option value="disponivel">Disponível</option>
                <option value="necessario">Necessário</option>
                <option value="critico">Crítico</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredResources.map((resource) => {
              const statusInfo = resourceStatusConfig[resource.status];
              return (
                <div
                  key={resource.id}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-bold text-slate-800">{resource.nome}</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {categoryLabels[resource.categoria]}
                      </p>
                    </div>
                    <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                  </div>

                  <div className="text-3xl font-bold text-slate-700 mb-1">
                    {resource.quantidade}
                    <span className="text-base font-normal text-slate-400 ml-1">
                      {resource.unidade}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mb-4">
                    {getShelterName(resource.abrigoId)} · Atualizado em{' '}
                    {new Date(resource.dataAtualizacao).toLocaleDateString('pt-BR')}
                  </p>

                  <div className="flex gap-2">
                    {(['disponivel', 'necessario', 'critico'] as Resource['status'][]).map((s) => (
                      <button
                        key={s}
                        onClick={() => handleResourceStatus(resource, s)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          resource.status === s
                            ? s === 'critico'
                              ? 'bg-red-500 text-white'
                              : s === 'necessario'
                              ? 'bg-amber-500 text-white'
                              : 'bg-emerald-500 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {s === 'disponivel' ? 'OK' : s === 'necessario' ? 'Precisando' : 'Crítico'}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {activeTab === 'doacoes' && (
        <div className="space-y-4">
          {donations.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <Package size={48} className="mx-auto mb-3 opacity-30" />
              <p className="font-medium">Nenhuma doação registrada</p>
            </div>
          ) : (
            donations.map((donation) => {
              const statusInfo = donationStatusConfig[donation.status];
              return (
                <div
                  key={donation.id}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-bold text-slate-800">{donation.itemNome}</p>
                      <p className="text-sm text-slate-500">
                        {categoryLabels[donation.categoria]} · {donation.quantidade} {donation.unidade}
                      </p>
                    </div>
                    <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-sm text-slate-500 my-3">
                    <div>
                      <span className="text-xs text-slate-400">Doador:</span>
                      <p className="font-medium text-slate-700">{donation.doadorNome}</p>
                      <p className="text-xs">{donation.doadorContato}</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400">Destino:</span>
                      <p className="font-medium text-slate-700">
                        {getShelterName(donation.abrigoDestinoId)}
                      </p>
                      <p className="text-xs">
                        {new Date(donation.dataDoacoa).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>

                  {donation.status !== 'distribuido' && (
                    <div className="flex gap-2">
                      {donation.status === 'pendente' && (
                        <button
                          onClick={() => handleDonationStatus(donation, 'recebido')}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-xs font-medium transition-colors"
                        >
                          <CheckCircle2 size={13} />
                          Marcar Recebido
                        </button>
                      )}
                      {donation.status === 'recebido' && (
                        <button
                          onClick={() => handleDonationStatus(donation, 'distribuido')}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-medium transition-colors"
                        >
                          <CheckCircle2 size={13} />
                          Marcar Distribuído
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* New Resource Modal */}
      <Modal
        isOpen={isResourceModalOpen}
        onClose={() => setIsResourceModalOpen(false)}
        title="Registrar Recurso"
        size="md"
      >
        <form onSubmit={handleResourceSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nome do Item *</label>
            <input
              required
              value={resourceForm.nome}
              onChange={(e) => setResourceForm({ ...resourceForm, nome: e.target.value })}
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              placeholder="Ex: Ração Adulto Cachorro"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Categoria</label>
              <select
                value={resourceForm.categoria}
                onChange={(e) => setResourceForm({ ...resourceForm, categoria: e.target.value as ResourceCategory })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              >
                {Object.entries(categoryLabels).map(([val, label]) => (
                  <option key={val} value={val}>{label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Abrigo</label>
              <select
                value={resourceForm.abrigoId}
                onChange={(e) => setResourceForm({ ...resourceForm, abrigoId: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              >
                {shelters.map((s) => (
                  <option key={s.id} value={s.id}>{s.nome}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Quantidade</label>
              <input
                required
                type="number"
                min="0"
                value={resourceForm.quantidade}
                onChange={(e) => setResourceForm({ ...resourceForm, quantidade: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Unidade</label>
              <input
                value={resourceForm.unidade}
                onChange={(e) => setResourceForm({ ...resourceForm, unidade: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                placeholder="kg, unidades, frascos..."
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Status Atual</label>
            <select
              value={resourceForm.status}
              onChange={(e) => setResourceForm({ ...resourceForm, status: e.target.value as Resource['status'] })}
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
            >
              <option value="disponivel">Disponível</option>
              <option value="necessario">Necessário</option>
              <option value="critico">Crítico</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" onClick={() => setIsResourceModalOpen(false)} className="px-4 py-2 text-sm text-slate-600">
              Cancelar
            </button>
            <button type="submit" className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-semibold transition-colors">
              Registrar
            </button>
          </div>
        </form>
      </Modal>

      {/* New Donation Modal */}
      <Modal
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
        title="Registrar Doação"
        size="md"
      >
        <form onSubmit={handleDonationSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Nome do Doador *</label>
              <input
                required
                value={donationForm.doadorNome}
                onChange={(e) => setDonationForm({ ...donationForm, doadorNome: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Nome da pessoa ou empresa"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Contato do Doador</label>
              <input
                value={donationForm.doadorContato}
                onChange={(e) => setDonationForm({ ...donationForm, doadorContato: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Telefone ou e-mail"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Item Doado *</label>
              <input
                required
                value={donationForm.itemNome}
                onChange={(e) => setDonationForm({ ...donationForm, itemNome: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Descrição do item"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Categoria</label>
              <select
                value={donationForm.categoria}
                onChange={(e) => setDonationForm({ ...donationForm, categoria: e.target.value as ResourceCategory })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                {Object.entries(categoryLabels).map(([val, label]) => (
                  <option key={val} value={val}>{label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Abrigo Destino</label>
              <select
                value={donationForm.abrigoDestinoId}
                onChange={(e) => setDonationForm({ ...donationForm, abrigoDestinoId: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                {shelters.map((s) => (
                  <option key={s.id} value={s.id}>{s.nome}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Quantidade *</label>
              <input
                required
                type="number"
                min="1"
                value={donationForm.quantidade}
                onChange={(e) => setDonationForm({ ...donationForm, quantidade: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Unidade</label>
              <input
                value={donationForm.unidade}
                onChange={(e) => setDonationForm({ ...donationForm, unidade: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="kg, unidades..."
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" onClick={() => setIsDonationModalOpen(false)} className="px-4 py-2 text-sm text-slate-600">
              Cancelar
            </button>
            <button type="submit" className="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold transition-colors">
              Registrar Doação
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
