import { useAppTheme } from '@/hooks/useAppTheme';
import { selectors as customerSelector } from '@/redux/slice/customerSlice';
import { Redirect } from 'expo-router';
import React, { ReactNode, useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useSelector } from 'react-redux';

type Props = {
    children: ReactNode;
};

export default function ProtectedRoute({ children }: Props) {
    const theme = useAppTheme();
    const isAuthenticated = useSelector(customerSelector.selectIsAuthenticated);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        // small delay to ensure redux state is ready
        setHydrated(true);
    }, []);

    if (!hydrated) {
        return (
            <View
                style={{
                    backgroundColor: theme.colors.background,
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <ActivityIndicator size="large" color={theme.colors.onBackground} />
            </View>
        );
    }

    if (!isAuthenticated) {
        return <Redirect href="/auth-screen" />;
    }

    return <>{children}</>;
}
