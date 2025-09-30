import React, { useState, useEffect } from 'react';
import { useQuery } from 'react-query';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, User, Hash, Image } from 'lucide-react';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [activeTab, setActiveTab] = useState('all');

  const { data: searchResults, isLoading } = useQuery(
    ['search', query, activeTab],
    async () => {
      if (!query.trim()) return { users: [], posts: [], stories: [] };
      
      const response = await axios.get(`/api/users/search/${encodeURIComponent(query)}`);
      return {
        users: response.data,
        posts: [], // Would need separate API endpoint
        stories: [] // Would need separate API endpoint
      };
    },
    {
      enabled: !!query.trim()
    }
  );

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query.trim() });
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const filteredResults = () => {
    if (!searchResults) return [];
    
    switch (activeTab) {
      case 'users':
        return searchResults.users || [];
      case 'posts':
        return searchResults.posts || [];
      case 'stories':
        return searchResults.stories || [];
      default:
        return searchResults.users || [];
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Search Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Search</h1>
        
        {/* Search Form */}
        <form onSubmit={handleSearch} className="relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for people, posts, or stories..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </form>
      </div>

      {/* Search Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => handleTabChange('all')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'all'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              All
            </button>
            <button
              onClick={() => handleTabChange('users')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'users'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              People
            </button>
            <button
              onClick={() => handleTabChange('posts')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'posts'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Posts
            </button>
            <button
              onClick={() => handleTabChange('stories')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'stories'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Stories
            </button>
          </nav>
        </div>
      </div>

      {/* Search Results */}
      <div>
        {!query.trim() ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <SearchIcon className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Search SocialConnect</h3>
            <p className="text-gray-600">Find people, posts, and stories</p>
          </div>
        ) : isLoading ? (
          <div className="flex justify-center py-8">
            <LoadingSpinner size="large" />
          </div>
        ) : (
          <>
            {filteredResults().length > 0 ? (
              <div className="space-y-4">
                {activeTab === 'all' || activeTab === 'users' ? (
                  searchResults?.users?.map((user) => (
                    <div key={user._id} className="card">
                      <div className="card-body">
                        <div className="flex items-center space-x-4">
                          <img
                            src={user.profilePicture || '/api/placeholder/60/60'}
                            alt={user.firstName}
                            className="w-15 h-15 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {user.firstName} {user.lastName}
                            </h3>
                            <p className="text-gray-600">@{user.username}</p>
                            {user.bio && (
                              <p className="text-sm text-gray-500 mt-1">{user.bio}</p>
                            )}
                          </div>
                          <div className="flex items-center space-x-2">
                            <button className="btn btn-primary btn-sm">
                              <User className="w-4 h-4" />
                              Follow
                            </button>
                            <button className="btn btn-outline btn-sm">
                              Message
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : activeTab === 'posts' ? (
                  <div className="text-center py-12">
                    <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                      <Hash className="w-12 h-12 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No posts found</h3>
                    <p className="text-gray-600">Try searching for something else</p>
                  </div>
                ) : activeTab === 'stories' ? (
                  <div className="text-center py-12">
                    <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                      <Image className="w-12 h-12 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No stories found</h3>
                    <p className="text-gray-600">Try searching for something else</p>
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                  <SearchIcon className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-600">Try searching with different keywords</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Search;
