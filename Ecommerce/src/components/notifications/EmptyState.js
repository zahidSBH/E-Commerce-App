 
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/constants/theme";

const EmptyState = () => (
  <View style={styles.centerContainer}>
    <Ionicons
      name="notifications-off-outline"
      size={theme.iconSizes.xl}
      color={theme.colors.border}
    />
    <Text style={styles.emptyText}>No notifications yet</Text>
  </View>
);

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: theme.spacing.sm,
  },
  emptyText: {
    fontSize: theme.typography.fontSizeMD,
    color: theme.colors.textMuted,
  },
});

export default React.memo(EmptyState);