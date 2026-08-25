import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Calendar, 
  User, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Edit3, 
  Trash2, 
  Layers, 
  Image as ImageIcon,
  FileSpreadsheet,
  Download,
  Eye
} from 'lucide-react';
import { BlitzInspection, FilterState, Vehicle } from '../types/blitz';

interface BlitzHistoryTableProps {
  blitzes: BlitzInspection[];
  vehicles: Vehicle[];
  filter: FilterState;
  setFilter: React.Dispatch<React.SetStateAction<FilterState>>;
  onEditBlitz: (blitz: BlitzInspection) => void;
  onDeleteBlitz: (id: string) => void;
}

export const BlitzHistoryTable: React.FC<BlitzHistoryTableProps> = ({
  blitzes,
  vehicles,
  filter,
  setFilter,
  onEditBlitz,
  onDeleteBlitz,
}) => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  return (
    <div id="blitz-history-container" className="space-y-4">
      
      {/* Filters Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por placa, mapa, motorista (código/nome), rota ou conferente..."
              value={filter.searchQuery}
              onChange={(e) => setFilter(prev => ({ ...prev, searchQuery: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Quick Clear Filters */}
          {(filter.searchQuery || filter.selectedInspector !== 'ALL' || filter.selectedPlate !== 'ALL' || filter.statusFilter !== 'ALL' || filter.dateFilterType !== 'ALL') && (
            <button
              onClick={() => setFilter({
                searchQuery: '',
                dateFilterType: 'ALL',
                selectedDate: '2026-08-25',
                selectedMonth: '2026-08',
                startDate: '',
                endDate: '',
                selectedInspector: 'ALL',
                selectedPlate: 'ALL',
                statusFilter: 'ALL'
              })}
              className="text-xs text-blue-600 hover:text-blue-800 font-semibold px-2 py-1"
            >
              Limpar Filtros
            </button>
          )}
        </div>

        {/* Detailed Filter Selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 pt-2 border-t border-slate-100 text-xs">
          
          {/* Date / Period Filter */}
          <div>
            <label className="block text-slate-500 font-medium mb-1">Filtrar Período</label>
            <select
              value={filter.dateFilterType}
              onChange={(e) => setFilter(prev => ({ ...prev, dateFilterType: e.target.value as any }))}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-medium text-slate-800 focus:ring-1 focus:ring-blue-500"
            >
              <option value="ALL">Todo o Histórico</option>
              <option value="TODAY">Dia de Hoje</option>
              <option value="MONTH">Por Mês</option>
              <option value="CUSTOM_DATE">Data Específica</option>
            </select>
          </div>

          {/* Month or Custom Date conditional */}
          {filter.dateFilterType === 'MONTH' ? (
            <div>
              <label className="block text-slate-500 font-medium mb-1">Selecione o Mês</label>
              <input
                type="month"
                value={filter.selectedMonth}
                onChange={(e) => setFilter(prev => ({ ...prev, selectedMonth: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-800 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          ) : filter.dateFilterType === 'CUSTOM_DATE' ? (
            <div>
              <label className="block text-slate-500 font-medium mb-1">Selecione o Dia</label>
              <input
                type="date"
                value={filter.selectedDate}
                onChange={(e) => setFilter(prev => ({ ...prev, selectedDate: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-800 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          ) : (
            <div>
              <label className="block text-slate-500 font-medium mb-1">Status da Meta (&ge; 97%)</label>
              <select
                value={filter.statusFilter}
                onChange={(e) => setFilter(prev => ({ ...prev, statusFilter: e.target.value as any }))}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-medium text-slate-800 focus:ring-1 focus:ring-blue-500"
              >
                <option value="ALL">Todos os Status</option>
                <option value="CONFORME">Conforme (&ge; 97% de Aderência)</option>
                <option value="ALERTA">Em Alerta (&lt; 97% de Aderência)</option>
                <option value="PENDENTE">Pendentes / Em Triagem</option>
              </select>
            </div>
          )}

          {/* Inspector Filter */}
          <div>
            <label className="block text-slate-500 font-medium mb-1">Conferente Diurno</label>
            <select
              value={filter.selectedInspector}
              onChange={(e) => setFilter(prev => ({ ...prev, selectedInspector: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-medium text-slate-800 focus:ring-1 focus:ring-blue-500"
            >
              <option value="ALL">Todos os Conferentes</option>
              <option value="Gilson">Gilson (Desde 14/Abr)</option>
              <option value="Nixon Henrique">Nixon Henrique (Até Abr)</option>
            </select>
          </div>

          {/* Vehicle Plate Filter */}
          <div>
            <label className="block text-slate-500 font-medium mb-1">Placa do Veículo</label>
            <select
              value={filter.selectedPlate}
              onChange={(e) => setFilter(prev => ({ ...prev, selectedPlate: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-medium text-slate-800 focus:ring-1 focus:ring-blue-500"
            >
              <option value="ALL">Todas as 16 Placas</option>
              {vehicles.map(v => (
                <option key={v.id} value={v.plate}>
                  {v.plate} ({v.palletCapacity}p - {v.driverCode} {v.driverName})
                </option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-bold text-slate-700">
          Mostrando {blitzes.length} {blitzes.length === 1 ? 'registro de aferição' : 'registros de aferição'}
        </span>
        <span className="text-xs text-slate-500">
          Meta Corporativa: <strong>Aderência &ge; 97.0%</strong> (Erro &le; 3.0%)
        </span>
      </div>

      {/* Blitz Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white font-semibold">
              <tr>
                <th className="py-3 px-4">Data & Horário</th>
                <th className="py-3 px-4">Veículo / Motorista</th>
                <th className="py-3 px-4">Mapa & Rota</th>
                <th className="py-3 px-4">Conferente</th>
                <th className="py-3 px-4 text-center">Itens (~2.900 SKUs)</th>
                <th className="py-3 px-4 text-center">Divergências</th>
                <th className="py-3 px-4 text-center">Taxa de Erro (%)</th>
                <th className="py-3 px-4 text-center">Aderência (%)</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-800">
              {blitzes.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-slate-400 text-xs">
                    Nenhum registro encontrado para os filtros selecionados.
                  </td>
                </tr>
              ) : (
                blitzes.map((b) => {
                  const isAlert = b.isAboveErrorThreshold;
                  const isDone = b.status === 'CONCLUIDA';

                  return (
                    <tr 
                      key={b.id} 
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isAlert ? 'bg-rose-50/30' : ''
                      }`}
                    >
                      {/* Data & Horário */}
                      <td className="py-3 px-4 font-medium whitespace-nowrap">
                        <div className="font-semibold text-slate-900">{b.date}</div>
                        <div className="text-[11px] text-slate-500">{b.time}h &bull; {b.dockNumber || 'Doca 01'}</div>
                      </td>

                      {/* Placa & Motorista */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-xs bg-slate-900 text-white px-2 py-0.5 rounded shadow-2xs">
                            {b.vehiclePlate}
                          </span>
                          <span className="bg-slate-100 text-slate-700 text-[11px] px-1.5 py-0.5 rounded font-medium border border-slate-200 flex items-center gap-1">
                            <Layers className="w-3 h-3 text-slate-400" />
                            {b.palletCapacity}p
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-700 font-semibold mt-0.5 truncate max-w-[170px]" title={`${b.driverCode} ${b.driverName}`}>
                          {b.driverCode ? `${b.driverCode} - ` : ''}{b.driverName}
                        </div>
                      </td>

                      {/* Mapa & Rota */}
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{b.mapNumber}</div>
                        <div className="text-[11px] text-slate-500 truncate max-w-[180px]" title={b.route}>
                          {b.route}
                        </div>
                      </td>

                      {/* Conferente */}
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="font-semibold text-slate-800 block">{b.inspectorName}</span>
                        <span className="text-[10px] text-slate-400 uppercase">{b.shift}</span>
                      </td>

                      {/* Itens Auditados */}
                      <td className="py-3 px-4 text-center font-bold">
                        {b.totalItemsInspected.toLocaleString('pt-BR')} / {b.totalItemsExpected.toLocaleString('pt-BR')}
                      </td>

                      {/* Divergências */}
                      <td className="py-3 px-4 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded-full font-bold text-xs ${
                          b.totalErrors > 0 ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {b.totalErrors} un
                        </span>
                      </td>

                      {/* Taxa de Erro */}
                      <td className="py-3 px-4 text-center">
                        <span className={`inline-block px-2.5 py-1 rounded-md font-extrabold text-xs ${
                          isAlert ? 'bg-rose-600 text-white' : 'bg-blue-50 text-blue-700 border border-blue-200'
                        }`}>
                          {b.errorPercentage.toFixed(2)}%
                        </span>
                      </td>

                      {/* Aderência */}
                      <td className="py-3 px-4 text-center">
                        <span className={`font-extrabold text-xs ${
                          b.adherencePercentage >= 97.0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}>
                          {b.adherencePercentage.toFixed(2)}%
                        </span>
                      </td>

                      {/* Status Badge */}
                      <td className="py-3 px-4 text-center whitespace-nowrap">
                        {isDone ? (
                          <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[11px] font-semibold px-2 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3" />
                            Concluída
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-[11px] font-semibold px-2 py-0.5 rounded-full">
                            <Clock className="w-3 h-3" />
                            Pendente
                          </span>
                        )}
                      </td>

                      {/* Ações */}
                      <td className="py-3 px-4 text-center whitespace-nowrap">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => onEditBlitz(b)}
                            className="p-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-md transition-colors"
                            title="Editar ou realizar triagem"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => onDeleteBlitz(b.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-md transition-colors"
                            title="Excluir registro"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
