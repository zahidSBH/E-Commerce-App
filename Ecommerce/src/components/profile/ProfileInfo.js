import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/constants/theme";

const ProfileInfo = ({ profile }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{profile?.fullName ?? ""}</Text>
      <View style={styles.emailRow}>
        <Ionicons
          name="mail-outline"
          size={theme.iconSizes.xs}
          color={theme.colors.textMuted}
        />
        <Text style={styles.email}>{profile?.email ?? ""}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.lg,
  },
  name: {
    fontSize: theme.typography.fontSizeXXL,
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.textPrimary,
    letterSpacing: -0.5,
  },
  emailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.xs,
  },
  email: {
    fontSize: theme.typography.fontSizeSM,
    color: theme.colors.textMuted,
    letterSpacing: 0.2,
  },
});

export default ProfileInfo;
