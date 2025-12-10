import React, { useState, useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { 
  LayoutDashboard, 
  Filter, 
  CheckCircle2, 
  AlertCircle, 
  CalendarRange, 
  Building2,
  TrendingUp,
  FileText
} from 'lucide-react';
import { DASHBOARD_DATA, AGENCIES, MONTHS } from './constants';
import { ReportData } from './types';

// --- Helper Components ---

const StatCard = ({ title, value, icon: Icon, color, subtext }: { title: string, value: string | number, icon: any, color: string, subtext?: string }) => {
  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
    yellow: 'bg-amber-50 text-amber-600',
    purple: 'bg-purple-50 text-purple-600',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex items-start justify-between transition-all hover:shadow-md">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        {subtext && <p className="text-xs text-slate-400 mt-2">{subtext}</p>}
      </div>
      <div className={`p-3 rounded-lg ${colorClasses[color] || 'bg-gray-100 text-gray-600'}`}>
        <Icon size={24} />
      </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: string }) => {
  const isCompleted = status === 'Completada';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
      isCompleted 
        ? 'bg-green-50 text-green-700 border-green-200' 
        : 'bg-red-50 text-red-700 border-red-200'
    }`}>
      {isCompleted ? <CheckCircle2 size={12} className="mr-1" /> : <AlertCircle size={12} className="mr-1" />}
      {status}
    </span>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [selectedAgency, setSelectedAgency] = useState<string>('Todas');
  const [selectedMonth, setSelectedMonth] = useState<string>('Todos');
  const [selectedStatus, setSelectedStatus] = useState<string>('Todos');

  // Filter Data Logic
  const filteredData = useMemo(() => {
    return DASHBOARD_DATA.filter((item) => {
      const matchAgency = selectedAgency === 'Todas' || item.agency === selectedAgency;
      const matchMonth = selectedMonth === 'Todos' || item.month === selectedMonth;
      
      // For status filter, we check if EITHER cut matches the status, 
      // or if "Todos" is selected.
      let matchStatus = true;
      if (selectedStatus !== 'Todos') {
        // If filtering for "Completada", show if at least one cut is Completed
        // If filtering for "No reportada", show if at least one cut is Not Reported
        matchStatus = item.cut1 === selectedStatus || item.cut2 === selectedStatus;
      }

      return matchAgency && matchMonth && matchStatus;
    });
  }, [selectedAgency, selectedMonth, selectedStatus]);

  // Statistics Calculation
  const stats = useMemo(() => {
    let totalReportsPossible = filteredData.length * 2; // 2 cuts per entry
    let completedCount = 0;
    let notReportedCount = 0;

    filteredData.forEach(item => {
      if (item.cut1 === 'Completada') completedCount++; else notReportedCount++;
      if (item.cut2 === 'Completada') completedCount++; else notReportedCount++;
    });

    const completionRate = totalReportsPossible > 0 
      ? Math.round((completedCount / totalReportsPossible) * 100) 
      : 0;

    return {
      totalEntries: filteredData.length,
      totalCuts: totalReportsPossible,
      completed: completedCount,
      notReported: notReportedCount,
      rate: completionRate
    };
  }, [filteredData]);

  // Chart Data Preparation
  const barChartData = useMemo(() => {
    // Group by Month or Agency depending on context, for simplicity we group by Month mostly
    // unless a specific month is selected, then we might want to see agency split.
    // Let's stick to Month aggregation for the main chart to see trends.
    
    const aggregation: Record<string, { name: string, Completada: number, 'No reportada': number }> = {};
    
    // Initialize structure based on filtered data to respect timeline
    // If a month is selected, we show breakdown by Agency
    const isSingleMonth = selectedMonth !== 'Todos';
    
    filteredData.forEach(item => {
      const key = isSingleMonth ? item.agency : item.month;
      
      if (!aggregation[key]) {
        // Truncate long agency names for the chart
        let displayName = key;
        if (isSingleMonth) {
            if (key.includes('Forenses')) displayName = 'IJCF';
            else if (key.includes('Desaparecidas')) displayName = 'Vicefiscalía';
            else if (key.includes('Seguridad')) displayName = 'Sec. Seguridad';
            else if (key.includes('C5')) displayName = 'C5';
        } else {
             displayName = key.split(' ')[0]; // Just the month name
        }

        aggregation[key] = { name: displayName, Completada: 0, 'No reportada': 0 };
      }
      
      aggregation[key][item.cut1]++;
      aggregation[key][item.cut2]++;
    });

    return Object.values(aggregation);
  }, [filteredData, selectedMonth]);

  const pieChartData = [
    { name: 'Completadas', value: stats.completed, color: '#22c55e' }, // green-500
    { name: 'No reportadas', value: stats.notReported, color: '#ef4444' }, // red-500
  ].filter(d => d.value > 0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <LayoutDashboard className="text-white h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 leading-tight">
                  Tablero Estratégico
                </h1>
                <p className="text-sm text-slate-500">
                  Seguimiento '50 Acciones Interinstitucionales' (Jul-Nov 2025)
                </p>
              </div>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-2 text-sm text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
              <CalendarRange size={16} />
              <span>Ultima actualización: Noviembre 2025</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        
        {/* Filters */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center space-x-2 mb-4 text-slate-800 font-semibold">
            <Filter size={20} className="text-indigo-600" />
            <span>Filtros de Visualización</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Agency Filter */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Dependencia</label>
              <div className="relative">
                <select 
                  className="w-full appearance-none bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 pr-8"
                  value={selectedAgency}
                  onChange={(e) => setSelectedAgency(e.target.value)}
                >
                  <option value="Todas">Todas las Dependencias</option>
                  {AGENCIES.map(agency => (
                    <option key={agency} value={agency}>{agency}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                  <Building2 size={16} />
                </div>
              </div>
            </div>

            {/* Month Filter */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Mes de Corte</label>
              <div className="relative">
                <select 
                  className="w-full appearance-none bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 pr-8"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                >
                  <option value="Todos">Todos los Meses</option>
                  {MONTHS.map(month => (
                    <option key={month} value={month}>{month}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                  <CalendarRange size={16} />
                </div>
              </div>
            </div>

            {/* Status Filter */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Estado de Reporte</label>
              <div className="relative">
                <select 
                  className="w-full appearance-none bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 pr-8"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                >
                  <option value="Todos">Todos los Estados</option>
                  <option value="Completada">Completada</option>
                  <option value="No reportada">No reportada</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                  <CheckCircle2 size={16} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            title="Tasa de Cumplimiento" 
            value={`${stats.rate}%`} 
            icon={TrendingUp} 
            color={stats.rate > 80 ? 'green' : stats.rate > 50 ? 'yellow' : 'red'}
            subtext="Porcentaje global de cortes completados"
          />
          <StatCard 
            title="Cortes Totales" 
            value={stats.totalCuts} 
            icon={FileText} 
            color="blue"
            subtext="Total de revisiones programadas"
          />
          <StatCard 
            title="Cortes Completados" 
            value={stats.completed} 
            icon={CheckCircle2} 
            color="green" 
            subtext="Reportes entregados a tiempo"
          />
          <StatCard 
            title="Sin Reportar" 
            value={stats.notReported} 
            icon={AlertCircle} 
            color="red"
            subtext="Reportes pendientes o faltantes"
          />
        </div>

        {/* Visualizations Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Bar Chart */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
              <TrendingUp size={20} className="mr-2 text-indigo-600"/>
              Progreso de Cumplimiento {selectedMonth !== 'Todos' ? ` - ${selectedMonth}` : ''}
            </h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={barChartData}
                  margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false}/>
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{fill: '#f1f5f9'}}
                  />
                  <Legend wrapperStyle={{paddingTop: '20px'}}/>
                  <Bar dataKey="Completada" name="Completada" stackId="a" fill="#22c55e" radius={[0, 0, 4, 4]} barSize={40} />
                  <Bar dataKey="No reportada" name="No Reportada" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Distribución Total</h3>
            <p className="text-sm text-slate-500 mb-6">Proporción de estados en los registros actuales.</p>
            <div className="flex-1 min-h-[250px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
              {/* Centered Percentage */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center pb-8">
                  <span className="text-2xl font-bold text-slate-800">{stats.rate}%</span>
                  <p className="text-xs text-slate-500 uppercase">Éxito</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Data Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Detalle de Registros</h3>
              <p className="text-sm text-slate-500">Desglose por Mes, Dependencia y Corte.</p>
            </div>
            <div className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold">
              Mostrando {filteredData.length} registros
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500">
              <thead className="text-xs text-slate-700 uppercase bg-slate-50 border-b border-slate-200">
                <tr>
                  <th scope="col" className="px-6 py-4 font-bold">Mes</th>
                  <th scope="col" className="px-6 py-4 font-bold">Dependencia</th>
                  <th scope="col" className="px-6 py-4 text-center font-bold">Corte 1</th>
                  <th scope="col" className="px-6 py-4 text-center font-bold">Corte 2</th>
                  <th scope="col" className="px-6 py-4 text-center font-bold">Estado General</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredData.length > 0 ? (
                  filteredData.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">
                        {item.month}
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        {item.agency}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <StatusBadge status={item.cut1} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <StatusBadge status={item.cut2} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        {item.cut1 === 'Completada' && item.cut2 === 'Completada' ? (
                          <span className="text-green-600 font-bold text-xs">Completo</span>
                        ) : item.cut1 === 'No reportada' && item.cut2 === 'No reportada' ? (
                          <span className="text-red-600 font-bold text-xs">Crítico</span>
                        ) : (
                          <span className="text-yellow-600 font-bold text-xs">Parcial</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                      <div className="flex flex-col items-center">
                        <FileText size={48} className="mb-4 text-slate-300"/>
                        <p>No se encontraron datos con los filtros seleccionados.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
