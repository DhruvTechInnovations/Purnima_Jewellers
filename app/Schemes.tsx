import { CheckCircle, Shield } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface Scheme {
    id: number;
    title: string;
    subtitle: string;
    duration: string;
    monthly_amount: number;
    theme_color: string;
    benefits: string[];
    is_active: boolean;
}

export default function SchemesScreen() {
    const [schemes, setSchemes] = useState<Scheme[]>([]);
    const [loading, setLoading] = useState(true);
    const api_local = 'http://10.2.0.0/api/v1/schemes'
    const api = 'https://purima-jewellers-be.onrender.com/api/v1/schemes';
    // const prod_url = 'https://5dca-2405-201-c403-702b-6d49-829-ee22-da69.ngrok-free.app'

    const loadSchemes = async () => {
        try {
            const response = await fetch(
                `${api_local}/v1/schemes`
            );

            const data = await response.json();

            if (data.success) {
                const activeSchemes = data.data.filter(
                    (scheme: Scheme) => scheme.is_active
                );

                setSchemes(activeSchemes);
            }
        } catch (error) {
            console.log("Error loading schemes:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadSchemes();
    }, []);

    if (loading) {
        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <ActivityIndicator size="large" color="#7A1E32" />
            </View>
        );
    }

    return (
        <ScrollView
            contentContainerStyle={{
                padding: 16,
            }}
        >
            <Text
                style={{
                    fontSize: 28,
                    fontWeight: "700",
                    marginBottom: 20,
                }}
            >
                Active Schemes
            </Text>

            {schemes.length === 0 ? (
                <View
                    style={{
                        backgroundColor: "white",
                        padding: 20,
                        borderRadius: 16,
                    }}
                >
                    <Text>No Active Schemes Found</Text>
                </View>
            ) : (
                schemes.map((scheme) => (
                    <View
                        key={scheme.id}
                        style={{
                            backgroundColor: "white",
                            borderRadius: 20,
                            overflow: "hidden",
                            marginBottom: 20,
                            elevation: 4,
                        }}
                    >
                        {/* Header */}
                        <View
                            style={{
                                backgroundColor: scheme.theme_color,
                                padding: 20,
                            }}
                        >
                            <Shield color="white" size={40} />

                            <Text
                                style={{
                                    color: "white",
                                    fontSize: 24,
                                    fontWeight: "700",
                                    marginTop: 10,
                                }}
                            >
                                {scheme.title}
                            </Text>

                            <Text
                                style={{
                                    color: "rgba(255,255,255,0.8)",
                                    marginTop: 4,
                                }}
                            >
                                {scheme.subtitle}
                            </Text>
                        </View>

                        {/* Content */}
                        <View style={{ padding: 20 }}>
                            <Text>Duration: {scheme.duration}</Text>

                            <Text
                                style={{
                                    marginTop: 6,
                                }}
                            >
                                ₹{scheme.monthly_amount}/month
                            </Text>

                            <Text
                                style={{
                                    fontWeight: "700",
                                    marginTop: 20,
                                    marginBottom: 10,
                                }}
                            >
                                Benefits
                            </Text>

                            {scheme.benefits?.map((benefit, index) => (
                                <View
                                    key={index}
                                    style={{
                                        flexDirection: "row",
                                        alignItems: "center",
                                        marginBottom: 8,
                                    }}
                                >
                                    <CheckCircle
                                        size={18}
                                        color="#22c55e"
                                    />

                                    <Text
                                        style={{
                                            marginLeft: 10,
                                            flex: 1,
                                        }}
                                    >
                                        {benefit}
                                    </Text>
                                </View>
                            ))}

                            <TouchableOpacity
                                style={{
                                    backgroundColor: "#7A1E32",
                                    marginTop: 20,
                                    paddingVertical: 14,
                                    borderRadius: 12,
                                    alignItems: "center",
                                }}
                            >
                                <Text
                                    style={{
                                        color: "white",
                                        fontWeight: "700",
                                    }}
                                >
                                    Invest now
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))
            )}
        </ScrollView>
    );
}