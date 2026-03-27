import React from "react";
import { TouchableOpacity, StyleSheet, View, Text } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/constants/theme";

const ProfileImagePicker = ({ onImageSelected }) => {
  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (status !== "granted") {
        alert("Permission to access media library is required!");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"], 
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!result.canceled) {
        onImageSelected(result.assets[0].uri);
      }
    } catch (err) {
      console.error("pickImage error:", err);
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={pickImage}>
      <View style={styles.iconContainer}>
        <Ionicons name="camera-outline" size={theme.iconSizes.sm + 2} color={theme.colors.white} />
      </View>
      <Text style={styles.text}>Change Photo</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: theme.spacing.lg,
    gap: theme.spacing.xs,
  },
  iconContainer: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
  },
  text: {
    color: theme.colors.primary,
    fontSize: theme.typography.fontSizeSM,
    fontWeight: theme.typography.fontWeightSemiBold,
  },
});

export default ProfileImagePicker;