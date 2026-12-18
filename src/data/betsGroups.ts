import {
  BetGroup,
  BetGroupId,
  GroupDocumentsInfo,
  GroupFinancialSummary,
} from '../types';

function sortPtBr(names: string[]): string[] {
  return [...names].sort((a, b) =>
    a.localeCompare(b, 'pt-BR', { sensitivity: 'base' })
  );
}

const GRUPO_1_PARTICIPANTS = sortPtBr([
  'Miguel A S Marques',
  'Lucas Antonelli',
  'Camila Vanessa da Luiz',
  'Washington Willian Rocha',
  'Caio Thome Simoni',
  'Patrici Jose Goncalves Cabral',
  'Bettina Ayla Marques',
  'Adriana Da silva Carvalho',
  'Fernanda Macedo Costa Cantharino',
  'Edgar Da costa Padilha',
  'Robson Josue Luz',
  'Robson Leopoldo Kindlmann',
  'Aricia Araujo silva Fonseca',
  'Camila Vieira Nobre',
  'Caroline Moreira de Abreu',
  'Thiago Pastorio zuconelli',
  'Yasmin Francelino',
  'Angelica Nalili',
  'Rogerio Fontes da silva',
  'Rosangela ines Brito',
  'Anny Soares',
  'Marisa Gaio',
  'Gabriel Maciel',
  'Guilherme Pardo',
  'Thaise Molon',
  'Priscila Romao',
  'Francieli Alves',
  'Carla Wilbert',
  'Diego Tiago',
  'Gustavo Onildo',
  'Eriton Seara',
  'Ramon Pacheco',
  'Angelica Batista',
  'Bárbara Foerster',
  'Ícaro Chagas',
  'Caio Farias',
  'Angela Michel',
  'Camila Paula',
  'Maico Rafain',
  'Andrey Franco',
]);

const GRUPO_2_PARTICIPANTS = sortPtBr([
  'Miguel Marques',
  'Tairine Pilonetto',
  'Erika Ferreira',
  'Camila Nobre',
  'Jacobo Remon',
  'Caroline Abreu',
  'Diogo Oliveira',
  'Marisa Gaio',
  'Patricia Araujo',
  'Ramon Pacheco',
  'Antonio Rossetti',
  'Diego T. Pereira',
  'Alexandra Chuma',
  'Ticiane Almeida',
  'Carlos Eduardo Steil',
  'Joyce Santos',
  'Matheus Pacewicz',
  'Fernanda Cunha',
  'Diogo Pereira',
  'Augusto Bendini',
]);

export const BET_GROUPS: BetGroup[] = [
  {
    id: 'grupo-1',
    label: 'Grupo 1',
    memberCount: GRUPO_1_PARTICIPANTS.length,
    participants: GRUPO_1_PARTICIPANTS,
    categories: [
      {
        id: 'g1-10',
        dezenasCount: 10,
        bets: [
          {
            id: 'g1-10-1',
            label: 'Aposta 1',
            numbers: [2, 4, 24, 28, 30, 32, 34, 40, 46, 47],
          },
          {
            id: 'g1-10-2',
            label: 'Aposta 2',
            numbers: [7, 9, 13, 22, 28, 43, 45, 46, 49, 53],
          },
        ],
      },
      {
        id: 'g1-14',
        dezenasCount: 14,
        bets: [
          {
            id: 'g1-14-1',
            label: 'Aposta 1',
            numbers: [5, 8, 17, 19, 20, 24, 25, 30, 34, 36, 41, 46, 52, 57],
          },
          {
            id: 'g1-14-2',
            label: 'Aposta 2',
            numbers: [1, 5, 7, 20, 21, 28, 30, 32, 38, 41, 45, 49, 50, 55],
          },
        ],
      },
      {
        id: 'g1-16',
        dezenasCount: 16,
        bets: [
          {
            id: 'g1-16-1',
            label: 'Aposta 1',
            numbers: [4, 7, 10, 13, 19, 21, 22, 28, 34, 37, 39, 40, 45, 52, 56, 58],
          },
        ],
      },
    ],
  },
  {
    id: 'grupo-2',
    label: 'Grupo 2',
    memberCount: GRUPO_2_PARTICIPANTS.length,
    participants: GRUPO_2_PARTICIPANTS,
    categories: [
      {
        id: 'g2-9',
        dezenasCount: 9,
        bets: [
          {
            id: 'g2-9-1',
            label: 'Aposta 1',
            numbers: [4, 7, 12, 13, 19, 23, 29, 32, 40],
          },
          {
            id: 'g2-9-2',
            label: 'Aposta 2',
            numbers: [1, 2, 11, 22, 28, 40, 42, 43, 54],
          },
          {
            id: 'g2-9-3',
            label: 'Aposta 3',
            numbers: [1, 13, 18, 25, 37, 40, 44, 51, 59],
          },
        ],
      },
      {
        id: 'g2-14',
        dezenasCount: 14,
        bets: [
          {
            id: 'g2-14-1',
            label: 'Aposta 1',
            numbers: [5, 9, 12, 16, 23, 24, 27, 30, 31, 36, 38, 42, 54, 59],
          },
        ],
      },
      {
        id: 'g2-16',
        dezenasCount: 16,
        bets: [
          {
            id: 'g2-16-1',
            label: 'Aposta 1',
            numbers: [4, 7, 10, 13, 19, 21, 22, 28, 34, 37, 39, 40, 45, 52, 56, 58],
          },
        ],
      },
    ],
  },
];

