import { useAppTheme } from "@/hooks/useAppTheme";
import api from "@/lib/api";
import { logoutUser } from "@/lib/auth";
import { selectors, setError, setLoader, updateProfile } from "@/redux/slice/customerSlice";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Card, HelperText } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";

// Components
import AddressManager from "@/components/Profile/AddressManager";
import ProfileEdit from "@/components/Profile/ProfileEdit";
import ProfileView from "@/components/Profile/ProfileView";
import { useRouter } from "expo-router";

const CustomerProfile = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const theme = useAppTheme();
  const profile = useSelector(selectors.selectCustomerProfile);
  const points = useSelector(selectors.selectCustomerPoints);
  const error = useSelector(selectors.selectCustomerError);
  const [isEditing, setIsEditing] = useState(false);

  if (!profile) return null;

  const handleLogout = () => {
    logoutUser();
    router.replace('/')
  };

  const handleSave = async (values: any) => {
    try {
      dispatch(setLoader(true));
      dispatch(setError(null));

      const profileData = {
        ...values,
        date_of_birth: values.date_of_birth || null,
        profile_pic_url: values.profile_pic_url || profile.profile_pic_url,
      };

      const response = await api.post("/customer/update", profileData);

      dispatch(updateProfile(response.customer));
      setIsEditing(false);
    } catch (err: any) {
      console.error("Failed to update profile:", err);
      const errorMessage =
        err.message || "Failed to update profile. Please try again.";
      dispatch(setError(errorMessage));
    } finally {
      dispatch(setLoader(false));
    }
  };

  return (
    <View style={styles.container}>
      <Card mode="elevated" style={[{ padding: theme.spacing.md, backgroundColor: theme.colors.surface, borderRadius: theme.roundness }]}>
        {!isEditing ? (
          <ProfileView
            profile={profile}
            points={points}
            onEdit={() => setIsEditing(true)}
            onLogout={handleLogout}
          />
        ) : (
          <ProfileEdit
            profile={profile}
            onSave={handleSave}
            onCancel={() => setIsEditing(false)}
          />
        )}
      </Card>

      <AddressManager />

      {error && (
        <HelperText type="error" visible={true}>
          {error}
        </HelperText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
    flex: 1,
  },
});

export default CustomerProfile;
