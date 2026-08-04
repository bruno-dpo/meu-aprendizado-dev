export type AnimalSpecies = 'cachorro' | 'gato' | 'outro';
export type AnimalSize = 'pequeno' | 'medio' | 'grande';
export type AnimalStatus =
  | 'resgatado'
  | 'disponivel_adocao'
  | 'em_tratamento'
  | 'adotado'
  | 'reunificado'
  | 'desaparecido';
export type AnimalSex = 'macho' | 'femea' | 'desconhecido';
export type CoatColor =
  | 'preto'
  | 'branco'
  | 'caramelo'
  | 'cinza'
  | 'malhado'
  | 'outro';

export interface Animal {
  id: string;
  nome: string;
  especie: AnimalSpecies;
  raca: string;
  idade: number | null;
  sexo: AnimalSex;
  porte: AnimalSize;
  corPelagem: CoatColor;
  status: AnimalStatus;
  abrigoId: string;
  descricao: string;
  necessidadesEspeciais: boolean;
  descricaoNecessidades?: string;
  idoso: boolean;
  deficiencia: boolean;
  descricaoDeficiencia?: string;
  fotoUrl: string;
  dataResgate: string;
  localResgate: string;
  microchip?: string;
  tutorOriginalNome?: string;
  tutorOriginalContato?: string;
  createdAt: string;
}

export interface Shelter {
  id: string;
  nome: string;
  endereco: string;
  cidade: string;
  telefone: string;
  email: string;
  capacidadeTotal: number;
  ocupacaoAtual: number;
  responsavel: string;
  lat?: number;
  lng?: number;
  createdAt: string;
}

export type ResourceCategory =
  | 'racao'
  | 'medicamento'
  | 'higiene'
  | 'transporte'
  | 'cama_cobertor'
  | 'outro';

export type ResourceStatus = 'disponivel' | 'necessario' | 'critico';

export interface Resource {
  id: string;
  nome: string;
  categoria: ResourceCategory;
  abrigoId: string;
  quantidade: number;
  unidade: string;
  status: ResourceStatus;
  dataAtualizacao: string;
}

export interface Donation {
  id: string;
  doadorNome: string;
  doadorContato: string;
  itemNome: string;
  categoria: ResourceCategory;
  quantidade: number;
  unidade: string;
  abrigoDestinoId: string;
  status: 'pendente' | 'recebido' | 'distribuido';
  dataDoacoa: string;
}

export interface ReunificationRequest {
  id: string;
  tipo: 'tutor_buscando' | 'animal_encontrado';
  nomeAnimal?: string;
  especieAnimal: AnimalSpecies;
  racaAnimal: string;
  descricaoAnimal: string;
  corPelagem: CoatColor;
  microchip?: string;
  nomeContato: string;
  telefoneContato: string;
  emailContato: string;
  localUltimoAvistamento: string;
  dataOcorrencia: string;
  fotoUrl?: string;
  status: 'aberto' | 'em_andamento' | 'resolvido';
  animalId?: string;
  createdAt: string;
}
