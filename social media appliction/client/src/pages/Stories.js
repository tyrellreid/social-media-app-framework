import React, { useState } from 'react';
import { useQuery } from 'react-query';
import axios from 'axios';
import { Plus, Eye, Heart, MessageCircle, Share } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const Stories = () => {
  const [selectedStory, setSelectedStory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: stories, isLoading } = useQuery(
    'stories',
    async () => {
      const response = await axios.get('/api/stories/feed');
      return response.data;
    }
  );

  const handleStoryClick = (storyGroup) => {
    setSelectedStory(storyGroup);
    setIsModalOpen(true);
  };

  const handleCreateStory = () => {
    // This would open a story creation modal
    console.log('Create story clicked');
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-gray-200 rounded-lg h-64 animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Stories</h1>
        <p className="text-gray-600">Share moments that disappear in 24 hours</p>
      </div>

      {/* Create Story Card */}
      <div className="mb-8">
        <button
          onClick={handleCreateStory}
          className="w-full h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex flex-col items-center justify-center text-white hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
        >
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4">
            <Plus className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-semibold">Create Story</h3>
          <p className="text-sm opacity-90">Share a photo or video</p>
        </button>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories?.map((storyGroup, index) => (
          <div
            key={index}
            onClick={() => handleStoryClick(storyGroup)}
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
          >
            {/* Story Preview */}
            <div className="relative h-48">
              <img
                src={storyGroup.stories[0]?.media?.url || '/api/placeholder/400/300'}
                alt={storyGroup.author?.firstName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              
              {/* Author Info */}
              <div className="absolute bottom-4 left-4 right-4">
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
                    <p className="text-white text-sm opacity-90">
                      {formatDistanceToNow(new Date(storyGroup.stories[0]?.createdAt), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Story Count */}
              <div className="absolute top-4 right-4 bg-black bg-opacity-50 rounded-full px-2 py-1">
                <span className="text-white text-sm font-medium">
                  {storyGroup.stories.length} {storyGroup.stories.length === 1 ? 'story' : 'stories'}
                </span>
              </div>
            </div>

            {/* Story Stats */}
            <div className="p-4">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{storyGroup.stories[0]?.views?.length || 0}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Heart className="w-4 h-4" />
                    <span>{storyGroup.stories[0]?.reactions?.length || 0}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-1 hover:bg-gray-100 rounded-full">
                    <MessageCircle className="w-4 h-4" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded-full">
                    <Share className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {stories?.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <Plus className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No stories yet</h3>
          <p className="text-gray-600 mb-4">Be the first to share a story!</p>
          <button
            onClick={handleCreateStory}
            className="btn btn-primary"
          >
            Create Your First Story
          </button>
        </div>
      )}

      {/* Story Modal */}
      {isModalOpen && selectedStory && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
          <div className="relative w-full max-w-md h-full max-h-[80vh] bg-black rounded-lg overflow-hidden">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70"
            >
              <Plus className="w-6 h-6 rotate-45" />
            </button>

            <div className="relative h-full">
              {selectedStory.stories[0]?.media?.type === 'image' ? (
                <img
                  src={selectedStory.stories[0].media.url}
                  alt="Story content"
                  className="w-full h-full object-cover"
                />
              ) : (
                <video
                  src={selectedStory.stories[0].media.url}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                />
              )}

              {/* Story Content */}
              {selectedStory.stories[0]?.content && (
                <div className="absolute bottom-20 left-4 right-4">
                  <p className="text-white text-lg font-medium bg-black bg-opacity-50 rounded-lg p-4">
                    {selectedStory.stories[0].content}
                  </p>
                </div>
              )}

              {/* Story Actions */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button className="p-3 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70">
                    <Heart className="w-6 h-6" />
                  </button>
                  <button className="p-3 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70">
                    <MessageCircle className="w-6 h-6" />
                  </button>
                  <button className="p-3 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70">
                    <Share className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stories;
