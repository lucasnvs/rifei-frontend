import { useMemo } from 'react';
import { Calendar, Ticket } from 'lucide-react';
import { Raffle } from '../context/RaffleContext';

interface RafflesHeatmapProps {
  raffle: Raffle;
  className?: string;
}

interface TicketCell {
  raffle: Raffle;
  isSold: boolean;
}

const ROWS = 10;
const COLS = 20;
const MAX_CELL_SIZE = 40;

const legend = [
  { label: 'Disponível', className: 'bg-blue-50 border-blue-100' },
  { label: 'Vendido', className: 'bg-emerald-400 border-emerald-500' },
];

export default function RafflesHeatmap({
  raffle,
  className = '',
}: RafflesHeatmapProps) {
  const ticketCells = useMemo<TicketCell[]>(() => {
    const totalTickets = Math.max(1, Number(raffle.quotas) || 0);
    const soldTickets = Math.min(
      totalTickets,
      Math.max(0, raffle.soldTickets ?? 0),
    );

    const totalCells = ROWS * COLS;
    const soldCells = Math.round((soldTickets / totalTickets) * totalCells);

    return Array.from({ length: totalCells }, (_, i) => ({
      raffle,
      isSold: i < soldCells,
    }));
  }, [raffle]);

  const stats = useMemo(() => {
    const totalTickets = Number(raffle.quotas) || 0;
    const soldTickets = Math.min(
      totalTickets,
      Math.max(0, raffle.soldTickets ?? 0),
    );
    const percentSold =
      totalTickets > 0
        ? Math.round((soldTickets / totalTickets) * 100)
        : 0;

    return { totalTickets, soldTickets, percentSold };
  }, [raffle]);

  if (!raffle) return null;

  return (
    <div
      className={`bg-white rounded-lg border border-blue-200 p-4 sm:p-5 ${className}`}
    >
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-blue-600 font-semibold">
            Vendas em andamento
          </p>
          <h3 className="text-lg font-semibold text-blue-900">
            {raffle.title}
          </h3>
        </div>

        <div className="flex flex-col sm:items-end gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs text-blue-700">
            {legend.map((item) => (
              <span key={item.label} className="flex items-center gap-1">
                <span
                  className={`w-4 h-4 rounded-sm border ${item.className}`}
                />
                {item.label}
              </span>
            ))}
          </div>

          <div className="bg-blue-50 rounded-lg px-3 py-2 border border-blue-100">
            <p className="text-xs text-blue-700 font-medium">
              {stats.soldTickets} de {stats.totalTickets} bilhetes vendidos (
              {stats.percentSold}%)
            </p>
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <div className="mt-4 flex">
        <div
          className="grid gap-0.5 sm:gap-1"
          style={{
            gridTemplateColumns: `repeat(${COLS}, 1fr)`,
            gridTemplateRows: `repeat(${ROWS}, 1fr)`,
            width: '100%',
            maxWidth: `${COLS * MAX_CELL_SIZE}px`,
          }}
        >
          {ticketCells.map((cell, index) => {
            const colorClass = cell.isSold
              ? 'bg-emerald-400 border-emerald-500'
              : 'bg-blue-50 border-blue-100';

            return (
              <div
                key={`${cell.raffle.id}-${index}`}
                className={`aspect-square rounded-sm border ${colorClass}`}
                title={`${cell.raffle.title} – ${
                  cell.isSold ? 'Vendido' : 'Disponível'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
