import { useAppTheme } from '@/hooks/useAppTheme';
import { useCart } from '@/hooks/useCart';
import { cartSelectors } from '@/redux/slice/cartSlice';
import { RootState } from '@/redux/store';
import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Text } from 'react-native-paper';
import { useSelector } from 'react-redux';

interface BadgeIconProps {
    children: React.ReactNode;
    badgeCount?: number;
    showBadge?: boolean;
}

export const BadgeIcon: React.FC<BadgeIconProps> = ({
    children,
    showBadge = true
}) => {
    const theme = useAppTheme();
    const totalItems = useSelector(cartSelectors.selectTotalItems)
    const isAuthenticated = useSelector((state: RootState) => state.customer.isAuthenticated)
    const { fetchCart } = useCart()

    useEffect(() => {
        if (isAuthenticated) {
            fetchCart()
        }
    }, [isAuthenticated, fetchCart])

    return (
        <View style={{ position: 'relative' }}>
            {children}
            {showBadge && totalItems > 0 && (
                <View
                    style={{
                        position: 'absolute',
                        top: -8,
                        right: -6,
                        backgroundColor: theme.colors.primary,
                        borderRadius: 10,
                        minWidth: 20,
                        height: 20,
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderWidth: 2,
                        borderColor: theme.colors.surface,
                    }}
                >
                    <Text
                        style={{
                            color: theme.colors.onPrimary,
                            fontSize: 12,
                            fontWeight: 'bold',
                            textAlign: 'center',
                            paddingHorizontal: 4,
                        }}
                    >
                        {totalItems > 99 ? '99+' : totalItems}
                    </Text>
                </View>
            )}
        </View>
    );
};