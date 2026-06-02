import { useNavigation } from "@react-navigation/native";
import { ArrowRight, Smartphone } from "lucide-react-native";
import { MotiView } from "moti";
import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";

export default function LoginScreen() {
  const navigation = useNavigation();
  const [phone, setPhone] = useState("");

  const handleSubmit = () => {
    navigation.navigate("Otp" as never);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <MotiView
        from={{ opacity: 0, translateY: -20 }}
        animate={{ opacity: 1, translateY: 0 }}
        style={styles.header}
      >
        <Text style={styles.title}>Welcome Back!</Text>
        <Text style={styles.subtitle}>
          Enter your mobile number to continue
        </Text>
      </MotiView>

      {/* Content */}
      <MotiView
        from={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 200 }}
        style={styles.content}
      >
        <View style={styles.card}>
          {/* Icon */}
          <LinearGradient
            colors={["#EFCB4D", "#F9DB72"]}
            style={styles.iconContainer}
          >
            <Smartphone size={40} color="#5f2f3a" />
          </LinearGradient>

          {/* Form */}
          <View style={styles.form}>
            <Text style={styles.label}>Mobile Number</Text>

            <View style={styles.inputWrapper}>
              <Text style={styles.countryCode}>+91</Text>

              <TextInput
                placeholder="Enter 10-digit number"
                keyboardType="phone-pad"
                maxLength={10}
                value={phone}
                onChangeText={setPhone}
                style={styles.input}
              />
            </View>

            <TouchableOpacity
              style={[
                styles.button,
                phone.length !== 10 && styles.buttonDisabled,
              ]}
              disabled={phone.length !== 10}
              onPress={handleSubmit}
            >
              <LinearGradient
                colors={["#EFCB4D", "#F9DB72"]}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Send OTP</Text>
                <ArrowRight size={20} color="#5f2f3a" />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.termsText}>
              By continuing, you agree to our Terms & Conditions
            </Text>
          </View>
        </View>

        {/* Bottom Card */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            <Text style={styles.infoTitle}>New to सुवर्ण?</Text>
            {"\n"}
            Your account will be created automatically
          </Text>
        </View>
      </MotiView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#FCF9D8",
  },

  header: {
    marginTop: 40,
    marginBottom: 32,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#5f2f3a",
    marginBottom: 8,
  },

  subtitle: {
    color: "#666",
    fontSize: 16,
  },

  content: {
    flex: 1,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 32,
  },

  form: {
    gap: 20,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5f2f3a",
    marginBottom: 8,
  },

  inputWrapper: {
    position: "relative",
    justifyContent: "center",
  },

  countryCode: {
    position: "absolute",
    left: 16,
    zIndex: 1,
    color: "#666",
    fontWeight: "600",
  },

  input: {
    height: 56,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingLeft: 50,
    backgroundColor: "rgba(252,249,216,0.3)",
    fontSize: 16,
  },

  button: {
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 8,
  },

  buttonDisabled: {
    opacity: 0.5,
  },

  buttonGradient: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  buttonText: {
    color: "#5f2f3a",
    fontWeight: "700",
    fontSize: 16,
  },

  footer: {
    marginTop: 24,
  },

  termsText: {
    textAlign: "center",
    fontSize: 12,
    color: "#777",
  },

  infoBox: {
    marginTop: 24,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "rgba(95,47,58,0.05)",
  },

  infoText: {
    textAlign: "center",
    color: "#666",
    fontSize: 14,
    lineHeight: 22,
  },

  infoTitle: {
    fontWeight: "700",
    color: "#5f2f3a",
  },
});