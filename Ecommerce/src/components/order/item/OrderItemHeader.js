import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/constants/theme";
import OrderStatus from "@/enums/OrderStatus";
import formatDate from "@/utils/formatDate";

const getStatusColor = (status) => {
  switch (status) {
    case OrderStatus.DELIVERED:
      return { text: theme.colors.successDark, bg: theme.colors.successFaded };
    case OrderStatus.CANCELLED:
      return { text: theme.colors.error, bg: theme.colors.errorFaded };
    case OrderStatus.SHIPPED:
      return { text: theme.colors.primary, bg: theme.colors.primaryFaded };
    case OrderStatus.PROCESSING:
      return { text: theme.colors.info, bg: theme.colors.infoFaded };
    default:
      return { text: theme.colors.textSecondary, bg: theme.colors.surface };
  }
};

const OrderItemHeader = ({ invoiceNumber = "", status = "", placedAt = "" }) => {
  const statusStyle = getStatusColor(status);
  const formattedDate = formatDate(placedAt);

  return (
    <View style={styles.header}>
      <View style={styles.headerMain}>
        <View>
          <Text style={styles.invoiceNo}>{invoiceNumber ?? "N/A"}</Text>
          <Text style={styles.date}>{formattedDate}</Text>
        </View>
        <View style={styles.headerActions}>
          <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
            <Text style={[styles.statusText, { color: statusStyle.text }]}>
              {status ?? "Pending"}
            </Text>
          </View>
          <Ionicons 
            name="chevron-forward" 
            size={theme.iconSizes.sm} 
            color={theme.colors.textMuted} 
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: theme.spacing.xs,
  },
  headerMain: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
  },
  invoiceNo: {
    fontSize: theme.typography.fontSizeMD,
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.textPrimary,
  },
  date: {
    fontSize: theme.typography.fontSizeXS,
    color: theme.colors.textMuted,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: theme.typography.fontWeightBold,
    textTransform: "uppercase",
  },
});

export default React.memo(OrderItemHeader);
