import { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";
import { TouchableOpacity, ViewStyle } from "react-native";

function CustomTabButton({ children, style, ...props }: BottomTabBarButtonProps) {
  return (
    <TouchableOpacity
      onPress={props.onPress}
    //   onLongPress={props.onLongPress}
      accessibilityRole={props.accessibilityRole}
      accessibilityState={props.accessibilityState}
      accessibilityLabel={props.accessibilityLabel}
      testID={props.testID}
      style={[
        {
          backgroundColor: "#B8131B",
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          borderBottomLeftRadius: 8,
          borderBottomRightRadius: 8,
          padding: 10,
          marginHorizontal: 10,
          alignItems: "center",
          justifyContent: "center",
        } as ViewStyle,
        style, // merge navigation-provided styles
      ]}
    >
      {children}
    </TouchableOpacity>
  );
}

export default CustomTabButton;
