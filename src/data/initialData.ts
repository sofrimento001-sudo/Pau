import { Vehicle, BlitzInspection, Driver } from '../types/blitz';
import { AMBEV_PRODUCT_CATALOG } from './productCatalog';

// Códigos e Nomes Oficiais dos Motoristas da Revenda (Extraídos da Planilha/Imagem Oficial)
export const REVENDA_DRIVERS: Driver[] = [
  { code: 'G1053', name: 'ADELSON SANTOS DE ARAUJO', carrier: 'TransLog Revenda', status: 'ATIVO' },
  { code: 'G1082', name: 'CESARIO FERREIRA DE VASCONCELOS', carrier: 'Expresso Distribuição', status: 'ATIVO' },
  { code: 'G1019', name: 'DANILLO PEREIRA DOS SANTOS SILVA', carrier: 'TransLog Revenda', status: 'ATIVO' },
  { code: 'G1034', name: 'EDENILSON DE SOUSA SILVA', carrier: 'Viação Cargas', status: 'ATIVO' },
  { code: 'G1164', name: 'EDGLEYDSON MENDES DA SILVA', carrier: 'TransLog Revenda', status: 'ATIVO' },
  { code: 'G1111', name: 'EDILSON DE ANDRADE LIMA JUNIOR', carrier: 'Expresso Distribuição', status: 'ATIVO' },
  { code: 'G1020', name: 'EWERTON RODRIGUES DA SILVA', carrier: 'TransLog Revenda', status: 'ATIVO' },
  { code: 'G1059', name: 'GILMAR DOS SANTOS FERNANDES', carrier: 'Viação Cargas', status: 'ATIVO' },
  { code: 'G1122', name: 'JEFFERSON JONES PAULINO COSTA', carrier: 'TransLog Revenda', status: 'ATIVO' },
  { code: 'G1104', name: 'JOSE CARLOS DE LIMA ARAUJO', carrier: 'Expresso Distribuição', status: 'ATIVO' },
  { code: 'G1101', name: 'JOSE HONORIO DA SILVA', carrier: 'TransLog Revenda', status: 'ATIVO' },
  { code: 'G1140', name: 'JOSE MATUZALEM PONTES DE OLIVEIRA', carrier: 'Viação Cargas', status: 'ATIVO' },
  { code: 'G1102', name: 'JOSENILSON INACIO DE ANDRADE', carrier: 'TransLog Revenda', status: 'ATIVO' },
  { code: 'G1143', name: 'JOSICLAUDIO DE OLIVEIRA RODRIGUES', carrier: 'Expresso Distribuição', status: 'ATIVO' },
  { code: 'G1076', name: 'MANOEL ALVES DUTRA NETO', carrier: 'TransLog Revenda', status: 'ATIVO' },
  { code: 'G1165', name: 'MARCIO DA SILVA QUEIROZ', carrier: 'Viação Cargas', status: 'ATIVO' },
  { code: 'G1162', name: 'THIAGO JOSE SANTINO DOS SANTOS', carrier: 'TransLog Revenda', status: 'ATIVO' },
  { code: 'G1049', name: 'VALDKLEBER DE SOUZA ALEXANDRE', carrier: 'Expresso Distribuição', status: 'ATIVO' },
];

