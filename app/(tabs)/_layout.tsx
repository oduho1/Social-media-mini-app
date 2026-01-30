import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

const tabs = [
  { name: 'index', label: 'Home' },
  { name: 'profile', label: 'Profile' },
  { name: 'settings', label: 'Settings' }
];

function TopNavigation({ currentRoute }: { currentRoute: string }) {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const index = tabs.findIndex(tab => tab.name === currentRoute);
    setCurrentIndex(index >= 0 ? index : 0);
  }, [currentRoute]);

  const canGoLeft = currentIndex > 0;
  const canGoRight = currentIndex < tabs.length - 1;

  const handleArrowPress = (direction: 'left' | 'right') => {
    let newIndex;
    
    if (direction === 'left' && canGoLeft) {
      newIndex = currentIndex - 1;
    } else if (direction === 'right' && canGoRight) {
      newIndex = currentIndex + 1;
    } else {
      return;
    }

    router.push(tabs[newIndex].name as any);
  };

  return (
    <View style={styles.topNavigation}>
      <TouchableOpacity
        style={[styles.arrowButton, !canGoLeft && styles.arrowDisabled]}
        onPress={() => handleArrowPress('left')}
        disabled={!canGoLeft}
      >
        <Ionicons 
          name="chevron-back" 
          size={24} 
          color={canGoLeft ? '#4f46e5' : '#cbd5e1'} 
        />
      </TouchableOpacity>

      <View style={styles.titleContainer}>
        <Text style={styles.currentTitle}>
          {tabs[currentIndex].label}
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.arrowButton, !canGoRight && styles.arrowDisabled]}
        onPress={() => handleArrowPress('right')}
        disabled={!canGoRight}
      >
        <Ionicons 
          name="chevron-forward" 
          size={24} 
          color={canGoRight ? '#4f46e5' : '#cbd5e1'} 
        />
      </TouchableOpacity>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        header: () => <TopNavigation currentRoute={route.name} />,
        tabBarIcon: ({ color, size, focused }) => {
          const icons: any = {
            index: focused ? 'home' : 'home-outline',
            profile: focused ? 'person' : 'person-outline',
            settings: focused ? 'settings' : 'settings-outline',
          };

          return (
            <Ionicons
              name={icons[route.name]}
              size={size}
              color={color}
            />
          );
        },
      })}
    />
  );
}

const styles = StyleSheet.create({
  topNavigation: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  arrowButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#f8fafc',
    minWidth: 40,
    alignItems: 'center',
  },
  arrowDisabled: {
    opacity: 0.4,
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  currentTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
  },
});
