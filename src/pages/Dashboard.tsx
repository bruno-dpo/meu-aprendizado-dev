import {
  PawPrint,
  Heart,
  Home,
  SearchCheck,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import StatCard from '../components/StatCard';
import { useAnimals } from '../hooks/useStore';
import { useShelters } from '../hooks/useStore';
import { useResources } from '../hooks/useStore';
import { useReunificationRequests } from '../hooks/useStore';

const COLORS = ['#10b981', '#f59e0b', '#6366f1', '#f43f5e', '#8b5cf6', '#64748b'];

const statusLabels: Record<string, string> = {
  resgatado: 'Resgatado',
  disponivel_adocao: 'Disponível',
  em_tratamento: 'Em Tratamento',
  adotado: 'Adotado',
  reunificado: 'Reunificado',
  desaparecido: 'Desaparecido',
};

export default function Dashboard() {
  const { animals } = useAnimals();
  const { shelters } = useShelters();
  const { resources } = useResources();
  const { requests } = useReunificationRequests();

  const totalAnimais = animals.length;
  const disponivelAdocao = animals.filter(
    (a) => a.status === 'disponivel_adocao'
  ).length;
  const adotados = animals.filter((a) => a.status === 'adotado').length;
  const reunificados = animals.filter((a) => a.status === 'reunificado').length;
  const totalCapacidade = shelters.reduce((s, ab) => s + ab.capacidadeTotal, 0);
  const totalOcupacao = shelters.reduce((s, ab) => s + ab.ocupacaoAtual, 0);
  const recursosCriticos = resources.filter((r) => r.status === 'critico').length;
  const reunificacoesAbertas = requests.filter((r) => r.status !== 'resolvido').length;

  const statusData = Object.entries(
    animals.reduce<Record<string, number>>((acc, a) => {
      acc[a.status] = (acc[a.status] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name: statusLabels[name] ?? name, value }));

  const shelterData = shelters.map((s) => ({
    name: s.nome.replace('Abrigo ', ''),
    capacidade: s.capacidadeTotal,
    ocupacao: s.ocupacaoAtual,
  }));

  const recentAnimals = [...animals]
    .sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 mt-1">
          Visão geral do sistema de proteção animal — Enchentes RS 2024
        </p>
      </div>

      {recursosCriticos > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <p className="font-semibold text-red-700">
              Atenção: {recursosCriticos}{' '}
              {recursosCriticos === 1 ? 'recurso em nível crítico' : 'recursos em nível crítico'}
            </p>
            <p className="text-sm text-red-600 mt-0.5">
              Acesse a aba Recursos para verificar os suprimentos que precisam de reposição urgente.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total de Animais"
          value={totalAnimais}
          icon={<PawPrint size={22} className="text-blue-600" />}
          color="bg-blue-50"
          subtitle="Resgatados desde maio/2024"
        />
        <StatCard
          title="Para Adoção"
          value={disponivelAdocao}
          icon={<Heart size={22} className="text-emerald-600" />}
          color="bg-emerald-50"
          subtitle="Disponíveis agora"
        />
        <StatCard
          title="Adotados"
          value={adotados}
          icon={<TrendingUp size={22} className="text-purple-600" />}
          color="bg-purple-50"
          subtitle="Encontraram um lar"
        />
        <StatCard
          title="Reunificados"
          value={reunificados}
          icon={<SearchCheck size={22} className="text-orange-600" />}
          color="bg-orange-50"
          subtitle="Voltaram para casa"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <StatCard
          title="Ocupação dos Abrigos"
          value={`${totalOcupacao}/${totalCapacidade}`}
          icon={<Home size={22} className="text-slate-600" />}
          color="bg-slate-100"
          subtitle={`${Math.round((totalOcupacao / totalCapacidade) * 100)}% da capacidade total`}
        />
        <StatCard
          title="Reunificações Abertas"
          value={reunificacoesAbertas}
          icon={<SearchCheck size={22} className="text-amber-600" />}
          color="bg-amber-50"
          subtitle="Casos em andamento"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h2 className="font-bold text-slate-700 mb-4">Status dos Animais</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, percent }) =>
                  `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                }
                labelLine={false}
              >
                {statusData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h2 className="font-bold text-slate-700 mb-4">
            Ocupação por Abrigo
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={shelterData}>
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11 }}
                interval={0}
                angle={-20}
                textAnchor="end"
              />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="capacidade" name="Capacidade" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
              <Bar dataKey="ocupacao" name="Ocupação" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h2 className="font-bold text-slate-700 mb-4">
          Animais Cadastrados Recentemente
        </h2>
        <div className="space-y-3">
          {recentAnimals.map((animal) => (
            <div
              key={animal.id}
              className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors"
            >
              <img
                src={animal.fotoUrl}
                alt={animal.nome}
                className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=100&h=100&fit=crop';
                }}
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 text-sm">
                  {animal.nome}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  {animal.raca} · {animal.localResgate}
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs text-slate-400">
                  {new Date(animal.createdAt).toLocaleDateString('pt-BR')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
