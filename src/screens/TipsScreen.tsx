import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  LayoutAnimation,
  UIManager,
} from 'react-native';
import { TIPS } from '../data/mehndiData';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const TipsScreen = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Henna Secrets 🌿</Text>
        <Text style={styles.subtitle}>Professional aftercare and DIY tips</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {TIPS.map((tip) => {
          const isExpanded = expandedId === tip.id;
          return (
            <TouchableOpacity
              key={tip.id}
              style={[styles.card, isExpanded && styles.cardExpanded]}
              onPress={() => toggleExpand(tip.id)}
              activeOpacity={0.9}
            >
              {/* Header Info */}
              <View style={styles.cardHeader}>
                <View style={styles.cardHeaderLeft}>
                  <Text style={styles.category}>{tip.category.toUpperCase()}</Text>
                  <Text style={styles.cardTitle}>{tip.title}</Text>
                  <Text style={styles.readTime}>⏱️ {tip.duration}</Text>
                </View>
                <Text style={styles.chevron}>
                  {isExpanded ? '▲' : '▼'}
                </Text>
              </View>

              {/* Expanded Content */}
              {isExpanded && (
                <View style={styles.expandedContent}>
                  <View style={styles.divider} />
                  {tip.content.split('\n').map((line, idx) => {
                    return (
                      <Text key={`line-${idx}`} style={styles.contentText}>
                        {line}
                      </Text>
                    );
                  })}
                </View>
              )}
            </TouchableOpacity>
          );
        })}

        {/* Extra Static Tip Card */}
        <View style={styles.staticCard}>
          <Text style={styles.staticTitle}>💡 Did you know?</Text>
          <Text style={styles.staticText}>
            Henna is a natural cooling agent. Applying it on the palms cools the nerve endings of the body, which is why it was originally applied in hot desert regions.
          </Text>
        </View>
      </ScrollView>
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
    padding: 24,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0EAE8',
    padding: 20,
    marginBottom: 16,
    shadowColor: '#8C777A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardExpanded: {
    borderColor: '#D4AF37', // Gold border on expanded
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardHeaderLeft: {
    flex: 1,
    paddingRight: 10,
  },
  category: {
    fontSize: 9,
    fontWeight: '800',
    color: '#D4AF37',
    letterSpacing: 1,
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2A1115',
    lineHeight: 22,
  },
  readTime: {
    fontSize: 11,
    color: '#8C777A',
    marginTop: 6,
    fontWeight: '600',
  },
  chevron: {
    fontSize: 12,
    color: '#4A0D1B',
    fontWeight: 'bold',
  },
  expandedContent: {
    marginTop: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#EAE1DF',
    marginBottom: 16,
  },
  contentText: {
    fontSize: 14,
    color: '#4A3B3D',
    lineHeight: 22,
    marginBottom: 10,
  },
  staticCard: {
    backgroundColor: '#F3EAE8',
    borderRadius: 20,
    padding: 20,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#E6DCDB',
  },
  staticTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#4A0D1B',
    marginBottom: 8,
  },
  staticText: {
    fontSize: 13,
    color: '#5C4E50',
    lineHeight: 20,
  },
});

export default TipsScreen;
