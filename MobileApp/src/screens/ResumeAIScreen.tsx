import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../constants/Colors';

export default function ResumeAIScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Resume AI</Text>
        <Text style={styles.subtitle}>AI-powered resume assistance</Text>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Resume Analysis</Text>
          <Text style={styles.cardContent}>
            Upload your resume for AI-powered analysis and improvement suggestions.
          </Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Skill Recommendations</Text>
          <Text style={styles.cardContent}>
            Get personalized skill recommendations based on your career goals and market trends.
          </Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Job Matching</Text>
          <Text style={styles.cardContent}>
            Find job opportunities that match your skills and experience using AI algorithms.
          </Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Interview Prep</Text>
          <Text style={styles.cardContent}>
            Practice with AI-generated interview questions tailored to your field.
          </Text>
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
  },
});