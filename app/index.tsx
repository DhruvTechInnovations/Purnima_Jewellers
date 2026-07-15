import { useNavigation } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { ArrowRight } from "lucide-react-native";
import { MotiView } from "moti";
import React, { useState } from "react";
import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { Box, Text } from "../theme/theme";
const logo = require('../assets/images/pLogo.png')
export default function LoginScreen() {
  const navigation = useNavigation();
  const [phone, setPhone] = useState("");
  const router = useRouter()


  const handleSubmit = () => {
    router.push('/(auth)/Dashboard')
  };

  return (
    <LinearGradient
      colors={["#FFFDF7", "#FAF6EA"]}
      style={styles.container}
    >
      <Box style={{ flex: 1 }}>
        <MotiView
          from={{ opacity: 0, translateY: -20 }}
          animate={{ opacity: 1, translateY: 0 }}
          style={styles.header}
        >
          <Text variant="welcome" style={{ textAlign: 'center' }} >Welcome to</Text>
          <Text variant="userName">Purnima Jeweller</Text>
        </MotiView>

        <MotiView
          from={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 200 }}
          style={styles.content}
        >
          {/* <View style={styles.accentLine} /> */}

          <View style={styles.card}>
            <LinearGradient
              colors={["#897e59ff", "#ece4a8ff"]}
              style={styles.iconContainer}
            >
              {/* <Smartphone size={42} color="#5f2f3a" /> */}
              <Image source={logo} style={{ width: 80, height: 80, resizeMode: 'contain' }} />
            </LinearGradient>

            <View style={styles.form}>
              <View>
                <Text style={styles.label}>Mobile Number</Text>

                <View style={styles.inputWrapper}>
                  <Text style={styles.countryCode}>+91</Text>

                  <TextInput
                    placeholder="Enter 10-digit number"
                    placeholderTextColor="#999"
                    keyboardType="phone-pad"
                    maxLength={10}
                    value={phone}
                    onChangeText={setPhone}
                    style={styles.input}
                  />
                </View>

                <Text style={styles.helperText}>
                  We'll send a verification code via SMS
                </Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.button,
                  phone.length !== 10 && styles.buttonDisabled,
                ]}
                disabled={phone.length !== 10}
                onPress={handleSubmit}
                activeOpacity={0.9}
              >
                <LinearGradient
                  colors={["#EFCB4D", "#F8E38A"]}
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

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>
              New to Purnima Jeweller?
            </Text>

            <TouchableOpacity activeOpacity={0.7}
              onPress={() => router.push('/Register')}>
              <Text style={styles.infoLink}>
                Create Account →
              </Text>
            </TouchableOpacity>
          </View>
        </MotiView>
      </Box>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    marginTop: 100,
    paddingHorizontal: 24,
    marginBottom: 32,
    alignSelf: 'center'

  },

  brand: {
    fontSize: 34,
    fontWeight: "800",
    color: "#5f2f3a",
    letterSpacing: 0.4,
  },

  subtitle: {
    marginTop: 12,
    color: "#777",
    fontSize: 15,
    lineHeight: 22,
  },

  content: {
    flex: 1,
    paddingHorizontal: 24
  },

  accentLine: {
    width: 80,
    height: 4,
    borderRadius: 999,
    backgroundColor: "#EFCB4D",
    alignSelf: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    paddingHorizontal: 28,
    paddingVertical: 32,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 6,
  },

  iconContainer: {
    width: 92,
    height: 92,
    borderRadius: 28,

    alignItems: "center",
    justifyContent: "center",

    alignSelf: "center",
    marginBottom: 36,

    shadowColor: "#EFCB4D",
    shadowOpacity: 0.35,
    shadowRadius: 16,
    shadowOffset: {
      width: 0,
      height: 8,
    },
  },

  form: {
    gap: 24,
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#5f2f3a",
    marginBottom: 10,
  },

  inputWrapper: {
    justifyContent: "center",
    position: "relative",
  },

  countryCode: {
    position: "absolute",
    left: 18,
    zIndex: 10,
    fontWeight: "600",
    color: "#666",
  },

  input: {
    height: 58,
    borderWidth: 1.5,
    borderColor: "#F0E6C8",
    borderRadius: 16,

    paddingLeft: 54,

    backgroundColor: "#FFFEFB",
    fontSize: 16,
    color: "#333",
  },

  helperText: {
    marginTop: 10,
    color: "#888",
    fontSize: 13,
  },

  button: {
    borderRadius: 16,
    overflow: "hidden",

    shadowColor: "#EFCB4D",
    shadowOpacity: 0.25,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
  },

  buttonDisabled: {
    opacity: 0.5,
  },

  buttonGradient: {
    height: 60,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    gap: 8,
  },

  buttonText: {
    color: "#5f2f3a",
    fontWeight: "800",
    fontSize: 16,
  },

  footer: {
    marginTop: 28,
  },

  termsText: {
    textAlign: "center",
    fontSize: 12,
    color: "#8A8A8A",
    lineHeight: 18,
  },

  infoBox: {
    marginTop: 24,
    paddingVertical: 20,
    alignItems: "center",
  },

  infoTitle: {
    fontSize: 15,
    color: "#666",
    marginBottom: 6,
  },

  infoLink: {
    color: "#5f2f3a",
    fontWeight: "700",
    fontSize: 15,
  },
});