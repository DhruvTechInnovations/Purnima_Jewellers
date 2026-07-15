import { useRouter } from "expo-router";
import {
    Bell,
    ChevronRight,
    LogOut,
    Mail,
    MapPin,
    Phone,
    Settings,
    Shield,
    User,
} from "lucide-react-native";
import React from "react";
import {
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";
import { Box, Text } from "../../theme/theme";
export default function ProfileScreen() {
    const router = useRouter();

    const menuItems = [
        {
            title: "Account Settings",
            icon: Settings,
        },
        {
            title: "Notifications",
            icon: Bell,
        },
        {
            title: "Privacy & Security",
            icon: Shield,
        },
        {
            title: "Terms & Conditions",
            icon: Shield,
        },
        {
            title: "About Us",
            icon: Shield,
        },
        {
            title: "Contact Us",
            icon: Shield,
        },
    ];

    return (
        <Box style={styles.safeArea}>
            <ScrollView
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
            >
                {/* Profile Card */}
                <View

                >
                    <Box style={styles.profileCard}>
                        {/* User Info */}
                        <Box style={styles.profileContainer}>
                            <Box style={styles.avatarContainer}>
                                <User size={50} color="#7A8FA6" />
                            </Box>

                            <Box style={styles.userInfo}>
                                <Text variant="userName">
                                    Jagath Reddy
                                </Text>

                                <Text>
                                    Member since Aug 2025
                                </Text>
                            </Box>
                        </Box>

                        {/* Phone */}
                        <Box style={styles.infoCard}>
                            <Phone size={28} color="#5f2f3a" />

                            <Box style={styles.infoContent}>
                                <Text style={styles.infoLabel}>
                                    Phone Number
                                </Text>

                                <Text style={styles.infoValue}>
                                    +91 98765 43210
                                </Text>
                            </Box>
                        </Box>

                        {/* Email */}
                        <Box style={styles.infoCard}>
                            <Mail size={28} color="#5f2f3a" />

                            <Box style={styles.infoContent}>
                                <Text style={styles.infoLabel}>
                                    Email Address
                                </Text>

                                <Text style={styles.infoValue}>
                                    jagath.reddy@email.com
                                </Text>
                            </Box>
                        </Box>

                        {/* Address */}
                        <Box style={styles.infoCard}>
                            <MapPin size={28} color="#5f2f3a" />

                            <Box style={styles.infoContent}>
                                <Text style={styles.infoLabel}>
                                    Address
                                </Text>

                                <Text style={styles.infoValue}>
                                    Hyderabad, Telangana
                                </Text>
                            </Box>
                        </Box>
                    </Box>
                </View>

                {/* Stats */}
                <View style={styles.statsContainer}>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>1</Text>
                        <Text style={styles.statLabel}>
                            Active Plans
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>12.5g</Text>
                        <Text style={styles.statLabel}>
                            Gold Saved
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>75%</Text>
                        <Text style={styles.statLabel}>
                            Progress
                        </Text>
                    </View>
                </View>

                {/* Menu */}
                <View>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.menuCard}
                            activeOpacity={0.8}
                        >
                            <Box style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>

                                <View style={styles.menuIcon}>
                                    <item.icon
                                        size={24}
                                        color="#5f2f3a"
                                    />
                                </View>

                                <Text variant="statValue">
                                    {item.title}
                                </Text>
                            </Box>

                            <ChevronRight
                                size={24}
                                color="#9CA3AF"
                            />
                        </TouchableOpacity>
                    ))}
                </View>
                <Box style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 20, marginBottom: 20, borderColor: "#f40a40ff", borderWidth: 1, borderRadius: 12, padding: 10, backgroundColor: "#ffebeb" }}>
                    <LogOut />
                    <Text variant="userName">Logout</Text>
                </Box>

                <Text style={styles.footerText}>
                    Powered by Dhruvtech Innovations
                </Text>
            </ScrollView>
        </Box>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#F8F6E8",
    },

    scrollContainer: {
        padding: 20,
        paddingBottom: 40,
    },

    profileCard: {
        backgroundColor: "#FFFFFF",

        borderRadius: 32,

        padding: 24,

        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: {
            width: 0,
            height: 4,
        },

        elevation: 4,
    },

    profileContainer: {
        flexDirection: "row",
        alignItems: "center",
    },

    avatarContainer: {
        width: 90,
        height: 90,

        borderRadius: 24,

        backgroundColor: "#F9DB72",

        justifyContent: "center",
        alignItems: "center",
    },

    userInfo: {
        marginLeft: 20,
        flex: 1,
    },

    userName: {
        fontSize: 24,
        fontFamily: "Poppins-Bold",
        color: "#5f2f3a",
    },

    memberSince: {
        fontSize: 16,
        color: "#6B7280",
        marginTop: 4,
    },

    infoCard: {
        flexDirection: "row",
        alignItems: "center",

        backgroundColor: "#F8F4D8",

        borderRadius: 24,

        paddingVertical: 18,
        paddingHorizontal: 20,

        marginTop: 18,
    },

    infoContent: {
        marginLeft: 16,
        flex: 1,
    },

    infoLabel: {
        fontSize: 16,
        color: "#56607A",
        fontFamily: "Poppins-Medium",
    },

    infoValue: {
        fontSize: 18,
        color: "#5f2f3a",
        fontFamily: "Poppins-Bold",
    },

    statsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",

        marginTop: 24,
        marginBottom: 24,
    },

    statCard: {
        width: "31%",

        backgroundColor: "#FFFFFF",

        borderRadius: 24,

        paddingVertical: 24,

        alignItems: "center",

        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 10,
        shadowOffset: {
            width: 0,
            height: 3,
        },

        elevation: 3,
    },

    statValue: {
        fontSize: 34,
        fontFamily: "Poppins-Bold",
        color: "#5f2f3a",
    },

    statLabel: {
        marginTop: 6,

        fontSize: 14,
        textAlign: "center",

        color: "#4B5563",
    },

    menuCard: {
        backgroundColor: "#FFFFFF",

        borderRadius: 24,

        padding: 20,

        flexDirection: "row",
        alignItems: "center",

        marginBottom: 16,

        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 8,
        shadowOffset: {
            width: 0,
            height: 3,
        },

        elevation: 2,
        justifyContent: "space-between",
    },

    menuIcon: {
        width: 50,
        height: 50,

        borderRadius: 16,

        backgroundColor: "#F8F4D8",

        justifyContent: "center",
        alignItems: "center",
    },

    menuTitle: {
        flex: 1,

        marginLeft: 16,

        fontSize: 20,

        color: "#5f2f3a",

        fontFamily: "Poppins-SemiBold",
    },

    footerText: {
        textAlign: "center",

        marginTop: 12,

        color: "#9CA3AF",

        fontSize: 13,
    },
    logout: {
        borderWidth: 1,
        borderColor: "red",
        borderRadius: 20,
        padding: 20,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f7e6e6ff",


    }

});