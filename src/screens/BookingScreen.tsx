import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  Platform,
  Alert,
} from 'react-native';
import  { ARTISTS } from '../data/mehndiData';

interface BookingScreenProps {
  artistId: string;
  onBack: () => void;
  onConfirmBooking: () => void;
}

const EVENT_TYPES = ['Bridal', 'Party', 'Engagement', 'Festival', 'Other'];

const BookingScreen = ({ artistId, onBack, onConfirmBooking }: BookingScreenProps) => {
  const artist = ARTISTS.find(a => a.id === artistId);
  const [selectedEvent, setSelectedEvent] = useState('Bridal');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [address, setAddress] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!artist) {
    return <View style={styles.container}><Text>Artist not found.</Text></View>;
  }

  const handleConfirm = () => {
    if (!date || !time || !address) {
      Alert.alert('Missing Details', 'Please fill in the date, time, and address.');
      return;
    }
    
    setIsSuccess(true);
    setTimeout(() => {
      onConfirmBooking();
    }, 2500);
  };

  if (isSuccess) {
    return (
      <View style={styles.successContainer}>
        <View style={styles.successCard}>
          <Text style={styles.successIcon}>✨🎉✨</Text>
          <Text style={styles.successTitle}>Booking Confirmed!</Text>
          <Text style={styles.successMessage}>
            Your request has been sent to {artist.name}. They will contact you shortly to finalize details.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backIcon}>◀</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Appointment</Text>
        <View style={{ width: 40 }} /> {/* Spacer */}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        
        {/* Artist Quick Info */}
        <View style={styles.artistInfo}>
          <Text style={styles.artistName}>Booking with {artist.name}</Text>
          <Text style={styles.artistPrice}>Est. Price: {artist.priceRange}</Text>
        </View>

        {/* Form Fields */}
        <View style={styles.formSection}>
          
          {/* Event Type */}
          <Text style={styles.inputLabel}>Event Type</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillsScroll}>
            {EVENT_TYPES.map(type => (
              <TouchableOpacity
                key={type}
                style={[styles.pill, selectedEvent === type && styles.pillSelected]}
                onPress={() => setSelectedEvent(type)}
              >
                <Text style={[styles.pillText, selectedEvent === type && styles.pillTextSelected]}>
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Date & Time Row */}
          <View style={styles.row}>
            <View style={styles.flexHalf}>
              <Text style={styles.inputLabel}>Date</Text>
              <TextInput 
                style={styles.input} 
                placeholder="DD/MM/YYYY" 
                placeholderTextColor="#A89496"
                value={date}
                onChangeText={setDate}
              />
            </View>
            <View style={{ width: 16 }} />
            <View style={styles.flexHalf}>
              <Text style={styles.inputLabel}>Time</Text>
              <TextInput 
                style={styles.input} 
                placeholder="e.g. 10:00 AM" 
                placeholderTextColor="#A89496"
                value={time}
                onChangeText={setTime}
              />
            </View>
          </View>

          {/* Address */}
          <Text style={styles.inputLabel}>Venue / Home Address</Text>
          <TextInput 
            style={[styles.input, styles.textArea]} 
            placeholder="Enter full address..." 
            placeholderTextColor="#A89496"
            multiline
            numberOfLines={4}
            value={address}
            onChangeText={setAddress}
            textAlignVertical="top"
          />

          {/* Notes */}
          <View style={styles.noteBox}>
            <Text style={styles.noteIcon}>💡</Text>
            <Text style={styles.noteText}>
              Payment is typically collected directly by the artist upon completion. A small advance may be requested.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm} activeOpacity={0.8}>
          <Text style={styles.confirmButtonText}>✅ Confirm Booking Request</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCF8F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: Platform.OS === 'ios' ? 10 : 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EAE1DF',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EAE1DF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    color: '#4A0D1B',
    fontSize: 14,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2A1115',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  artistInfo: {
    padding: 24,
    backgroundColor: '#4A0D1B',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  artistName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  artistPrice: {
    fontSize: 14,
    color: '#D4AF37',
    fontWeight: '600',
  },
  formSection: {
    padding: 24,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#4A3B3D',
    marginBottom: 8,
    marginTop: 16,
  },
  pillsScroll: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE1DF',
    marginRight: 10,
  },
  pillSelected: {
    backgroundColor: '#4A0D1B',
    borderColor: '#D4AF37',
  },
  pillText: {
    fontSize: 13,
    color: '#8C777A',
    fontWeight: '600',
  },
  pillTextSelected: {
    color: '#D4AF37',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  flexHalf: {
    flex: 1,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE1DF',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 50,
    fontSize: 15,
    color: '#2A1115',
  },
  textArea: {
    height: 100,
    paddingTop: 16,
  },
  noteBox: {
    flexDirection: 'row',
    backgroundColor: '#FFF8E1',
    padding: 16,
    borderRadius: 12,
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#FFE082',
  },
  noteIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  noteText: {
    flex: 1,
    fontSize: 12,
    color: '#795548',
    lineHeight: 18,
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
  confirmButton: {
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#4A0D1B',
    borderWidth: 1.5,
    borderColor: '#D4AF37',
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#D4AF37',
  },
  successContainer: {
    flex: 1,
    backgroundColor: '#4A0D1B',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  successCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  successIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#2A1115',
    marginBottom: 12,
  },
  successMessage: {
    fontSize: 15,
    color: '#8C777A',
    textAlign: 'center',
    lineHeight: 22,
  },
});

export default BookingScreen;
