import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';

import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';
import TipsScreen from './src/screens/TipsScreen';
import ArtistProfileScreen from './src/screens/ArtistProfileScreen';
import BookingScreen from './src/screens/BookingScreen';

const App = () => {
  // Navigation & User State
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [user, setUser] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState<'home' | 'saved' | 'tips'>('home');
  const [selectedDesignId, setSelectedDesignId] = useState<string | null>(null);
  const [selectedArtistId, setSelectedArtistId] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Callbacks
  const handleAuthLogin = () => {
    setIsLoggedIn(true);
  };

  const handleWelcomeContinue = (name: string) => {
    setUser(name);
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleSelectDesign = (id: string) => {
    setSelectedDesignId(id);
  };

  const handleBackFromDetail = () => {
    setSelectedDesignId(null);
  };

  const handleSelectArtist = (id: string) => {
    setSelectedArtistId(id);
  };

  const handleBackFromArtist = () => {
    setSelectedArtistId(null);
  };

  const handleStartBooking = () => {
    setIsBooking(true);
  };

  const handleCloseBooking = () => {
    setIsBooking(false);
    setSelectedArtistId(null);
    setSelectedDesignId(null);
    setCurrentTab('home');
  };


  // Step 2: Welcome Screen (name entry)
  if (!user) {
    return <WelcomeScreen onContinue={handleWelcomeContinue} />;
  }

  // Render active screen content
  const renderScreenContent = () => {
    if (isBooking && selectedArtistId !== null) {
      return (
        <BookingScreen
          artistId={selectedArtistId}
          onBack={() => setIsBooking(false)}
          onConfirmBooking={handleCloseBooking}
        />
      );
    }

    if (selectedArtistId !== null) {
      return (
        <ArtistProfileScreen
          artistId={selectedArtistId}
          onBack={handleBackFromArtist}
          onBookArtist={handleStartBooking}
          onDesignSelect={(id) => {
            setSelectedDesignId(id);
            setSelectedArtistId(null);
          }}
        />
      );
    }

    if (selectedDesignId !== null) {
      return (
        <DetailScreen
          designId={selectedDesignId}
          onBack={handleBackFromDetail}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onArtistPress={handleSelectArtist}
        />
      );
    }

    switch (currentTab) {
      case 'home':
        return (
          <HomeScreen
            userName={user}
            onSelectDesign={handleSelectDesign}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onNavigate={(screen) => setCurrentTab(screen as any)}
          />
        );
      case 'saved':
        return (
          <FavoritesScreen
            favorites={favorites}
            onSelectDesign={handleSelectDesign}
            onToggleFavorite={handleToggleFavorite}
            onNavigateHome={() => setCurrentTab('home')}
          />
        );
      case 'tips':
        return <TipsScreen />;
      default:
        return <HomeScreen userName={user} onSelectDesign={handleSelectDesign} favorites={favorites} onToggleFavorite={handleToggleFavorite} onNavigate={(screen) => setCurrentTab(screen as any)} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Active Screen Area */}
      <View style={styles.screenContainer}>
        {renderScreenContent()}
      </View>

      {/* Custom Bottom Tab Bar (Visible only when not viewing a detail page) */}
      {selectedDesignId === null && selectedArtistId === null && (
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={styles.tabItem}
            onPress={() => setCurrentTab('home')}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabIcon, currentTab === 'home' && styles.tabTextActive]}>
              🌿
            </Text>
            <Text style={[styles.tabLabel, currentTab === 'home' && styles.tabLabelActive]}>
              Discover
            </Text>
            {currentTab === 'home' && <View style={styles.indicator} />}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tabItem}
            onPress={() => setCurrentTab('saved')}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabIcon, currentTab === 'saved' && styles.tabTextActive]}>
              ❤️
            </Text>
            <Text style={[styles.tabLabel, currentTab === 'saved' && styles.tabLabelActive]}>
              Collection
            </Text>
            {currentTab === 'saved' && <View style={styles.indicator} />}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tabItem}
            onPress={() => setCurrentTab('tips')}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabIcon, currentTab === 'tips' && styles.tabTextActive]}>
              💡
            </Text>
            <Text style={[styles.tabLabel, currentTab === 'tips' && styles.tabLabelActive]}>
              Secrets
            </Text>
            {currentTab === 'tips' && <View style={styles.indicator} />}
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCF8F5',
  },
  screenContainer: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    height: Platform.OS === 'ios' ? 76 : 64,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0EAE8',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: Platform.OS === 'ios' ? 16 : 0,
    shadowColor: '#8C777A',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    position: 'relative',
  },
  tabIcon: {
    fontSize: 20,
    opacity: 0.5,
  },
  tabTextActive: {
    opacity: 1,
  },
  tabLabel: {
    fontSize: 10,
    color: '#8C777A',
    fontWeight: '600',
    marginTop: 4,
  },
  tabLabelActive: {
    color: '#4A0D1B',
    fontWeight: '800',
  },
  indicator: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? -8 : 4,
    width: 20,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#D4AF37', // Gold indicator bar
  },
});

export default App;