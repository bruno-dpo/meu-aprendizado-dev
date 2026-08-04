import { Heart, MapPin, Calendar, AlertCircle } from 'lucide-react';
import type { Animal, Shelter } from '../types';
import Badge from './Badge';

interface AnimalCardProps {
  animal: Animal;
  shelter?: Shelter;
  onAdopt?: (animal: Animal) => void;
  showActions?: boolean;
}

const statusConfig = {
  resgatado: { label: 'Resgatado', variant: 'blue' as const },
  disponivel_adocao: { label: 'Disponível', variant: 'green' as const },
  em_tratamento: { label: 'Em Tratamento', variant: 'yellow' as const },
  adotado: { label: 'Adotado', variant: 'purple' as const },
  reunificado: { label: 'Reunificado', variant: 'orange' as const },
  desaparecido: { label: 'Desaparecido', variant: 'red' as const },
};

const especieEmoji: Record<string, string> = {
  cachorro: '🐕',
  gato: '🐈',
  outro: '🐾',
};

export default function AnimalCard({
  animal,
  shelter,
  onAdopt,
  showActions = false,
}: AnimalCardProps) {
  const statusInfo = statusConfig[animal.status];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col">
      <div className="relative">
        <img
          src={animal.fotoUrl}
          alt={animal.nome}
          className="w-full h-48 object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=300&fit=crop';
          }}
        />
        <div className="absolute top-3 left-3">
          <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
        </div>
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center text-lg">
          {especieEmoji[animal.especie]}
        </div>
        {(animal.idoso || animal.deficiencia || animal.corPelagem === 'preto') && (
          <div className="absolute bottom-3 left-3 flex gap-1 flex-wrap">
            {animal.idoso && (
              <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                Idoso
              </span>
            )}
            {animal.deficiencia && (
              <span className="bg-indigo-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                Necessidades Especiais
              </span>
            )}
            {animal.corPelagem === 'preto' && (
              <span className="bg-slate-700 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                Preto ♥
              </span>
            )}
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-bold text-slate-800 text-lg">{animal.nome}</h3>
            <p className="text-sm text-slate-500">
              {animal.raca} · {animal.sexo === 'macho' ? 'Macho' : animal.sexo === 'femea' ? 'Fêmea' : 'Desconhecido'} ·{' '}
              {animal.porte === 'pequeno' ? 'Porte Pequeno' : animal.porte === 'medio' ? 'Porte Médio' : 'Porte Grande'}
            </p>
          </div>
          {animal.idade !== null && (
            <span className="text-sm font-semibold text-slate-600 bg-slate-50 px-2 py-1 rounded-lg">
              {animal.idade} {animal.idade === 1 ? 'ano' : 'anos'}
            </span>
          )}
        </div>

        <p className="text-sm text-slate-600 line-clamp-2 mb-3 flex-1">
          {animal.descricao}
        </p>

        {animal.necessidadesEspeciais && (
          <div className="flex items-start gap-1.5 mb-3 bg-amber-50 rounded-lg p-2">
            <AlertCircle size={14} className="text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700">{animal.descricaoNecessidades}</p>
          </div>
        )}

        <div className="space-y-1.5 mb-4">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <MapPin size={12} />
            <span>{shelter ? shelter.nome : animal.localResgate}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Calendar size={12} />
            <span>
              Resgatado em{' '}
              {new Date(animal.dataResgate).toLocaleDateString('pt-BR')}
            </span>
          </div>
        </div>

        {showActions && animal.status === 'disponivel_adocao' && onAdopt && (
          <button
            onClick={() => onAdopt(animal)}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Heart size={16} />
            Quero Adotar
          </button>
        )}
      </div>
    </div>
  );
}
