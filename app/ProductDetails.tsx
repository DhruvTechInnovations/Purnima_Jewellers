import {
    Award,
    Heart,
    Package,
    Share2,
    Shield
} from "lucide-react-native";
import React, { useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";

import { useLocalSearchParams } from "expo-router";
import LinearGradient from "react-native-linear-gradient";
import { Box, Text } from "../theme/theme";

export default function ProductDetailsScreen({
    navigation,
    route,
}: any) {
    const { product } = useLocalSearchParams();
    console.log(typeof product)
    const parsedProduct = JSON.parse(product as string)
    console.log(parsedProduct)


    const [isWishlisted, setIsWishlisted] = useState(false);

    return (
        <Box flex={1} backgroundColor="background">
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Hero Image */}

                <View style={styles.imageContainer}>
                    <Image
                        source={{
                            uri:
                                parsedProduct.image ??
                                "https://picsum.photos/800/800",
                        }}
                        style={styles.image}
                    />

                    {/* Header Overlay */}

                    <View style={styles.headerOverlay}>
                        {/* <TouchableOpacity
                            style={styles.iconBtn}
                            onPress={() => navigation.goBack()}
                        >
                            <ArrowLeft size={20} color="#5f2f3a" />
                        </TouchableOpacity> */}

                        <View style={{ flexDirection: "row", gap: 10 }}>
                            <TouchableOpacity style={styles.iconBtn}>
                                <Share2 size={20} color="#5f2f3a" />
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.iconBtn}
                                onPress={() =>
                                    setIsWishlisted(!isWishlisted)
                                }
                            >
                                <Heart
                                    size={20}
                                    color={isWishlisted ? "red" : "#5f2f3a"}
                                    fill={isWishlisted ? "red" : "transparent"}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Purity Badge */}

                    <LinearGradient
                        colors={["#EFCB4D", "#F9DB72"]}
                        style={styles.badge}
                    >
                        <Text
                            style={{
                                color: "#5f2f3a",
                                fontWeight: "700",
                            }}
                        >
                            {parsedProduct.purity}
                        </Text>
                    </LinearGradient>
                </View>

                {/* Content */}

                <Box padding="lg">
                    <Text
                        variant="userName"
                        style={{ color: "#5f2f3a" }}
                    >
                        {parsedProduct.name}
                    </Text>

                    <View style={styles.priceRow}>
                        <Text
                            style={{
                                fontSize: 28,
                                fontWeight: "800",
                                color: "#5f2f3a",
                            }}
                        >
                            {parsedProduct.price}
                        </Text>

                        <Text
                            style={{
                                color: "#999",
                            }}
                        >
                            {parsedProduct.weight}
                        </Text>
                    </View>

                    {/* Quick Chips */}

                    <View style={styles.chipRow}>
                        <View style={styles.chip}>
                            <Text>{parsedProduct.type}</Text>
                        </View>

                        <View style={styles.chip}>
                            <Text>Wedding Collection</Text>
                        </View>
                    </View>

                    {/* Features */}

                    <View style={styles.features}>
                        <View style={styles.featureCard}>
                            <Award size={22} color="#EFCB4D" />
                            <Text style={styles.featureText}>
                                BIS Hallmark
                            </Text>
                        </View>

                        <View style={styles.featureCard}>
                            <Package size={22} color="#EFCB4D" />
                            <Text style={styles.featureText}>
                                Free Delivery
                            </Text>
                        </View>

                        <View style={styles.featureCard}>
                            <Shield size={22} color="#EFCB4D" />
                            <Text style={styles.featureText}>
                                Certified
                            </Text>
                        </View>
                    </View>

                    {/* Description */}

                    <Text
                        style={{
                            fontSize: 18,
                            fontWeight: "700",
                            color: "#5f2f3a",
                            marginBottom: 10,
                        }}
                    >
                        Description
                    </Text>

                    <Text
                        style={{
                            color: "#666",
                            lineHeight: 22,
                        }}
                    >
                        {parsedProduct.description ??
                            "AI Placeholder: Product description will come from API later. This section can contain making charges, craftsmanship details, purity information, care instructions and certification details."}
                    </Text>

                    {/* Savings Card */}

                    <LinearGradient
                        colors={["#5f2f3a", "#7a3d4a"]}
                        style={styles.savingsCard}
                    >
                        <Text
                            style={{
                                color: "#fff",
                                fontSize: 18,
                                fontWeight: "700",
                            }}
                        >
                            Gold Savings
                        </Text>

                        <Text
                            style={{
                                color: "#F9DB72",
                                marginTop: 8,
                            }}
                        >
                            AI Placeholder:
                        </Text>

                        <Text style={{ color: "#fff" }}>
                            Available Balance, grams accumulated,
                            remaining amount and progress %
                            will come from customer savings API.
                        </Text>
                    </LinearGradient>

                    {/* Similar Products */}

                    <Text
                        style={{
                            fontSize: 18,
                            fontWeight: "700",
                            color: "#5f2f3a",
                            marginBottom: 12,
                            marginTop: 20,
                        }}
                    >
                        Similar Products
                    </Text>

                    <Text style={{ color: "#777" }}>
                        AI Placeholder:
                        Similar products carousel will come from
                        recommendation API.
                    </Text>
                </Box>
            </ScrollView>

            {/* Bottom CTA */}

            <View style={styles.bottomBar}>
                <TouchableOpacity style={styles.wishlistBtn}>
                    <Text>Wishlist</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buyBtn}>
                    <Text
                        style={{
                            color: "#5f2f3a",
                            fontWeight: "700",
                        }}
                    >
                        Use Savings To Buy
                    </Text>
                </TouchableOpacity>
            </View>
        </Box>
    );
}

const styles = StyleSheet.create({
    imageContainer: {
        height: 400,
        position: "relative",
    },
    image: {
        width: "100%",
        height: "100%",
    },
    headerOverlay: {
        position: "absolute",
        bottom: 20,
        right: 20,
        flexDirection: "row",
        justifyContent: "space-between",
    },
    iconBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
    },
    badge: {
        position: "absolute",
        bottom: 20,
        left: 20,
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    priceRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginTop: 10,
        marginBottom: 20,
    },
    chipRow: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 24,
    },
    chip: {
        backgroundColor: "#FCF9D8",
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
    },
    features: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 30,
    },
    featureCard: {
        width: "31%",
        borderWidth: 1,
        borderColor: "#EFCB4D33",
        borderRadius: 12,
        padding: 12,
        alignItems: "center",
    },
    featureText: {
        fontSize: 11,
        textAlign: "center",
        marginTop: 6,
    },
    savingsCard: {
        borderRadius: 20,
        padding: 20,
        marginTop: 20,
    },
    bottomBar: {
        flexDirection: "row",
        padding: 16,
        gap: 10,
        borderTopWidth: 1,
        borderColor: "#eee",
        backgroundColor: "#fff",
    },
    wishlistBtn: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#EFCB4D",
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
    },
    buyBtn: {
        flex: 2,
        backgroundColor: "#EFCB4D",
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 16,
    },
});