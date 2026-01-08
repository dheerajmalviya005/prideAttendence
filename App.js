import React, { useState } from "react";
import { SafeAreaView, View } from "react-native";
import Navbar from "./src/components/Navbar";
import EnrollmentPage from "./src/pages/EnrollmentPage";
import LiveAttendancePage from "./src/pages/LiveAttendancePage";
import UserManagementPage from "./src/pages/UserManagementPage";
import AttendanceHistoryPage from "./src/pages/AttendanceHistoryPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("attendance");

  const renderPage = () => {
    switch (currentPage) {
      case "attendance":
        return <LiveAttendancePage />;
      case "enrollment":
        return <EnrollmentPage />;
      case "users":
        return <UserManagementPage />;
      case "history":
        return <AttendanceHistoryPage />;
      default:
        return <LiveAttendancePage />;
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <View style={{ flex: 1 }}>{renderPage()}</View>
    </SafeAreaView>
  );
}
