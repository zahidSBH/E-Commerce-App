import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import useUserProfile from "@/hooks/useUserProfile";
import { uploadProfileImage } from "@/services/userService";

import Avatar from "@/components/profile/Avatar";
import ProfileImagePicker from "@/components/profile/ProfileImagePicker";
import ProfileForm from "@/components/profile/ProfileForm";
import theme from "@/constants/theme";

const EditProfileScreen = () => {
  const navigation = useNavigation();
  const { profile, uid, saveProfile } = useUserProfile();
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageSelected = (uri) => {
    setSelectedImage(uri);
  };

  const handleUpdateProfile = async (data) => {
    setLoading(true);
    try {
      let avatarUrl = profile.avatarUrl;

      if (selectedImage) {
        const { data: uploadedUrl, error: uploadError } = await uploadProfileImage(
          uid,
          selectedImage
        );
        if (uploadError) {
          Alert.alert("Error", uploadError);
          setLoading(false);
          return;
        }
        avatarUrl = uploadedUrl;
      }
 
      await saveProfile({ ...data, avatarUrl }).unwrap();

      Alert.alert("Success", "Profile updated successfully");
      navigation.goBack();
    } catch (error) {
      console.error("Update profile error:", error);
      Alert.alert("Error", "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.avatarWrapper}>
          <Avatar uri={selectedImage || profile?.avatarUrl} />
        </View>

        <ProfileImagePicker onImageSelected={handleImageSelected} />

        <ProfileForm
          defaultValues={profile}
          onSubmit={handleUpdateProfile}
          loading={loading}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  scrollContent: {
    padding: theme.spacing.lg,
    alignItems: "center",
  },
  avatarWrapper: {
    width: "100%",
    height: theme.sizes.iconCircleXL,
    alignItems: "center",
    justifyContent: "center",
    marginTop: theme.spacing.xl,
  },
});

export default EditProfileScreen;