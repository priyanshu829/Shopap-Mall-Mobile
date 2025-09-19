import { useAppTheme } from "@/hooks/useAppTheme";
import api from "@/lib/api";
import { Customer } from "@/types/customer";
import DateTimePicker from "@react-native-community/datetimepicker";
import dayjs from "dayjs";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { ActivityIndicator, Avatar, Button, RadioButton, Text, TextInput, } from "react-native-paper";

interface ProfileEditProps {
    profile: Customer;
    onSave: (values: any) => void;
    onCancel: () => void;
}

const ProfileEdit = ({ profile, onSave, onCancel }: ProfileEditProps) => {
    const theme = useAppTheme();
    const [firstName, setFirstName] = useState(profile.first_name || "");
    const [lastName, setLastName] = useState(profile.last_name || "");
    const [email, setEmail] = useState(profile.email || "");
    const [gender, setGender] = useState(profile.gender || "");
    const [dob, setDob] = useState(profile.date_of_birth ? new Date(profile.date_of_birth) : undefined);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [profilePic, setProfilePic] = useState(profile.profile_pic_url || "");
    const [uploading, setUploading] = useState(false);

    // Image Picker + Upload
    const handleImagePick = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permissionResult.granted) {
            alert("Permission to access gallery is required!");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.7,
        });

        if (!result.canceled) {
            try {
                setUploading(true);
                const uri = result.assets[0].uri;
                const file: any = {
                    uri,
                    name: "profile.jpg",
                    type: "image/jpeg",
                };

                const formData = new FormData();
                formData.append("file", file as any);

                const response = await api.post("/asset/upload", formData, true);
                setProfilePic(response);
            } catch (err) {
                console.error("Image upload failed:", err);
            } finally {
                setUploading(false);
            }
        }
    };

    const handleSave = () => {
        onSave({
            first_name: firstName,
            last_name: lastName,
            email,
            gender,
            date_of_birth: dob ? dayjs(dob).format("YYYY-MM-DD") : null,
            profile_pic_url: profilePic,
        });
    };

    return (
        <View style={styles.container}>
            {/* Profile Picture + Phone */}
            <View style={styles.avatarRow}>
                <View style={styles.avatarWrapper}>
                    {uploading ? (
                        <ActivityIndicator size="large" color={theme.colors.primary} />
                    ) : (
                        <Avatar.Image size={120} source={profilePic ? { uri: profilePic } : { uri: "@assets/images/avatar-placeholder.png" }} />
                    )}

                    <TouchableOpacity style={styles.cameraButton} onPress={handleImagePick} disabled={uploading}>
                        <Text style={{ color: theme.colors.primary }}>📷</Text>
                    </TouchableOpacity>
                </View>
                <Text style={styles.phone}>{profile.phone}</Text>
            </View>

            {/* Form Fields */}
            <TextInput
                label="First Name"
                mode="outlined"
                value={firstName}
                onChangeText={setFirstName}
                style={styles.input}
            />
            <TextInput
                label="Last Name"
                mode="outlined"
                value={lastName}
                onChangeText={setLastName}
                style={styles.input}
            />
            <TextInput
                label="Email"
                mode="outlined"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
                keyboardType="email-address"
            />

            {/* Date of Birth */}
            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                <TextInput
                    label="Date of Birth"
                    mode="outlined"
                    value={dob ? dayjs(dob).format("YYYY-MM-DD") : ""}
                    style={styles.input}
                    editable={false}
                    right={<TextInput.Icon icon="calendar" />}
                />
            </TouchableOpacity>
            {showDatePicker && (
                <DateTimePicker
                    value={dob || new Date()}
                    mode="date"
                    display="spinner"
                    maximumDate={new Date()}
                    onChange={(event, selectedDate) => {
                        setShowDatePicker(false);
                        if (selectedDate) setDob(selectedDate);
                    }}
                />
            )}

            {/* Gender */}
            <View style={styles.radioGroup}>
                <Text style={{ marginBottom: 8 }}>Gender</Text>
                <RadioButton.Group onValueChange={setGender} value={gender}>
                    <View style={styles.radioRow}>
                        <RadioButton value="male" />
                        <Text>Male</Text>
                    </View>
                    <View style={styles.radioRow}>
                        <RadioButton value="female" />
                        <Text>Female</Text>
                    </View>
                    <View style={styles.radioRow}>
                        <RadioButton value="other" />
                        <Text>Other</Text>
                    </View>
                </RadioButton.Group>
            </View>

            {/* Action Buttons */}
            <View style={styles.buttonRow}>
                <Button mode="outlined" onPress={onCancel} style={{ flex: 1 }}>
                    Cancel
                </Button>
                <Button mode="contained" onPress={handleSave} style={{ flex: 1, marginLeft: 12 }}>
                    Save Changes
                </Button>
            </View>
        </View>
    );
};

export default ProfileEdit;

const styles = StyleSheet.create({
    container: {
        // padding: 16,
    },
    avatarRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 24,
    },
    avatarWrapper: {
        position: "relative",
    },
    cameraButton: {
        position: "absolute",
        bottom: 8,
        right: 8,
        backgroundColor: "#fff",
        padding: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#B8131B",
        elevation: 3,
    },
    phone: {
        marginLeft: 16,
        fontWeight: "600",
        fontSize: 16,
    },
    input: {
        marginBottom: 16,
    },
    radioGroup: {
        marginBottom: 24,
    },
    radioRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    buttonRow: {
        flexDirection: "row",
        justifyContent: "flex-end",
        marginTop: 16,
    },
});
