import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import PostCard from '../components/Posts/PostCard';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import { 
  UserPlus, 
  UserMinus, 
  MessageCircle, 
  Settings,
  Camera,
  MapPin,
  Calendar
} from 'lucide-react';

const Profile = () => {
  const { userId } = useParams();
  const { user: currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('posts');
  const [isFollowing, setIsFollowing] = useState(false);

  const { data: profileData, isLoading, error } = useQuery(
    ['profile', userId],
    async () => {
      const response = await axios.get(`/api/users/${userId}`);
      return response.data;
    }
  );

  const followMutation = useMutation(
    async () => {
      const response = await axios.post(`/api/users/${userId}/follow`);
      return response.data;
    },
    {
      onSuccess: (data) => {
        setIsFollowing(data.isFollowing);
      }
    }
  );

  if (isLoading) {
    return <LoadingSpinner size="large" />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Profile not found</h2>
          <p className="text-gray-600">The user you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const { user, posts } = profileData;
  const isOwnProfile = currentUser?.id === userId;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Profile Header */}
      <div className="card mb-6">
        {/* Cover Photo */}
        <div className="relative h-64 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-lg">
          {user.coverPhoto && (
            <img
              src={user.coverPhoto}
              alt="Cover"
              className="w-full h-full object-cover rounded-t-lg"
            />
          )}
          {isOwnProfile && (
            <button className="absolute top-4 right-4 p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70">
              <Camera className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Profile Info */}
        <div className="relative px-6 pb-6">
          {/* Profile Picture */}
          <div className="absolute -top-16 left-6">
            <img
              src={user.profilePicture || '/api/placeholder/120/120'}
              alt={user.firstName}
              className="w-32 h-32 rounded-full border-4 border-white object-cover"
            />
            {isOwnProfile && (
              <button className="absolute bottom-2 right-2 p-2 bg-blue-600 rounded-full text-white hover:bg-blue-700">
                <Camera className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Profile Details */}
          <div className="pt-16">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900">
                  {user.firstName} {user.lastName}
                </h1>
                <p className="text-gray-600">@{user.username}</p>
                {user.bio && (
                  <p className="mt-2 text-gray-700">{user.bio}</p>
                )}
                
                {/* Profile Stats */}
                <div className="flex items-center space-x-6 mt-4">
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">{posts?.length || 0}</div>
                    <div className="text-sm text-gray-600">Posts</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">{user.followers?.length || 0}</div>
                    <div className="text-sm text-gray-600">Followers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">{user.following?.length || 0}</div>
                    <div className="text-sm text-gray-600">Following</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3">
                {!isOwnProfile && (
                  <>
                    <button
                      onClick={() => followMutation.mutate()}
                      className={`btn ${isFollowing ? 'btn-secondary' : 'btn-primary'}`}
                    >
                      {isFollowing ? (
                        <>
                          <UserMinus className="w-4 h-4" />
                          Unfollow
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-4 h-4" />
                          Follow
                        </>
                      )}
                    </button>
                    <button className="btn btn-outline">
                      <MessageCircle className="w-4 h-4" />
                      Message
                    </button>
                  </>
                )}
                {isOwnProfile && (
                  <button className="btn btn-outline">
                    <Settings className="w-4 h-4" />
                    Edit Profile
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Tabs */}
      <div className="card mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('posts')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'posts'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Posts
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'about'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              About
            </button>
            <button
              onClick={() => setActiveTab('photos')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'photos'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Photos
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'posts' && (
            <div className="space-y-6">
              {posts?.length > 0 ? (
                posts.map((post) => (
                  <PostCard key={post._id} post={post} />
                ))
              ) : (
                <div className="text-center py-12">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
                  <p className="text-gray-600">
                    {isOwnProfile ? "You haven't shared anything yet." : "This user hasn't shared anything yet."}
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'about' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">About</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Joined</p>
                      <p className="text-sm text-gray-600">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  {user.bio && (
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-1">Bio</p>
                      <p className="text-sm text-gray-600">{user.bio}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'photos' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Photos</h3>
              <div className="grid grid-cols-3 gap-4">
                {posts?.filter(post => post.images?.length > 0).map((post) =>
                  post.images.map((image, index) => (
                    <img
                      key={`${post._id}-${index}`}
                      src={image.url}
                      alt="Post content"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
