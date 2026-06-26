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
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { ARTISTS, MEHNDI_DESIGNS, MehndiDesign } from '../data/mehndiData';

interface ArtistProfileScreenProps {
  artistId: string;
  onBack: () => void;
  onBookArtist: () => void;
  onDesignSelect: (id: string) => void;
}

const { width, height } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48 - 16) / 2;

const ArtistProfileScreen = ({
  artistId,
  onBack,
  onBookArtist,
  onDesignSelect
}: ArtistProfileScreenProps) => {
  const artist = ARTISTS.find(a => a.id === artistId);
  const artistDesigns = MEHNDI_DESIGNS.filter(d => d.artistId === artistId);

  if (!artist) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Artist not found.</Text>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderDesignCard = (item: MehndiDesign) => {
    return (
      <TouchableOpacity key={item.id} style={styles.card} activeOpacity={0.95} onPress={() => onDesignSelect(item.id)}>
        <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
        <View style={styles.cardInfo}>
          <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.cardMeta}>⭐ {item.rating} | ⏱️ {item.timeToApply}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header Cover */}
        <View style={styles.heroContainer}>
          <Image source={artist.image} style={styles.heroImage} resizeMode="cover" blurRadius={8} />
          <View style={styles.imageOverlay} />
          
          <SafeAreaView style={styles.headerActions}>
            <TouchableOpacity style={styles.iconCircle} onPress={onBack} activeOpacity={0.7}>
              <Text style={styles.iconText}>◀</Text>
            </TouchableOpacity>
          </SafeAreaView>

          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <Image source={artist.image} style={styles.profileAvatar} resizeMode="cover" />
            </View>
            <Text style={styles.artistName}>{artist.name}</Text>
            <Text style={styles.artistLocation}>📍 {artist.location}</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.contentCard}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>⭐ {artist.rating}</Text>
              <Text style={styles.statLabel}>{artist.reviewsCount} Reviews</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>💵 {artist.priceRange}</Text>
              <Text style={styles.statLabel}>Est. Pricing</Text>
            </View>
          </View>

          <Text style={styles.sectionHeading}>About the Artist</Text>
          <Text style={styles.bioText}>{artist.bio}</Text>

          <View style={styles.divider} />

          <Text style={styles.sectionHeading}>Portfolio ({artistDesigns.length})</Text>
          
          <View style={styles.gridContainer}>
            {artistDesigns.map(design => (
              <View key={design.id} style={styles.gridCol}>
                {renderDesignCard(design)}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.bookButton} onPress={onBookArtist} activeOpacity={0.8}>
          <Text style={styles.bookButtonText}>📅 Book {artist.name}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCF8F5',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FCF8F5',
  },
  errorText: {
    fontSize: 16,
    color: '#8C777A',
    fontWeight: '600',
    marginBottom: 16,
  },
  backButton: {
    backgroundColor: '#4A0D1B',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#D4AF37',
    fontWeight: '700',
  },
  heroContainer: {
    width: width,
    height: height * 0.35,
    position: 'relative',
    backgroundColor: '#000000',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    opacity: 0.7,
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(74, 13, 27, 0.4)',
  },
  headerActions: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 10 : 30,
    left: 20,
    zIndex: 10,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: '700',
  },
  profileHeader: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  avatarContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFF',
    padding: 3,
    marginBottom: 12,
  },
  profileAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 45,
  },
  artistName: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  artistLocation: {
    fontSize: 13,
    color: '#EAE1DF',
    fontWeight: '600',
    marginTop: 4,
  },
  contentCard: {
    backgroundColor: '#FCF8F5',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -20,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0EAE8',
    shadowColor: '#8C777A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 24,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#EAE1DF',
    marginHorizontal: 10,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2A1115',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#8C777A',
    fontWeight: '600',
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2A1115',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    marginBottom: 12,
  },
  bioText: {
    fontSize: 14,
    color: '#4A3B3D',
    lineHeight: 22,
  },
  divider: {
    height: 1,
    backgroundColor: '#EAE1DF',
    marginVertical: 24,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  gridCol: {
    width: COLUMN_WIDTH,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0EAE8',
  },
  cardImage: {
    width: '100%',
    height: 120,
  },
  cardInfo: {
    padding: 10,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2A1115',
    marginBottom: 4,
  },
  cardMeta: {
    fontSize: 10,
    color: '#8C777A',
    fontWeight: '500',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0EAE8',
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  bookButton: {
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#4A0D1B',
    borderWidth: 1.5,
    borderColor: '#D4AF37',
    alignItems: 'center',
  },
  bookButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#D4AF37',
  },
});

export default ArtistProfileScreen;
