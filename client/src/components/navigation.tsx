import { useState } from "react";
import { Gamepad, Menu, X, LogIn, LogOut, User } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();
  const queryClient = useQueryClient();

  // Fetch user authentication status
  const { data: authData } = useQuery({
    queryKey: ['/api/user'],
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: () => apiRequest('/api/logout', 'POST'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/user'] });
    },
  });

  const handleSupportClick = () => {
    // TODO: Implement actual redirect to FxG Support Server
    window.open("#", "_blank");
  };

  const handleLogin = () => {
    window.location.href = '/auth/discord';
  };

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const closeMenu = () => setIsMenuOpen(false);

  const isActive = (path: string) => location === path;

  const user = authData?.user;
  const isAuthenticated = authData?.authenticated;

  return (
    <nav className="fixed w-full z-50 bg-hypixel-darker/95 backdrop-blur-md border-b border-hypixel-green/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center space-x-2" onClick={closeMenu}>
            <Gamepad className="text-hypixel-green text-2xl" />
            <span className="text-xl font-bold text-white">FxG</span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link 
              href="/"
              className={`transition-colors duration-200 font-medium ${
                isActive('/') 
                  ? 'text-hypixel-green' 
                  : 'text-gray-300 hover:text-hypixel-green'
              }`}
            >
              Home
            </Link>
            <Link 
              href="/staff"
              className={`transition-colors duration-200 font-medium ${
                isActive('/staff') 
                  ? 'text-hypixel-green' 
                  : 'text-gray-300 hover:text-hypixel-green'
              }`}
            >
              Staff
            </Link>
            <Link 
              href="/updates"
              className={`transition-colors duration-200 font-medium ${
                isActive('/updates') 
                  ? 'text-hypixel-green' 
                  : 'text-gray-300 hover:text-hypixel-green'
              }`}
            >
              Updates
            </Link>
            <Link 
              href="/contact"
              className={`transition-colors duration-200 font-medium ${
                isActive('/contact') 
                  ? 'text-hypixel-green' 
                  : 'text-gray-300 hover:text-hypixel-green'
              }`}
            >
              Contact
            </Link>
            <button 
              onClick={handleSupportClick}
              className="text-hypixel-orange hover:text-hypixel-orange-light transition-colors duration-200 font-medium"
            >
              Support
            </button>
            
            {/* Authentication Buttons */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  {user?.avatar ? (
                    <img 
                      src={user.avatar} 
                      alt={user.username}
                      className="w-8 h-8 rounded-full"
                    />
                  ) : (
                    <User className="w-6 h-6 text-hypixel-green" />
                  )}
                  <span className="text-white font-medium">{user?.username}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  disabled={logoutMutation.isPending}
                  className="flex items-center space-x-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg transition-colors duration-200 font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{logoutMutation.isPending ? 'Logging out...' : 'Logout'}</span>
                </button>
              </div>
            ) : (
              <button 
                onClick={handleLogin}
                className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 font-medium"
              >
                <LogIn className="w-4 h-4" />
                <span>Login with Discord</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              className="text-gray-300 hover:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="text-xl" /> : <Menu className="text-xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-hypixel-gray border-t border-hypixel-green/20">
          <div className="px-4 py-2 space-y-1">
            <Link 
              href="/"
              onClick={closeMenu}
              className={`block w-full text-left py-2 transition-colors ${
                isActive('/') 
                  ? 'text-hypixel-green' 
                  : 'text-gray-300 hover:text-hypixel-green'
              }`}
            >
              Home
            </Link>
            <Link 
              href="/staff"
              onClick={closeMenu}
              className={`block w-full text-left py-2 transition-colors ${
                isActive('/staff') 
                  ? 'text-hypixel-green' 
                  : 'text-gray-300 hover:text-hypixel-green'
              }`}
            >
              Staff
            </Link>
            <Link 
              href="/updates"
              onClick={closeMenu}
              className={`block w-full text-left py-2 transition-colors ${
                isActive('/updates') 
                  ? 'text-hypixel-green' 
                  : 'text-gray-300 hover:text-hypixel-green'
              }`}
            >
              Updates
            </Link>
            <Link 
              href="/contact"
              onClick={closeMenu}
              className={`block w-full text-left py-2 transition-colors ${
                isActive('/contact') 
                  ? 'text-hypixel-green' 
                  : 'text-gray-300 hover:text-hypixel-green'
              }`}
            >
              Contact
            </Link>
            <button 
              onClick={() => {
                handleSupportClick();
                closeMenu();
              }}
              className="block w-full text-left py-2 text-hypixel-orange hover:text-hypixel-orange-light transition-colors"
            >
              Support
            </button>
            
            {/* Mobile Authentication */}
            <div className="border-t border-hypixel-green/20 pt-2 mt-2">
              {isAuthenticated ? (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 py-2">
                    {user?.avatar ? (
                      <img 
                        src={user.avatar} 
                        alt={user.username}
                        className="w-6 h-6 rounded-full"
                      />
                    ) : (
                      <User className="w-5 h-5 text-hypixel-green" />
                    )}
                    <span className="text-white font-medium">{user?.username}</span>
                  </div>
                  <button 
                    onClick={() => {
                      handleLogout();
                      closeMenu();
                    }}
                    disabled={logoutMutation.isPending}
                    className="flex items-center space-x-2 w-full bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{logoutMutation.isPending ? 'Logging out...' : 'Logout'}</span>
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => {
                    handleLogin();
                    closeMenu();
                  }}
                  className="flex items-center space-x-2 w-full bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login with Discord</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
