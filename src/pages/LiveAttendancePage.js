// /src/pages/LiveAttendancePage.js
import React, { useEffect, useRef, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { Camera, useCameraDevices } from "react-native-vision-camera";
import { API_BASE } from "../utils/api";
import { formatIndianDateTime } from "../utils/formatters";

export default function LiveAttendancePage() {
    const [hasPermission, setHasPermission] = useState(false);
    const [detectedEmployee, setDetectedEmployee] = useState(null);
    const [message, setMessage] = useState("Waiting for detection...");
    const [isProcessing, setIsProcessing] = useState(false);
    const [attendanceStatus, setAttendanceStatus] = useState(null);

    const devices = useCameraDevices();
    const device = devices.front; // Use front camera
    const cameraRef = useRef(null);

    useEffect(() => {
  (async () => {
    const cameraPermission = await Camera.requestCameraPermission();
    const micPermission = await Camera.requestMicrophonePermission();

    console.log("Camera:", cameraPermission, "Mic:", micPermission);

    if (
      (cameraPermission === "authorized" || cameraPermission === "granted") &&
      (micPermission === "authorized" || micPermission === "granted")
    ) {
      setHasPermission(true);
    } else {
      setHasPermission(false);
      Alert.alert("Permission Required", "Enable Camera and Microphone in settings.");
    }
  })();
}, []);



    const captureAndDetect = async () => {
        if (!cameraRef.current || isProcessing) return;
        setIsProcessing(true);

        try {
            const photo = await cameraRef.current.takePhoto({
                qualityPrioritization: "balanced",
            });

            const formData = new FormData();
            formData.append("image", {
                uri: "file://" + photo.path, // VisionCamera returns a file path
                type: "image/jpeg",
                name: "detection.jpg",
            });

            const response = await fetch(`${API_BASE}/smart-attendance/detect-and-mark`, {
                method: "POST",
                body: formData,
            });

            const result = await response.json();
            if (result.success) {
                setDetectedEmployee(result.employee);
                setAttendanceStatus(result);
                setMessage(`✅ ${result.message}`);
            } else {
                setMessage("❌ Detection failed");
            }
        } catch (err) {
            setMessage("⚠️ Error: " + err.message);
        } finally {
            setIsProcessing(false);
        }
    };

    if (!device) {
        return <Text>Loading camera device...</Text>;
    }

    if (!hasPermission) {
        return <Text>No permission granted</Text>;
    }


    return (
        <View style={styles.container}>
            <Text style={styles.title}>📷 Live Attendance</Text>

            <Camera
                ref={cameraRef}
                style={styles.camera}
                device={device}
                isActive={true}
                photo={true}
            />

            <TouchableOpacity style={styles.btn} onPress={captureAndDetect}>
                {isProcessing ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.btnText}>Detect & Mark</Text>
                )}
            </TouchableOpacity>

            {detectedEmployee && (
                <View style={styles.resultBox}>
                    <Text style={styles.resultText}>
                        {attendanceStatus?.employee?.name} ({attendanceStatus?.status})
                    </Text>
                    <Text style={styles.resultTime}>
                        {formatIndianDateTime(attendanceStatus?.timestamp)}
                    </Text>
                </View>
            )}

            <Text style={styles.msg}>{message}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, alignItems: "center" },
    title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
    camera: { width: "100%", height: 400, borderRadius: 10, overflow: "hidden" },
    btn: { backgroundColor: "#3b82f6", padding: 15, marginTop: 20, borderRadius: 8, width: "100%" },
    btnText: { color: "#fff", textAlign: "center", fontWeight: "600" },
    resultBox: { marginTop: 20, padding: 15, backgroundColor: "#ecfdf5", borderRadius: 8 },
    resultText: { fontSize: 16, fontWeight: "bold", color: "#065f46" },
    resultTime: { fontSize: 14, color: "#374151", marginTop: 5 },
    msg: { marginTop: 15, color: "#4b5563" },
});
