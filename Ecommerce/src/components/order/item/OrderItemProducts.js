import React from "react";
import { View, Text, StyleSheet } from "react-native";
import theme from "@/constants/theme";

const OrderItemProducts = ({ items = [] }) => {
  const safeItems = items ?? [];
  const displayItems = safeItems.slice(0, 2);
  const remainingCount = safeItems.length - 2;

  return (
    <View style={styles.itemsList}>
      {displayItems.map((prod, index) => (
        <View key={`${prod.id}-${index}`} style={styles.productRow}>
          <Text style={styles.productName} numberOfLines={1}>
            {prod.name}
          </Text>
          <Text style={styles.productQty}>x{prod.quantity}</Text>
        </View>
      ))}
      {remainingCount > 0 && (
        <Text style={styles.moreItems}>
          + {remainingCount} more {remainingCount === 1 ? "item" : "items"}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  itemsList: {
    marginVertical: theme.spacing.xs,
  },
  productRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 2,
  },
  productName: {
    flex: 1,
    fontSize: theme.typography.fontSizeSM,
    color: theme.colors.textSecondary,
    marginRight: theme.spacing.md,
  },
  productQty: {
    fontSize: theme.typography.fontSizeSM,
    color: theme.colors.textMuted,
    fontWeight: theme.typography.fontWeightMedium,
  },
  moreItems: {
    fontSize: theme.typography.fontSizeXS,
    color: theme.colors.textMuted,
    fontStyle: "italic",
    marginTop: 2,
  },
});

export default React.memo(OrderItemProducts);
