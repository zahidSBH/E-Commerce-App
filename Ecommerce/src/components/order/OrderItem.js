import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import theme from "@/constants/theme";
import ProfileRoutes from "@/enums/ProfileRoutes";

import OrderItemHeader from "./item/OrderItemHeader";
import OrderItemProducts from "./item/OrderItemProducts";
import OrderItemFooter from "./item/OrderItemFooter";

const OrderItem = ({ item = {} }) => {
  const navigation = useNavigation();
  const { id, invoiceNumber, status, placedAt, items, total } = item ?? {};

  const handlePress = () => {
    navigation.navigate(ProfileRoutes.ORDER_DETAIL, { orderId: id });
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <OrderItemHeader
        invoiceNumber={invoiceNumber}
        status={status}
        placedAt={placedAt}
      />

      <View style={styles.divider} />

      <OrderItemProducts items={items} />

      <View style={styles.divider} />

      <OrderItemFooter items={items} total={total} status={status} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: theme.spacing.sm,
  },
});

export default React.memo(OrderItem);
