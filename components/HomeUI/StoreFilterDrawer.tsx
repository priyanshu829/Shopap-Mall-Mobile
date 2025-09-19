import { useAppTheme } from "@/hooks/useAppTheme";
import React, { useEffect, useRef } from "react";
import {
    Animated,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";
import { Portal } from "react-native-paper"; // 👈 import Portal
import StoreFilters, { StoreFiltersProps } from "./StoreFilters";

type FilterDrawerProps = StoreFiltersProps & {
    onClose: () => void;
};

export default function FilterDrawer({
    onClose,
    ...filterProps
}: FilterDrawerProps) {
    const theme = useAppTheme();
    const translateX = useRef(new Animated.Value(-400)).current; // start off-screen (left)

    useEffect(() => {
        Animated.timing(translateX, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
        }).start();
    }, []);

    const handleClose = () => {
        Animated.timing(translateX, {
            toValue: -400,
            duration: 200,
            useNativeDriver: true,
        }).start(() => onClose());
    };

    return (
        <Portal>
            <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
                <TouchableOpacity
                    style={styles.overlay}
                    activeOpacity={1}
                    onPress={handleClose}
                >
                    <Animated.View
                        style={[
                            styles.drawer,
                            {
                                backgroundColor: theme.colors.surface,
                                transform: [{ translateX }],
                            },
                        ]}
                    >
                        <StoreFilters {...filterProps} />
                    </Animated.View>
                </TouchableOpacity>
            </View>
        </Portal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0,0,0,0.4)",
        zIndex: 1000,
    },
    drawer: {
        position: "absolute",
        top: 0,
        left: 0, // 👈 drawer slides in from the left
        bottom: 0,
        width: "80%",
        borderTopRightRadius: 16,
        borderBottomRightRadius: 16,
        overflow: "hidden",
        elevation: 10,
    },
});


// import { useAppTheme } from "@/hooks/useAppTheme";
// import React, { useEffect, useRef } from "react";
// import {
//     Animated,
//     StyleSheet,
//     TouchableOpacity
// } from "react-native";
// import StoreFilters, { StoreFiltersProps } from "./StoreFilters";

// type FilterDrawerProps = StoreFiltersProps & {
//     onClose: () => void;
// };

// export default function FilterDrawer({
//     onClose,
//     ...filterProps
// }: FilterDrawerProps) {
//     const theme = useAppTheme();
//     const translateX = useRef(new Animated.Value(-400)).current; // start off-screen (right)

//     useEffect(() => {
//         Animated.timing(translateX, {
//             toValue: 0,
//             duration: 250,
//             useNativeDriver: true,
//         }).start();
//     }, []);

//     const handleClose = () => {
//         Animated.timing(translateX, {
//             toValue: -400,
//             duration: 200,
//             useNativeDriver: true,
//         }).start(() => onClose());
//     };

//     return (
//         <TouchableOpacity
//             style={styles.overlay}
//             activeOpacity={1}
//             onPress={handleClose}
//         >
//             <Animated.View
//                 style={[
//                     styles.drawer,
//                     {
//                         backgroundColor: theme.colors.surface,
//                         transform: [{ translateX }],
//                     },
//                 ]}
//             >
//                 <StoreFilters {...filterProps} />
//             </Animated.View>
//         </TouchableOpacity>
//     );
// }

// const styles = StyleSheet.create({
//     overlay: {
//         position: "absolute",
//         top: 0,
//         bottom: 0,
//         left: 0,
//         right: 0,
//         backgroundColor: "rgba(0,0,0,0.4)",
//         zIndex: 1000,
//     },
//     drawer: {
//         position: "absolute",
//         top: 0,
//         right: 0,
//         bottom: 0,
//         width: "80%",
//         borderTopLeftRadius: 16,
//         borderBottomLeftRadius: 16,
//         overflow: "hidden",
//         elevation: 10,
//     },
// });
