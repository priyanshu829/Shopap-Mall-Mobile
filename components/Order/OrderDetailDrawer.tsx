import { useAppTheme } from '@/hooks/useAppTheme';
import { Order } from '@/types/order';
import { useRouter } from 'expo-router'; // ✅ expo-router
import React from 'react';
import { Image, ScrollView, View } from 'react-native';
import Modal from 'react-native-modal';
import {
    Button,
    Card,
    Divider,
    Text,
} from 'react-native-paper';
import { AppIcon } from '../common';


interface Props {
    order: Order | null;
    visible: boolean;
    onClose: () => void;
}

// Helper functions
const capitalizeWords = (str: string) =>
    str.replace(/\w\S*/g, txt => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());

const formatDate = (timestamp: number) =>
    new Date(timestamp * 1000).toLocaleDateString('en-IN', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    });

const getDeliveryStatusText = (status: string) => {
    switch (status.toLowerCase()) {
        case 'delivered':
            return 'Delivered';
        case 'pending':
            return 'Order placed';
        case 'confirmed':
            return 'Confirmed';
        default:
            return capitalizeWords(status);
    }
};

const OrderDetailsDrawer: React.FC<Props> = ({ order, visible, onClose }) => {
    const theme = useAppTheme();
    const router = useRouter();

    if (!order) return null;

    const handleVisitStore = () => {
        router.push(`/store/${order.store_domain}`);
        onClose();
    };

    const isPickup = order.delivery_type === 'pickup';

    return (
        <Modal
            isVisible={visible}
            onBackdropPress={onClose}
            onBackButtonPress={onClose}
            style={{ justifyContent: 'flex-end', margin: 0 }}
        >
            <View
                style={{
                    backgroundColor: theme.colors.background,
                    borderTopLeftRadius: theme.roundness * 2,
                    borderTopRightRadius: theme.roundness * 2,
                    maxHeight: '90%',
                    paddingBottom: theme.spacing.lg,
                }}
            >
                {/* Header */}
                <View
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        padding: theme.spacing.md,
                        borderBottomWidth: 1,
                        borderColor: theme.colors.outlineVariant,
                    }}
                >
                    <View
                        style={{
                            width: 56,
                            height: 56,
                            borderRadius: theme.borderRadius.large,
                            backgroundColor: theme.colors.primary,
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginRight: theme.spacing.md,
                        }}
                    >
                        {/* Replace with your store icon */}
                        <AppIcon name="STORE" size={'LARGE'} color={theme.colors.onPrimary} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text
                            style={{
                                fontSize: 18,
                                fontWeight: '700',
                                color: theme.colors.onSurface,
                            }}
                        >
                            Order Summary
                        </Text>
                        <Text style={{ fontSize: 14, color: theme.colors.onSurfaceVariant }}>
                            {getDeliveryStatusText(order.delivery_status)} at {formatDate(order.metadata.created_at)}
                        </Text>
                    </View>
                </View>

                <ScrollView
                    contentContainerStyle={{
                        padding: theme.spacing.md,
                        gap: theme.spacing.md,
                    }}
                >
                    {/* Order Status */}
                    <Card style={{ borderRadius: theme.borderRadius.large }}>
                        <Card.Content
                            style={{ flexDirection: 'row', justifyContent: 'space-between' }}
                        >
                            {/* Replace with your <OrderStatusBadge /> */}
                            <View style={{ borderWidth: 1, borderColor: theme.semanticColors.info, paddingHorizontal: 4, borderRadius: 6, backgroundColor: theme.semanticColors.infoContainer }}>
                                <Text style={{ fontSize: 12, color: theme.semanticColors.info, }}>
                                    {capitalizeWords(order.order_status)}
                                </Text>
                            </View>
                            <Text style={{ color: theme.colors.onSurfaceVariant }}>
                                {order.order_number}
                            </Text>
                        </Card.Content>
                    </Card>

                    {/* Items */}
                    <Card style={{ borderRadius: theme.borderRadius.large }}>
                        <Card.Title
                            title={`${order.order_items.length} items in this order`}
                            titleStyle={{ fontSize: 16, fontWeight: '700' }}
                        />
                        <Card.Content>
                            {order.order_items.map(item => (
                                <View
                                    key={item.id}
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        marginBottom: theme.spacing.sm,
                                    }}
                                >
                                    <Image
                                        source={{ uri: item.product_image }}
                                        style={{
                                            width: 60,
                                            height: 60,
                                            borderRadius: theme.borderRadius.medium,
                                            marginRight: theme.spacing.sm,
                                        }}
                                    />
                                    <View style={{ flex: 1 }}>
                                        <Text style={{ fontWeight: '700', fontSize: 15 }}>
                                            {item.product_name}
                                        </Text>
                                        <Text style={{ fontSize: 13, color: theme.colors.onSurfaceVariant }}>
                                            {item.quantity} x ₹{item.selling_price}
                                        </Text>
                                        {item.tax_amount > 0 && (
                                            <Text style={{ fontSize: 12, color: theme.semanticColors.warning }}>
                                                Tax: ₹{item.tax_amount} ({item.tax_rate}%)
                                            </Text>
                                        )}
                                    </View>
                                    <Text style={{ fontWeight: '700', fontSize: 16 }}>
                                        ₹{item.total}
                                    </Text>
                                </View>
                            ))}
                        </Card.Content>
                    </Card>

                    {/* Bill Details */}
                    <Card style={{ borderRadius: theme.borderRadius.large }}>
                        <Card.Title title="Bill details" />
                        <Card.Content>
                            <View
                                style={{ flexDirection: 'row', justifyContent: 'space-between' }}
                            >
                                <Text>Item total</Text>
                                <Text style={{ fontWeight: '700' }}>₹{order.item_total}</Text>
                            </View>

                            {order.discount_amount > 0 && (
                                <View
                                    style={{ flexDirection: 'row', justifyContent: 'space-between' }}
                                >
                                    <Text style={{ color: theme.semanticColors.info }}>
                                        Product discount
                                    </Text>
                                    <Text style={{ color: theme.semanticColors.info }}>
                                        -₹{order.discount_amount}
                                    </Text>
                                </View>
                            )}

                            {order.delivery_fee > 0 && (
                                <View
                                    style={{ flexDirection: 'row', justifyContent: 'space-between' }}
                                >
                                    <Text>Delivery charges</Text>
                                    <Text>+₹{order.delivery_fee}</Text>
                                </View>
                            )}

                            {order.total_tax_amount > 0 && (
                                <View
                                    style={{ flexDirection: 'row', justifyContent: 'space-between' }}
                                >
                                    <Text>Tax</Text>
                                    <Text>+₹{order.total_tax_amount}</Text>
                                </View>
                            )}

                            <Divider style={{ marginVertical: theme.spacing.sm }} />

                            <View
                                style={{ flexDirection: 'row', justifyContent: 'space-between' }}
                            >
                                <Text style={{ fontWeight: '700', fontSize: 18 }}>Bill total</Text>
                                <Text style={{ fontWeight: '700', fontSize: 20, color: theme.semanticColors.info }}>
                                    ₹{order.total_amount}
                                </Text>
                            </View>
                        </Card.Content>
                    </Card>

                    {/* Order Details */}
                    <Card style={{ borderRadius: theme.borderRadius.large }}>
                        <Card.Title title="Order details" />
                        <Card.Content style={{ gap: theme.spacing.md }}>
                            <View>
                                <Text style={{ fontSize: 13, color: theme.colors.onSurfaceVariant }}>
                                    Order id
                                </Text>
                                <Text style={{ fontWeight: '700' }}>{order.order_number}</Text>
                            </View>

                            <View>
                                <Text style={{ fontSize: 13, color: theme.colors.onSurfaceVariant }}>
                                    Payment
                                </Text>
                                <Text style={{ fontWeight: '700', textTransform: 'capitalize' }}>
                                    {order.payment_method.replace('_', ' ')}
                                </Text>
                            </View>

                            {!isPickup && order.delivery_address?.formatted_address && (
                                <View>
                                    <Text style={{ fontSize: 13, color: theme.colors.onSurfaceVariant }}>
                                        Deliver to
                                    </Text>
                                    <Text style={{ fontWeight: '700' }}>
                                        {order.delivery_address.formatted_address}
                                    </Text>
                                </View>
                            )}

                            <View>
                                <Text style={{ fontSize: 13, color: theme.colors.onSurfaceVariant }}>
                                    Order placed
                                </Text>
                                <Text style={{ fontWeight: '700' }}>
                                    placed on {formatDate(order.metadata.created_at)}
                                </Text>
                            </View>
                        </Card.Content>
                    </Card>
                </ScrollView>

                {/* Footer */}
                <View style={{ paddingHorizontal: theme.spacing.md }}>
                    <Button
                        mode="contained"
                        onPress={handleVisitStore}

                        style={{
                            marginTop: theme.spacing.md,
                            borderRadius: theme.borderRadius.large,
                            height: 56,
                            justifyContent: "center",
                        }}
                        labelStyle={{ fontSize: 16, fontWeight: "700" }}
                    >
                        Visit Store
                    </Button>
                </View>
            </View>
        </Modal>
    );
};

export default OrderDetailsDrawer;
