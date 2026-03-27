import React, { useMemo } from "react";
import { View, StyleSheet } from "react-native";
import theme from "@/constants/theme";
import OrderStatus, { OrderStatusTransitions } from "@/enums/OrderStatus";
import StatusButton from "./StatusButton";

const STATUS_LIST = Object.values(OrderStatus);

const StatusGrid = ({
  currentStatus = "",
  selectedStatus = "",
  onStatusSelect = () => {},
}) => {
  const allowedTransitions = useMemo(
    () => OrderStatusTransitions[currentStatus] || [],
    [currentStatus],
  );

  return (
    <View style={styles.statusGrid}>
      {STATUS_LIST.map((statusValue) => {
        const isCurrent = statusValue === currentStatus;
        const isAllowed = allowedTransitions.includes(statusValue);
        const isButtonDisabled = !isCurrent && !isAllowed;

        return (
          <StatusButton
            key={statusValue}
            statusValue={statusValue}
            isSelected={selectedStatus === statusValue}
            onSelect={onStatusSelect}
            disabled={isButtonDisabled}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  statusGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
});

export default React.memo(StatusGrid);
