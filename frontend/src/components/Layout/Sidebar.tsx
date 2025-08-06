import React from 'react';
import { 
  FileText, 
  Archive, 
  Plus, 
  Filter,
  Tag,
  BarChart3
} from 'lucide-react';
import { useNotes } from '../../contexts/NotesContext';

interface SidebarProps {
  onCreateNote: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onCreateNote }) => {
  const { 
    selectedCategory, 
    setSelectedCategory, 
    sortBy, 
    setSortBy, 
    sortOrder, 
    setSortOrder,
    notes 
  } = useNotes();

  const categories = [
    { id: 'all', name: 'All Notes', icon: FileText, count: notes.length },
    { id: 'personal', name: 'Personal', icon: Tag, count: notes.filter(n => n.category === 'personal').length },
    { id: 'work', name: 'Work', icon: Tag, count: notes.filter(n => n.category === 'work').length },
    { id: 'study', name: 'Study', icon: Tag, count: notes.filter(n => n.category === 'study').length },
    { id: 'ideas', name: 'Ideas', icon: Tag, count: notes.filter(n => n.category === 'ideas').length },
    { id: 'other', name: 'Other', icon: Tag, count: notes.filter(n => n.category === 'other').length },
  ];

  const sortOptions = [
    { id: 'createdAt', name: 'Created Date' },
    { id: 'updatedAt', name: 'Modified Date' },
    { id: 'title', name: 'Title' },
    { id: 'priority', name: 'Priority' },
  ];

  return (
    <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      {/* Create Note Button */}
      <div className="p-4">
        <button
          onClick={onCreateNote}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Note
        </button>
      </div>

      {/* Categories */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-4 pb-4">
          <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
            Categories
          </h3>
          <nav className="space-y-1">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <div className="flex items-center">
                  <category.icon className="w-4 h-4 mr-2" />
                  {category.name}
                </div>
                <span className="text-xs bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full">
                  {category.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Sort Options */}
        <div className="px-4 pb-4">
          <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2 flex items-center">
            <Filter className="w-3 h-3 mr-2" />
            Sort By
          </h3>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
          </select>
          <div className="flex mt-2 space-x-2">
            <button
              onClick={() => setSortOrder('desc')}
              className={`flex-1 text-xs py-1 px-2 rounded ${
                sortOrder === 'desc'
                  ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              Newest
            </button>
            <button
              onClick={() => setSortOrder('asc')}
              className={`flex-1 text-xs py-1 px-2 rounded ${
                sortOrder === 'asc'
                  ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              Oldest
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="px-4 pb-4">
          <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2 flex items-center">
            <BarChart3 className="w-3 h-3 mr-2" />
            Quick Stats
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Total Notes</span>
              <span className="font-medium text-gray-900 dark:text-white">{notes.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Pinned</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {notes.filter(n => n.isPinned).length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
