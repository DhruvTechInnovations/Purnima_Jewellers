import { Box, Text } from "@/theme/theme";
import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from "expo-image-picker";
import { ScrollView } from "moti";
import React, { useState } from "react";
import {
    Platform,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

export default function RegisterScreen() {
    const [name, setName] = useState("");
    const [mobile, setMobile] = useState("");
    const [govIdType, setGovIdType] = useState("");
    const [file, setFile] = useState<any>(null);
    const [houseNo, setHouseNo] = useState("");
    const [street, setStreet] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [pincode, setPincode] = useState("");

    const pickDocument = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            quality: 1,
        });

        if (!result.canceled) {
            setFile(result.assets[0]);
        }
    };

    const handleSubmit = async () => {
        try {
            const formData = new FormData();

            formData.append("name", name);
            formData.append("mobile", mobile);
            formData.append("govIdType", govIdType);
            formData.append("houseNo", houseNo);
            formData.append("street", street);
            formData.append("city", city);
            formData.append("state", state);
            formData.append("pincode", pincode);

            if (file) {
                formData.append("document", {
                    uri: file.uri,
                    name: "document.jpg",
                    type: "image/jpeg",
                } as any);
            }

            const res = await fetch("http://localhost:3005/api/v1/register", {
                method: "POST",
                body: formData,
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            const data = await res.json();
            console.log(data);

            if (data.success) {
                setName("");
                setMobile("");
                setGovIdType("");
                setHouseNo("");
                setStreet("");
                setCity("");
                setState("");
                setPincode("");
                setFile(null);
            }
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <ScrollView>
            <Box style={{ paddingTop: 0 }}>
                {/* Header */}
                <View style={styles.header}>
                    <Text variant="statValue" style={{ color: "white" }}>Investment Scheme Registration</Text>
                    <Text variant="welcome" style={{ color: "#efcb4d" }}>
                        Complete your registration to start investing securely.
                    </Text>
                </View>

                {/* Form Card */}
                <View style={styles.card}>
                    {/* Name */}
                    <Text variant="field">Full Name</Text>
                    <TextInput
                        value={name}
                        onChangeText={setName}
                        placeholder="Enter your full name"
                        style={styles.input}
                    />

                    {/* Mobile */}
                    <Text variant="field" style={{ marginTop: 12 }}>Mobile Number</Text>
                    <TextInput
                        value={mobile}
                        onChangeText={setMobile}
                        placeholder="Enter mobile number"
                        keyboardType="phone-pad"
                        style={styles.input}
                    />

                    {/* Address */}
                    <Text variant="field" style={{ marginTop: 12 }}>Address</Text>
                    <TextInput
                        value={houseNo}
                        onChangeText={setHouseNo}
                        placeholder="House / Flat No."
                        style={styles.input}
                    />

                    <TextInput
                        value={street}
                        onChangeText={setStreet}
                        placeholder="Street / Area"
                        style={[styles.input, { marginTop: 12 }]}
                    />

                    <TextInput
                        value={city}
                        onChangeText={setCity}
                        placeholder="City"
                        style={[styles.input, { marginTop: 12 }]}
                    />

                    <TextInput
                        value={state}
                        onChangeText={setState}
                        placeholder="State"
                        style={[styles.input, { marginTop: 12 }]}
                    />

                    <TextInput
                        value={pincode}
                        onChangeText={setPincode}
                        placeholder="Pincode"
                        keyboardType="number-pad"
                        maxLength={6}
                        style={[styles.input, { marginTop: 12 }]}
                    />

                    {/* ID Type */}
                    <Text variant="field" style={{ marginTop: 12 }}>Government ID Proof</Text>
                    <Picker
                        selectedValue={govIdType}
                        onValueChange={(value) => setGovIdType(value)}
                        style={styles.input}
                    >
                        <Picker.Item label="Select ID Type" value="" />
                        <Picker.Item label="Aadhaar" value="Aadhaar" />
                        <Picker.Item label="PAN" value="PAN" />
                        <Picker.Item label="Passport" value="Passport" />
                    </Picker>

                    {/* File Upload */}
                    <TouchableOpacity style={styles.uploadBox} onPress={pickDocument}>
                        <Text style={styles.uploadText}>
                            {file ? "File Selected ✓" : "Upload Document"}
                        </Text>
                        <Text style={styles.uploadSubText}>
                            Tap to choose government ID proof
                        </Text>
                    </TouchableOpacity>

                    {/* Submit */}
                    <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                        <Text style={styles.buttonText}>Register Now</Text>
                    </TouchableOpacity>
                </View>
            </Box>
        </ScrollView>
    );
}

const BRAND_MAROON = "#5f2f3a";
const BRAND_ORANGE = "#f59e0b";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff7ed",
    },

    header: {
        backgroundColor: BRAND_MAROON,
        padding: 24,
        paddingTop: Platform.OS === "android" ? 40 : 60,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },

    title: {
        color: "white",
        fontSize: 22,
        fontWeight: "700",
    },

    subtitle: {
        color: "#ffe4d6",
        marginTop: 6,
        fontSize: 13,
    },

    card: {
        backgroundColor: "white",
        margin: 16,
        padding: 16,
        borderRadius: 20,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },

    label: {
        fontSize: 13,
        fontWeight: "600",
        marginTop: 12,
        marginBottom: 6,
        color: "#374151",
    },

    input: {
        borderWidth: 1,
        borderColor: "#eff0f4ff",
        borderRadius: 14,
        padding: 12,
        fontSize: 14,
        backgroundColor: "#fff",
    },

    uploadBox: {
        marginTop: 16,
        borderWidth: 1,
        borderStyle: "dashed",
        borderColor: "#fcd34d",
        borderRadius: 16,
        padding: 20,
        alignItems: "center",
        backgroundColor: "#fffaf0",
    },

    uploadText: {
        fontWeight: "600",
        color: BRAND_MAROON,
    },

    uploadSubText: {
        fontSize: 12,
        marginTop: 6,
        color: "#6b7280",
    },

    button: {
        marginTop: 20,
        backgroundColor: BRAND_MAROON,
        padding: 14,
        borderRadius: 16,
        alignItems: "center",
    },

    buttonText: {
        color: "white",
        fontWeight: "700",
        fontSize: 16,
    },
});