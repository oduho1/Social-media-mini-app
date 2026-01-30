import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView,
  Switch
} from 'react-native';
import { router } from 'expo-router';

const Settings: React.FC = () => {
  const [isPrivate, setIsPrivate] = React.useState(false);

  const SettingRow = ({ title, subtitle, onPress, isDestructive = false, showSwitch = false }: any) => (
    <TouchableOpacity 
      style={styles.row} 
      onPress={onPress} 
      disabled={showSwitch}
      activeOpacity={0.7}
    >
      <View style={styles.rowTextContainer}>
        <Text style={[styles.rowTitle, isDestructive && styles.destructiveText]}>{title}</Text>
        {subtitle && <Text style={styles.rowSubtitle}>{subtitle}</Text>}
      </View>
      {showSwitch ? (
        <Switch 
          value={isPrivate} 
          onValueChange={setIsPrivate}
          trackColor={{ false: '#e2e8f0', true: '#4f46e5' }}
        />
      ) : (
        <Text style={styles.chevron}>›</Text>
      )}
    </TouchableOpacity>
  );

  const handleLogout = () => {
    // Add logic to clear user session here
    router.replace('/(auth)/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Preferences and Account Security</Text>
        </View>

        {/* Privacy Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Privacy</Text>
          <SettingRow 
            title="Private Account" 
            subtitle="Only followers can see your posts" 
            showSwitch={true}
          />
          <SettingRow 
            title="Blocked Users" 
            onPress={() => {}} 
          />
        </View>

        {/* Security Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Security</Text>
          <SettingRow 
            title="Change Password" 
            subtitle="Last changed 3 months ago"
            onPress={() => {}} 
          />
          <SettingRow 
            title="Two-Factor Authentication" 
            onPress={() => {}} 
          />
        </View>

        {/* App Info Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>App Info</Text>
          <SettingRow title="Terms of Service" onPress={() => {}} />
          <SettingRow title="Privacy Policy" onPress={() => {}} />
        </View>

        {/* Logout Section */}
        <View style={[styles.section, { borderBottomWidth: 0 }]}>
          <SettingRow 
            title="Logout" 
            isDestructive={true} 
            onPress={handleLogout} 
          />
        </View>

        <Text style={styles.versionText}>Version 1.0.4 (2026)</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    padding: 24,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1e293b',
  },
  subtitle: {
    fontSize: 15,
    color: '#64748b',
    marginTop: 4,
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#f1f5f9',
    paddingHorizontal: 16,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 16,
    marginBottom: 8,
    marginLeft: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f8fafc',
  },
  rowTextContainer: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  rowSubtitle: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  destructiveText: {
    color: '#ef4444', // Red for logout
  },
  chevron: {
    fontSize: 22,
    color: '#cbd5e1',
    fontWeight: '300',
  },
  versionText: {
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 30,
    marginBottom: 40,
  }
});

export default Settings;