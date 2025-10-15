import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Checkbox } from 'react-native-paper';

const checklistData = {
  Loader: [
    "Wear helmet",
    "Check tools before use",
    "Wear reflective vest",
    "Ensure proper communication signals",
  ],
  Blaster: [
    "Inspect all detonators",
    "Check blast area is clear",
    "Follow safe ignition procedures",
    "Use blast shields",
  ],
  Electrician: [
    "Turn off main power",
    "Use insulated tools",
    "Wear rubber gloves",
    "Double-check wiring connections",
  ],
};

export default function ChecklistScreen({ route }) {
  const { role } = route.params;
  const [checkedItems, setCheckedItems] = useState({});

  const checklist = checklistData[role] || [];

  const toggleCheckbox = (item) => {
    setCheckedItems((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{role} - Daily Safety Checklist</Text>
      {checklist.map((item, index) => (
        <View key={index} style={styles.checkboxContainer}>
          <Checkbox
            status={checkedItems[item] ? 'checked' : 'unchecked'}
            onPress={() => toggleCheckbox(item)}
          />
          <Text style={styles.itemText}>{item}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  itemText: {
    fontSize: 16,
  },
});
