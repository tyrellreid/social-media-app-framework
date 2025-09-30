import React, { useState } from 'react';
import { useQuery } from 'react-query';
import axios from 'axios';
import { Plus, Eye } from 'lucide-react';
import StoryModal from './StoryModal';

const StoriesBar = () => {
  const [selectedStory, setSelectedStory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: stories, isLoading } = useQuery(
    'stories',
    async () => {
      const response = await axios.get('/api/stories/feed');
      return response.data;
    }
  );

  const handleStoryClick = (story) => {
    setSelectedStory(story);
    setIsModalOpen(true);
  };

  const handleCreateStory = () => {
    // This would open a story creation modal
    console.log('Create story clicked');
  };

  if (isLoading) {
    return (
      <div className="flex space-x-4 overflow-x-auto pb-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex-shrink-0 w-20 h-32 bg-gray-200 rounded-lg animate-pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="flex space-x-4 overflow-x-auto pb-2">
        {/* Create Story Button */}
        <div className="flex-shrink-0">
          <button
            onClick={handleCreateStory}
            className="w-20 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex flex-col items-center justify-center text-white hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
          >
            <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-2">
              <Plus className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium">Create Story</span>
          </button>
        </div>

        {/* Stories */}
        {stories?.map((storyGroup, index) => (
          <div key={index} className="flex-shrink-0">
            <button
              onClick={() => handleStoryClick(storyGroup)}
              className="w-20 h-32 rounded-lg overflow-hidden relative group"
            >
              <img
                src={storyGroup.stories[0]?.media?.url || '/api/placeholder/80/128'}
                alt={storyGroup.author?.firstName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              
              {/* Author Profile Picture */}
              <div className="absolute top-2 left-2">
                <img
                  src={storyGroup.author?.profilePicture || '/api/placeholder/32/32'}
                  alt={storyGroup.author?.firstName}
                  className="w-8 h-8 rounded-full border-2 border-white"
                />
              </div>

              {/* Author Name */}
              <div className="absolute bottom-2 left-2 right-2">
                <p className="text-white text-xs font-medium truncate">
                  {storyGroup.author?.firstName}
                </p>
              </div>

              {/* View Count */}
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-black bg-opacity-50 rounded-full px-2 py-1 flex items-center space-x-1">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white text-xs">{storyGroup.stories.length}</span>
                </div>
              </div>
            </button>
          </div>
        ))}
      </div>

      {/* Story Modal */}
      {isModalOpen && selectedStory && (
        <StoryModal
          storyGroup={selectedStory}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedStory(null);
          }}
        />
      )}
    </>
  );
};

export default StoriesBar;
