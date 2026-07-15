// import { ChevronRight } from "lucide-react-native";
// import React from "react";
// import {
//     Dimensions,
//     ImageBackground,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import LinearGradient from "react-native-linear-gradient";
// import { Text } from "../theme/theme";

// const { width } = Dimensions.get("window");

// export interface Banner {
//     id: string;
//     title: string;
//     subtitle?: string;
//     image_url: string;

//     cta_text?: string;

//     background_color?: string;
//     text_color?: string;

//     action_type:
//     | "product"
//     | "category"
//     | "scheme"
//     | "url"
//     | "screen";

//     action_value: string;
// }

// type Props = {
//     banner: Banner;
//     onPress: (banner: Banner) => void;
// };

// export default function CampaignBanner({
//     banner,
//     onPress,
// }: Props) {
//     return (

//         <TouchableOpacity
//             activeOpacity={0.95}
//             onPress={() => onPress(banner)}
//             style={{
//                 width: width - 32,
//                 height: 190,
//                 borderRadius: 24,
//                 overflow: "hidden",
//             }}
//         >
//             <ImageBackground
//                 source={{ uri: banner.image_url }}
//                 resizeMode="cover"
//                 style={{
//                     flex: 1,
//                 }}
//             >
//                 {/* Dark overlay */}
//                 <LinearGradient
//                     colors={[
//                         "rgba(0,0,0,0.15)",
//                         "rgba(0,0,0,0.45)",
//                         "rgba(0,0,0,0.75)",
//                     ]}
//                     style={{
//                         flex: 1,
//                         justifyContent: "flex-end",
//                         padding: 20,
//                     }}
//                 >
//                     <View>
//                         <Text
//                             style={{
//                                 color: banner.text_color || "#FFFFFF",
//                                 fontSize: 24,
//                                 fontWeight: "700",
//                             }}
//                         >
//                             {banner.title}
//                         </Text>

//                         {!!banner.subtitle && (
//                             <Text
//                                 style={{
//                                     color: "rgba(255,255,255,0.85)",
//                                     marginTop: 6,
//                                     fontSize: 14,
//                                     lineHeight: 20,
//                                 }}
//                             >
//                                 {banner.subtitle}
//                             </Text>
//                         )}

//                         {!!banner.cta_text && (
//                             <View
//                                 style={{
//                                     marginTop: 16,
//                                     alignSelf: "flex-start",
//                                     flexDirection: "row",
//                                     alignItems: "center",
//                                     backgroundColor: "rgba(255,255,255,0.15)",
//                                     paddingHorizontal: 14,
//                                     paddingVertical: 8,
//                                     borderRadius: 100,
//                                 }}
//                             >
//                                 <Text
//                                     style={{
//                                         color: "#fff",
//                                         fontWeight: "600",
//                                         marginRight: 6,
//                                     }}
//                                 >
//                                     {banner.cta_text}
//                                 </Text>

//                                 <ChevronRight
//                                     size={16}
//                                     color="#FFFFFF"
//                                 />
//                             </View>
//                         )}
//                     </View>
//                 </LinearGradient>
//             </ImageBackground>
//         </TouchableOpacity>
//     );
// }
import React, { useEffect, useState } from "react";
import {
    Dimensions,
    FlatList
} from "react-native";
import BannerCard from "./BannerCard";

const { width } = Dimensions.get("window");

export default function BannerCarousel() {
    const API_URL = `http://10.0.2.2:3005/api/v1/banners`;
    // const prod_url = 'https://5dca-2405-201-c403-702b-6d49-829-ee22-da69.ngrok-free.app'
    const [banners, setBanners] = useState([]);

    const loadBanners = async () => {
        const response = await fetch(
            `${API_URL}`
        );

        const data = await response.json();
        console.log('data from config', data.data)
        if (data.success) {
            setBanners(data.data);
        }
    }

    useEffect(() => {
        loadBanners();
    }, []);

    useEffect(() => { console.log('banners', banners.length) }, [banners])

    return (
        <FlatList
            horizontal
            pagingEnabled
            snapToInterval={width - 32}
            decelerationRate="fast"
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
                paddingHorizontal: 16,
                gap: 12,
            }}
            data={banners}
            keyExtractor={(item: any) => item.id}
            renderItem={({ item }) => (
                console.log('item from render', item),
                <BannerCard
                    banner={item}
                    onPress={(banner: any) => {
                        console.log(banner);
                    }}
                />
            )}
        />
    );
}