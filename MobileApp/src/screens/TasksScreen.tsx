import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../constants/Colors';

export default function TasksScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Tasks</Text>
        <Text style={styles.subtitle}>Manage your tasks and to-dos</Text>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Today's Tasks</Text>
          <Text style={styles.cardContent}>• Complete project proposal</Text>
          <Text style={styles.cardContent}>• Review team feedback</Text>
          <Text style={styles.cardContent}>• Schedule client meeting</Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Upcoming Tasks</Text>
          <Text style={styles.cardContent}>• Prepare presentation slides</Text>
          <Text style={styles.cardContent}>• Update project documentation</Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Completed Tasks</Text>
          <Text style={styles.cardContent}>• Team standup meeting ✓</Text>
          <Text style={styles.cardContent}>• Code review ✓</Text>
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
  cardContent: {
    fontSize: 16,
    color: Colors.text,
    lineHeight: 24,
    marginBottom: 4,
  },
});