import React from "react";
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import theme from "@/constants/theme";
import ScreenHeader from "@/components/common/ScreenHeader";
import OrderTimeline from "@/components/order/OrderTimeline";
import OrderSummaryCard from "@/components/order/OrderSummaryCard";
import useOrderTracking from "@/hooks/useOrderTracking";
import formatDate from "@/utils/formatDate";

const OrderDetailScreen = ({ route, navigation }) => {
  const { orderId } = route.params || {};
  const { order, loading, error } = useOrderTracking(orderId);

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </SafeAreaView>
    );
  }

  if (error || !order) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.errorText}>{error || "Order not found"}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScreenHeader 
        title={`Order #${order.invoiceNumber}`} 
        onBackPress={() => navigation.goBack()} 
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tracking Status</Text>
          <OrderTimeline 
            statusHistory={order.statusHistory} 
            currentStatus={order.status} 
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <OrderSummaryCard 
            invoiceNumber={order.invoiceNumber}
            paymentMethod={order.paymentMethod}
            total={order.total}
            estimatedDelivery={order.estimatedDelivery}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Details</Text>
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Placed On</Text>
              <Text style={styles.detailValue}>{formatDate(order.placedAt)}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Payment Method</Text>
              <Text style={styles.detailValue}>{order.paymentMethod}</Text>
            </View>
            {order.estimatedDelivery && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Estimated Delivery</Text>
                <Text style={styles.detailValue}>{order.estimatedDelivery}</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.md,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.background,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSizeMD,
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
  },
  detailsCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    ...theme.shadows.card,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: theme.spacing.xs,
  },
  detailLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSizeSM,
  },
  detailValue: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSizeSM,
    fontWeight: theme.typography.fontWeightMedium,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: theme.typography.fontSizeMD,
  },
});

export default OrderDetailScreen;
