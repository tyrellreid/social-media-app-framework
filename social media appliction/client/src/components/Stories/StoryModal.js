import React, { useState, useEffect } from 'react';
import { X, Heart, MessageCircle, Share, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMutation } from 'react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

const StoryModal = ({ storyGroup, onClose }) => {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const currentStory = storyGroup.stories[currentStoryIndex];

  const viewStoryMutation = useMutation(
    async (storyId) => {
      const response = await axios.post(`/api/stories/${storyId}/view`);
      return response.data;
    },
    {
      onError: (error) => {
        console.error('Error viewing story:', error);
      }
    }
  );

  const reactToStoryMutation = useMutation(
    async ({ storyId, type }) => {
      const response = await axios.post(`/api/stories/${storyId}/react`, { type });
      return response.data;
    },
    {
      onSuccess: () => {
        toast.success('Reaction added!');
      },
      onError: (error) => {
        toast.error('Failed to add reaction');
      }
    }
  );

  useEffect(() => {
    if (currentStory) {
      viewStoryMutation.mutate(currentStory._id);
    }
  }, [currentStory]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          nextStory();
          return 0;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, currentStoryIndex]);

  const nextStory = () => {
    if (currentStoryIndex < storyGroup.stories.length - 1) {
      setCurrentStoryIndex(prev => prev + 1);
      setProgress(0);
    } else {
      onClose();
    }
  };

  const prevStory = () => {
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(prev => prev - 1);
      setProgress(0);
    }
  };

  const handleReaction = (type) => {
    reactToStoryMutation.mutate({ storyId: currentStory._id, type });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${storyGroup.author.firstName}'s story`,
        text: currentStory.content || 'Check out this story!',
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  if (!currentStory) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
      <div className="relative w-full max-w-md h-full max-h-[80vh] bg-black rounded-lg overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gray-600 z-10">
          <div
            className="h-full bg-white transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Header */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <div className="flex items-center space-x-3">
            <img
              src={storyGroup.author?.profilePicture || '/api/placeholder/40/40'}
              alt={storyGroup.author?.firstName}
              className="w-10 h-10 rounded-full border-2 border-white"
            />
            <div>
              <h3 className="text-white font-semibold">
                {storyGroup.author?.firstName} {storyGroup.author?.lastName}
              </h3>
              <p className="text-gray-300 text-sm">
                {new Date(currentStory.createdAt).toLocaleTimeString()}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Story Content */}
        <div className="relative h-full">
          {currentStory.media?.type === 'image' ? (
            <img
              src={currentStory.media.url}
              alt="Story content"
              className="w-full h-full object-cover"
            />
          ) : (
            <video
              src={currentStory.media.url}
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
            />
          )}

          {/* Story Text */}
          {currentStory.content && (
            <div className="absolute bottom-20 left-4 right-4">
              <p className="text-white text-lg font-medium bg-black bg-opacity-50 rounded-lg p-4">
                {currentStory.content}
              </p>
            </div>
          )}

          {/* Navigation Arrows */}
          <button
            onClick={prevStory}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextStory}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => handleReaction('like')}
              className="p-3 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70"
            >
              <Heart className="w-6 h-6" />
            </button>
            <button
              onClick={() => handleReaction('love')}
              className="p-3 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70"
            >
              <MessageCircle className="w-6 h-6" />
            </button>
            <button
              onClick={handleShare}
              className="p-3 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70"
            >
              <Share className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Story Indicators */}
        <div className="absolute top-16 left-4 right-4 flex space-x-1 z-10">
          {storyGroup.stories.map((_, index) => (
            <div
              key={index}
              className={`h-1 flex-1 rounded-full ${
                index === currentStoryIndex ? 'bg-white' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoryModal;
