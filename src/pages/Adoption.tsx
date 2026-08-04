import { useState } from 'react';
import { Heart, Filter, Info } from 'lucide-react';
import AnimalCard from '../components/AnimalCard';
import Modal from '../components/Modal';
import { useAnimals, useShelters } from '../hooks/useStore';
import type { Animal, AnimalSpecies } from '../types';

interface AdoptionFormData {
  nomeAdotante: string;
  telefone: string;
  email: string;
  endereco: string;
  temOutrosAnimais: boolean;
  temCriancas: boolean;
  tipoResidencia: string;
  motivacao: string;
}

export default function Adoption() {
  const { animals, updateAnimal } = useAnimals();
  const { shelters } = useShelters();
  const [especieFilter, setEspecieFilter] = useState<AnimalSpecies | 'todos'>('todos');
  const [porteFilter, setPorteFilter] = useState<'todos' | 'pequeno' | 'medio' | 'grande'>('todos');
  const [showSpecialOnly, setShowSpecialOnly] = useState(false);
  const [showIdosoOnly, setShowIdosoOnly] = useState(false);
  const [showPretoOnly, setShowPretoOnly] = useState(false);
  const [showDeficienciaOnly, setShowDeficienciaOnly] = useState(false);
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [adoptionSuccess, setAdoptionSuccess] = useState(false);
  const [form, setForm] = useState<AdoptionFormData>({
    nomeAdotante: '',
    telefone: '',
    email: '',
    endereco: '',
    temOutrosAnimais: false,
    temCriancas: false,
    tipoResidencia: 'casa',
    motivacao: '',
  });

  const available = animals.filter((a) => a.status === 'disponivel_adocao');

  const filtered = available.filter((a) => {
    if (especieFilter !== 'todos' && a.especie !== especieFilter) return false;
    if (porteFilter !== 'todos' && a.porte !== porteFilter) return false;
    if (showSpecialOnly && !a.necessidadesEspeciais) return false;
    if (showIdosoOnly && !a.idoso) return false;
    if (showPretoOnly && a.corPelagem !== 'preto') return false;
    if (showDeficienciaOnly && !a.deficiencia) return false;
    return true;
  });

  const specialCount = {
    idoso: available.filter((a) => a.idoso).length,
    preto: available.filter((a) => a.corPelagem === 'preto').length,
    deficiencia: available.filter((a) => a.deficiencia).length,
    especiais: available.filter((a) => a.necessidadesEspeciais).length,
  };

  function handleAdopt(animal: Animal) {
    setSelectedAnimal(animal);
    setAdoptionSuccess(false);
  }

  function handleSubmitAdoption(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedAnimal) return;
    updateAnimal({ ...selectedAnimal, status: 'adotado' });
    setAdoptionSuccess(true);
  }

  function closeModal() {
    setSelectedAnimal(null);
    setAdoptionSuccess(false);
    setForm({
      nomeAdotante: '',
      telefone: '',
      email: '',
      endereco: '',
      temOutrosAnimais: false,
      temCriancas: false,
      tipoResidencia: 'casa',
      motivacao: '',
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Adoção</h1>
        <p className="text-slate-500 mt-1">
          {available.length} animais disponíveis para adoção — encontre seu novo companheiro
        </p>
      </div>

      <div className="bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-100 rounded-2xl p-5">
        <div className="flex items-start gap-3 mb-4">
          <Info size={18} className="text-rose-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-rose-700 font-medium">
            Animais com menor procura merecem amor igual! Considere adotar um animal idoso, com pelagem preta ou com necessidades especiais.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Idosos', count: specialCount.idoso, emoji: '👴', active: showIdosoOnly, toggle: () => setShowIdosoOnly(!showIdosoOnly) },
            { label: 'Pelagem Preta', count: specialCount.preto, emoji: '🖤', active: showPretoOnly, toggle: () => setShowPretoOnly(!showPretoOnly) },
            { label: 'Necessidades Esp.', count: specialCount.especiais, emoji: '💊', active: showSpecialOnly, toggle: () => setShowSpecialOnly(!showSpecialOnly) },
            { label: 'Com Deficiência', count: specialCount.deficiencia, emoji: '♿', active: showDeficienciaOnly, toggle: () => setShowDeficienciaOnly(!showDeficienciaOnly) },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.toggle}
              className={`flex flex-col items-center p-3 rounded-xl transition-all border ${
                item.active
                  ? 'bg-rose-500 text-white border-rose-500 shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300'
              }`}
            >
              <span className="text-2xl mb-1">{item.emoji}</span>
              <span className="text-lg font-bold">{item.count}</span>
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 px-3 py-2">
          <Filter size={14} className="text-slate-400" />
          <select
            value={especieFilter}
            onChange={(e) => setEspecieFilter(e.target.value as AnimalSpecies | 'todos')}
            className="text-sm text-slate-600 focus:outline-none bg-transparent"
          >
            <option value="todos">Todas Espécies</option>
            <option value="cachorro">Cachorros</option>
            <option value="gato">Gatos</option>
            <option value="outro">Outros</option>
          </select>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 px-3 py-2">
          <select
            value={porteFilter}
            onChange={(e) => setPorteFilter(e.target.value as typeof porteFilter)}
            className="text-sm text-slate-600 focus:outline-none bg-transparent"
          >
            <option value="todos">Todos os Portes</option>
            <option value="pequeno">Pequeno</option>
            <option value="medio">Médio</option>
            <option value="grande">Grande</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <p className="text-5xl mb-3">💔</p>
          <p className="font-medium">Nenhum animal encontrado com esses filtros</p>
          <p className="text-sm mt-1">Tente remover alguns filtros</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((animal) => {
            const shelter = shelters.find((s) => s.id === animal.abrigoId);
            return (
              <AnimalCard
                key={animal.id}
                animal={animal}
                shelter={shelter}
                onAdopt={handleAdopt}
                showActions
              />
            );
          })}
        </div>
      )}

      <Modal
        isOpen={!!selectedAnimal}
        onClose={closeModal}
        title={adoptionSuccess ? '🎉 Solicitação Enviada!' : `Adotar ${selectedAnimal?.nome}`}
      >
        {adoptionSuccess ? (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🐾❤️</div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">
              Que notícia incrível!
            </h3>
            <p className="text-slate-600 mb-6">
              Sua solicitação de adoção de <strong>{selectedAnimal?.nome}</strong> foi registrada com sucesso. A equipe do abrigo entrará em contato em breve para dar continuidade ao processo.
            </p>
            <button
              onClick={closeModal}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
            >
              Fechar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitAdoption} className="space-y-4">
            {selectedAnimal && (
              <div className="flex items-center gap-4 bg-slate-50 rounded-xl p-4 mb-4">
                <img
                  src={selectedAnimal.fotoUrl}
                  alt={selectedAnimal.nome}
                  className="w-16 h-16 object-cover rounded-xl"
                />
                <div>
                  <p className="font-bold text-slate-800">{selectedAnimal.nome}</p>
                  <p className="text-sm text-slate-500">
                    {selectedAnimal.raca} · {selectedAnimal.especie}
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Nome Completo *</label>
                <input
                  required
                  value={form.nomeAdotante}
                  onChange={(e) => setForm({ ...form, nomeAdotante: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  placeholder="Seu nome completo"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Telefone *</label>
                <input
                  required
                  value={form.telefone}
                  onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  placeholder="(51) 9xxxx-xxxx"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">E-mail *</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  placeholder="seu@email.com"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Endereço *</label>
                <input
                  required
                  value={form.endereco}
                  onChange={(e) => setForm({ ...form, endereco: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  placeholder="Rua, número, bairro, cidade"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Residência</label>
                <select
                  value={form.tipoResidencia}
                  onChange={(e) => setForm({ ...form, tipoResidencia: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                >
                  <option value="casa">Casa com quintal</option>
                  <option value="casa_sem_quintal">Casa sem quintal</option>
                  <option value="apartamento">Apartamento</option>
                </select>
              </div>
              <div className="flex flex-col justify-center gap-2 pt-2">
                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.temOutrosAnimais}
                    onChange={(e) => setForm({ ...form, temOutrosAnimais: e.target.checked })}
                    className="rounded"
                  />
                  Possui outros animais
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.temCriancas}
                    onChange={(e) => setForm({ ...form, temCriancas: e.target.checked })}
                    className="rounded"
                  />
                  Possui crianças em casa
                </label>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Por que deseja adotar este animal? *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.motivacao}
                  onChange={(e) => setForm({ ...form, motivacao: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  placeholder="Conte um pouco sobre sua motivação e como será o lar deste animal..."
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button type="button" onClick={closeModal} className="px-4 py-2 text-sm text-slate-600">
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors"
              >
                <Heart size={16} />
                Enviar Solicitação
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
