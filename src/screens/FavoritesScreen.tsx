import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import { MEHNDI_DESIGNS, MehndiDesign } from '../data/mehndiData';

interface FavoritesScreenProps {
  favorites: string[];
  onSelectDesign: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onNavigateHome: () => void;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48 - 16) / 2;

const FavoritesScreen = ({
  favorites,
  onSelectDesign,
  onToggleFavorite,
  onNavigateHome
}: FavoritesScreenProps) => {
  const favoriteDesigns = MEHNDI_DESIGNS.filter((d) => favorites.includes(d.id));

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Collection 💖</Text>
        <Text style={styles.subtitle}>Your curated henna designs gallery</Text>
      </View>

      {favoriteDesigns.length > 0 ? (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.gridContainer}>
            {favoriteDesigns.map((design) => {
              return (
                <View key={design.id} style={styles.gridCol}>
                  <TouchableOpacity
                    style={styles.card}
                    activeOpacity={0.95}
                    onPress={() => onSelectDesign(design.id)}
                  >
                    <View style={styles.cardImageContainer}>
                      <Image source={design.image} style={styles.cardImage} resizeMode="cover" />
                      <TouchableOpacity
                        style={styles.removeButton}
                        onPress={() => onToggleFavorite(design.id)}
                        activeOpacity={0.7}
                      >
                        <Text style={styles.removeIcon}>✖️</Text>
                      </TouchableOpacity>
                    </View>
                    
                    <View style={styles.cardInfo}>
                      <Text style={styles.cardCategory}>{design.category.toUpperCase()}</Text>
                      <Text style={styles.cardTitle} numberOfLines={1}>{design.title}</Text>
                      <View style={styles.cardFooter}>
                        <Text style={styles.cardMeta}>⭐ {design.rating}</Text>
                        <Text style={styles.cardMeta}>⏱️ {design.timeToApply}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>💖</Text>
          <Text style={styles.emptyText}>Gallery is empty</Text>
          <Text style={styles.emptySubText}>
            Go ahead and bookmark designs from our latest collection to save them here for offline reference.
          </Text>
          <TouchableOpacity style={styles.browseButton} onPress={onNavigateHome} activeOpacity={0.8}>
            <Text style={styles.browseButtonText}>Explore Designs</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCF8F5',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 20 : 16,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderColor: '#F0EAE8',
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#2A1115',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  subtitle: {
    fontSize: 13,
    color: '#8C777A',
    fontWeight: '500',
    marginTop: 4,
  },
  scrollContent: {
    paddingVertical: 20,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  gridCol: {
    width: CARD_WIDTH,
    marginHorizontal: 8,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0EAE8',
    shadowColor: '#8C777A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardImageContainer: {
    height: 160,
    width: '100%',
    backgroundColor: '#EAE1DF',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  removeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeIcon: {
    fontSize: 10,
  },
  cardInfo: {
    padding: 12,
  },
  cardCategory: {
    fontSize: 9,
    fontWeight: '800',
    color: '#D4AF37',
    letterSpacing: 1,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2A1115',
    marginTop: 4,
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardMeta: {
    fontSize: 11,
    color: '#8C777A',
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingBottom: 80,
  },
  emptyIcon: {
    fontSize: 64,
    color: 'rgba(74, 13, 27, 0.15)',
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2A1115',
  },
  emptySubText: {
    fontSize: 13,
    color: '#8C777A',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
    marginBottom: 24,
  },
  browseButton: {
    backgroundColor: '#4A0D1B',
    borderWidth: 1.5,
    borderColor: '#D4AF37',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    shadowColor: '#4A0D1B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  browseButtonText: {
    color: '#D4AF37',
    fontWeight: '800',
    fontSize: 15,
  },
});

export default FavoritesScreen;
