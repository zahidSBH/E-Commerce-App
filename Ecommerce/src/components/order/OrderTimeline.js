import React from "react";
import { View, StyleSheet } from "react-native";
import theme from "@/constants/theme";
import OrderStatus from "@/enums/OrderStatus";
import TimelineStep from "./timeline/TimelineStep";

const TIMELINE_STEPS = [
  OrderStatus.PENDING,
  OrderStatus.PROCESSING,
  OrderStatus.SHIPPED,
  OrderStatus.DELIVERED,
];

 
const OrderTimeline = ({ statusHistory = [], currentStatus = "" }) => {
  const isCancelled = currentStatus === OrderStatus.CANCELLED;
  
  const stepsToShow = isCancelled 
    ? statusHistory.map(h => h.status)
    : TIMELINE_STEPS;

  return (
    <View style={styles.container}>
      {stepsToShow.map((step, index) => {
        const historyItem = statusHistory.find(h => h.status === step);
        const isCompleted = !!historyItem;
        const isCurrent = step === currentStatus;
        const isLast = index === stepsToShow.length - 1;

        return (
          <TimelineStep 
            key={`${step}-${index}`}
            step={step}
            index={index}
            isLast={isLast}
            isCompleted={isCompleted}
            isCurrent={isCurrent}
            isCancelled={isCancelled}
            historyItem={historyItem}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: theme.spacing.md,
  },
});

export default React.memo(OrderTimeline);
