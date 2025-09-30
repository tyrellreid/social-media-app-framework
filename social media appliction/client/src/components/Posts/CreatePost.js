import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import toast from 'react-hot-toast';
import { 
  Image, 
  Video, 
  MapPin, 
  Tag, 
  Smile, 
  X,
  Send
} from 'lucide-react';

const CreatePost = ({ onPostCreated }) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [content, setContent] = useState('');
  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [location, setLocation] = useState('');
  const [tags, setTags] = useState('');
  const [privacy, setPrivacy] = useState('public');
  const [isExpanded, setIsExpanded] = useState(false);

  const createPostMutation = useMutation(
    async (postData) => {
      const response = await axios.post('/api/posts', postData);
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('posts');
        setContent('');
        setImages([]);
        setVideos([]);
        setLocation('');
        setTags('');
        setIsExpanded(false);
        onPostCreated?.();
        toast.success('Post created successfully!');
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Failed to create post');
      }
    }
  );

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length > 0) {
      setImages(prev => [...prev, ...imageFiles]);
    }
  };

  const handleVideoUpload = (e) => {
    const files = Array.from(e.target.files);
    const videoFiles = files.filter(file => file.type.startsWith('video/'));
    
    if (videoFiles.length > 0) {
      setVideos(prev => [...prev, ...videoFiles]);
    }
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const removeVideo = (index) => {
    setVideos(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!content.trim() && images.length === 0 && videos.length === 0) {
      toast.error('Please add some content to your post');
      return;
    }

    const postData = {
      content: content.trim(),
      images: images.map(file => ({
        url: URL.createObjectURL(file),
        name: file.name,
        size: file.size
      })),
      videos: videos.map(file => ({
        url: URL.createObjectURL(file),
        name: file.name,
        size: file.size
      })),
      location: location.trim(),
      tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      privacy
    };

    createPostMutation.mutate(postData);
  };

  return (
    <div className="card">
      <div className="card-body">
        <div className="flex items-start space-x-3">
          <img
            src={user?.profilePicture || '/api/placeholder/40/40'}
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1">
            <button
              onClick={() => setIsExpanded(true)}
              className="w-full text-left p-3 border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="What's on your mind?"
            >
              What's on your mind, {user?.firstName}?
            </button>
          </div>
        </div>

        {isExpanded && (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What's on your mind?"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows={4}
                autoFocus
              />
            </div>

            {/* Media Preview */}
            {(images.length > 0 || videos.length > 0) && (
              <div className="space-y-2">
                {images.map((image, index) => (
                  <div key={index} className="relative inline-block">
                    <img
                      src={URL.createObjectURL(image)}
                      alt={`Preview ${index + 1}`}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {videos.map((video, index) => (
                  <div key={index} className="relative inline-block">
                    <video
                      src={URL.createObjectURL(video)}
                      className="w-32 h-32 object-cover rounded-lg"
                      controls
                    />
                    <button
                      type="button"
                      onClick={() => removeVideo(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Additional Options */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Add location..."
                  className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <MapPin className="w-5 h-5 text-gray-400" />
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="Add tags (comma separated)..."
                  className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Tag className="w-5 h-5 text-gray-400" />
              </div>

              <div className="flex items-center space-x-2">
                <select
                  value={privacy}
                  onChange={(e) => setPrivacy(e.target.value)}
                  className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="public">Public</option>
                  <option value="friends">Friends</option>
                  <option value="private">Private</option>
                </select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-2 cursor-pointer text-gray-600 hover:text-blue-600">
                  <Image className="w-5 h-5" />
                  <span className="text-sm">Photo</span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                
                <label className="flex items-center space-x-2 cursor-pointer text-gray-600 hover:text-blue-600">
                  <Video className="w-5 h-5" />
                  <span className="text-sm">Video</span>
                  <input
                    type="file"
                    multiple
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="hidden"
                  />
                </label>
                
                <button type="button" className="flex items-center space-x-2 text-gray-600 hover:text-blue-600">
                  <Smile className="w-5 h-5" />
                  <span className="text-sm">Feeling</span>
                </button>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setIsExpanded(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createPostMutation.isLoading}
                  className="btn btn-primary flex items-center space-x-2"
                >
                  {createPostMutation.isLoading ? (
                    <>
                      <div className="spinner"></div>
                      <span>Posting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Post</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default CreatePost;
