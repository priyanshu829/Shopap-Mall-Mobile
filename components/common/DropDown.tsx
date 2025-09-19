import { useAppTheme } from "@/hooks/useAppTheme";
import React from "react";
import { StyleProp, ViewStyle } from "react-native";
import { MultiSelect, Dropdown as RNEDropdown } from "react-native-element-dropdown";

export type DropdownOption = {
    label: string;
    value: string;
};

type DropdownProps = {
    options: DropdownOption[];
    selected: string | string[]; // single: string, multi: string[]
    onChange: (value: string | string[]) => void;
    multiSelect?: boolean;
    placeholder?: string;
    style?: StyleProp<ViewStyle>;
};

export const Dropdown: React.FC<DropdownProps> = ({
    options,
    selected,
    onChange,
    multiSelect = false,
    placeholder = "Select...",
    style,
}) => {
    const theme = useAppTheme();

    const baseStyle = {
        borderWidth: 1,
        borderRadius: 8,
        borderColor: theme.colors.outline,   // ✅ use theme
        paddingHorizontal: 12,
        paddingVertical: 8,
    };

    if (multiSelect) {
        return (
            <MultiSelect
                style={[baseStyle, style]}
                placeholderStyle={{ color: theme.colors.onSurfaceVariant }}
                selectedTextStyle={{ color: theme.colors.onSurface }}
                inputSearchStyle={{ height: 40, fontSize: 14 }}
                data={options}
                labelField="label"
                valueField="value"
                placeholder={placeholder}
                search
                value={Array.isArray(selected) ? selected : []}
                onChange={onChange}
            />
        );
    }

    return (
        <RNEDropdown
            style={[baseStyle, style]}
            placeholderStyle={{ color: theme.colors.onSurfaceVariant }}
            selectedTextStyle={{ color: theme.colors.onSurface }}
            inputSearchStyle={{ height: 40, fontSize: 14 }}
            data={options}
            labelField="label"
            valueField="value"
            placeholder={placeholder}
            search
            value={typeof selected === "string" ? selected : ""}
            onChange={(item) => onChange(item.value)}
        />

    );
};
