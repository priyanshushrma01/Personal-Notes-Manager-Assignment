export interface User {
  _id: string;
  email: string;
  name: string;
  avatar: string;
  provider: string;
  isActive: boolean;
  lastLogin: string;
  preferences: {
    theme: 'light' | 'dark';
    notificationsEnabled: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Note {
  _id: string;
  userId: string;
  title: string;
  content: string;
  category: 'personal' | 'work' | 'study' | 'ideas' | 'other';
  priority: 'low' | 'medium' | 'high';
  tags: string[];
  isArchived: boolean;
  isPinned: boolean;
  color: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateNoteData {
  title: string;
  content: string;
  category?: string;
  priority?: string;
  tags?: string[];
  color?: string;
}

export interface UpdateNoteData extends CreateNoteData {
  isPinned?: boolean;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  user?: User;
  note?: Note;
  notes?: Note[];
  pagination?: {
    current: number;
    pages: number;
    total: number;
  };
  stats?: any;
  categoryStats?: any[];
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string) => void;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

export interface NotesContextType {
  notes: Note[];
  loading: boolean;
  currentNote: Note | null;
  searchQuery: string;
  selectedCategory: string;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  pagination: {
    current: number;
    pages: number;
    total: number;
  };
  fetchNotes: () => Promise<void>;
  createNote: (noteData: CreateNoteData) => Promise<void>;
  updateNote: (id: string, noteData: UpdateNoteData) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  togglePin: (id: string) => Promise<void>;
  toggleArchive: (id: string) => Promise<void>;
  setCurrentNote: (note: Note | null) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  setSortBy: (sortBy: string) => void;
  setSortOrder: (order: 'asc' | 'desc') => void;
}
