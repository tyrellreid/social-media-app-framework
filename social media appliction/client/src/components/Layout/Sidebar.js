import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Home, 
  User, 
  MessageCircle, 
  Camera, 
  Search,
  Users,
  Settings,
  Heart
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const navigationItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Stories', href: '/stories', icon: Camera },
    { name: 'Messages', href: '/messages', icon: MessageCircle },
    { name: 'Search', href: '/search', icon: Search },
    { name: 'Friends', href: '/friends', icon: Users },
    { name: 'Liked Posts', href: '/liked', icon: Heart },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="fixed left-0 top-16 h-screen w-64 bg-white border-r border-gray-200 overflow-y-auto z-40">
      <div className="p-4">
        {/* User Profile Card */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-4 mb-6 text-white">
          <div className="flex items-center space-x-3">
            <img
              src={user?.profilePicture || '/api/placeholder/48/48'}
              alt="Profile"
              className="w-12 h-12 rounded-full object-cover border-2 border-white"
            />
            <div>
              <h3 className="font-semibold text-sm">
                {user?.firstName} {user?.lastName}
              </h3>
              <p className="text-xs opacity-90">@{user?.username}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.href)
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Quick Stats */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-semibold text-gray-700 mb-3">Quick Stats</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Posts</span>
              <span className="font-medium">42</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Followers</span>
              <span className="font-medium">1.2K</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Following</span>
              <span className="font-medium">856</span>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="mt-6">
          <Link
            to="/settings"
            className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Settings className="w-5 h-5" />
            <span className="font-medium">Settings</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