// 16 Veículos fiéis da frota com placas, capacidades e motoristas vinculados
export const INITIAL_VEHICLES: Vehicle[] = [
  { id: 'v1', plate: 'NPR2601', palletCapacity: 10, driverCode: 'G1053', driverName: 'ADELSON SANTOS DE ARAUJO', carrier: 'TransLog Revenda', active: true, totalInspections: 14, averageErrorRate: 1.6 },
  { id: 'v2', plate: 'OX00532', palletCapacity: 8, driverCode: 'G1082', driverName: 'CESARIO FERREIRA DE VASCONCELOS', carrier: 'Expresso Distribuição', active: true, totalInspections: 13, averageErrorRate: 2.1 },
  { id: 'v3', plate: 'OX00542', palletCapacity: 8, driverCode: 'G1019', driverName: 'DANILLO PEREIRA DOS SANTOS SILVA', carrier: 'TransLog Revenda', active: true, totalInspections: 12, averageErrorRate: 3.8 }, // Alerta >3%
  { id: 'v4', plate: 'OX00552', palletCapacity: 6, driverCode: 'G1034', driverName: 'EDENILSON DE SOUSA SILVA', carrier: 'Viação Cargas', active: true, totalInspections: 11, averageErrorRate: 4.2 }, // Alerta >3%
  { id: 'v5', plate: 'OX00782', palletCapacity: 10, driverCode: 'G1164', driverName: 'EDGLEYDSON MENDES DA SILVA', carrier: 'TransLog Revenda', active: true, totalInspections: 15, averageErrorRate: 1.2 },
  { id: 'v6', plate: 'QFG1259', palletCapacity: 8, driverCode: 'G1111', driverName: 'EDILSON DE ANDRADE LIMA JUNIOR', carrier: 'Expresso Distribuição', active: true, totalInspections: 12, averageErrorRate: 1.9 },
  { id: 'v7', plate: 'QSK7D92', palletCapacity: 10, driverCode: 'G1020', driverName: 'EWERTON RODRIGUES DA SILVA', carrier: 'TransLog Revenda', active: true, totalInspections: 16, averageErrorRate: 2.3 },
  { id: 'v8', plate: 'RLR8G79', palletCapacity: 8, driverCode: 'G1059', driverName: 'GILMAR DOS SANTOS FERNANDES', carrier: 'Viação Cargas', active: true, totalInspections: 13, averageErrorRate: 3.5 }, // Alerta >3%
  { id: 'v9', plate: 'RLU4H49', palletCapacity: 8, driverCode: 'G1122', driverName: 'JEFFERSON JONES PAULINO COSTA', carrier: 'TransLog Revenda', active: true, totalInspections: 14, averageErrorRate: 1.4 },
  { id: 'v10', plate: 'RLW0C17', palletCapacity: 6, driverCode: 'G1104', driverName: 'JOSE CARLOS DE LIMA ARAUJO', carrier: 'Expresso Distribuição', active: true, totalInspections: 10, averageErrorRate: 2.4 },
  { id: 'v11', plate: 'SLB3J76', palletCapacity: 10, driverCode: 'G1101', driverName: 'JOSE HONORIO DA SILVA', carrier: 'TransLog Revenda', active: true, totalInspections: 15, averageErrorRate: 0.9 },
  { id: 'v12', plate: 'SLB4A26', palletCapacity: 10, driverCode: 'G1140', driverName: 'JOSE MATUZALEM PONTES DE OLIVEIRA', carrier: 'Viação Cargas', active: true, totalInspections: 14, averageErrorRate: 2.2 },
  { id: 'v13', plate: 'SLB4A56', palletCapacity: 10, driverCode: 'G1102', driverName: 'JOSENILSON INACIO DE ANDRADE', carrier: 'TransLog Revenda', active: true, totalInspections: 13, averageErrorRate: 1.8 },
  { id: 'v14', plate: 'TOU7F39', palletCapacity: 8, driverCode: 'G1143', driverName: 'JOSICLAUDIO DE OLIVEIRA RODRIGUES', carrier: 'Expresso Distribuição', active: true, totalInspections: 12, averageErrorRate: 2.0 },
  { id: 'v15', plate: 'TOZ8B20', palletCapacity: 10, driverCode: 'G1076', driverName: 'MANOEL ALVES DUTRA NETO', carrier: 'TransLog Revenda', active: true, totalInspections: 15, averageErrorRate: 1.3 },
  { id: 'v16', plate: 'TOZ8B50', palletCapacity: 10, driverCode: 'G1165', driverName: 'MARCIO DA SILVA QUEIROZ', carrier: 'Viação Cargas', active: true, totalInspections: 14, averageErrorRate: 2.7 },
];

export const SAMPLE_PRODUCTS = AMBEV_PRODUCT_CATALOG;

// Total de veículos carregados/expedidos no universo operacional da revenda
export const TOTAL_EXPEDITED_VEHICLES = 1854;

// Feriados Nacionais e dias não úteis de 2026 (Brasil)
export const BRAZILIAN_HOLIDAYS_2026: Record<string, string> = {
  '2026-01-01': 'Confraternização Universal (Ano Novo)',
  '2026-02-16': 'Carnaval (Segunda-feira)',
  '2026-02-17': 'Carnaval (Terça-feira)',
  '2026-04-03': 'Paixão de Cristo (Sexta-feira Santa)',
  '2026-04-21': 'Tiradentes',
  '2026-05-01': 'Dia Mundial do Trabalho',
  '2026-06-04': 'Corpus Christi',
  '2026-09-07': 'Independência do Brasil',
  '2026-10-12': 'Nossa Senhora Aparecida',
  '2026-11-02': 'Finados',
  '2026-11-15': 'Proclamação da República',
  '2026-11-20': 'Dia Nacional de Zumbi e da Consciência Negra',
  '2026-12-25': 'Natal',
};

/**
 * Verifica se a data é um dia útil (Segunda a Sexta-feira, exceto feriados)
 */
