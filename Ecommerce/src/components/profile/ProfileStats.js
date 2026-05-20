import React from "react";
import { View, StyleSheet } from "react-native";
import StatItem from "./StatItem";
import theme from "@/constants/theme";

const ProfileStats = ({ 
  orderCount, 
  wishlistCount, 
  onOrdersPress, 
  onWishlistPress 
}) => {
  return (
    <View style={styles.container}>
      <StatItem
        icon="bag-handle-outline"
        label="Orders"
        value={orderCount}
        onPress={onOrdersPress}
        highlight={true}
      />
      <View style={styles.statDivider} />
      <StatItem
        icon="heart-outline"
        label="Wishlist"
        value={wishlistCount.toString()}
        onPress={onWishlistPress}
        highlight={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom: theme.spacing.lg,
  },
  statDivider: {
    width: theme.borderWidth.sm,
    height: theme.sizes.iconButton,
    backgroundColor: theme.colors.border,
  },
});

export default ProfileStats;
