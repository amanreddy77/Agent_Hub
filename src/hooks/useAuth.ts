import { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { User } from '@/types';
import toast from 'react-hot-toast';

// Mock authentication - accepts any credentials for now
export const useAuth = () => {
  const { user, setUser, setAuthLoading, logout } = useStore();

  useEffect(() => {
    // Simulate checking for existing session
    setAuthLoading(false);
  }, [setAuthLoading]);

  const loginWithEmail = async (email: string, password: string) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));

      // Create mock user
      const mockUser: User = {
        uid: 'mock-' + Date.now(),
        email: email,
        displayName: email.split('@')[0], // Use email prefix as name
        photoURL: null,
        emailVerified: true,
      };

      setUser(mockUser);
      toast.success('Successfully logged in!');
      return { success: true, user: mockUser };
    } catch (error: any) {
      toast.error('An error occurred. Please try again.');
      return { success: false, error: error.message };
    }
  };

  const signupWithEmail = async (email: string, password: string, displayName: string) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));

      // Create mock user
      const mockUser: User = {
        uid: 'mock-' + Date.now(),
        email: email,
        displayName: displayName || email.split('@')[0],
        photoURL: null,
        emailVerified: true,
      };

      setUser(mockUser);
      toast.success('Account created successfully!');
      return { success: true, user: mockUser };
    } catch (error: any) {
      toast.error('An error occurred. Please try again.');
      return { success: false, error: error.message };
    }
  };

  const loginWithGoogle = async () => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));

      // Create mock Google user
      const mockUser: User = {
        uid: 'google-mock-' + Date.now(),
        email: 'user@gmail.com',
        displayName: 'Google User',
        photoURL: 'https://lh3.googleusercontent.com/a/default-user',
        emailVerified: true,
      };

      setUser(mockUser);
      toast.success(`Welcome, ${mockUser.displayName}!`);
      return { success: true, user: mockUser };
    } catch (error: any) {
      toast.error('An error occurred. Please try again.');
      return { success: false, error: error.message };
    }
  };

  const logoutUser = async () => {
    try {
      logout();
      toast.success('Successfully logged out!');
      return { success: true };
    } catch (error: any) {
      toast.error('Failed to log out');
      return { success: false, error: error.message };
    }
  };

  return {
    user,
    loginWithEmail,
    signupWithEmail,
    loginWithGoogle,
    logout: logoutUser,
  };
};
