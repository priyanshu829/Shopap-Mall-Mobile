// ProductCarousel.tsx
import { Product } from "@/types/product";
import React, { useRef, useState } from "react";
import { Dimensions, Image, TouchableOpacity, View } from "react-native";
import { Chip, IconButton, Text } from "react-native-paper";
import Carousel from "react-native-reanimated-carousel";
import { AppIcon } from "../common";

interface ProductCarouselProps {
    images: string[];
    product: Product;
    discountPercent?: number;
    onWishlistToggle?: () => void;
    theme: any;
}

const { width } = Dimensions.get("window");

const ProductCarousel: React.FC<ProductCarouselProps> = ({
    images,
    product,
    discountPercent = 0,
    onWishlistToggle,
    theme,
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const carouselRef = useRef<Carousel<string>>(null);

    // Sync dots if tapped
    const handleDotPress = (index: number) => {
        setCurrentIndex(index);
        carouselRef.current?.scrollTo({ index, animated: true });
    };

    return (
        <View
            style={{ position: "relative", backgroundColor: theme.colors.surface }}
        >
            {/* Carousel */}
            <Carousel
                ref={carouselRef}
                width={width}
                height={320}
                data={images}
                scrollAnimationDuration={500}
                onSnapToItem={(index) => setCurrentIndex(index)}
                renderItem={({ item }) => (
                    <Image
                        source={{ uri: item }}
                        style={{ width: "100%", height: 320, resizeMode: "cover" }}
                    />
                )}
            />

            {/* Image Dots */}
            {images.length > 1 && (
                <View
                    style={{
                        position: "absolute",
                        bottom: 16,
                        left: "50%",
                        flexDirection: "row",
                        transform: [{ translateX: -(images.length * 6) }],
                    }}
                >
                    {images.map((_, index) => (
                        <TouchableOpacity
                            key={index}
                            onPress={() => handleDotPress(index)}
                            style={{
                                width: 8,
                                height: 8,
                                borderRadius: 4,
                                marginHorizontal: 4,
                                backgroundColor:
                                    index === currentIndex
                                        ? theme.colors.primary
                                        : "rgba(255,255,255,0.5)",
                            }}
                        />
                    ))}
                </View>
            )}

            {/* Badges */}
            <View
                style={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    flexDirection: "row",
                    gap: 8,
                }}
            >
                {discountPercent > 0 && (
                    <Chip style={{ backgroundColor: theme.colors.error }}>
                        <Text style={{ color: "white", fontWeight: "bold" }}>
                            {discountPercent}% OFF
                        </Text>
                    </Chip>
                )}
                <Chip>
                    {product.product_type === "product" ? "Product" : "Service"}
                </Chip>
            </View>

            {/* Wishlist Button */}
            <IconButton
                icon={({ color }) => <AppIcon name="FAVORITE_OUTLINE" color={theme.colors.primary} />}
                onPress={onWishlistToggle}
                style={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    backgroundColor: "rgba(255,255,255,0.9)",
                }}
            />
        </View>
    );
};

export default ProductCarousel;
