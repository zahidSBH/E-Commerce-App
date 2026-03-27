import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/constants/theme";
import SliceStatus from "@/enums/SliceStatus";
import StatusGrid from "./orders/StatusGrid";

const OrderStatusManager = ({
  currentStatus = null,
  selectedStatus = null,
  onStatusSelect = () => {},
  onUpdateStatus = () => {},
  updateStatus = SliceStatus.IDLE,
}) => {
  const isDisabled =
    selectedStatus === currentStatus || updateStatus === SliceStatus.LOADING;

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Ionicons
          name="refresh-circle-outline"
          size={theme.iconSizes.sm}
          color={theme.colors.primary}
        />
        <Text style={styles.sectionTitle}>Manage Status</Text>
      </View>

      <Text style={styles.currentStatusLabel}>
        Current Status:{" "}
        <Text style={styles.currentStatusValue}>{currentStatus || "N/A"}</Text>
      </Text>

      <StatusGrid
        currentStatus={currentStatus}
        selectedStatus={selectedStatus}
        onStatusSelect={onStatusSelect}
      />

      <TouchableOpacity
        style={[styles.updateButton, isDisabled && styles.updateButtonDisabled]}
        onPress={onUpdateStatus}
        disabled={isDisabled}
      >
        {updateStatus === SliceStatus.LOADING ? (
          <ActivityIndicator color={theme.colors.white} />
        ) : (
          <Text style={styles.updateButtonText}>Update Status</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: theme.elevation.sm,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSizeMD,
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.textPrimary,
  },
  currentStatusLabel: {
    fontSize: theme.typography.fontSizeSM,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
  currentStatusValue: {
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.primary,
  },
  updateButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: "center",
  },
  updateButtonDisabled: {
    opacity: 0.5,
  },
  updateButtonText: {
    color: theme.colors.white,
    fontWeight: theme.typography.fontWeightBold,
    fontSize: theme.typography.fontSizeMD,
  },
});

export default React.memo(OrderStatusManager);
