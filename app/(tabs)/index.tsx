import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  SafeAreaView
} from 'react-native';

// ✅ Correct relative path from app/(tabs)/index.tsx to your local avatar
import ohisa from '../../assets/images/ohisa.png';

// Mock Data for Social Feed
const POSTS = [
  {
    id: '1',
    user: 'oduho',
    handle: '@oduho',
    avatar: ohisa, //  local avatar
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800', // post image stays remote
    caption: 'Exploring the mountains this weekend! The view was absolutely breathtaking. 🏔️',
    likes: 124,
    comments: 12,
  },
  {
    id: '2',
    user: 'Obwala',
    handle: '@ewot',
    avatar: ohisa, // 
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
    caption: 'Deep work session. Building something cool with React Native! 🚀 #coding',
    likes: 89,
    comments: 5,
  },
];

const Home: React.FC = () => {
  const renderItem = ({ item }: { item: typeof POSTS[0] }) => (
    <View style={styles.postCard}>
      {/* Header */}
      <View style={styles.postHeader}>
        {/*  Local avatar */}
        <Image source={item.avatar} style={styles.avatar} />
        <View>
          <Text style={styles.userName}>{item.user}</Text>
          <Text style={styles.userHandle}>{item.handle}</Text>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <Text style={styles.moreText}>•••</Text>
        </TouchableOpacity>
      </View>

      {/* Caption */}
      <Text style={styles.caption}>{item.caption}</Text>

      {/* Post Image (remote or local) */}
      <Image
        source={typeof item.image === 'string' ? { uri: item.image } : item.image}
        style={styles.postImage}
      />

      {/* Interaction Bar */}
      <View style={styles.interactionBar}>
        <TouchableOpacity style={styles.interactionButton}>
          <Text style={styles.interactionIcon}>❤️ {item.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.interactionButton}>
          <Text style={styles.interactionIcon}>💬 {item.comments}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.interactionButton}>
          <Text style={styles.interactionIcon}>📤 Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={POSTS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listPadding}
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <Text style={styles.title}>Feed</Text>
            <Text style={styles.subtitle}>See what your friends are up to</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  listPadding: { paddingBottom: 30 },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    marginBottom: 10,
  },
  title: { fontSize: 28, fontWeight: '800', color: '#1e293b' },
  subtitle: { fontSize: 15, color: '#64748b', marginTop: 4 },
  postCard: {
    backgroundColor: '#fff',
    marginBottom: 12,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e2e8f0',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  avatar: { width: 44, height: 44, borderRadius: 22, marginRight: 12 },
  userName: { fontSize: 16, fontWeight: '700', color: '#1e293b' },
  userHandle: { fontSize: 13, color: '#64748b' },
  moreButton: { marginLeft: 'auto' },
  moreText: { color: '#94a3b8', fontSize: 18 },
  caption: {
    fontSize: 15,
    color: '#334155',
    lineHeight: 22,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  postImage: { width: '100%', height: 300, backgroundColor: '#f1f5f9' },
  interactionBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  interactionButton: { marginRight: 24 },
  interactionIcon: { fontSize: 14, fontWeight: '600', color: '#475569' },
});

export default Home;
