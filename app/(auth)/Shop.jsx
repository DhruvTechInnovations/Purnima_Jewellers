import { useNavigation } from "@react-navigation/native";
import {
    ChevronRight,
    Heart,
    Sparkles
} from "lucide-react-native";
import { MotiView } from "moti";
import React, { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { Box, Text } from "../../theme/theme";

import { router } from 'expo-router';

const CATEGORIES = ["All", "Coins", "Rings", "Necklaces", "Bangles", "Earrings"];

const PRODUCTS = [
    {
        id: "1",
        name: "Classic 24K Gold Coin",
        weight: "10.00 gm",
        purity: "999 Purity",
        price: "₹82,500",
        oldPrice: "₹84,200",
        tag: "Best Seller",
        type: "coins"
    },
    {
        id: "2",
        name: "Royal Peacock Gold Ring",
        weight: "6.42 gm",
        purity: "22K Purity",
        price: "₹49,850",
        oldPrice: "₹51,300",
        tag: "Trending",
        type: "rings"
    },
    {
        id: "3",
        name: "Bridal Filigree Necklace",
        weight: "28.50 gm",
        purity: "22K Purity",
        price: "₹2,18,900",
        oldPrice: "₹2,24,000",
        tag: "Premium",
        type: "necklaces"
    },
    {
        id: "4",
        name: "Classic Gold Bangles (Set of 2)",
        weight: "18.20 gm",
        purity: "22K Purity",
        price: "₹1,41,500",
        oldPrice: "₹1,45,000",
        tag: "New Arrival",
        type: "bangles"
    },
];
export default function ShopScreen() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState('')
    const [debouncedQuery, setDebouncedQuery] = useState('')
    const products = PRODUCTS
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(searchQuery)
            console.log('render')
        }, 1000)
        return () => clearTimeout(timer);
    }, [searchQuery])

    // const search = (value: string) => {
    //     setSearchQuery(value);
    // const filteredProducts = products.filter((product) => {
    //     const matchesCategory =
    //         selectedCategory === "All" ||
    //         product.type === selectedCategory.toLowerCase();
    //     const matchesSearch = product.name
    //         .toLowerCase()
    //         .includes(debouncedQuery.toLowerCase());
    //     return matchesCategory && matchesSearch;
    // });
    // }
    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesCategory =
                selectedCategory === "All" ||
                product.type === selectedCategory.toLowerCase();

            const matchesSearch = product.name
                .toLowerCase()
                .includes(debouncedQuery.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [products, selectedCategory, debouncedQuery]);

    const navigation = useNavigation();


    return (
        <Box backgroundColor="background" style={styles.safeArea}>
            {/* Category selector row */}
            <Box style={styles.categoryContainer}>
                <Box style={styles.searchContainer}>
                    <TextInput
                        placeholder="Search for jewellery"
                        placeholderTextColor="#d4c6b5ff"
                        style={{ color: "#d4c6b5ff", fontSize: 14, fontFamily: "Poppins-Medium", fontWeight: "600" }}
                        value={searchQuery}
                        onChangeText={(text) => setSearchQuery(text)}
                    />
                </Box>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
                    {CATEGORIES.map((cat, idx) => (
                        <TouchableOpacity
                            key={idx}
                            style={[
                                styles.categoryChip,
                                selectedCategory === cat && styles.categoryChipActive,
                            ]}
                            onPress={() => { setSelectedCategory(cat); console.log(cat) }}
                            activeOpacity={0.7}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    selectedCategory === cat && styles.categoryTextActive,
                                ]}
                            >
                                {cat}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </Box>

            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                {/* Promobanner */}
                <MotiView
                    from={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "timing", duration: 800 }}
                >
                    <LinearGradient
                        colors={["#5f2f3a", "#8c4f5d"]}
                        style={styles.promoCard}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <Box style={styles.promoContent}>
                            <Box style={styles.promoTag}>
                                <Sparkles size={12} color="#5f2f3a" />
                                <Text variant="badge">FESTIVE SPECIAL</Text>
                            </Box>
                            <Text variant="userName" style={{ color: "white" }}>Zero Making Charges</Text>
                            <Text variant="welcome" style={{ color: "#efcb4d" }}>On all 22K gold neckwear purchases this week.</Text>
                        </Box>
                    </LinearGradient>
                </MotiView>

                {/* Product Grid */}
                <View style={styles.productGrid}>
                    {filteredProducts.map((item, idx) => (
                        <MotiView
                            key={item.id}
                            from={{ opacity: 0, translateY: 20 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: "timing", duration: 600, delay: idx * 100 }}
                            style={styles.productCard}
                        >
                            {/* Product Visual Area */}
                            <View style={styles.imagePlaceholder}>
                                <LinearGradient
                                    colors={["#FFFDF7", "#FAF6EA"]}
                                    style={styles.imageBg}
                                >
                                    <Sparkles size={40} color="#EFCB4D" />
                                    <View style={styles.tagBadge}>
                                        <Text style={styles.tagBadgeText}>{item.tag}</Text>
                                    </View>
                                    <TouchableOpacity style={styles.wishlistBtn} activeOpacity={0.7}>
                                        <Heart size={16} color="#A39788" />
                                    </TouchableOpacity>
                                </LinearGradient>
                            </View>

                            {/* Product Info */}
                            <View style={styles.productDetails}>
                                <Text style={styles.productPurity}>{item.purity} • {item.weight}</Text>
                                <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>

                                <View style={styles.priceRow}>
                                    <Text style={styles.price}>{item.price}</Text>
                                    <Text style={styles.oldPrice}>{item.oldPrice}</Text>
                                </View>

                                <TouchableOpacity style={styles.detailsBtn} activeOpacity={0.8}
                                    onPress={() => { router.push({ pathname: "/ProductDetails", params: { product: JSON.stringify(item) } }) }}>
                                    <Text style={styles.detailsBtnText}>View Details</Text>
                                    <ChevronRight size={14} color="#5f2f3a" />
                                </TouchableOpacity>
                            </View>
                        </MotiView>
                    ))}
                </View>
            </ScrollView>
        </Box>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#FFFDF7",
    },
    categoryContainer: {
        backgroundColor: "#5f2f3a",
        paddingBottom: 20,
        paddingTop: 20,
        paddingHorizontal: 24,

        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,



    },
    categoryScroll: {
        paddingHorizontal: 10,
        gap: 10,
        padding: 10
    },
    categoryChip: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        backgroundColor: "rgba(50, 18, 18, 0.2)",
        backdropFilter: "blur(20px)"
    },
    categoryChipActive: {
        backgroundColor: "#EFCB4D",
        borderColor: "#5f2f3a",
    },
    categoryText: {
        fontSize: 13,
        color: "#ede7e0ff",
        fontFamily: "Poppins-Medium",
    },
    categoryTextActive: {
        color: "#5f2f3a",
        fontFamily: "Poppins-Medium",
    },
    scrollContainer: {
        padding: 20,
        paddingBottom: 40,
        gap: 20,
    },
    promoCard: {
        borderRadius: 20,
        padding: 20,
        shadowColor: "#5f2f3a",
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
    },
    promoContent: {
        gap: 8,
    },
    promoTag: {
        alignSelf: "flex-start",
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FAF6EA",
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 6,
        gap: 4,
    },
    promoTagText: {
        fontSize: 10,
        fontWeight: "800",
        color: "#5f2f3a",
    },
    promoTitle: {
        fontSize: 20,
        fontWeight: "800",
        color: "#FFFDF7",
    },
    promoDesc: {
        fontSize: 13,
        color: "#FAF6EA",
        opacity: 0.8,
    },
    productGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        rowGap: 16,
    },
    productCard: {
        width: "47.5%",
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#FAF6EA",
        shadowColor: "#5f2f3a",
        shadowOpacity: 0.02,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 4 },
        elevation: 2,
    },
    imagePlaceholder: {
        height: 140,
    },
    imageBg: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
    },
    tagBadge: {
        position: "absolute",
        top: 10,
        left: 10,
        backgroundColor: "#5f2f3a",
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 6,
    },
    tagBadgeText: {
        fontSize: 9,
        color: "#FFFDF7",
        fontWeight: "700",
    },
    wishlistBtn: {
        position: "absolute",
        top: 10,
        right: 10,
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    productDetails: {
        padding: 12,
        gap: 6,
    },
    productPurity: {
        fontSize: 10,
        color: "#8A8A8A",
        fontWeight: "600",
    },
    productName: {
        fontSize: 13,
        fontWeight: "700",
        color: "#5f2f3a",
    },
    priceRow: {
        flexDirection: "row",
        alignItems: "baseline",
        gap: 6,
    },
    price: {
        fontSize: 14,
        fontWeight: "800",
        color: "#5f2f3a",
    },
    oldPrice: {
        fontSize: 11,
        color: "#8A8A8A",
        textDecorationLine: "line-through",
    },
    detailsBtn: {
        marginTop: 4,
        paddingVertical: 6,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        borderWidth: 1,
        borderColor: "#F0E6C8",
        borderRadius: 10,
        backgroundColor: "#FFFDF7",
    },
    detailsBtnText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#5f2f3a",
    },
    searchContainer: {
        backgroundColor: "#854f5cff",
        borderRadius: 20,
        padding: 10,
        flexDirection: "row",

    },
});
