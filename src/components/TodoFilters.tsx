import React from 'react';
import { List, Clock, CheckCircle, Trash2 } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface TodoFiltersProps {
  filter: 'all' | 'active' | 'completed';
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void;
  stats: {
    total: number;
    active: number;
    completed: number;
  };
  onClearCompleted: () => void;
}

export const TodoFilters: React.FC<TodoFiltersProps> = ({
  filter,
  onFilterChange,
  stats,
  onClearCompleted
}) => {
  const filters = [
    { key: 'all' as const, label: 'All', icon: List, count: stats.total },
    { key: 'active' as const, label: 'Active', icon: Clock, count: stats.active },
    { key: 'completed' as const, label: 'Completed', icon: CheckCircle, count: stats.completed }
  ];

  return (
    <GlassCard className="p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {filters.map(({ key, label, icon: Icon, count }) => (
            <button
              key={key}
              onClick={() => onFilterChange(key)}
              className={`px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 font-medium ${
                filter === key
                  ? 'bg-white/20 text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:bg-white/10 hover:text-gray-800'
              }`}
            >
              <Icon size={16} />
              {label}
              <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">
                {count}
              </span>
            </button>
          ))}
        </div>

        {stats.completed > 0 && (
          <button
            onClick={onClearCompleted}
            className="px-4 py-2 text-red-600 hover:bg-red-50/20 rounded-lg transition-all duration-200 flex items-center gap-2 font-medium"
          >
            <Trash2 size={16} />
            Clear Completed
          </button>
        )}
      </div>
    </GlassCard>
  );
};