export const GROUP_FINANCIALS: Record<BetGroupId, GroupFinancialSummary> = {
  'grupo-1': {
    collected: 2287.2,
    spent: 1977.03,
    refundTotal: 310.17,
    refundPerPerson: 7.75,
    refundDeadline: '05/01',
    memberCount: 40,
  },
  'grupo-2': {
    collected: 1143.6,
    spent: 1027.95,
    refundTotal: 115.65,
    refundPerPerson: 5.78,
    refundDeadline: '10/01',
    memberCount: 20,
  },
};

export const GROUP_DOCUMENTS: Record<BetGroupId, GroupDocumentsInfo> = {
  'grupo-1': {
    organizerName: 'Miguel Augusto da Silva Marques',
    organizerShortName: 'Miguel A S Marques',
    quotaValue: 57.18,
    shareFraction: '1/40',
    sharePercent: '2,5%',
    channel: 'Loterias CAIXA Online',
    totalCollectedText: 'R$ 2.287,20',
    pages: [
      {
        id: 'g1-doc-1',
        pageNumber: 1,
        title: 'Página 1 de 2',
        subtitle: 'Cláusulas 1 a 6 e participantes 01 a 07',
        url: `${import.meta.env.BASE_URL}assets/aistudio/Grupo_1_-_primeira_pagina_eba9df13.jpg`,
        downloadName: 'Declaracao-Bolao-Grupo-1-Pagina-1.jpg',
        alt: 'Declaração de responsabilidade pela compra conjunta de bolão do Grupo 1, página 1 de 2, assinada por Miguel Marques',
      },
      {
        id: 'g1-doc-2',
        pageNumber: 2,
        title: 'Página 2 de 2',
        subtitle: 'Participantes 08 a 40, anexos e assinatura do responsável',
        url: `${import.meta.env.BASE_URL}assets/aistudio/Grupo_1_-_segunda_pagina_7236369b.jpg`,
        downloadName: 'Declaracao-Bolao-Grupo-1-Pagina-2.jpg',
        alt: 'Declaração de responsabilidade pela compra conjunta de bolão do Grupo 1, página 2 de 2, com lista até o participante 40 e assinatura de Miguel Marques',
      },
    ],
  },
  'grupo-2': {
    organizerName: 'Miguel Augusto da Silva Marques',
    organizerShortName: 'Miguel Marques',
    quotaValue: 57.18,
    shareFraction: '1/20',
    sharePercent: '5%',
    channel: 'Loterias CAIXA Online',
    totalCollectedText: 'R$ 1.143,60',
    pages: [
      {
        id: 'g2-doc-1',
        pageNumber: 1,
        title: 'Página 1 de 2',
        subtitle: 'Cláusulas 1 a 6 e participantes 01 a 08',
        url: `${import.meta.env.BASE_URL}assets/aistudio/Grupo_2_-_primeira_pagina_2f4a6858.jpg`,
        downloadName: 'Declaracao-Bolao-Grupo-2-Pagina-1.jpg',
        alt: 'Declaração de responsabilidade pela compra conjunta de bolão do Grupo 2, página 1 de 2, assinada por Miguel Marques',
      },
      {
        id: 'g2-doc-2',
        pageNumber: 2,
        title: 'Página 2 de 2',
        subtitle: 'Participantes 09 a 20, anexos e assinatura do responsável',
        url: `${import.meta.env.BASE_URL}assets/aistudio/Grupo_2_-_segunda_pagina_8bb50f92.jpg`,
        downloadName: 'Declaracao-Bolao-Grupo-2-Pagina-2.jpg',
        alt: 'Declaração de responsabilidade pela compra conjunta de bolão do Grupo 2, página 2 de 2, com lista até o participante 20 e assinatura de Miguel Marques',
      },
    ],
  },
};

export function formatDezena(num: number): string {
  return num.toString().padStart(2, '0');
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
