import { AppIcon, AppTextInput } from "@/components/common";
import { useAppTheme } from "@/hooks/useAppTheme";
import React from "react";
import { Modal, StyleSheet, View } from "react-native";
import { Button, Divider, IconButton, RadioButton, Text } from "react-native-paper";
import { Dropdown } from "../common/DropDown";

type Category = { id: string; name: string };

type FilterDrawerProps = {
    visible: boolean;
    onClose: () => void;
    categories: Category[];
    categoryId: string;
    setCategoryId: (id: string) => void;
    productType: string;
    setProductType: (type: string) => void;
    priceRange: [number, number];
    setPriceRange: (range: [number, number]) => void;
    onReset: () => void;
    onApply: () => void;
};

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
    visible,
    onClose,
    categories,
    categoryId,
    setCategoryId,
    productType,
    setProductType,
    priceRange,
    setPriceRange,
    onReset,
    onApply,
}) => {
    const theme = useAppTheme();
    const [min, max] = priceRange;
    console.log('categories', categories[0]?.id, categories[0]?.name)

    return (
        <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
            <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={[styles.headerText, { color: theme.colors.onBackground }]}>
                        Filter Products
                    </Text>
                    <IconButton icon={({ color, size }) => (
                        <AppIcon name={"CLOSE"} size={size} color={theme.colors.primary} />
                    )}
                        onPress={onClose} />
                </View>

                <Divider />

                {/* Category Dropdown */}
                <View style={styles.section}>
                    <Text style={styles.label}>Category</Text>
                    <Dropdown
                        options={categories.map((c) => ({ label: c.name, value: c.id }))}
                        selected={categoryId}
                        onChange={(val) => setCategoryId(val as string)}
                    />
                </View>

                <Divider />

                {/* Product Type */}
                <View style={styles.section}>
                    <Text style={styles.label}>Product Type</Text>
                    <RadioButton.Group
                        onValueChange={(val) => setProductType(val == "all" ? "" : val)}
                        value={productType || "all"}
                    >
                        <RadioButton.Item label="All" value="all" />
                        <RadioButton.Item label="product" value="product" />
                        <RadioButton.Item label="Services" value="service" />
                    </RadioButton.Group>
                </View>

                <Divider />

                {/* Price Range */}
                <View style={styles.section}>
                    <Text style={styles.label}>Price Range</Text>
                    {/* <Slider
                        style={{ width: "100%", height: 40 }}
                        minimumValue={0}
                        maximumValue={10000}
                        step={1}
                        value={max}
                        minimumTrackTintColor={theme.colors.primary}
                        maximumTrackTintColor={theme.colors.surfaceVariant}
                        onValueChange={(val) => setPriceRange([min, val])}
                    /> */}
                    <View style={styles.priceRow}>
                        <AppTextInput
                            value={String(min)}
                            onChangeText={(val) => setPriceRange([Number(val) > max ? max : Number(val) || 0, max])}
                            keyboardType="numeric"
                            style={styles.priceInput}
                            label={"Min"}
                        />
                        <AppTextInput
                            value={String(max)}
                            onChangeText={(val) => setPriceRange([min, Number(val) < min ? min : Number(val) || 10000])}
                            keyboardType="numeric"
                            style={styles.priceInput}
                            label={"Max"}
                        />
                    </View>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Button mode="outlined" onPress={onReset}>
                        Reset All
                    </Button>
                    <Button mode="contained" onPress={onApply}>
                        Apply Filters
                    </Button>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    headerText: {
        fontSize: 18,
        fontWeight: "600",
    },
    section: {
        marginVertical: 12,
    },
    label: {
        fontSize: 16,
        fontWeight: "500",
        marginBottom: 8,
    },
    priceRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 8,
    },
    priceInput: {
        flex: 1,
        marginHorizontal: 4,
    },
    footer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: "auto",
        paddingVertical: 12,
    },
});
