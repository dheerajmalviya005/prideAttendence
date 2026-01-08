// /src/pages/AttendanceHistoryPage.js
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from "react-native";
import { API_BASE } from "../utils/api";
import { formatIndianDate, formatIndianTime, getRelativeTimeInHindi } from "../utils/formatters";

export default function AttendanceHistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/smart-attendance/recent-attendance?limit=50`);
      const data = await response.json();
      setHistory(data);
    } catch (err) {
      alert("Error loading history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Attendance History</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#f97316" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item, idx) => String(idx)}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View>
                <Text style={styles.empName}>{item.employee_name} ({item.employee_code})</Text>
                <Text style={styles.date}>{formatIndianDate(item.timestamp)} {formatIndianTime(item.timestamp)}</Text>
              </View>
              <View>
                <Text style={[styles.status, item.status === "IN" ? styles.in : styles.out]}>
                  {item.status}
                </Text>
                <Text style={styles.ago}>{getRelativeTimeInHindi(item.timestamp)}</Text>
              </View>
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
  row: { flexDirection: "row", justifyContent: "space-between", padding: 15, borderBottomWidth: 1, borderColor: "#e5e7eb" },
  empName: { fontSize: 16, fontWeight: "600", color: "#111827" },
  date: { fontSize: 14, color: "#6b7280" },
  status: { padding: 5, borderRadius: 6, fontWeight: "600", textAlign: "center" },
  in: { backgroundColor: "#d1fae5", color: "#065f46" },
  out: { backgroundColor: "#fee2e2", color: "#991b1b" },
  ago: { fontSize: 12, color: "#6b7280", marginTop: 4, textAlign: "right" },
});
