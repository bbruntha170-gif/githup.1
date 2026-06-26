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
  Share,
} from 'react-native';
import { MEHNDI_DESIGNS, ARTISTS } from '../data/mehndiData';

interface DetailScreenProps {
  designId: string;
  onBack: () => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onArtistPress: (artistId: string) => void;
}

const { width, height } = Dimensions.get('window');

const DetailScreen = ({
  designId,
  onBack,
  favorites,
  onToggleFavorite,
  onArtistPress
}: DetailScreenProps) => {
  const design = MEHNDI_DESIGNS.find((d) => d.id === designId);
  const isFav = favorites.includes(designId);
  const artist = design ? ARTISTS.find(a => a.id === design.artistId) : null;

  const onShare = async () => {
    if (!design) return;
    try {
      await Share.share({
        message: `Check out this amazing ${design.title} design by ${artist?.name}!\n\n${design.description}\n\nDifficulty: ${design.difficulty} | Time: ${design.timeToApply}`,
      });
    } catch (error: any) {
      console.error('Error sharing:', error.message);
    }
  };

  if (!design) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Design not found.</Text>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Full Width Hero Image */}
        <View style={styles.heroContainer}>
          <Image source={design.image} style={styles.heroImage} resizeMode="cover" />
          
          {/* Custom Dark Top Gradient Overlay for Header visibility */}
          <View style={styles.imageOverlay} />
          
          {/* Header Action Buttons (Absolute Position) */}
          <SafeAreaView style={styles.headerActions}>
            <TouchableOpacity style={styles.iconCircle} onPress={onBack} activeOpacity={0.7}>
              <Text style={styles.iconText}>◀</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.iconCircle} 
              onPress={() => onToggleFavorite(design.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.iconText}>{isFav ? '❤️' : '🤍'}</Text>
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        {/* Content Card */}
        <View style={styles.contentCard}>
          {/* Category and Title */}
          <Text style={styles.categoryLabel}>{design.category.toUpperCase()}</Text>
          <Text style={styles.designTitle}>{design.title}</Text>
          <TouchableOpacity onPress={() => onArtistPress(design.artistId)} activeOpacity={0.7}>
            <Text style={styles.artistName}>Art by <Text style={styles.artistNameLink}>{artist?.name}</Text></Text>
          </TouchableOpacity>

          {/* Quick Specifications */}
          <View style={styles.specsContainer}>
            <View style={styles.specItem}>
              <Text style={styles.specEmoji}>⭐</Text>
              <View>
                <Text style={styles.specValue}>{design.rating}</Text>
                <Text style={styles.specLabel}>Rating</Text>
              </View>
            </View>

            <View style={styles.specItem}>
              <Text style={styles.specEmoji}>⏱️</Text>
              <View>
                <Text style={styles.specValue}>{design.timeToApply}</Text>
                <Text style={styles.specLabel}>Time</Text>
              </View>
            </View>

            <View style={styles.specItem}>
              <Text style={styles.specEmoji}>⚜️</Text>
              <View>
                <Text style={styles.specValue}>{design.difficulty}</Text>
                <Text style={styles.specLabel}>Difficulty</Text>
              </View>
            </View>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Description */}
          <Text style={styles.sectionHeading}>About this Design</Text>
          <Text style={styles.descriptionText}>{design.description}</Text>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Step-by-Step Guide */}
          <Text style={styles.sectionHeading}>Application Steps 🌿</Text>
          <Text style={styles.sectionSubHeading}>Follow these steps to draw the design perfectly:</Text>

          <View style={styles.stepsContainer}>
            {design.steps.map((step, index) => (
              <View key={`step-${index}`} style={styles.stepRow}>
                <View style={styles.stepNumberCircle}>
                  <Text style={styles.stepNumber}>{index + 1}</Text>
                </View>
                <View style={styles.stepTextContainer}>
                  <Text style={styles.stepText}>{step}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.shareButton} onPress={onShare} activeOpacity={0.8}>
          <Text style={styles.shareText}>📤 Share Art</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.applyButton, isFav && styles.applyButtonActive]}
          onPress={() => onToggleFavorite(design.id)}
          activeOpacity={0.8}
        >
          <Text style={styles.applyText}>
            {isFav ? 'Remove from Saved' : '💖 Save Design'}
          </Text>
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
    paddingBottom: 100, // Make room for sticky bottom bar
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
    height: height * 0.45,
    position: 'relative',
    backgroundColor: '#000000',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  headerActions: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 10 : 30,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(74, 13, 27, 0.8)',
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
  contentCard: {
    backgroundColor: '#FCF8F5',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -30,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#D4AF37',
    letterSpacing: 2,
    marginBottom: 6,
  },
  designTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#2A1115',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    lineHeight: 32,
    marginBottom: 4,
  },
  artistName: {
    fontSize: 16,
    color: '#8C777A',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  artistNameLink: {
    color: '#4A0D1B',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  specsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  },
  specItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  specEmoji: {
    fontSize: 22,
    marginRight: 8,
  },
  specValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#2A1115',
  },
  specLabel: {
    fontSize: 10,
    color: '#8C777A',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#EAE1DF',
    marginVertical: 24,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2A1115',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 15,
    color: '#4A3B3D',
    lineHeight: 22,
  },
  sectionSubHeading: {
    fontSize: 12,
    color: '#8C777A',
    fontWeight: '500',
    marginBottom: 16,
  },
  stepsContainer: {
    marginTop: 8,
  },
  stepRow: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  stepNumberCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#4A0D1B',
    borderWidth: 1,
    borderColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    marginTop: 2,
  },
  stepNumber: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: '800',
  },
  stepTextContainer: {
    flex: 1,
  },
  stepText: {
    fontSize: 14,
    color: '#4A3B3D',
    lineHeight: 20,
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
  },
  shareButton: {
    flex: 1,
    paddingVertical: 14,
    marginRight: 12,
    borderRadius: 12,
    backgroundColor: '#FCF8F5',
    borderWidth: 1.5,
    borderColor: '#EAE1DF',
    alignItems: 'center',
  },
  shareText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#4A0D1B',
  },
  applyButton: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#4A0D1B',
    borderWidth: 1.5,
    borderColor: '#D4AF37',
    alignItems: 'center',
  },
  applyButtonActive: {
    backgroundColor: '#9c1c38',
  },
  applyText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#D4AF37',
  },
});

export default DetailScreen;
