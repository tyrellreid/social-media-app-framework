const express = require('express');
const { body, validationResult } = require('express-validator');
const Story = require('../models/Story');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Create a new story
router.post('/', auth, [
  body('media.type').isIn(['image', 'video']).withMessage('Media type must be image or video'),
  body('media.url').notEmpty().withMessage('Media URL is required'),
  body('content').optional().isLength({ max: 1000 }).withMessage('Content must be less than 1000 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { content, media, privacy, location } = req.body;

    const story = new Story({
      author: req.userId,
      content: content || '',
      media,
      privacy: privacy || 'friends',
      location: location || ''
    });

    await story.save();
    await story.populate('author', 'username firstName lastName profilePicture');

    res.status(201).json({
      message: 'Story created successfully',
      story
    });
  } catch (error) {
    console.error('Create story error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get stories for feed
router.get('/feed', auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId);
    const followingIds = currentUser.following.map(id => id.toString());
    followingIds.push(req.userId.toString());

    const stories = await Story.find({
      $or: [
        { author: { $in: followingIds }, privacy: { $in: ['friends', 'public'] } },
        { privacy: 'public' }
      ]
    })
    .populate('author', 'username firstName lastName profilePicture')
    .sort({ createdAt: -1 });

    // Group stories by author
    const groupedStories = stories.reduce((acc, story) => {
      const authorId = story.author._id.toString();
      if (!acc[authorId]) {
        acc[authorId] = {
          author: story.author,
          stories: []
        };
      }
      acc[authorId].stories.push(story);
      return acc;
    }, {});

    res.json(Object.values(groupedStories));
  } catch (error) {
    console.error('Get stories feed error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's stories
router.get('/user/:userId', auth, async (req, res) => {
  try {
    const stories = await Story.find({ author: req.params.userId })
      .populate('author', 'username firstName lastName profilePicture')
      .sort({ createdAt: -1 });

    res.json(stories);
  } catch (error) {
    console.error('Get user stories error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// View a story
router.post('/:storyId/view', auth, async (req, res) => {
  try {
    const story = await Story.findById(req.params.storyId);
    if (!story) {
      return res.status(404).json({ message: 'Story not found' });
    }

    // Check if user has already viewed this story
    const existingView = story.views.find(view => 
      view.user.toString() === req.userId.toString()
    );

    if (!existingView) {
      story.views.push({ user: req.userId });
      await story.save();
    }

    res.json({ message: 'Story viewed successfully' });
  } catch (error) {
    console.error('View story error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// React to a story
router.post('/:storyId/react', auth, [
  body('type').isIn(['like', 'love', 'laugh', 'wow', 'sad', 'angry']).withMessage('Invalid reaction type')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const story = await Story.findById(req.params.storyId);
    if (!story) {
      return res.status(404).json({ message: 'Story not found' });
    }

    const existingReaction = story.reactions.find(reaction => 
      reaction.user.toString() === req.userId.toString()
    );

    if (existingReaction) {
      // Update existing reaction
      existingReaction.type = req.body.type;
    } else {
      // Add new reaction
      story.reactions.push({
        user: req.userId,
        type: req.body.type
      });
    }

    await story.save();

    res.json({
      message: 'Reaction added successfully',
      reactionsCount: story.reactions.length
    });
  } catch (error) {
    console.error('React to story error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete story
router.delete('/:storyId', auth, async (req, res) => {
  try {
    const story = await Story.findById(req.params.storyId);
    if (!story) {
      return res.status(404).json({ message: 'Story not found' });
    }

    if (story.author.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this story' });
    }

    await Story.findByIdAndDelete(req.params.storyId);

    res.json({ message: 'Story deleted successfully' });
  } catch (error) {
    console.error('Delete story error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get story viewers
router.get('/:storyId/viewers', auth, async (req, res) => {
  try {
    const story = await Story.findById(req.params.storyId)
      .populate('views.user', 'username firstName lastName profilePicture')
      .select('views');

    if (!story) {
      return res.status(404).json({ message: 'Story not found' });
    }

    if (story.author.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Not authorized to view this information' });
    }

    res.json(story.views);
  } catch (error) {
    console.error('Get story viewers error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
