import React, { useState } from 'react';
import { Plus, Zap, AlertCircle, Circle } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { Todo } from '../types/todo';

interface TodoInputProps {
  onAdd: (text: string, priority: Todo['priority'], category: string) => void;
}

export const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Todo['priority']>('medium');
  const [category, setCategory] = useState('General');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text, priority, category);
      setText('');
      setPriority('medium');
      setCategory('General');
      setIsExpanded(false);
    }
  };

  const priorityIcons = {
    low: Circle,
    medium: AlertCircle,
    high: Zap
  };

  const priorityColors = {
    low: 'text-green-400',
    medium: 'text-yellow-400',
    high: 'text-red-400'
  };

  const PriorityIcon = priorityIcons[priority];

  return (
    <GlassCard className="p-6 mb-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onFocus={() => setIsExpanded(true)}
              placeholder="What needs to be done?"
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-transparent transition-all duration-200"
            />
          </div>
          <button
            type="submit"
            disabled={!text.trim()}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2 font-medium shadow-lg"
          >
            <Plus size={20} />
            Add
          </button>
        </div>

        {isExpanded && (
          <div className="flex gap-4 pt-2 animate-in slide-in-from-top-2 duration-200">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400/50 text-sm"
              >
                <option value="General">General</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Shopping">Shopping</option>
                <option value="Health">Health</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
              <div className="flex gap-2">
                {(['low', 'medium', 'high'] as const).map((p) => {
                  const Icon = priorityIcons[p];
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={`flex-1 px-3 py-2 rounded-lg border transition-all duration-200 flex items-center justify-center gap-2 text-sm font-medium ${
                        priority === p
                          ? 'bg-white/20 border-white/30 text-gray-800'
                          : 'bg-white/5 border-white/10 text-gray-600 hover:bg-white/10'
                      }`}
                    >
                      <Icon size={16} className={priorityColors[p]} />
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </form>
    </GlassCard>
  );
};
