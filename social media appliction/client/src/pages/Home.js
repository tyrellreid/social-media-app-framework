import React, { useState, useEffect } from 'react';
import { useQuery } from 'react-query';
import axios from 'axios';
import PostCard from '../components/Posts/PostCard';
import CreatePost from '../components/Posts/CreatePost';
import StoriesBar from '../components/Stories/StoriesBar';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const Home = () => {
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const { data: posts, isLoading, error, refetch } = useQuery(
    ['posts', page],
    async () => {
      const response = await axios.get(`/api/posts/feed?page=${page}&limit=10`);
      return response.data;
    },
    {
      keepPreviousData: true,
      onSuccess: (data) => {
        if (data.length < 10) {
          setHasMore(false);
        }
      }
    }
  );

  const loadMore = () => {
    if (hasMore && !isLoading) {
      setPage(prev => prev + 1);
    }
  };

  const handlePostCreated = () => {
    refetch();
  };

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h2>
          <p className="text-gray-600 mb-4">Unable to load posts. Please try again.</p>
          <button
            onClick={() => refetch()}
            className="btn btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Stories Bar */}
      <div className="mb-6">
        <StoriesBar />
      </div>

      {/* Create Post */}
      <div className="mb-6">
        <CreatePost onPostCreated={handlePostCreated} />
      </div>

      {/* Posts Feed */}
      <div className="space-y-6">
        {isLoading && page === 1 ? (
          <div className="flex justify-center py-8">
            <LoadingSpinner size="large" />
          </div>
        ) : (
          <>
            {posts?.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
            
            {hasMore && (
              <div className="flex justify-center py-4">
                <button
                  onClick={loadMore}
                  disabled={isLoading}
                  className="btn btn-outline"
                >
                  {isLoading ? (
                    <>
                      <div className="spinner mr-2"></div>
                      Loading...
                    </>
                  ) : (
                    'Load More Posts'
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {posts?.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
          <p className="text-gray-600 mb-4">Be the first to share something with your friends!</p>
        </div>
      )}
    </div>
  );
};

export default Home;
