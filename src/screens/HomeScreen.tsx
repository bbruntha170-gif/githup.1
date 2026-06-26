import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  FlatList,
  Platform,
  StatusBar,
} from 'react-native';
import { MEHNDI_DESIGNS, CATEGORIES, MehndiDesign, ARTISTS } from '../data/mehndiData';

interface HomeScreenProps {
  userName: string;
  onSelectDesign: (id: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onNavigate: (screen: string) => void;
}

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48 - 16) / 2; // Two columns grid with margins

const HomeScreen = ({
  userName,
  onSelectDesign,
  favorites,
  onToggleFavorite,
  onNavigate
}: HomeScreenProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featuredRef = useRef<FlatList>(null);
  const FEATURED_ITEMS = MEHNDI_DESIGNS;

  // Auto-scroll Featured Artistry every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setFeaturedIndex((prev) => {
        const next = (prev + 1) % FEATURED_ITEMS.length;
        featuredRef.current?.scrollToIndex({ index: next, animated: true });
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [FEATURED_ITEMS.length]);

  // Filter designs based on category and search query
  const filteredDesigns = MEHNDI_DESIGNS.filter((design) => {
    const matchesCategory = selectedCategory === 'All' || design.category === selectedCategory;
    const matchesSearch = design.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      design.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderDesignCard = ({ item }: { item: MehndiDesign }) => {
    const isFav = favorites.includes(item.id);

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.95}
        onPress={() => onSelectDesign(item.id)}
      >
        {/* Image Container with Absolute Position Overlays */}
        <View style={styles.cardImageContainer}>
          <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
          
          {/* Rating Tag */}
          <View style={styles.ratingTag}>
            <Text style={styles.ratingText}>⭐ {item.rating}</Text>
          </View>

          {/* Favorite Button */}
          <TouchableOpacity
            style={styles.favButton}
            onPress={() => onToggleFavorite(item.id)}
            activeOpacity={0.7}
          >
            <Text style={styles.favIcon}>{isFav ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </View>

        {/* Info Area */}
        <View style={styles.cardInfo}>
          <Text style={styles.cardCategory}>{item.category.toUpperCase()}</Text>
          <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.cardArtist} numberOfLines={1}>By {ARTISTS.find(a => a.id === item.artistId)?.name}</Text>
          
          <View style={styles.cardFooter}>
            <View style={[
              styles.difficultyBadge,
              item.difficulty === 'Easy' && styles.bgEasy,
              item.difficulty === 'Medium' && styles.bgMedium,
              item.difficulty === 'Hard' && styles.bgHard,
            ]}>
              <Text style={styles.difficultyText}>{item.difficulty}</Text>
            </View>
            <Text style={styles.cardTime}>⏱️ {item.timeToApply}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar backgroundColor="#5515ecff" barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header Section */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greetingText}>Hello, {userName} 👋</Text>
            <Text style={styles.taglineText}>Discover elegant designs</Text>
          </View>
          <View style={styles.profileIndicator}>
            <Text style={styles.profileText}>{userName.charAt(0).toUpperCase()}</Text>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search bridal, Arabic, floral..."
              placeholderTextColor="#A89496"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery !== '' && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Text style={styles.clearIcon}>✖️</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Horizontal Category Selector */}
        <View style={styles.categoriesSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll}>
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.categoryPill,
                    isSelected && styles.categoryPillSelected
                  ]}
                  onPress={() => setSelectedCategory(category)}
                  activeOpacity={0.8}
                >
                  <Text style={[
                    styles.categoryText,
                    isSelected && styles.categoryTextSelected
                  ]}>
                    {category}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Featured Section (Auto-scrolling carousel) */}
        {filteredDesigns.length > 0 && searchQuery === '' && selectedCategory === 'All' && (
          <View style={styles.featuredSection}>
            <Text style={styles.sectionTitle}>Featured Artistry ⚜️</Text>
            <FlatList
              ref={featuredRef}
              data={FEATURED_ITEMS}
              keyExtractor={(item) => `feat-${item.id}`}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              scrollEventThrottle={16}
              onMomentumScrollEnd={(e) => {
                const newIndex = Math.round(e.nativeEvent.contentOffset.x / (width * 0.85));
                setFeaturedIndex(newIndex);
              }}
              getItemLayout={(_, index) => ({
                length: width * 0.85,
                offset: width * 0.85 * index,
                index,
              })}
              contentContainerStyle={styles.featuredScroll}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.featuredCard}
                  activeOpacity={0.95}
                  onPress={() => onSelectDesign(item.id)}
                >
                  <Image source={item.image} style={styles.featuredImage} resizeMode="cover" />
                  <View style={styles.featuredGradientOverlay} />
                  <View style={styles.featuredInfo}>
                    <Text style={styles.featuredTag}>WEEKLY POPULAR</Text>
                    <Text style={styles.featuredTitle}>{item.title}</Text>
                    <Text style={styles.featuredArtist}>By {ARTISTS.find(a => a.id === item.artistId)?.name}</Text>
                    <View style={styles.featuredMeta}>
                      <Text style={styles.featuredMetaText}>⭐ {item.rating}  •  👁️ {item.views}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              )}
            />
            {/* Dot Indicators */}
            <View style={styles.dotsContainer}>
              {FEATURED_ITEMS.map((_, i) => (
                <View
                  key={`dot-${i}`}
                  style={[
                    styles.dot,
                    i === featuredIndex && styles.dotActive
                  ]}
                />
              ))}
            </View>
          </View>
        )}

        {/* Grid Title */}
        <View style={styles.gridHeader}>
          <Text style={styles.sectionTitle}>
            {selectedCategory === 'All' ? 'Latest Collections' : `${selectedCategory} Designs`}
          </Text>
          <Text style={styles.designsCount}>{filteredDesigns.length} items</Text>
        </View>

        {/* Designs Grid */}
        {filteredDesigns.length > 0 ? (
          <View style={styles.gridContainer}>
            {filteredDesigns.map((design) => (
              <View key={design.id} style={styles.gridCol}>
                {renderDesignCard({ item: design })}
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>💮</Text>
            <Text style={styles.emptyText}>No designs found</Text>
            <Text style={styles.emptySubText}>Try searching another keyword or changing the category filter.</Text>
          </View>
        )}

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#FCF8F5', // Soft Warm Ivory background
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 20 : 16,
    paddingBottom: 16,
  },
  greetingText: {
    fontSize: 14,
    color: '#8C777A',
    fontWeight: '500',
  },
  taglineText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#2A1115',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    marginTop: 2,
  },
  profileIndicator: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#4A0D1B',
    borderWidth: 1.5,
    borderColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    color: '#D4AF37',
    fontSize: 18,
    fontWeight: '800',
  },
  searchSection: {
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE1DF',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
    shadowColor: '#8C777A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#2A1115',
    paddingVertical: 0,
  },
  clearIcon: {
    fontSize: 12,
    color: '#A89496',
    marginLeft: 8,
  },
  categoriesSection: {
    marginBottom: 24,
  },
  categoriesScroll: {
    paddingHorizontal: 24,
  },
  categoryPill: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE1DF',
    marginRight: 10,
  },
  categoryPillSelected: {
    backgroundColor: '#4A0D1B',
    borderColor: '#D4AF37',
  },
  categoryText: {
    fontSize: 14,
    color: '#8C777A',
    fontWeight: '600',
  },
  categoryTextSelected: {
    color: '#D4AF37',
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2A1115',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  featuredSection: {
    paddingHorizontal: 24,
    marginBottom: 28,
  },
  featuredScroll: {
    paddingTop: 14,
  },
  featuredCard: {
    width: width * 0.85,
    height: 200,
    borderRadius: 24,
    overflow: 'hidden',
    marginHorizontal: width * 0.075 / 2,
    backgroundColor: '#000000',
    shadowColor: '#4A0D1B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D4B8BB',
    marginHorizontal: 4,
  },
  dotActive: {
    width: 20,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D4AF37',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  featuredGradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(74, 13, 27, 0.45)', // Burgundy tint shadow
  },
  featuredInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  featuredTag: {
    fontSize: 9,
    fontWeight: '800',
    color: '#D4AF37',
    letterSpacing: 2,
    marginBottom: 4,
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  featuredArtist: {
    fontSize: 13,
    color: '#EAE1DF',
    marginTop: 2,
    fontStyle: 'italic',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  featuredMeta: {
    marginTop: 6,
  },
  featuredMetaText: {
    fontSize: 12,
    color: '#F0E5E7',
    fontWeight: '500',
  },
  gridHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  designsCount: {
    fontSize: 12,
    color: '#8C777A',
    fontWeight: '500',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  gridCol: {
    width: COLUMN_WIDTH,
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
  ratingTag: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#2A1115',
  },
  favButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favIcon: {
    fontSize: 14,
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
    marginBottom: 2,
  },
  cardArtist: {
    fontSize: 11,
    color: '#8C777A',
    marginBottom: 8,
    fontStyle: 'italic',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  bgEasy: {
    backgroundColor: '#E8F5E9',
  },
  bgMedium: {
    backgroundColor: '#FFF3E0',
  },
  bgHard: {
    backgroundColor: '#FFEBEE',
  },
  difficultyText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#4A0D1B',
  },
  cardTime: {
    fontSize: 10,
    color: '#8C777A',
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2A1115',
  },
  emptySubText: {
    fontSize: 12,
    color: '#8C777A',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
});

export default HomeScreen;
