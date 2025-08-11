import React, { useState } from 'react';
import { Check, X, Edit3, Save, Zap, AlertCircle, Circle, Calendar } from 'lucide-react';
import { Todo } from '../types/todo';
import { GlassCard } from './GlassCard';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(todo.id, { text: editText.trim() });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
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

  const PriorityIcon = priorityIcons[todo.priority];

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <GlassCard className={`p-4 transition-all duration-300 hover:bg-white/15 ${
      todo.completed ? 'opacity-75' : ''
    }`}>
      <div className="flex items-center gap-4">
        <button
          onClick={() => onToggle(todo.id)}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            todo.completed
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-400 hover:border-green-400 hover:bg-green-50/20'
          }`}
        >
          {todo.completed && <Check size={14} />}
        </button>

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="flex gap-2">
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSave();
                  if (e.key === 'Escape') handleCancel();
                }}
                className="flex-1 px-3 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
                autoFocus
              />
              <button
                onClick={handleSave}
                className="px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <Save size={16} />
              </button>
              <button
                onClick={handleCancel}
                className="px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className={`font-medium ${
                  todo.completed ? 'line-through text-gray-500' : 'text-gray-800'
                }`}>
                  {todo.text}
                </span>
                <PriorityIcon size={16} className={priorityColors[todo.priority]} />
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="px-2 py-1 bg-white/10 rounded-full text-xs font-medium">
                  {todo.category}
                </span>
                <div className="flex items-center gap-1">
                  <Calendar size={12} />
                  {formatDate(todo.createdAt)}
                </div>
              </div>
            </div>
          )}
        </div>

        {!isEditing && (
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-white/10 rounded-lg transition-all duration-200"
            >
              <Edit3 size={16} />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-2 text-gray-600 hover:text-red-600 hover:bg-white/10 rounded-lg transition-all duration-200"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </div>
    </GlassCard>
  );
};
