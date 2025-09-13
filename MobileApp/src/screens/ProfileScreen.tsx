import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../constants/Colors';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Your account information</Text>
        
        <View style={styles.profileCard}>
          <Text style={styles.name}>John Doe</Text>
          <Text style={styles.email}>john.doe@example.com</Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account Settings</Text>
          <Text style={styles.menuItem}>• Edit Profile</Text>
          <Text style={styles.menuItem}>• Change Password</Text>
          <Text style={styles.menuItem}>• Notification Preferences</Text>
          <Text style={styles.menuItem}>• Privacy Settings</Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>App Settings</Text>
          <Text style={styles.menuItem}>• Theme</Text>
          <Text style={styles.menuItem}>• Language</Text>
          <Text style={styles.menuItem}>• Data & Storage</Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Support</Text>
          <Text style={styles.menuItem}>• Help Center</Text>
          <Text style={styles.menuItem}>• Contact Support</Text>
          <Text style={styles.menuItem}>• Report a Bug</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: Colors.darkGray,
    marginBottom: 30,
    textAlign: 'center',
  },
  profileCard: {
    backgroundColor: Colors.background,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: Colors.darkGray,
  },
  card: {
    backgroundColor: Colors.background,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 10,
  },
  menuItem: {
    fontSize: 16,
    color: Colors.text,
    lineHeight: 28,
    paddingLeft: 10,
  },
});