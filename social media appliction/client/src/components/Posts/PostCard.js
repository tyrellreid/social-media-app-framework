import React, { useState } from 'react';
import { useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from 'date-fns';
import { 
  Heart, 
  MessageCircle, 
  Share, 
  MoreHorizontal,
  ThumbsUp,
  Smile,
  MapPin,
  Tag
} from 'lucide-react';

const PostCard = ({ post }) => {
  const queryClient = useQueryClient();
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);

  const likeMutation = useMutation(
    async () => {
      const response = await axios.post(`/api/posts/${post._id}/like`);
      return response.data;
    },
    {
      onSuccess: (data) => {
        setIsLiked(data.isLiked);
        setLikesCount(data.likesCount);
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Failed to like post');
      }
    }
  );

  const commentMutation = useMutation(
    async (commentData) => {
      const response = await axios.post(`/api/posts/${post._id}/comment`, commentData);
      return response.data;
    },
    {
      onSuccess: () => {
        setNewComment('');
        queryClient.invalidateQueries('posts');
        toast.success('Comment added successfully!');
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Failed to add comment');
      }
    }
  );

  const handleLike = () => {
    likeMutation.mutate();
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      commentMutation.mutate({ content: newComment.trim() });
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Check out this post',
        text: post.content,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  return (
    <div className="card">
      {/* Post Header */}
      <div className="card-header">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src={post.author?.profilePicture || '/api/placeholder/40/40'}
              alt={post.author?.firstName}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-gray-900">
                {post.author?.firstName} {post.author?.lastName}
              </h3>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
                {post.privacy && (
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                    {post.privacy}
                  </span>
                )}
              </div>
            </div>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <MoreHorizontal className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Post Content */}
      <div className="card-body">
        {post.content && (
          <p className="text-gray-900 mb-4 whitespace-pre-wrap">{post.content}</p>
        )}

        {/* Post Images */}
        {post.images && post.images.length > 0 && (
          <div className="mb-4">
            {post.images.length === 1 ? (
              <img
                src={post.images[0].url}
                alt="Post content"
                className="w-full max-h-96 object-cover rounded-lg"
              />
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {post.images.slice(0, 4).map((image, index) => (
                  <img
                    key={index}
                    src={image.url}
                    alt={`Post content ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                ))}
                {post.images.length > 4 && (
                  <div className="relative">
                    <img
                      src={post.images[4].url}
                      alt="Post content 5"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
                      <span className="text-white font-semibold text-lg">
                        +{post.images.length - 4}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Post Videos */}
        {post.videos && post.videos.length > 0 && (
          <div className="mb-4">
            {post.videos.map((video, index) => (
              <video
                key={index}
                src={video.url}
                controls
                className="w-full max-h-96 rounded-lg"
              />
            ))}
          </div>
        )}

        {/* Post Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800"
              >
                <Tag className="w-3 h-3 mr-1" />
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Post Location */}
        {post.location && (
          <div className="flex items-center text-sm text-gray-600 mb-4">
            <MapPin className="w-4 h-4 mr-1" />
            {post.location}
          </div>
        )}
      </div>

      {/* Post Actions */}
      <div className="card-footer">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                isLiked 
                  ? 'text-red-600 bg-red-50' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
              <span className="text-sm font-medium">{likesCount}</span>
            </button>

            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-medium">{post.comments?.length || 0}</span>
            </button>

            <button
              onClick={handleShare}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <Share className="w-5 h-5" />
              <span className="text-sm font-medium">Share</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button className="p-2 rounded-lg text-gray-600 hover:bg-gray-100">
              <ThumbsUp className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg text-gray-600 hover:bg-gray-100">
              <Smile className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            {/* Existing Comments */}
            {post.comments && post.comments.length > 0 && (
              <div className="space-y-3 mb-4">
                {post.comments.map((comment, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <img
                      src={comment.author?.profilePicture || '/api/placeholder/32/32'}
                      alt={comment.author?.firstName}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="bg-gray-100 rounded-lg px-3 py-2">
                        <h4 className="font-semibold text-sm text-gray-900">
                          {comment.author?.firstName} {comment.author?.lastName}
                        </h4>
                        <p className="text-gray-700 text-sm">{comment.content}</p>
                      </div>
                      <div className="flex items-center space-x-4 mt-1">
                        <button className="text-xs text-gray-500 hover:text-gray-700">
                          Like
                        </button>
                        <button className="text-xs text-gray-500 hover:text-gray-700">
                          Reply
                        </button>
                        <span className="text-xs text-gray-500">
                          {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Add Comment */}
            <form onSubmit={handleComment} className="flex items-center space-x-3">
              <img
                src="/api/placeholder/32/32"
                alt="Your profile"
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                disabled={commentMutation.isLoading || !newComment.trim()}
                className="btn btn-primary btn-sm"
              >
                {commentMutation.isLoading ? (
                  <div className="spinner"></div>
                ) : (
                  'Post'
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostCard;
