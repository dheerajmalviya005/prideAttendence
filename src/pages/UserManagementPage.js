// /src/pages/UserManagementPage.js
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator } from "react-native";
import { API_BASE } from "../utils/api";

export default function UserManagementPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const loadEmployees = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/employees/`);
      const data = await response.json();
      setEmployees(data);
    } catch (err) {
      alert("Error loading employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const filtered = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📋 User Management</Text>
      <TextInput
        placeholder="Search employees..."
        value={searchTerm}
        onChangeText={setSearchTerm}
        style={styles.input}
      />
      <TouchableOpacity onPress={loadEmployees} style={styles.refreshBtn}>
        <Text style={{ color: "#fff" }}>🔄 Refresh</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" color="#3b82f6" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.code}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text style={styles.empText}>{item.name} ({item.code})</Text>
              <Text style={[styles.status, item.status === "ACTIVE" ? styles.active : styles.inactive]}>
                {item.status}
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 10, borderRadius: 8 },
  refreshBtn: { backgroundColor: "#3b82f6", padding: 10, borderRadius: 8, alignItems: "center", marginBottom: 10 },
  row: { flexDirection: "row", justifyContent: "space-between", padding: 15, borderBottomWidth: 1, borderColor: "#e5e7eb" },
  empText: { fontSize: 16, color: "#111827" },
  status: { padding: 5, borderRadius: 6, fontWeight: "600" },
  active: { backgroundColor: "#d1fae5", color: "#065f46" },
  inactive: { backgroundColor: "#fee2e2", color: "#991b1b" },
});
