import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

// The three onboarding slides. Each one pairs one of your Figma illustrations
// with its title and description text.
const slides = [
  {
    id: '1',
    image: require('./assets/onboarding-1-find.png'),
    title: 'Find Trusted Service Near You',
    description: 'Discover trusted professionals around you and find the help you need, when you need it.',
  },
  {
    id: '2',
    image: require('./assets/onboarding-2-connect.png'),
    title: 'Connect With Trusted Professionals',
    description: 'Connect directly with professionals, discuss your need, and choose the right person for the job.',
  },
  {
    id: '3',
    image: require('./assets/onboarding-3-done.png'),
    title: 'Get The Job Done',
    description: 'Book your service, get the job done, and share your experience with a review.',
  },
];

export default function OnboardingScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  // Called whenever the user swipes to a new slide, so the dots and buttons
  // stay in sync with whichever page is actually visible.
  const handleScroll = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  const goToSlide = (index) => {
    flatListRef.current.scrollToIndex({ index });
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      goToSlide(currentIndex + 1);
    } else {
      navigation.replace('Login');
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
  };

  const handleSkip = () => {
    navigation.replace('Login');
  };

  const isLastSlide = currentIndex === slides.length - 1;

  return (
    <View style={styles.container}>

      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={handleScroll}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image source={item.image} style={styles.image} resizeMode="contain" />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        )}
      />

      {/* Dot indicators showing which slide is active */}
      <View style={styles.dotsContainer}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentIndex ? styles.dotActive : styles.dotInactive,
            ]}
          />
        ))}
      </View>

      {/* Bottom navigation row: Skip/Back on the left, Next/Get Started on the right */}
      <View style={styles.bottomRow}>
        {currentIndex === 0 ? (
          <TouchableOpacity onPress={handleSkip}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity onPress={handleNext} style={styles.nextButton}>
          <Text style={styles.nextText}>
            {isLastSlide ? 'Get Started' : 'Next →'}
          </Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  slide: {
    width,
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 30,
  },
  image: {
    width: width * 0.75,
    height: width * 0.9,
    marginBottom: 30,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: '#102345',
  },
  dotInactive: {
    backgroundColor: '#d1d5db',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 24,
  },
  skipText: {
    fontSize: 15,
    color: '#666',
  },
  backButton: {
    paddingVertical: 8,
  },
  backText: {
    fontSize: 15,
    color: '#666',
  },
  nextButton: {
    backgroundColor: '#0047AB',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  nextText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});