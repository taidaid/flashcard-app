import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import Navigation from './src/navigation';
import { initDatabase } from './src/utils/database';
import { seedDatabase } from './src/utils/seedData';

export default function App() {
  useEffect(() => {
    // Initialize database and seed data on app start
    const initializeApp = async () => {
      try {
        await initDatabase();
        await seedDatabase();
      } catch (error) {
        console.error('Failed to initialize database:', error);
      }
    };

    initializeApp();
  }, []);

  return (
    <>
      <Navigation />
      <StatusBar style="auto" />
    </>
  );
}
