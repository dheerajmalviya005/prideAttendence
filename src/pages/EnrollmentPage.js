import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";
import { RNCamera } from "react-native-camera";
import { API_BASE } from "../utils/api";

export default function EnrollmentPage() {
  const [step, setStep] = useState(1);
  const [employeeData, setEmployeeData] = useState({ code: "", name: "" });
  const [capturedImage, setCapturedImage] = useState(null);

  const capturePhoto = async (camera) => {
    const data = await camera.takePictureAsync({ quality: 0.6, base64: true });
    setCapturedImage(data.uri);
  };

  const submitEnrollment = async () => {
    const formData1 = new FormData();
    formData1.append("code", employeeData.code);
    formData1.append("name", employeeData.name);

    await fetch(`${API_BASE}/enroll/employee`, {
      method: "POST",
      body: formData1,
    });

    const formData2 = new FormData();
    formData2.append("employee_code", employeeData.code);
    formData2.append("image", {
      uri: capturedImage,
      type: "image/jpeg",
      name: "face.jpg",
    });

    await fetch(`${API_BASE}/enroll/face`, {
      method: "POST",
      body: formData2,
    });

    alert("✅ Enrollment Completed!");
    setStep(1);
    setEmployeeData({ code: "", name: "" });
    setCapturedImage(null);
  };

  if (step === 1) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>👤 Employee Enrollment</Text>
        <TextInput
          style={styles.input}
          placeholder="Employee Code"
          value={employeeData.code}
          onChangeText={(v) => setEmployeeData({ ...employeeData, code: v })}
        />
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          value={employeeData.name}
          onChangeText={(v) => setEmployeeData({ ...employeeData, name: v })}
        />
        <TouchableOpacity
          style={styles.btn}
          onPress={() => setStep(2)}
          disabled={!employeeData.code || !employeeData.name}
        >
          <Text style={styles.btnText}>Next: Capture Face</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {!capturedImage ? (
        <RNCamera
          style={{ flex: 1, width: "100%" }}
          type={RNCamera.Constants.Type.front}
          captureAudio={false}
          ref={(ref) => { this.camera = ref; }}
        >
          {({ camera }) => (
            <TouchableOpacity style={styles.btn} onPress={() => capturePhoto(camera)}>
              <Text style={styles.btnText}>📸 Capture</Text>
            </TouchableOpacity>
          )}
        </RNCamera>
      ) : (
        <>
          <Image source={{ uri: capturedImage }} style={styles.preview} />
          <TouchableOpacity style={styles.btn} onPress={submitEnrollment}>
            <Text style={styles.btnText}>✅ Submit</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginVertical: 10 },
  btn: { backgroundColor: "#3b82f6", padding: 15, marginTop: 20, borderRadius: 8 },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "600" },
  preview: { width: "100%", height: 400, resizeMode: "cover", marginVertical: 20 },
});
