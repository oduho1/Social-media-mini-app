import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  FlatList, 
  useWindowDimensions,
  SafeAreaView 
} from 'react-native';
import ohisa from '@/assets/images/ohisa.png';
import spider from '@/assets/images/spider.png';
import web from '@/assets/images/web.png';
import app from '@/assets/images/app.png';
import java from '@/assets/images/java.png';
const Profile: React.FC = () => {
  const { width } = useWindowDimensions();
  const columnWidth = width / 3; // Perfect grid calculation

  // Mock data for user's own posts
  const USER_POSTS = [
    { id: '1', image: ohisa },
    { id: '2', image: spider },
    { id: '3', image: web },
    { id: '4', image: app },
    { id: '5', image: java },
  ];

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      {/* Top Info Section */}
      <View style={styles.profileTop}>
        <Image 
          source={ohisa} 
          style={styles.profileImage} 
        />
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>850</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>320</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>
      </View>

      {/* Bio Section */}
      <View style={styles.bioSection}>
        <Text style={styles.nameText}>Oduho ohisa</Text>
        <Text style={styles.bioText}>
          Mobile Developer | UI Enthusiast | Full-stack developer{"\n"}
          Building beautiful experiences in React Native.
        </Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.shareSection}>
          <Text style={styles.editButtonText}>Share Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Grid Tabs */}
      <View style={styles.tabHeader}>
        <Text style={styles.activeTabText}>Posts</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={USER_POSTS}
        keyExtractor={(item) => item.id}
        numColumns={3}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => (
          <Image 
            source={item.image} 
            style={{ width: columnWidth - 2, height: columnWidth - 2, margin: 1 }} 
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerContainer: {
    padding: 20,
    backgroundColor: '#fff',
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f1f5f9',
  },
  statsRow: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
    marginLeft: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1e293b',
  },
  statLabel: {
    fontSize: 13,
    color: '#64748b',
  },
  bioSection: {
    marginBottom: 20,
  },
  nameText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
  },
  bioText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    marginTop: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  editButton: {
    flex: 1,
    height: 38,
    backgroundColor: '#f1f5f9',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareSection: {
    flex: 1,
    height: 38,
    backgroundColor: '#f1f5f9',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  tabHeader: {
    marginTop: 25,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 15,
    alignItems: 'center',
  },
  activeTabText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#4f46e5', // Indigo
    borderBottomWidth: 2,
    borderBottomColor: '#4f46e5',
    paddingBottom: 8,
  }
});

export default Profile;