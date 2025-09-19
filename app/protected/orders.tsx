// OrdersScreen.tsx
import ScreenLoader from "@/components/common/ScreenLoader";
import EmptyOrders from "@/components/Order/EmptyOrder";
import OrderCard from "@/components/Order/OrderCard";
import OrderDetailsDrawer from "@/components/Order/OrderDetailDrawer";
import { useAppTheme } from "@/hooks/useAppTheme"; // your custom hook
import api from "@/lib/api";
import { Order } from "@/types/order";
import React, { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, RefreshControl, View } from "react-native";
import { Text } from "react-native-paper";

interface OrdersResponse {
    orders: Order[];
    total: number;
}

const OrdersScreen: React.FC = () => {
    const theme = useAppTheme();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 20,
        total: 0,
        hasMore: false,
    });

    const fetchOrders = useCallback(
        async (page: number = 1, resetOrders = false) => {
            try {
                if (resetOrders) {
                    setLoading(true);
                } else {
                    setLoadingMore(true);
                }

                const params = new URLSearchParams({
                    page: page.toString(),
                    limit: pagination.pageSize.toString(),
                });

                const response: OrdersResponse = await api.get(`/order?${params}`);

                if (resetOrders) {
                    setOrders(response.orders || []);
                } else {
                    setOrders((prev) => [...prev, ...(response.orders || [])]);
                }

                setPagination((prev) => ({
                    ...prev,
                    current: page,
                    total: response.total || 0,
                    hasMore: (response.orders || []).length === pagination.pageSize,
                }));
            } catch (error) {
                console.error("Error fetching orders:", error);
                // You can use Snackbar instead of antd message
            } finally {
                setLoading(false);
                setLoadingMore(false);
            }
        },
        [pagination.pageSize]
    );

    useEffect(() => {
        fetchOrders(1, true);
    }, [fetchOrders]);

    const loadMoreOrders = () => {
        if (pagination.hasMore && !loadingMore) {
            fetchOrders(pagination.current + 1, false);
        }
    };

    const handleOrderClick = (order: Order) => {
        setSelectedOrder(order);
        setDrawerVisible(true);
    };

    const handleRefresh = () => {
        fetchOrders(1, true);
    };

    if (loading && orders.length === 0) {
        return (
            <ScreenLoader />
        );
    }

    if (!loading && orders.length === 0) {
        return <EmptyOrders onRefresh={handleRefresh} />;
    }

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <FlatList
                data={orders}
                keyExtractor={(item, index) => `${item.id}-${index}`}
                renderItem={({ item }) => (
                    <OrderCard
                        order={item}
                        onPress={() => handleOrderClick(item)}
                    />
                )}
                contentContainerStyle={{ padding: theme.spacing.md }}
                onEndReached={loadMoreOrders}
                onEndReachedThreshold={0.5}
                ListFooterComponent={
                    loadingMore ? (
                        <View style={{ padding: 20, alignItems: "center" }}>
                            <ActivityIndicator color={theme.colors.primary} />
                            <Text style={{ marginTop: 8, color: theme.colors.onSurfaceVariant }}>
                                Loading more orders...
                            </Text>
                        </View>
                    ) : null
                }
                refreshControl={
                    <RefreshControl
                        refreshing={loading}
                        onRefresh={handleRefresh}
                        colors={[theme.colors.primary]}
                    />
                }
                ListEmptyComponent={<EmptyOrders onRefresh={handleRefresh} />}
            />


            <OrderDetailsDrawer
                order={selectedOrder}
                visible={drawerVisible}
                onClose={() => setDrawerVisible(false)}
            />
        </View>
    );
};

export default OrdersScreen;
