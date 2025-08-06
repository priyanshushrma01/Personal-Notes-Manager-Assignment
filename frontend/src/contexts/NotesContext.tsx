import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Note, CreateNoteData, UpdateNoteData, NotesContextType } from '../types';
import { notesAPI } from '../services/api';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (context === undefined) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
};

interface NotesProviderProps {
  children: ReactNode;
}

export const NotesProvider: React.FC<NotesProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [pagination, setPagination] = useState({
    current: 1,
    pages: 1,
    total: 0,
  });

  useEffect(() => {
    if (user) {
      fetchNotes();
    }
  }, [user, searchQuery, selectedCategory, sortBy, sortOrder]);

  const fetchNotes = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const response = await notesAPI.getNotes({
        search: searchQuery,
        category: selectedCategory,
        sortBy,
        sortOrder,
        limit: 20,
      });

      if (response.data.success) {
        setNotes(response.data.notes || []);
        setPagination(response.data.pagination || { current: 1, pages: 1, total: 0 });
      }
    } catch (error) {
      console.error('Fetch notes error:', error);
      toast.error('Failed to fetch notes');
    } finally {
      setLoading(false);
    }
  };

  const createNote = async (noteData: CreateNoteData) => {
    try {
      const response = await notesAPI.createNote(noteData);
      if (response.data.success && response.data.note) {
        setNotes(prev => [response.data.note!, ...prev]);
        toast.success('Note created successfully! 📝');
      }
    } catch (error: any) {
      console.error('Create note error:', error);
      toast.error(error.response?.data?.message || 'Failed to create note');
    }
  };

  const updateNote = async (id: string, noteData: UpdateNoteData) => {
    try {
      const response = await notesAPI.updateNote(id, noteData);
      if (response.data.success && response.data.note) {
        setNotes(prev => prev.map(note => 
          note._id === id ? response.data.note! : note
        ));
        if (currentNote?._id === id) {
          setCurrentNote(response.data.note);
        }
        toast.success('Note updated successfully! ✏️');
      }
    } catch (error: any) {
      console.error('Update note error:', error);
      toast.error(error.response?.data?.message || 'Failed to update note');
    }
  };

  const deleteNote = async (id: string) => {
    try {
      const response = await notesAPI.deleteNote(id);
      if (response.data.success) {
        setNotes(prev => prev.filter(note => note._id !== id));
        if (currentNote?._id === id) {
          setCurrentNote(null);
        }
        toast.success('Note deleted successfully! 🗑️');
      }
    } catch (error: any) {
      console.error('Delete note error:', error);
      toast.error(error.response?.data?.message || 'Failed to delete note');
    }
  };

  const togglePin = async (id: string) => {
    try {
      const response = await notesAPI.togglePin(id);
      if (response.data.success && response.data.note) {
        setNotes(prev => prev.map(note => 
          note._id === id ? response.data.note! : note
        ));
        const action = response.data.note.isPinned ? 'pinned' : 'unpinned';
        toast.success(`Note ${action}! 📌`);
      }
    } catch (error: any) {
      console.error('Toggle pin error:', error);
      toast.error(error.response?.data?.message || 'Failed to update note');
    }
  };

  const toggleArchive = async (id: string) => {
    try {
      const response = await notesAPI.toggleArchive(id);
      if (response.data.success && response.data.note) {
        setNotes(prev => prev.filter(note => note._id !== id));
        const action = response.data.note.isArchived ? 'archived' : 'unarchived';
        toast.success(`Note ${action}! 📦`);
      }
    } catch (error: any) {
      console.error('Toggle archive error:', error);
      toast.error(error.response?.data?.message || 'Failed to update note');
    }
  };

  const value: NotesContextType = {
    notes,
    loading,
    currentNote,
    searchQuery,
    selectedCategory,
    sortBy,
    sortOrder,
    pagination,
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    toggleArchive,
    setCurrentNote,
    setSearchQuery,
    setSelectedCategory,
    setSortBy,
    setSortOrder,
  };

  return (
    <NotesContext.Provider value={value}>
      {children}
    </NotesContext.Provider>
  );
};
