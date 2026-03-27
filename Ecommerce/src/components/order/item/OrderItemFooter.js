import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/constants/theme";
import OrderStatus from "@/enums/OrderStatus";

const getItemCountText = (items = []) => {
  const count = items.length;
  return `${count} ${count === 1 ? "item" : "items"}`;
};

const formatTotalAmount = (total = 0) => total.toFixed(2);

const OrderItemFooter = ({ items = [], total = 0, status = "" }) => {
  const itemCountText = getItemCountText(items);
  const totalAmount = formatTotalAmount(total);

  const isCompleted =
    status === OrderStatus.DELIVERED || status === OrderStatus.CANCELLED;
  const ctaText = isCompleted ? "View Details" : "Track Order";

  return (
    <View style={styles.footer}>
      <View style={styles.footerLeft}>
        <Text style={styles.itemsCount}>{itemCountText}</Text>
        <Text style={styles.totalAmount}>${totalAmount}</Text>
      </View>
      <View style={styles.ctaContainer}>
        <Text style={styles.ctaText}>{ctaText}</Text>
        <Ionicons name="arrow-forward" size={14} color={theme.colors.primary} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  footerLeft: {
    flex: 1,
  },
  itemsCount: {
    fontSize: theme.typography.fontSizeSM,
    color: theme.colors.textSecondary,
    marginBottom: 2,
  },
  totalAmount: {
    fontSize: theme.typography.fontSizeLG,
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.primary,
  },
  ctaContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 4,
  },
  ctaText: {
    fontSize: theme.typography.fontSizeSM,
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.primary,
  },
});

export default React.memo(OrderItemFooter);