export function isBusinessDay(dateStr: string): { isBusinessDay: boolean; reason?: string } {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return { isBusinessDay: true };
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  const dayOfWeek = d.getDay(); // 0 = Domingo, 6 = Sábado

  if (dayOfWeek === 0) {
    return { isBusinessDay: false, reason: 'Domingo (Sem expedição regular de rotina)' };
  }
  if (dayOfWeek === 6) {
    return { isBusinessDay: false, reason: 'Sábado (Dia não útil para rotina padrão)' };
  }

  if (BRAZILIAN_HOLIDAYS_2026[dateStr]) {
    return { isBusinessDay: false, reason: `Feriado: ${BRAZILIAN_HOLIDAYS_2026[dateStr]}` };
  }

  return { isBusinessDay: true };
}

// Conferentes Diurnos da Operação
export const CONFERENTES_DIURNOS = ['Gilson', 'Nixon Henrique'] as const;

export function getInspectorForDate(dateStr: string): 'Nixon Henrique' | 'Gilson' {
  // Alternância padrão ou conferente ativo do dia
  const parts = dateStr.split('-');
  const day = parts.length === 3 ? Number(parts[2]) : 1;
  return day % 2 === 0 ? 'Gilson' : 'Nixon Henrique';
}

// Histórico de Blitzes de Carregamento (~2900 volumes por caminhão, meta corporativa de aderência >= 97% / erro <= 3%)
export const INITIAL_BLITZ_RECORDS: BlitzInspection[] = [
  // Agosto 2026 (Atual)
  {
    id: 'blitz-20260825-01',
    date: '2026-08-25',
    time: '08:15',
    vehiclePlate: 'NPR2601',
    palletCapacity: 10,
    mapNumber: 'MAP-84920',
    route: 'Rota 04 - Distribuição Centro/Leste',
    dockNumber: 'Doca 03',
    driverCode: 'G1053',
    driverName: 'ADELSON SANTOS DE ARAUJO',
    carrier: 'TransLog Revenda',
    inspectorName: 'Gilson',
    shift: 'DIURNO',
    status: 'CONCLUIDA',
    totalItemsExpected: 2900,
    totalItemsInspected: 2900,
    totalErrors: 42,
    errorPercentage: 1.45,
    adherencePercentage: 98.55,
    isAboveErrorThreshold: false,
    generalPhotos: ['https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=80'],
    observations: 'Conferência física rigorosa de 2.900 volumes. Paletização em conformidade com apenas 42 caixas de divergência pontual (Aderência 98.55%).',
    completedAt: '2026-08-25T08:50:00',
    items: [
      { id: 'i1', sku: '347', description: 'SKOL 600ML CX C/24 VD RET', price: 168.00, hectoFactor: 0.144, palletNumber: 1, expectedQuantity: 600, inspectedQuantity: 600, difference: 0, unit: 'CX', status: 'CONFORME', nonConformityType: 'NONE', photos: [] },
      { id: 'i2', sku: '503', description: 'BRAHMA CHOPP 600ML CX C/24 VD RET', price: 172.50, hectoFactor: 0.144, palletNumber: 2, expectedQuantity: 700, inspectedQuantity: 672, difference: -28, unit: 'CX', status: 'INCONFORME', nonConformityType: 'QUANTIDADE_FALTA', notes: 'Falta de 28 caixas de Brahma na última camada do pallet 02', photos: [] },
      { id: 'i3', sku: '1114', description: 'GUARANA ANTARCTICA 2L PET C/6', price: 47.90, hectoFactor: 0.120, palletNumber: 3, expectedQuantity: 800, inspectedQuantity: 800, difference: 0, unit: 'FD', status: 'CONFORME', nonConformityType: 'NONE', photos: [] },
      { id: 'i4', sku: '2349', description: 'BRAHMA DUPLO MALTE 350ML LATA C/12', price: 48.90, hectoFactor: 0.042, palletNumber: 4, expectedQuantity: 800, inspectedQuantity: 786, difference: -14, unit: 'FD', status: 'INCONFORME', nonConformityType: 'AVARIA_FISICA', notes: '14 fardos com latas amassadas no transporte interno', photos: [] },
    ]
  },
  {
    id: 'blitz-20260825-02',
    date: '2026-08-25',
    time: '10:30',
    vehiclePlate: 'RLR8G79',
    palletCapacity: 8,
    mapNumber: 'MAP-84924',
    route: 'Rota 09 - Vale do Paraíba',
    dockNumber: 'Doca 07',
    driverCode: 'G1059',
    driverName: 'GILMAR DOS SANTOS FERNANDES',
    carrier: 'Viação Cargas',
    inspectorName: 'Gilson',
    shift: 'DIURNO',
    status: 'EM_ANDAMENTO',
    totalItemsExpected: 2880,
    totalItemsInspected: 1800,
    totalErrors: 112,
    errorPercentage: 3.89, // ALERTA (>3.0%, Aderência <97%)
    adherencePercentage: 96.11,
    isAboveErrorThreshold: true,
    generalPhotos: ['https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&auto=format&fit=crop&q=80'],
    observations: 'Blitz em triagem física. Identificadas divergências em lote de Sukita e Spaten Munich com 112 volumes afetados. Aderência atual abaixo da meta de 97%.',
    correctiveActions: 'Descarregamento imediato do pallet 03 para regularização do mapa antes do despacho.',
    items: [
      { id: 'i5', sku: '838', description: 'SUKITA LARANJA 2L PET C/6', price: 39.90, hectoFactor: 0.120, palletNumber: 1, expectedQuantity: 900, inspectedQuantity: 840, difference: -60, unit: 'FD', status: 'INCONFORME', nonConformityType: 'SKU_INVERTIDO', notes: '60 fardos enviados como Sukita Uva no lugar de Laranja', photos: [] },
      { id: 'i6', sku: '2546', description: 'SPATEN MUNICH 600ML CX C/24 VD RET', price: 196.80, hectoFactor: 0.144, palletNumber: 2, expectedQuantity: 980, inspectedQuantity: 928, difference: -52, unit: 'CX', status: 'INCONFORME', nonConformityType: 'AVARIA_FISICA', notes: '52 caixas avariadas na base do pallet', photos: [] },
      { id: 'i7', sku: '982', description: 'PEPSI COLA 2L PET C/6', price: 44.50, hectoFactor: 0.120, palletNumber: 3, expectedQuantity: 1000, inspectedQuantity: 1000, difference: 0, unit: 'FD', status: 'CONFORME', nonConformityType: 'NONE', photos: [] },
    ]
  },
  {
    id: 'blitz-20260824-01',
    date: '2026-08-24',
    time: '08:00',
    vehiclePlate: 'SLB3J76',
    palletCapacity: 10,
    mapNumber: 'MAP-84801',
    route: 'Rota 01 - Capital Sul',
    dockNumber: 'Doca 02',
    driverCode: 'G1101',
    driverName: 'JOSE HONORIO DA SILVA',
    carrier: 'TransLog Revenda',
    inspectorName: 'Gilson',
    shift: 'DIURNO',
    status: 'CONCLUIDA',
    totalItemsExpected: 2920,
    totalItemsInspected: 2920,
    totalErrors: 22,
    errorPercentage: 0.75,
    adherencePercentage: 99.25,
    isAboveErrorThreshold: false,
    generalPhotos: [],
    observations: 'Excelente conformidade logística. Total de 2.920 volumes inspecionados com 99.25% de aderência.',
    completedAt: '2026-08-24T08:45:00',
    items: [
      { id: 'i8', sku: '2319', description: 'SKOL PILSEN 350ML LATA C/12', price: 42.00, hectoFactor: 0.042, palletNumber: 1, expectedQuantity: 1400, inspectedQuantity: 1400, difference: 0, unit: 'FD', status: 'CONFORME', nonConformityType: 'NONE', photos: [] },
      { id: 'i9', sku: '9085', description: 'BRAHMA CHOPP 473ML LATAO C/12', price: 58.80, hectoFactor: 0.05676, palletNumber: 2, expectedQuantity: 1520, inspectedQuantity: 1542, difference: 22, unit: 'FD', status: 'INCONFORME', nonConformityType: 'QUANTIDADE_EXCESSO', notes: 'Sobra de 22 fardos regularizada no WMS', photos: [] }
    ]
  },
  {
    id: 'blitz-20260824-02',
    date: '2026-08-24',
    time: '14:15',
    vehiclePlate: 'TOZ8B20',
    palletCapacity: 10,
    mapNumber: 'MAP-84815',
    route: 'Rota 05 - Litoral Norte',
    dockNumber: 'Doca 05',
    driverCode: 'G1076',
    driverName: 'MANOEL ALVES DUTRA NETO',
    carrier: 'TransLog Revenda',
    inspectorName: 'Gilson',
    shift: 'DIURNO',
    status: 'CONCLUIDA',
    totalItemsExpected: 2900,
    totalItemsInspected: 2900,
    totalErrors: 35,
    errorPercentage: 1.21,
    adherencePercentage: 98.79,
    isAboveErrorThreshold: false,
    generalPhotos: [],
    completedAt: '2026-08-24T15:05:00',
    items: [
      { id: 'i10', sku: '2585', description: 'CORONA EXTRA 330ML LN C/24', price: 168.00, hectoFactor: 0.0792, palletNumber: 1, expectedQuantity: 1450, inspectedQuantity: 1415, difference: -35, unit: 'CX', status: 'INCONFORME', nonConformityType: 'QUANTIDADE_FALTA', photos: [] },
      { id: 'i11', sku: '1388', description: 'STELLA ARTOIS 275ML LN C/24', price: 142.80, hectoFactor: 0.066, palletNumber: 2, expectedQuantity: 1450, inspectedQuantity: 1450, difference: 0, unit: 'CX', status: 'CONFORME', nonConformityType: 'NONE', photos: [] }
    ]
  },

  // Julho 2026 (Gilson)
  {
    id: 'blitz-20260718-01',
    date: '2026-07-18',
    time: '09:00',
    vehiclePlate: 'OX00552',
    palletCapacity: 6,
    mapNumber: 'MAP-83210',
    route: 'Rota 11 - Interior Oeste',
    dockNumber: 'Doca 01',
    driverCode: 'G1034',
    driverName: 'EDENILSON DE SOUSA SILVA',
    carrier: 'Viação Cargas',
    inspectorName: 'Gilson',
    shift: 'DIURNO',
    status: 'CONCLUIDA',
    totalItemsExpected: 2800,
    totalItemsInspected: 2800,
    totalErrors: 128,
    errorPercentage: 4.57, // ALERTA (>3.0%)
    adherencePercentage: 95.43,
    isAboveErrorThreshold: true,
    generalPhotos: [],
    observations: 'Aderência mensal comprometida (95.43% < 97%). Corte no picking de Stella Artois não sincronizado no mapa físico.',
    correctiveActions: 'Revisão do processo de picking e recontagem completa.',
    completedAt: '2026-07-18T09:55:00',
    items: [
      { id: 'i12', sku: '1388', description: 'STELLA ARTOIS 275ML LN C/24', price: 142.80, hectoFactor: 0.066, palletNumber: 1, expectedQuantity: 1400, inspectedQuantity: 1310, difference: -90, unit: 'CX', status: 'INCONFORME', nonConformityType: 'QUANTIDADE_FALTA', photos: [] },
      { id: 'i13', sku: '7945', description: 'GUARANA ANTARCTICA 350ML LATA C/12', price: 39.60, hectoFactor: 0.042, palletNumber: 2, expectedQuantity: 1400, inspectedQuantity: 1362, difference: -38, unit: 'FD', status: 'INCONFORME', nonConformityType: 'AVARIA_FISICA', photos: [] }
    ]
  },
  {
    id: 'blitz-20260722-02',
    date: '2026-07-22',
    time: '11:00',
    vehiclePlate: 'QSK7D92',
    palletCapacity: 10,
    mapNumber: 'MAP-83440',
    route: 'Rota 03 - Região Metropolitana',
    dockNumber: 'Doca 04',
    driverCode: 'G1020',
    driverName: 'EWERTON RODRIGUES DA SILVA',
    carrier: 'TransLog Revenda',
    inspectorName: 'Gilson',
    shift: 'DIURNO',
    status: 'CONCLUIDA',
    totalItemsExpected: 2900,
    totalItemsInspected: 2900,
    totalErrors: 46,
    errorPercentage: 1.59,
    adherencePercentage: 98.41,
    isAboveErrorThreshold: false,
    generalPhotos: [],
    completedAt: '2026-07-22T11:45:00',
    items: [
      { id: 'i14', sku: '1114', description: 'GUARANA ANTARCTICA 2L PET C/6', price: 47.90, hectoFactor: 0.120, palletNumber: 1, expectedQuantity: 1500, inspectedQuantity: 1500, difference: 0, unit: 'FD', status: 'CONFORME', nonConformityType: 'NONE', photos: [] },
      { id: 'i15', sku: '2350', description: 'BRAHMA DUPLO MALTE 600ML CX C/24 VD RET', price: 186.00, hectoFactor: 0.144, palletNumber: 2, expectedQuantity: 1400, inspectedQuantity: 1354, difference: -46, unit: 'CX', status: 'INCONFORME', nonConformityType: 'QUANTIDADE_FALTA', photos: [] }
    ]
  },

  // Junho 2026 (Gilson)
  {
    id: 'blitz-20260610-01',
    date: '2026-06-10',
    time: '08:30',
    vehiclePlate: 'OX00782',
    palletCapacity: 10,
    mapNumber: 'MAP-82010',
    route: 'Rota 06 - Campinas e Região',
    dockNumber: 'Doca 06',
    driverCode: 'G1164',
    driverName: 'EDGLEYDSON MENDES DA SILVA',
    carrier: 'TransLog Revenda',
    inspectorName: 'Gilson',
    shift: 'DIURNO',
    status: 'CONCLUIDA',
    totalItemsExpected: 2920,
    totalItemsInspected: 2920,
    totalErrors: 32,
    errorPercentage: 1.10,
    adherencePercentage: 98.90,
    isAboveErrorThreshold: false,
    generalPhotos: [],
    completedAt: '2026-06-10T09:15:00',
    items: [
      { id: 'i16', sku: '2538', description: 'SPATEN MUNICH 350ML LATA C/12', price: 54.00, hectoFactor: 0.042, palletNumber: 1, expectedQuantity: 1460, inspectedQuantity: 1460, difference: 0, unit: 'FD', status: 'CONFORME', nonConformityType: 'NONE', photos: [] },
      { id: 'i17', sku: '6181', description: 'AGUA MINERAL INDAIA SEM GAS 500ML PET C/12', price: 21.60, hectoFactor: 0.060, palletNumber: 2, expectedQuantity: 1460, inspectedQuantity: 1428, difference: -32, unit: 'FD', status: 'INCONFORME', nonConformityType: 'AVARIA_FISICA', photos: [] }
    ]
  },
  {
    id: 'blitz-20260625-02',
    date: '2026-06-25',
    time: '13:40',
    vehiclePlate: 'SLB4A56',
    palletCapacity: 10,
    mapNumber: 'MAP-82450',
    route: 'Rota 08 - Vale do Ribeira',
    dockNumber: 'Doca 08',
    driverCode: 'G1102',
    driverName: 'JOSENILSON INACIO DE ANDRADE',
    carrier: 'TransLog Revenda',
    inspectorName: 'Gilson',
    shift: 'DIURNO',
    status: 'CONCLUIDA',
    totalItemsExpected: 2890,
    totalItemsInspected: 2890,
    totalErrors: 56,
    errorPercentage: 1.94,
    adherencePercentage: 98.06,
    isAboveErrorThreshold: false,
    generalPhotos: [],
    completedAt: '2026-06-25T14:20:00',
    items: [
      { id: 'i18', sku: '503', description: 'BRAHMA CHOPP 600ML CX C/24 VD RET', price: 172.50, hectoFactor: 0.144, palletNumber: 1, expectedQuantity: 1445, inspectedQuantity: 1415, difference: -30, unit: 'CX', status: 'INCONFORME', nonConformityType: 'QUANTIDADE_FALTA', photos: [] },
      { id: 'i19', sku: '347', description: 'SKOL 600ML CX C/24 VD RET', price: 168.00, hectoFactor: 0.144, palletNumber: 2, expectedQuantity: 1445, inspectedQuantity: 1419, difference: -26, unit: 'CX', status: 'INCONFORME', nonConformityType: 'EMBALAGEM_VIOLADA', photos: [] }
    ]
  },

  // Maio 2026 (Gilson)
  {
    id: 'blitz-20260515-01',
    date: '2026-05-15',
    time: '08:20',
    vehiclePlate: 'TOU7F39',
    palletCapacity: 8,
    mapNumber: 'MAP-81120',
    route: 'Rota 02 - Zona Leste',
    dockNumber: 'Doca 02',
    driverCode: 'G1143',
    driverName: 'JOSICLAUDIO DE OLIVEIRA RODRIGUES',
    carrier: 'Expresso Distribuição',
    inspectorName: 'Gilson',
    shift: 'DIURNO',
    status: 'CONCLUIDA',
    totalItemsExpected: 2850,
    totalItemsInspected: 2850,
    totalErrors: 52,
    errorPercentage: 1.82,
    adherencePercentage: 98.18,
    isAboveErrorThreshold: false,
    generalPhotos: [],
    completedAt: '2026-05-15T09:05:00',
    items: [
      { id: 'i20', sku: '1898', description: 'BUDWEISER 330ML LN C/24', price: 129.60, hectoFactor: 0.0792, palletNumber: 1, expectedQuantity: 1425, inspectedQuantity: 1395, difference: -30, unit: 'CX', status: 'INCONFORME', nonConformityType: 'QUANTIDADE_FALTA', photos: [] },
      { id: 'i21', sku: '7981', description: 'PEPSI COLA 350ML LATA C/12', price: 38.40, hectoFactor: 0.042, palletNumber: 2, expectedQuantity: 1425, inspectedQuantity: 1403, difference: -22, unit: 'FD', status: 'INCONFORME', nonConformityType: 'LOTE_INVALIDO', photos: [] }
    ]
  },

  // Abril 2026 (Transição: Nixon até 13/04, Gilson de 14/04 em diante)
  {
    id: 'blitz-20260420-01',
    date: '2026-04-20',
    time: '09:15',
    vehiclePlate: 'SLB4A26',
    palletCapacity: 10,
    mapNumber: 'MAP-80512',
    route: 'Rota 07 - Sorocaba e Região',
    dockNumber: 'Doca 04',
    driverCode: 'G1140',
    driverName: 'JOSE MATUZALEM PONTES DE OLIVEIRA',
    carrier: 'Viação Cargas',
    inspectorName: 'Gilson', // Gilson de 14 de Abril em diante
    shift: 'DIURNO',
    status: 'CONCLUIDA',
    totalItemsExpected: 2900,
    totalItemsInspected: 2900,
    totalErrors: 58,
    errorPercentage: 2.00,
    adherencePercentage: 98.00,
    isAboveErrorThreshold: false,
    generalPhotos: [],
    completedAt: '2026-04-20T10:00:00',
    items: [
      { id: 'i22', sku: '347', description: 'SKOL 600ML CX C/24 VD RET', price: 168.00, hectoFactor: 0.144, palletNumber: 1, expectedQuantity: 1450, inspectedQuantity: 1418, difference: -32, unit: 'CX', status: 'INCONFORME', nonConformityType: 'QUANTIDADE_FALTA', photos: [] },
      { id: 'i23', sku: '1114', description: 'GUARANA ANTARCTICA 2L PET C/6', price: 47.90, hectoFactor: 0.120, palletNumber: 2, expectedQuantity: 1450, inspectedQuantity: 1424, difference: -26, unit: 'FD', status: 'INCONFORME', nonConformityType: 'AVARIA_FISICA', photos: [] }
    ]
  },
  {
    id: 'blitz-20260408-01',
    date: '2026-04-08',
    time: '08:45',
    vehiclePlate: 'OX00542',
    palletCapacity: 8,
    mapNumber: 'MAP-79901',
    route: 'Rota 10 - Baixada Santista',
    dockNumber: 'Doca 03',
    driverCode: 'G1019',
    driverName: 'DANILLO PEREIRA DOS SANTOS SILVA',
    carrier: 'TransLog Revenda',
    inspectorName: 'Nixon Henrique', // Nixon até 13 de Abril
    shift: 'DIURNO',
    status: 'CONCLUIDA',
    totalItemsExpected: 2880,
    totalItemsInspected: 2880,
    totalErrors: 118,
    errorPercentage: 4.10, // ALERTA (>3.0%)
    adherencePercentage: 95.90,
    isAboveErrorThreshold: true,
    generalPhotos: [],
    observations: 'Conferente Nixon detectou troca de SKU e fardos danificados. Taxa de erro 4.10% (Aderência 95.90% abaixo dos 97%).',
    correctiveActions: 'Substituição imediata na doca e estorno das 64 caixas divergentes.',
    completedAt: '2026-04-08T09:35:00',
    items: [
      { id: 'i24', sku: '503', description: 'BRAHMA CHOPP 600ML CX C/24 VD RET', price: 172.50, hectoFactor: 0.144, palletNumber: 1, expectedQuantity: 1440, inspectedQuantity: 1376, difference: -64, unit: 'CX', status: 'INCONFORME', nonConformityType: 'SKU_INVERTIDO', photos: [] },
      { id: 'i25', sku: '2349', description: 'BRAHMA DUPLO MALTE 350ML LATA C/12', price: 48.90, hectoFactor: 0.042, palletNumber: 2, expectedQuantity: 1440, inspectedQuantity: 1386, difference: -54, unit: 'FD', status: 'INCONFORME', nonConformityType: 'AVARIA_FISICA', photos: [] }
    ]
  },

  // Março 2026 (Nixon Henrique)
  {
    id: 'blitz-20260322-01',
    date: '2026-03-22',
    time: '08:10',
    vehiclePlate: 'QFG1259',
    palletCapacity: 8,
    mapNumber: 'MAP-78400',
    route: 'Rota 04 - Distribuição Centro/Leste',
    dockNumber: 'Doca 01',
    driverCode: 'G1111',
    driverName: 'EDILSON DE ANDRADE LIMA JUNIOR',
    carrier: 'Expresso Distribuição',
    inspectorName: 'Nixon Henrique',
    shift: 'DIURNO',
    status: 'CONCLUIDA',
    totalItemsExpected: 2880,
    totalItemsInspected: 2880,
    totalErrors: 48,
    errorPercentage: 1.67,
    adherencePercentage: 98.33,
    isAboveErrorThreshold: false,
    generalPhotos: [],
    completedAt: '2026-03-22T08:50:00',
    items: [
      { id: 'i26', sku: '6181', description: 'AGUA MINERAL INDAIA SEM GAS 500ML PET C/12', price: 21.60, hectoFactor: 0.060, palletNumber: 1, expectedQuantity: 1440, inspectedQuantity: 1412, difference: -28, unit: 'FD', status: 'INCONFORME', nonConformityType: 'QUANTIDADE_FALTA', photos: [] },
      { id: 'i27', sku: '9083', description: 'BRAHMA CHOPP 350ML LATA C/12', price: 45.00, hectoFactor: 0.042, palletNumber: 2, expectedQuantity: 1440, inspectedQuantity: 1420, difference: -20, unit: 'FD', status: 'INCONFORME', nonConformityType: 'AVARIA_FISICA', photos: [] }
    ]
  },

  // Fevereiro 2026 (Nixon Henrique)
  {
    id: 'blitz-20260214-01',
    date: '2026-02-14',
    time: '09:30',
    vehiclePlate: 'RLU4H49',
    palletCapacity: 8,
    mapNumber: 'MAP-77110',
    route: 'Rota 09 - Vale do Paraíba',
    dockNumber: 'Doca 05',
    driverCode: 'G1122',
    driverName: 'JEFFERSON JONES PAULINO COSTA',
    carrier: 'TransLog Revenda',
    inspectorName: 'Nixon Henrique',
    shift: 'DIURNO',
    status: 'CONCLUIDA',
    totalItemsExpected: 2900,
    totalItemsInspected: 2900,
    totalErrors: 44,
    errorPercentage: 1.52,
    adherencePercentage: 98.48,
    isAboveErrorThreshold: false,
    generalPhotos: [],
    completedAt: '2026-02-14T10:15:00',
    items: [
      { id: 'i28', sku: '347', description: 'SKOL 600ML CX C/24 VD RET', price: 168.00, hectoFactor: 0.144, palletNumber: 1, expectedQuantity: 1450, inspectedQuantity: 1426, difference: -24, unit: 'CX', status: 'INCONFORME', nonConformityType: 'QUANTIDADE_FALTA', photos: [] },
      { id: 'i29', sku: '1114', description: 'GUARANA ANTARCTICA 2L PET C/6', price: 47.90, hectoFactor: 0.120, palletNumber: 2, expectedQuantity: 1450, inspectedQuantity: 1430, difference: -20, unit: 'FD', status: 'INCONFORME', nonConformityType: 'LOTE_INVALIDO', photos: [] }
    ]
  },

  // Janeiro 2026 (Nixon Henrique)
  {
    id: 'blitz-20260120-01',
    date: '2026-01-20',
    time: '08:00',
    vehiclePlate: 'TOZ8B50',
    palletCapacity: 10,
    mapNumber: 'MAP-75800',
    route: 'Rota 01 - Capital Sul',
    dockNumber: 'Doca 02',
    driverCode: 'G1165',
    driverName: 'MARCIO DA SILVA QUEIROZ',
    carrier: 'Viação Cargas',
    inspectorName: 'Nixon Henrique',
    shift: 'DIURNO',
    status: 'CONCLUIDA',
    totalItemsExpected: 2910,
    totalItemsInspected: 2910,
    totalErrors: 64,
    errorPercentage: 2.20,
    adherencePercentage: 97.80,
    isAboveErrorThreshold: false,
    generalPhotos: [],
    completedAt: '2026-01-20T08:55:00',
    items: [
      { id: 'i30', sku: '1114', description: 'GUARANA ANTARCTICA 2L PET C/6', price: 47.90, hectoFactor: 0.120, palletNumber: 1, expectedQuantity: 1455, inspectedQuantity: 1417, difference: -38, unit: 'FD', status: 'INCONFORME', nonConformityType: 'QUANTIDADE_FALTA', photos: [] },
      { id: 'i31', sku: '2349', description: 'BRAHMA DUPLO MALTE 350ML LATA C/12', price: 48.90, hectoFactor: 0.042, palletNumber: 2, expectedQuantity: 1455, inspectedQuantity: 1429, difference: -26, unit: 'FD', status: 'INCONFORME', nonConformityType: 'AVARIA_FISICA', photos: [] }
    ]
  }
];
