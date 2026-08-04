import { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import AnimalCard from '../components/AnimalCard';
import Modal from '../components/Modal';
import Badge from '../components/Badge';
import { useAnimals, useShelters } from '../hooks/useStore';
import type { Animal, AnimalSpecies, AnimalStatus } from '../types';

const statusOptions: { value: AnimalStatus | 'todos'; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'resgatado', label: 'Resgatado' },
  { value: 'disponivel_adocao', label: 'Disponível' },
  { value: 'em_tratamento', label: 'Em Tratamento' },
  { value: 'adotado', label: 'Adotado' },
  { value: 'reunificado', label: 'Reunificado' },
];

const statusVariant = {
  resgatado: 'blue',
  disponivel_adocao: 'green',
  em_tratamento: 'yellow',
  adotado: 'purple',
  reunificado: 'orange',
  desaparecido: 'red',
} as const;

function generateId() {
  return `an-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function Animals() {
  const { animals, addAnimal, updateAnimal } = useAnimals();
  const { shelters } = useShelters();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<AnimalStatus | 'todos'>('todos');
  const [especieFilter, setEspecieFilter] = useState<AnimalSpecies | 'todos'>('todos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);

  const filtered = animals.filter((a) => {
    const matchSearch =
      a.nome.toLowerCase().includes(search.toLowerCase()) ||
      a.raca.toLowerCase().includes(search.toLowerCase()) ||
      a.localResgate.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'todos' || a.status === statusFilter;
    const matchEspecie = especieFilter === 'todos' || a.especie === especieFilter;
    return matchSearch && matchStatus && matchEspecie;
  });

  function openDetail(animal: Animal) {
    setSelectedAnimal(animal);
  }

  function closeDetail() {
    setSelectedAnimal(null);
  }

  function handleStatusChange(animal: Animal, newStatus: AnimalStatus) {
    updateAnimal({ ...animal, status: newStatus });
    setSelectedAnimal({ ...animal, status: newStatus });
  }

  const [form, setForm] = useState({
    nome: '',
    especie: 'cachorro' as AnimalSpecies,
    raca: '',
    idade: '',
    sexo: 'desconhecido' as Animal['sexo'],
    porte: 'medio' as Animal['porte'],
    corPelagem: 'outro' as Animal['corPelagem'],
    status: 'resgatado' as AnimalStatus,
    abrigoId: shelters[0]?.id || '',
    descricao: '',
    necessidadesEspeciais: false,
    descricaoNecessidades: '',
    idoso: false,
    deficiencia: false,
    descricaoDeficiencia: '',
    dataResgate: new Date().toISOString().split('T')[0],
    localResgate: '',
    microchip: '',
    fotoUrl: '',
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newAnimal: Animal = {
      id: generateId(),
      ...form,
      idade: form.idade ? parseInt(form.idade) : null,
      fotoUrl:
        form.fotoUrl ||
        'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=300&fit=crop',
      createdAt: new Date().toISOString(),
    };
    addAnimal(newAnimal);
    setIsModalOpen(false);
    setForm({
      nome: '',
      especie: 'cachorro',
      raca: '',
      idade: '',
      sexo: 'desconhecido',
      porte: 'medio',
      corPelagem: 'outro',
      status: 'resgatado',
      abrigoId: shelters[0]?.id || '',
      descricao: '',
      necessidadesEspeciais: false,
      descricaoNecessidades: '',
      idoso: false,
      deficiencia: false,
      descricaoDeficiencia: '',
      dataResgate: new Date().toISOString().split('T')[0],
      localResgate: '',
      microchip: '',
      fotoUrl: '',
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Animais Resgatados
          </h1>
          <p className="text-slate-500 mt-1">
            {animals.length} animais cadastrados no sistema
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
        >
          <Plus size={18} />
          Cadastrar Animal
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-56">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nome, raça ou local..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
          />
        </div>

        <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 px-3 py-1">
          <Filter size={14} className="text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as AnimalStatus | 'todos')
            }
            className="text-sm text-slate-600 focus:outline-none bg-transparent"
          >
            {statusOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 px-3 py-1">
          <select
            value={especieFilter}
            onChange={(e) =>
              setEspecieFilter(e.target.value as AnimalSpecies | 'todos')
            }
            className="text-sm text-slate-600 focus:outline-none bg-transparent"
          >
            <option value="todos">Todas Espécies</option>
            <option value="cachorro">Cachorros</option>
            <option value="gato">Gatos</option>
            <option value="outro">Outros</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <p className="text-5xl mb-3">🐾</p>
          <p className="font-medium">Nenhum animal encontrado</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((animal) => {
            const shelter = shelters.find((s) => s.id === animal.abrigoId);
            return (
              <div
                key={animal.id}
                onClick={() => openDetail(animal)}
                className="cursor-pointer"
              >
                <AnimalCard animal={animal} shelter={shelter} />
              </div>
            );
          })}
        </div>
      )}

      {/* Animal Detail Modal */}
      {selectedAnimal && (
        <Modal
          isOpen={!!selectedAnimal}
          onClose={closeDetail}
          title={`${selectedAnimal.nome} — Detalhes`}
          size="xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <img
                src={selectedAnimal.fotoUrl}
                alt={selectedAnimal.nome}
                className="w-full h-64 object-cover rounded-xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=300&fit=crop';
                }}
              />
              <div className="mt-4 space-y-2">
                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant={statusVariant[selectedAnimal.status] ?? 'gray'}
                    size="md"
                  >
                    {selectedAnimal.status.replace('_', ' ')}
                  </Badge>
                  {selectedAnimal.idoso && (
                    <Badge variant="yellow" size="md">Idoso</Badge>
                  )}
                  {selectedAnimal.deficiencia && (
                    <Badge variant="purple" size="md">Necessidades Especiais</Badge>
                  )}
                  {selectedAnimal.corPelagem === 'preto' && (
                    <Badge variant="gray" size="md">Pelagem Preta</Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-slate-700 mb-2">Informações</h3>
                <dl className="space-y-2 text-sm">
                  {[
                    ['Espécie', selectedAnimal.especie],
                    ['Raça', selectedAnimal.raca],
                    ['Idade', selectedAnimal.idade ? `${selectedAnimal.idade} anos` : 'Desconhecida'],
                    ['Sexo', selectedAnimal.sexo],
                    ['Porte', selectedAnimal.porte],
                    ['Cor', selectedAnimal.corPelagem],
                    ['Local de Resgate', selectedAnimal.localResgate],
                    ['Data de Resgate', new Date(selectedAnimal.dataResgate).toLocaleDateString('pt-BR')],
                    ...(selectedAnimal.microchip ? [['Microchip', selectedAnimal.microchip]] : []),
                    ...(selectedAnimal.tutorOriginalNome
                      ? [['Tutor Original', selectedAnimal.tutorOriginalNome],
                         ['Contato Tutor', selectedAnimal.tutorOriginalContato ?? '']]
                      : []),
                  ].map(([label, value]) => (
                    <div key={label} className="flex gap-2">
                      <dt className="text-slate-400 w-36 flex-shrink-0">{label}:</dt>
                      <dd className="text-slate-700 font-medium capitalize">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h3 className="font-bold text-slate-700 mb-1">Descrição</h3>
                <p className="text-sm text-slate-600">{selectedAnimal.descricao}</p>
              </div>
              {selectedAnimal.necessidadesEspeciais && (
                <div className="bg-amber-50 rounded-xl p-3">
                  <h3 className="font-bold text-amber-700 mb-1 text-sm">
                    Necessidades Especiais
                  </h3>
                  <p className="text-sm text-amber-600">
                    {selectedAnimal.descricaoNecessidades}
                  </p>
                </div>
              )}
              <div>
                <h3 className="font-bold text-slate-700 mb-2">
                  Atualizar Status
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(['resgatado', 'disponivel_adocao', 'em_tratamento', 'adotado', 'reunificado'] as AnimalStatus[]).map(
                    (s) => (
                      <button
                        key={s}
                        onClick={() => handleStatusChange(selectedAnimal, s)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          selectedAnimal.status === s
                            ? 'bg-emerald-500 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {s.replace('_', ' ')}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* New Animal Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Cadastrar Novo Animal"
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nome</label>
              <input
                required
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                placeholder="Nome do animal"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Espécie</label>
              <select
                value={form.especie}
                onChange={(e) => setForm({ ...form, especie: e.target.value as AnimalSpecies })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              >
                <option value="cachorro">Cachorro</option>
                <option value="gato">Gato</option>
                <option value="outro">Outro</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Raça</label>
              <input
                value={form.raca}
                onChange={(e) => setForm({ ...form, raca: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                placeholder="Ex: SRD, Labrador..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Idade (anos)</label>
              <input
                type="number"
                min="0"
                value={form.idade}
                onChange={(e) => setForm({ ...form, idade: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                placeholder="Deixe vazio se desconhecida"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Sexo</label>
              <select
                value={form.sexo}
                onChange={(e) => setForm({ ...form, sexo: e.target.value as Animal['sexo'] })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              >
                <option value="macho">Macho</option>
                <option value="femea">Fêmea</option>
                <option value="desconhecido">Desconhecido</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Porte</label>
              <select
                value={form.porte}
                onChange={(e) => setForm({ ...form, porte: e.target.value as Animal['porte'] })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              >
                <option value="pequeno">Pequeno</option>
                <option value="medio">Médio</option>
                <option value="grande">Grande</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Cor da Pelagem</label>
              <select
                value={form.corPelagem}
                onChange={(e) => setForm({ ...form, corPelagem: e.target.value as Animal['corPelagem'] })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              >
                <option value="preto">Preto</option>
                <option value="branco">Branco</option>
                <option value="caramelo">Caramelo</option>
                <option value="cinza">Cinza</option>
                <option value="malhado">Malhado</option>
                <option value="outro">Outro</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as AnimalStatus })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              >
                <option value="resgatado">Resgatado</option>
                <option value="disponivel_adocao">Disponível para Adoção</option>
                <option value="em_tratamento">Em Tratamento</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Abrigo</label>
              <select
                value={form.abrigoId}
                onChange={(e) => setForm({ ...form, abrigoId: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              >
                {shelters.map((s) => (
                  <option key={s.id} value={s.id}>{s.nome}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Data do Resgate</label>
              <input
                type="date"
                value={form.dataResgate}
                onChange={(e) => setForm({ ...form, dataResgate: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Local do Resgate</label>
              <input
                required
                value={form.localResgate}
                onChange={(e) => setForm({ ...form, localResgate: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                placeholder="Ex: Canoas - RS, bairro Centro"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Descrição</label>
              <textarea
                rows={3}
                value={form.descricao}
                onChange={(e) => setForm({ ...form, descricao: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                placeholder="Descreva o animal, comportamento, características..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Microchip (opcional)</label>
              <input
                value={form.microchip}
                onChange={(e) => setForm({ ...form, microchip: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                placeholder="Número do microchip"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">URL da Foto (opcional)</label>
              <input
                value={form.fotoUrl}
                onChange={(e) => setForm({ ...form, fotoUrl: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.idoso}
                onChange={(e) => setForm({ ...form, idoso: e.target.checked })}
                className="rounded"
              />
              Animal Idoso
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.deficiencia}
                onChange={(e) => setForm({ ...form, deficiencia: e.target.checked })}
                className="rounded"
              />
              Possui Deficiência
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.necessidadesEspeciais}
                onChange={(e) => setForm({ ...form, necessidadesEspeciais: e.target.checked })}
                className="rounded"
              />
              Necessidades Especiais
            </label>
          </div>

          {form.necessidadesEspeciais && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Descrição das Necessidades Especiais
              </label>
              <input
                value={form.descricaoNecessidades}
                onChange={(e) => setForm({ ...form, descricaoNecessidades: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                placeholder="Descreva as necessidades..."
              />
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-sm text-slate-600 hover:text-slate-800 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              Cadastrar Animal
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
