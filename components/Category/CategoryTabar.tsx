import { useAppTheme } from "@/hooks/useAppTheme";
import { Category } from "@/types/category";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, ScrollView, View } from "react-native";
import { Text } from "react-native-paper";

type Props = {
    categories: Category[];
    activeCategory: Category | null;
    handleCategoryChange: (category: Category | null) => void;
    storeUrl: string;
};

export default function CategoryTabBar({
    categories,
    activeCategory,
    storeUrl,
    handleCategoryChange
}: Props) {
    const router = useRouter();
    const theme = useAppTheme();

    return (
        <View
            style={{
                borderBottomWidth: 1,
                borderColor: theme.colors.outlineVariant,
                backgroundColor: theme.colors.surface,
            }}
        >
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                    paddingHorizontal: theme.spacing.sm,
                    alignItems: "center",
                }}
            >
                {categories.map((category) => {
                    const isActive = activeCategory?.id === category.id;
                    return (
                        <Pressable
                            key={category.id}
                            onPress={() =>
                                // router.push(`/store/${storeUrl}/category/${category.url}`)
                                handleCategoryChange(category)
                            }
                            style={{
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                paddingVertical: theme.spacing.sm,
                                paddingHorizontal: theme.spacing.md,
                                borderBottomWidth: 2,
                                borderBottomColor: isActive
                                    ? theme.colors.primary
                                    : "transparent",
                                marginRight: theme.spacing.md,
                            }}
                        >
                            {/* Icon */}
                            <View
                                style={{
                                    marginBottom: theme.spacing.xs,
                                    width: 36,
                                    height: 36,
                                    borderRadius: 18,
                                    overflow: "hidden",
                                    borderWidth: 1,
                                    borderColor: isActive
                                        ? theme.colors.primary
                                        : theme.colors.outlineVariant,
                                    backgroundColor: "#f0f0f0",
                                    justifyContent: "center",
                                    alignItems: "center",
                                }}
                            >
                                {category.img_url || category.icon_url ? (
                                    <Image
                                        source={{ uri: category.img_url || category.icon_url }}
                                        style={{ width: "100%", height: "100%" }}
                                        resizeMode="cover"
                                    />
                                ) : (
                                    <Text style={{ fontSize: 16 }}>📦</Text>
                                )}
                            </View>

                            {/* Label */}
                            <Text
                                style={{
                                    fontSize: 12,
                                    fontWeight: isActive ? "600" : "400",
                                    color: isActive
                                        ? theme.colors.primary
                                        : theme.colors.onSurface,
                                }}
                                numberOfLines={1}
                            >
                                {category.name}
                            </Text>
                        </Pressable>
                    );
                })}
            </ScrollView>
        </View>
    );
}


// import { useAppTheme } from "@/hooks/useAppTheme";
// import { Category } from "@/types/category";
// import { useRouter } from "expo-router";
// import React from "react";
// import { Image, Pressable, ScrollView, View } from "react-native";
// import { IconButton, Text } from "react-native-paper";

// type Props = {
//     categories: Category[];
//     activeCategory: Category | null;
//     storeUrl: string;
// };

// export default function CategorySidebar({
//     categories,
//     activeCategory,
//     storeUrl,
// }: Props) {
//     const router = useRouter();
//     const theme = useAppTheme();

//     const handleBackClick = () => {
//         router.push(`/store/${storeUrl}`);
//     };

//     return (
//         <View
//             style={{
//                 height: "100%",
//                 flexDirection: "column",
//                 backgroundColor: theme.colors.surface,
//                 borderRightWidth: 1,
//                 borderColor: theme.colors.outlineVariant,
//             }}
//         >
//             {/* Back Button */}
//             <View
//                 style={{
//                     padding: theme.spacing.md,
//                     height: 80,
//                     borderBottomWidth: 1,
//                     borderColor: theme.colors.outlineVariant,
//                 }}
//             >
//                 <IconButton
//                     icon="arrow-left"
//                     mode="contained"
//                     containerColor={theme.colors.primary}
//                     iconColor={theme.colors.onPrimary}
//                     size={28}
//                     style={{
//                         width: "100%",
//                         height: 48,
//                         borderRadius: theme.borderRadius.medium,
//                         justifyContent: "center",
//                         alignItems: "center",
//                     }}
//                     onPress={handleBackClick}
//                 />
//             </View>

//             {/* Categories List */}
//             <ScrollView
//                 style={{ flex: 1 }}
//                 contentContainerStyle={{
//                     padding: theme.spacing.sm,
//                 }}
//             >
//                 {categories.map((category) => {
//                     const isActive = activeCategory?.id === category.id;
//                     return (
//                         <Pressable
//                             key={category.id}
//                             onPress={() =>
//                                 router.push(`/store/${storeUrl}/category/${category.url}`)
//                             }
//                             style={{
//                                 flexDirection: "column",
//                                 alignItems: "center",
//                                 justifyContent: "center",
//                                 paddingVertical: theme.spacing.sm,
//                                 paddingHorizontal: theme.spacing.xs,
//                                 borderRadius: theme.borderRadius.medium,
//                                 backgroundColor: isActive
//                                     ? theme.colors.primaryContainer
//                                     : "transparent",
//                                 borderWidth: 1,
//                                 borderColor: isActive
//                                     ? theme.colors.primary
//                                     : "transparent",
//                                 marginBottom: theme.spacing.sm,
//                                 minHeight: 80,
//                             }}
//                         >
//                             {/* Category Icon */}
//                             <View
//                                 style={{
//                                     marginBottom: theme.spacing.xs,
//                                     width: 40,
//                                     height: 40,
//                                     borderRadius: 20,
//                                     overflow: "hidden",
//                                     borderWidth: 1,
//                                     borderColor: isActive
//                                         ? theme.colors.primary
//                                         : theme.colors.outlineVariant,
//                                     backgroundColor: "#f0f0f0",
//                                     justifyContent: "center",
//                                     alignItems: "center",
//                                 }}
//                             >
//                                 {category.img_url || category.icon_url ? (
//                                     <Image
//                                         source={{ uri: category.img_url || category.icon_url }}
//                                         style={{ width: "100%", height: "100%" }}
//                                         resizeMode="cover"
//                                     />
//                                 ) : (
//                                     <Text style={{ fontSize: 18, color: "#666" }}>📦</Text>
//                                 )}
//                             </View>

//                             {/* Category Name */}
//                             <Text
//                                 style={{
//                                     fontSize: 10,
//                                     fontWeight: isActive ? "600" : "400",
//                                     color: isActive ? theme.colors.primary : theme.colors.onSurface,
//                                     textAlign: "center",
//                                 }}
//                                 numberOfLines={2}
//                             >
//                                 {category.name}
//                             </Text>
//                         </Pressable>
//                     );
//                 })}
//             </ScrollView>
//         </View>
//     );
// }
