import BannerCarousel from "@/components/BDUIBanner";
import { router } from "expo-router";
import {
    Award,
    BookOpen,
    ChevronRight,
    CircleDollarSign,
    ShoppingBag,
    User
} from "lucide-react-native";
import { MotiView } from "moti";
import React from "react";
import {
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from "react-native";
import { Box, Text } from "../../theme/theme";

export default function DashboardScreen() {
    function handleClick(title: string): void {
        console.log(title)
        if (title == 'Gold Schemes')
            router.push('/Schemes')
        // throw new Error("Function not implemented.");
    }

    return (
        <Box backgroundColor="background" style={styles.header} flex={1}>
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                {/* Welcome Header Section */}
                <MotiView
                    from={{ opacity: 0, translateY: -15 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: "timing", duration: 600 }}
                    style={styles.header}
                >
                    <View>
                        <Text variant="welcome">Welcome back,</Text>
                        <Text variant="userName">Hanuman Reddy</Text>
                    </View>
                    <View style={styles.badge}>
                        <Award size={18} color="#5f2f3a" />
                        <Text variant="badge">Gold Club</Text>
                    </View>
                </MotiView>
                <BannerCarousel />
                <Text variant="userName">Explore Offers</Text>
                <View style={[styles.menuGrid]}>
                    {[
                        { title: "Buy Gold", icon: CircleDollarSign, desc: "Invest starting at ₹100" },
                        { title: "View Catalog", icon: ShoppingBag, desc: "Explore our collection" },
                        { title: "Gold Schemes", icon: BookOpen, desc: "Smart savings plans" },
                        { title: "Support", icon: User, desc: "Get help & contact us" },
                    ].map((item, idx) => (
                        <TouchableOpacity key={idx} style={styles.menuItem} activeOpacity={0.7}
                            onPress={() => handleClick(item.title)}
                        >
                            <View style={styles.menuIconContainer}>
                                <item.icon size={22} color="#5f2f3a" />
                            </View>
                            <View style={styles.menuTextContainer}>
                                <Text style={styles.menuItemTitle}>{item.title}</Text>
                                <Text style={styles.menuItemDesc}>{item.desc}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Live Gold Rate Banner */}
                {/* <MotiView
                    from={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "timing", duration: 800, delay: 100 }}
                > */}
                {/* <LinearGradient
                        colors={["#EFCB4D", "#F8E38A"]}
                        style={styles.goldRateCard}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <View style={styles.goldRateInfo}>
                            <View style={styles.goldRateHeader}>
                                <Sparkles size={20} color="#5f2f3a" />
                                <Text style={styles.goldRateLabel}>LIVE 24K GOLD RATE</Text>
                            </View>
                            <Text style={styles.goldPrice}>₹7,850.00 / gm</Text>
                            <View style={styles.trendContainer}>
                                <TrendingUp size={16} color="#2e7d32" />
                                <Text style={styles.trendText}>+1.2% (Today)</Text>
                            </View>
                        </View>
                        <View style={styles.rateUpdateContainer}>
                            <Text style={styles.updatedTime}>Updated 5m ago</Text>
                        </View>
                    </LinearGradient> */}
                {/* </MotiView> */}

                {/* Quick Stats Grid */}
                <View style={styles.statsContainer}>
                    {/* <MotiView
                        from={{ opacity: 0, translateX: -20 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        transition={{ type: "timing", duration: 800, delay: 200 }}
                        style={styles.statCard}
                    >
                        <View style={[styles.statIconWrapper, { backgroundColor: "#FAF6EA" }]}>
                            <CircleDollarSign size={24} color="#5f2f3a" />
                        </View>
                        <Text>15.45 g</Text>
                        <Text style={styles.statLabel}>Gold Balance</Text>
                    </MotiView> */}

                    {/* <MotiView
                        from={{ opacity: 0, translateX: 20 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        transition={{ type: "timing", duration: 800, delay: 200 }}
                        style={styles.statCard}
                    >
                        <View style={[styles.statIconWrapper, { backgroundColor: "#FDF4F5" }]}>
                            <TrendingUp size={24} color="#C62828" />
                        </View>
                        <Text style={styles.statValue}>₹1,21,282</Text>
                        <Text style={styles.statLabel}>Total Valuation</Text>
                    </MotiView> */}
                </View>

                {/* Current Active Scheme */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: "timing", duration: 800, delay: 300 }}
                    style={styles.schemeCard}
                >
                    {/* <TouchableOpacity
                        onPress={() => router.push('/Schemes')}
                    >
                        <Text style={{ fontSize: 16, fontWeight: "bold", color: "blue" }}>View Schemes</Text>
                        </TouchableOpacity> */}
                    <View style={styles.schemeHeader}>
                        <View>
                            <Text>Swarna Varsha Scheme</Text>
                            <Text style={styles.schemeSub}>11-Month Gold Savings Plan</Text>
                        </View>
                        <View style={styles.activeTag}>
                            <Text variant="menuItemTitle">Active</Text>
                        </View>
                    </View>

                    <View style={styles.progressContainer}>
                        <View style={styles.progressTextRow}>
                            <Text style={styles.progressText}>Installment 6 of 11 paid</Text>
                            <Text style={styles.progressPercentage}>54%</Text>
                        </View>
                        <View style={styles.progressBarBg}>
                            <View style={[styles.progressBarFill, { width: "54%" }]} />
                        </View>
                    </View>

                    <TouchableOpacity style={styles.payButton} activeOpacity={0.8}>
                        <Text style={[styles.payButtonText, { fontFamily: "Poppins-Medium" }]} >Pay Next Installment (₹5,000)</Text>
                        <ChevronRight size={18} color="#FFFFFF" />
                    </TouchableOpacity>
                </MotiView>

                {/* Quick Menu */}
                {/* <Text variant="userName">Services & Offers</Text>
                <View style={[styles.menuGrid]}>
                    {[
                        { title: "Buy Gold", icon: CircleDollarSign, desc: "Invest starting at ₹100" },
                        { title: "View Catalog", icon: ShoppingBag, desc: "Explore our collection" },
                        { title: "Gold Schemes", icon: BookOpen, desc: "Smart savings plans" },
                        { title: "Support", icon: User, desc: "Get help & contact us" },
                    ].map((item, idx) => (
                        <TouchableOpacity key={idx} style={styles.menuItem} activeOpacity={0.7}>
                            <View style={styles.menuIconContainer}>
                                <item.icon size={22} color="#5f2f3a" />
                            </View>
                            <View style={styles.menuTextContainer}>
                                <Text style={styles.menuItemTitle}>{item.title}</Text>
                                <Text style={styles.menuItemDesc}>{item.desc}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View> */}
            </ScrollView>
        </Box>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#FFFDF7",
    },
    scrollContainer: {
        padding: 20,
        paddingBottom: 40,
        gap: 20,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        fontFamily: 'Poppins-SemiBold',
    },
    welcomeText: {
        fontSize: 14,
        color: "#7A6B5A",
    },
    userName: {
        fontSize: 22,
        fontWeight: "800",
        color: "#5f2f3a",
        marginTop: 2,
    },
    badge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F8E38A",
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 20,
        gap: 6,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#5f2f3a",
    },
    goldRateCard: {
        borderRadius: 20,
        padding: 20,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        shadowColor: "#EFCB4D",
        shadowOpacity: 0.25,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 6 },
        elevation: 4,
    },
    goldRateInfo: {
        gap: 6,
    },
    goldRateHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    goldRateLabel: {
        fontSize: 12,
        fontWeight: "700",
        color: "#5f2f3a",
        letterSpacing: 0.5,
    },
    goldPrice: {
        fontSize: 26,
        fontWeight: "900",
        color: "#5f2f3a",
    },
    trendContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    trendText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#2e7d32",
    },
    rateUpdateContainer: {
        alignSelf: "flex-start",
        backgroundColor: "rgba(255, 255, 255, 0.4)",
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 8,
    },
    updatedTime: {
        fontSize: 10,
        color: "#5f2f3a",
        fontWeight: "600",
    },
    statsContainer: {
        flexDirection: "row",
        gap: 15,
    },
    statCard: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 16,
        borderWidth: 1,
        borderColor: "#FAF6EA",
        gap: 8,
        shadowColor: "#5f2f3a",
        shadowOpacity: 0.03,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 4 },
        elevation: 2,
    },
    statIconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
    },
    statValue: {
        fontSize: 18,
        fontWeight: "800",
        color: "#5f2f3a",
    },
    statLabel: {
        fontSize: 12,
        color: "#8A8A8A",
        fontWeight: "500",
    },
    schemeCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: "#FAF6EA",
        gap: 16,
        shadowColor: "#5f2f3a",
        shadowOpacity: 0.04,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 6 },
        elevation: 3,
    },
    schemeHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },
    schemeTitle: {
        fontSize: 16,
        fontWeight: "800",
        color: "#5f2f3a",
    },
    schemeSub: {
        fontSize: 12,
        color: "#8A8A8A",
        marginTop: 2,
    },
    activeTag: {
        backgroundColor: "#E8F5E9",
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 6,
    },
    activeTagText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#2E7D32",
    },
    progressContainer: {
        gap: 8,
    },
    progressTextRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    progressText: {
        fontSize: 12,
        color: "#5f2f3a",
        fontWeight: "600",
    },
    progressPercentage: {
        fontSize: 12,
        color: "#5f2f3a",
        fontWeight: "700",
    },
    progressBarBg: {
        height: 8,
        backgroundColor: "#FAF6EA",
        borderRadius: 4,
        overflow: "hidden",
    },
    progressBarFill: {
        height: "100%",
        backgroundColor: "#EFCB4D",
        borderRadius: 4,
    },
    payButton: {
        backgroundColor: "#5f2f3a",
        borderRadius: 14,
        paddingVertical: 14,
        paddingHorizontal: 16,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
    },
    payButtonText: {
        color: "#EFCB4D",
        fontSize: 14,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "800",
        color: "#5f2f3a",
        marginTop: 8,
    },
    menuGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 15,
    },
    menuItem: {
        width: "47%",
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 16,
        borderWidth: 1,
        borderColor: "#FAF6EA",
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        shadowColor: "#5f2f3a",
        shadowOpacity: 0.02,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 4 },
        elevation: 2,
    },
    menuIconContainer: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: "#FAF6EA",
        alignItems: "center",
        justifyContent: "center",
    },
    menuTextContainer: {
        flex: 1,
    },
    menuItemTitle: {
        fontSize: 13,
        fontFamily: "Poppins-Medium",
        color: "#5f2f3a",
    },
    menuItemDesc: {
        fontSize: 10,
        color: "#8A8A8A",
        marginTop: 2,
    },
});
