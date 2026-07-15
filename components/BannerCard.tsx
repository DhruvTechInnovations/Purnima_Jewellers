import React from "react";
import {
    Dimensions,
    ImageBackground,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import LinearGradient from "react-native-linear-gradient";

const { width } = Dimensions.get("window");

export default function BannerCard({
    banner,
    onPress,
}: any) {
    return (
        <TouchableOpacity
            activeOpacity={0.95}
            onPress={() => onPress(banner)}
            style={{
                width: width - 3202,
                height: 190,
                borderRadius: 24,
                overflow: "hidden",
            }}
        >
            <ImageBackground
                source={{ uri: banner.image_url }}
                style={{ flex: 1 }}
            >
                <LinearGradient
                    colors={[
                        "transparent",
                        "rgba(0,0,0,0.25)",
                        "rgba(0,0,0,0.8)",
                    ]}
                    style={{
                        flex: 1,
                        justifyContent: "flex-end",
                        padding: 20,
                    }}
                >
                    <View>
                        <Text
                            style={{
                                color: "#fff",
                                fontSize: 26,
                                fontWeight: "700",
                            }}
                        >
                            {banner.title}
                        </Text>

                        <Text
                            style={{
                                color: "#fff",
                                marginTop: 6,
                                opacity: 0.9,
                            }}
                        >
                            {banner.subtitle}
                        </Text>

                        <View
                            style={{
                                alignSelf: "flex-start",
                                marginTop: 16,
                                paddingHorizontal: 16,
                                paddingVertical: 8,
                                borderRadius: 100,
                                backgroundColor: "#D4AF37",
                            }}
                        >
                            <Text
                                style={{
                                    color: "#5f2f3a",
                                    fontWeight: "700",
                                }}
                            >
                                {banner.cta_text}
                            </Text>
                        </View>
                    </View>
                </LinearGradient>
            </ImageBackground>
        </TouchableOpacity>
    );
}