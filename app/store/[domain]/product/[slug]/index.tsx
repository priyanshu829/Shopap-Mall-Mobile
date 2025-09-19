import { AppIcon } from "@/components/common";
import ProductCarousel from "@/components/Product/ProductCarousel";
import ProductOptions from "@/components/Product/ProductOptions";
import ProductPolicies from "@/components/Product/ProductPolicies";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useCart } from "@/hooks/useCart";
import { useStore } from "@/hooks/useStore";
import api from "@/lib/api";
import { cartSelectors } from "@/redux/slice/cartSlice";
import { RootState } from "@/redux/store";
import { Product, ProductOption } from "@/types/product";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, Share, StyleSheet, View } from "react-native";
import {
    Button,
    Snackbar,
    Text
} from "react-native-paper";
import { useSelector } from "react-redux";

export default function ProductDetailsPage() {

    const router = useRouter();
    const params = useLocalSearchParams();
    const theme = useAppTheme();
    const domain = params.domain as string;
    const slug = params.slug as string; // expo-router param name

    // States
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [selectedOptionId, setSelectedOptionId] = useState<string>("");
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [visible, setVisible] = React.useState(false);
    const [message, setMessage] = React.useState("");

    const { addToCart, updateCartItem } = useCart()
    const { selectedLocationId } = useStore()

    // Get cart state
    const cartLoading = useSelector(cartSelectors.selectCartLoading)

    // Use selectedLocationId from store context
    const currentLocationId = selectedLocationId || ''

    // Get cart item for this product at current location
    const cartItem = useSelector((state: RootState) => {
        if (!product || !currentLocationId) return null
        return cartSelectors.selectCartItem(product.id, currentLocationId, selectedOptionId || undefined)(state)
    })

    const isProductInCart = !!cartItem
    const cartItemQuantity = cartItem?.quantity || 0

    const showMessage = (msg: string) => {
        setMessage(msg);
        setVisible(true);
    };

    // Helpers
    const getSelectedOption = (): ProductOption | null => {
        if (!product?.product_options || !selectedOptionId) return null;
        return (
            product.product_options.find(
                (option: ProductOption) => option.id === selectedOptionId
            ) || null
        );
    };

    const getCurrentPrice = () => {
        const selectedOption = getSelectedOption();
        return {
            selling_price:
                selectedOption?.selling_price || product?.selling_price || 0,
            max_retail_price:
                selectedOption?.max_retail_price || product?.max_retail_price || 0,
        };
    };

    const getDiscountPercent = () => {
        const { selling_price, max_retail_price } = getCurrentPrice();
        if (max_retail_price > selling_price) {
            return Math.round(
                ((max_retail_price - selling_price) / max_retail_price) * 100
            );
        }
        return 0;
    };

    // Fetch product details
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const productData = await api.get(`/store/${domain}/product/${slug}`);

                setProduct(productData);

                if (productData.product_options?.length > 0) {
                    const firstActiveOption = productData.product_options.find(
                        (option: ProductOption) => option.active
                    );
                    if (firstActiveOption) {
                        setSelectedOptionId(firstActiveOption.id);
                    }
                }
            } catch (error) {
                showMessage("Failed to load product details.");
                console.error("Error fetching product details:", error);
            } finally {
                setLoading(false);
            }
        };

        if (domain && slug) {
            fetchData();
        }
    }, [domain, slug]);

    // Actions
    const handleAddToCart = async () => {
        if (!product || !currentLocationId) {
            alert("Please select a store location to add items to cart.");
            return;
        }

        try {
            await addToCart({
                productId: product.id,
                productOptionId: selectedOptionId || undefined,
                quantity: 1,
                locationId: currentLocationId,
            })
            const selectedOption = getSelectedOption()
            showMessage(`Added to cart: ${product.name} ${selectedOption ? `- ${selectedOption.name}` : ""}`);
        } catch (error) {
            console.error("Failed to add to cart:", error);
        }
    };

    const handleUpdateQuantity = async (newQuantity: number) => {
        if (!product || !currentLocationId || !cartItem || newQuantity < 0) return

        try {

            await updateCartItem(cartItem.id, newQuantity);

            if (newQuantity === 0) {
                const selectedOption = getSelectedOption()
                showMessage(`Removed from cart: ${product.name} ${selectedOption ? `- ${selectedOption.name}` : ""}`);
            }
        } catch (error) {
            console.error("Failed to update quantity:", error);
        }
    };

    const handleWishlistToggle = () => {
        console.log("Toggling wishlist:", product);
    };

    const handleShare = async () => {
        if (!product) return;
        try {
            await Share.share({
                message: `${product.name} - Check this out: https://shopapmall.com/store/${domain}/product/${slug}`,
            });
        } catch (error) {
            console.error("Failed to share product:", error);
        }
    };

    const handleOptionChange = (optionId: string) => {
        setSelectedOptionId(optionId);

    };

    const handleBackClick = () => {
        router.push(`/store/${domain}/product`);
    };

    const getImages = () => {
        if (!product) return [];
        const selectedOption = getSelectedOption();

        if (selectedOption?.icon_url) {
            const optionImages = [selectedOption.icon_url];
            const productImages =
                product.images?.filter((img) => img !== selectedOption.icon_url) || [];
            return [...optionImages, ...productImages];
        }

        return product.images?.length > 0
            ? product.images
            : [product.icon_url]?.filter(Boolean);
    };

    const images = getImages();
    const { selling_price, max_retail_price } = getCurrentPrice();
    const discountPercent = getDiscountPercent();

    if (loading) {
        return (
            <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
                LOADING...
            </View>
        );
    }

    if (!product) {
        return (
            <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
                Product Not Found!
            </View>
        );
    }


    return (
        <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }}>
            {/* Product Images */}
            <ProductCarousel
                product={product}
                images={images}
                discountPercent={discountPercent}
                onWishlistToggle={handleWishlistToggle}
                theme={theme}
            />

            {/* Product Info */}
            <View style={{ padding: 20 }}>
                {/* Product Name */}
                <Text variant="headlineSmall" style={{ marginBottom: 8, fontWeight: "900" }}>
                    {product.name}
                </Text>

                {/* Price Section */}
                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginBottom: 20,
                    }}
                >
                    <Text variant="headlineMedium">
                        ₹{selling_price.toLocaleString()}
                    </Text>
                    {max_retail_price > selling_price && (
                        <Text
                            style={{
                                textDecorationLine: "line-through",
                                marginLeft: 8,
                                color: theme.colors.onSurfaceVariant,
                            }}
                        >
                            ₹{max_retail_price.toLocaleString()}
                        </Text>
                    )}
                    {discountPercent > 0 && (
                        <Text
                            style={{ marginLeft: 8, color: theme.semanticColors.success }}
                        >
                            Save ₹{(max_retail_price - selling_price).toLocaleString()}
                        </Text>
                    )}
                </View>

                {/* Description Section */}
                {/* {product.description ? (
                    <ProductDescription description={product.description} />
                ) : null} */}

                {/* Product Options */}
                <ProductOptions
                    product={product}
                    selectedOptionId={selectedOptionId}
                    handleOptionChange={handleOptionChange}
                />


                {/* Cart Actions */}
                {(isProductInCart && cartItemQuantity > 0) ? (
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                            marginBottom: 16,
                        }}
                    >
                        <Button
                            mode="outlined"
                            onPress={() => handleUpdateQuantity(cartItemQuantity - 1)}
                            disabled={cartLoading}
                            style={{ borderRadius: theme.roundness }}
                            contentStyle={{ justifyContent: "center" }}
                        >
                            <AppIcon name="SUBTRACT" color={theme.colors.primary} />
                        </Button>
                        <Button
                            icon={({ color }) => <AppIcon name="CART" color={color} />}
                            // onPress={}
                            loading={cartLoading}
                            style={{
                                flex: 1,
                                marginHorizontal: 12,
                                borderRadius: theme.roundness,
                                backgroundColor: theme.colors.surfaceVariant || "#f0f0f0",

                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            {cartItemQuantity} in cart
                        </Button>
                        <Button
                            mode="outlined"
                            onPress={() => handleUpdateQuantity(cartItemQuantity + 1)}
                            disabled={cartLoading}
                            style={{ borderRadius: theme.roundness, minWidth: 48 }}
                            contentStyle={{ justifyContent: "center" }}
                        >
                            <AppIcon name="ADD" color={theme.colors.primary} />
                        </Button>
                    </View>
                ) : (
                    <Button
                        mode="contained"
                        icon={({ color }) => <AppIcon name="CART" color={color} />}
                        onPress={handleAddToCart}
                        loading={cartLoading}
                        style={{ marginBottom: 16, borderRadius: theme.roundness }}
                    >
                        Add to Cart - ₹{selling_price.toLocaleString()}
                    </Button>
                )}

                {/* Policies */}
                <ProductPolicies product={product} theme={theme} />
            </View>
            <Snackbar
                visible={visible}
                onDismiss={() => setVisible(false)}
                duration={2000}
                action={{
                    label: "OK",
                    onPress: () => setVisible(false),
                }}
            >
                {message}
            </Snackbar>
        </ScrollView>
    );

}



const styles = StyleSheet.create({
    optionRow: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 4,
    },
    icon: {
        width: 32,
        height: 32,
        marginRight: 8,
        borderRadius: 6,
        resizeMode: "contain",
    },
});