const express = require('express');
const Note = require('../models/Note');
const { authenticateToken } = require('../middleware/auth');
const { validateNote } = require('../middleware/validation');
const { createNoteLimit } = require('../middleware/rateLimiter');
const router = express.Router();

// Get all notes for authenticated user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, category, search, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
    
    const query = { 
      userId: req.user._id,
      isArchived: false 
    };
    
    // Add category filter
    if (category && category !== 'all') {
      query.category = category;
    }
    
    // Add search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
    // Always prioritize pinned notes
    const finalSort = { isPinned: -1, ...sortOptions };

    const notes = await Note.find(query)
      .sort(finalSort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Note.countDocuments(query);

    res.json({
      success: true,
      notes,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get notes error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch notes'
    });
  }
});

// Get archived notes
router.get('/archived', authenticateToken, async (req, res) => {
  try {
    const notes = await Note.find({ 
      userId: req.user._id, 
      isArchived: true 
    }).sort({ updatedAt: -1 });

    res.json({
      success: true,
      notes
    });
  } catch (error) {
    console.error('Get archived notes error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch archived notes'
    });
  }
});

// Get single note
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    res.json({
      success: true,
      note
    });
  } catch (error) {
    console.error('Get note error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch note'
    });
  }
});

// Create new note
router.post('/', authenticateToken, createNoteLimit, validateNote, async (req, res) => {
  try {
    const { title, content, category, priority, tags, color } = req.body;

    const note = new Note({
      userId: req.user._id,
      title: title.trim(),
      content: content.trim(),
      category: category || 'personal',
      priority: priority || 'medium',
      tags: tags || [],
      color: color || '#ffffff'
    });

    await note.save();

    res.status(201).json({
      success: true,
      note,
      message: 'Note created successfully'
    });
  } catch (error) {
    console.error('Create note error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create note'
    });
  }
});

// Update note
router.put('/:id', authenticateToken, validateNote, async (req, res) => {
  try {
    const { title, content, category, priority, tags, color, isPinned } = req.body;

    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      {
        title: title.trim(),
        content: content.trim(),
        category: category || 'personal',
        priority: priority || 'medium',
        tags: tags || [],
        color: color || '#ffffff',
        isPinned: isPinned || false
      },
      { new: true }
    );

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    res.json({
      success: true,
      note,
      message: 'Note updated successfully'
    });
  } catch (error) {
    console.error('Update note error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update note'
    });
  }
});

// Toggle pin status
router.patch('/:id/pin', authenticateToken, async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    note.isPinned = !note.isPinned;
    await note.save();

    res.json({
      success: true,
      note,
      message: `Note ${note.isPinned ? 'pinned' : 'unpinned'} successfully`
    });
  } catch (error) {
    console.error('Toggle pin error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to toggle pin status'
    });
  }
});

// Archive/Unarchive note
router.patch('/:id/archive', authenticateToken, async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    note.isArchived = !note.isArchived;
    if (note.isArchived) {
      note.isPinned = false; // Unpin when archiving
    }
    await note.save();

    res.json({
      success: true,
      note,
      message: `Note ${note.isArchived ? 'archived' : 'unarchived'} successfully`
    });
  } catch (error) {
    console.error('Toggle archive error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to toggle archive status'
    });
  }
});

// Delete note
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    res.json({
      success: true,
      message: 'Note deleted successfully'
    });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete note'
    });
  }
});

// Get notes statistics
router.get('/stats/overview', authenticateToken, async (req, res) => {
  try {
    const stats = await Note.aggregate([
      { $match: { userId: req.user._id } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          archived: { $sum: { $cond: ['$isArchived', 1, 0] } },
          pinned: { $sum: { $cond: ['$isPinned', 1, 0] } },
          byCategory: {
            $push: '$category'
          },
          byPriority: {
            $push: '$priority'
          }
        }
      }
    ]);

    const categoryStats = await Note.aggregate([
      { $match: { userId: req.user._id, isArchived: false } },
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    res.json({
      success: true,
      stats: stats[0] || { total: 0, archived: 0, pinned: 0 },
      categoryStats
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics'
    });
  }
});

module.exports = router;
