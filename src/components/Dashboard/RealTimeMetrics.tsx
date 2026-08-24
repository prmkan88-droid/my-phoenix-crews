import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { Activity, ShieldAlert, PieChart as PieIcon, TrendingUp } from 'lucide-react';

interface RealTimeMetricsProps {
  threatsData?: { detected: number; neutralized: number; isolated: number };
}

export const RealTimeMetrics: React.FC<RealTimeMetricsProps> = () => {
  // Activity timeline data
  const activityData = [
    { time: '06:00', active: 6, busy: 3, idle: 2 },
    { time: '08:00', active: 9, busy: 4, idle: 1 },
    { time: '10:00', active: 14, busy: 8, idle: 1 },
    { time: '12:00', active: 16, busy: 11, idle: 0 },
    { time: '14:00', active: 15, busy: 9, idle: 2 },
    { time: '16:00', active: 13, busy: 6, idle: 3 },
    { time: '18:00', active: 14, busy: 7, idle: 1 },
  ];

  // SHADOW Threat breakdown
  const threatsBreakdown = [
    { category: 'Инъекции', detected: 14, neutralized: 14, isolated: 0 },
    { category: 'Replay/A2A', detected: 8, neutralized: 7, isolated: 1 },
    { category: 'Аномалии RAM', detected: 5, neutralized: 5, isolated: 0 },
    { category: 'Скан портов', detected: 11, neutralized: 11, isolated: 0 },
  ];

  // WATERFALL Task categorization
  const waterfallDistribution = [
    { name: 'Исследования & AI', value: 35, color: '#D4AF37' },
    { name: 'Разработка & Системы', value: 40, color: '#FF6B35' },
    { name: 'A2A Аудит & Безопасность', value: 15, color: '#4CAF50' },
    { name: 'Тестирование & Деплой', value: 10, color: '#E2C372' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-cinzel text-lg sm:text-xl font-bold text-[#F5E6CC] flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#FF6B35]" />
            МЕТРИКИ В РЕАЛЬНОМ ВРЕМЕНИ
          </h2>
          <p className="text-xs font-cormorant text-[#D4AF37]/80">
            Синхронизация телеметрии Firestore & Realtime Engine • Нагрузка и статус безопасности
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Chart 1: Agent Activity Timeline */}
        <div className="monolith-card rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-cinzel font-bold text-sm text-[#E2D9C8] flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#4CAF50]" />
              АКТИВНОСТЬ АГЕНТОВ
            </h3>
            <span className="text-[10px] font-mono text-[#4CAF50] bg-[#4CAF50]/10 px-2 py-0.5 rounded border border-[#4CAF50]/30">
              РЕАЛЬНОЕ ВРЕМЯ
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A0508" opacity={0.6} />
                <XAxis dataKey="time" stroke="#7D7364" fontSize={11} tickLine={false} />
                <YAxis stroke="#7D7364" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0E0304',
                    borderColor: '#D4AF37',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#F5E6CC',
                  }}
                />
                <Legend
                  wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                  iconType="circle"
                />
                <Line
                  type="monotone"
                  dataKey="active"
                  name="Активны"
                  stroke="#4CAF50"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#4CAF50' }}
                />
                <Line
                  type="monotone"
                  dataKey="busy"
                  name="В работе"
                  stroke="#FF6B35"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#FF6B35' }}
                />
                <Line
                  type="monotone"
                  dataKey="idle"
                  name="Ожидание"
                  stroke="#D4AF37"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  dot={{ r: 2, fill: '#D4AF37' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 text-[11px] font-mono text-[#7D7364] flex justify-between">
            <span>Пиковая загрузка: 16 агентов</span>
            <span className="text-[#D4AF37]">КПД: 98.4%</span>
          </div>
        </div>

        {/* Chart 2: Threat Neutralization (SHADOW Squad) */}
        <div className="monolith-card rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-cinzel font-bold text-sm text-[#E2D9C8] flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#FF6B35]" />
              УГРОЗЫ (SHADOW SQUAD)
            </h3>
            <span className="text-[10px] font-mono text-[#FF6B35] bg-[#FF6B35]/10 px-2 py-0.5 rounded border border-[#FF6B35]/30">
              ZERO-TRUST
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={threatsBreakdown} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A0508" opacity={0.6} />
                <XAxis dataKey="category" stroke="#7D7364" fontSize={10} tickLine={false} />
                <YAxis stroke="#7D7364" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0E0304',
                    borderColor: '#FF6B35',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#F5E6CC',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="detected" name="Обнаружено" fill="#FF6B35" radius={[4, 4, 0, 0]} />
                <Bar dataKey="neutralized" name="Нейтрализовано" fill="#4CAF50" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 text-[11px] font-mono text-[#7D7364] flex justify-between">
            <span>Успешность нейтрализации: 97.4%</span>
            <span className="text-[#4CAF50]">A2A Защита: 100%</span>
          </div>
        </div>

        {/* Chart 3: Task Distribution (WATERFALL Squad) */}
        <div className="monolith-card rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-cinzel font-bold text-sm text-[#E2D9C8] flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-[#D4AF37]" />
              РАСПРЕДЕЛЕНИЕ ЗАДАЧ
            </h3>
            <span className="text-[10px] font-mono text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-0.5 rounded border border-[#D4AF37]/30">
              WATERFALL
            </span>
          </div>

          <div className="h-56 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={waterfallDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {waterfallDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#040404" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0E0304',
                    borderColor: '#D4AF37',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#F5E6CC',
                  }}
                  formatter={(val: number) => [`${val}%`, 'Доля']}
                />
                <Legend
                  wrapperStyle={{ fontSize: '10px' }}
                  layout="horizontal"
                  verticalAlign="bottom"
                  align="center"
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 text-[11px] font-mono text-[#7D7364] flex justify-between">
            <span>Всего потоков: 4 каскада</span>
            <span className="text-[#D4AF37]">Оптимизация: DAG</span>
          </div>
        </div>
      </div>
    </div>
  );
};
