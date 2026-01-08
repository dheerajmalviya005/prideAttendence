import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Navbar({ currentPage, setCurrentPage }) {
  return (
    <View style={styles.nav}>
      {[
        { key: "attendance", label: "📷 Live Camera" },
        { key: "enrollment", label: "👤 Enrollment" },
        { key: "users", label: "📋 Users" },
        { key: "history", label: "📊 History" },
      ].map((btn) => (
        <TouchableOpacity
          key={btn.key}
          onPress={() => setCurrentPage(btn.key)}
          style={[
            styles.button,
            currentPage === btn.key && styles.activeButton,
          ]}
        >
          <Text
            style={[
              styles.text,
              currentPage === btn.key && styles.activeText,
            ]}
          >
            {btn.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 2,
    borderBottomColor: "#3b82f6",
  },
  button: {
    padding: 8,
    backgroundColor: "#e5e7eb",
    borderRadius: 8,
  },
  activeButton: {
    backgroundColor: "#3b82f6",
  },
  text: { color: "#374151", fontWeight: "600" },
  activeText: { color: "#fff" },
});
