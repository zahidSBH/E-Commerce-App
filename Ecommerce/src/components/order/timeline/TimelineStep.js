import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/constants/theme";
import OrderStatus from "@/enums/OrderStatus";
import formatDate from "@/utils/formatDate";

const TimelineStep = ({
  step = "",
  index = 0,
  isLast = false,
  isCompleted = false,
  isCurrent = false,
  isCancelled = false,
  historyItem = null,
}) => {
  return (
    <View style={styles.stepContainer}>
      <View style={styles.leftColumn}>
        <View
          style={[
            styles.circle,
            isCompleted && styles.circleCompleted,
            isCurrent && styles.circleCurrent,
            isCancelled &&
              step === OrderStatus.CANCELLED &&
              styles.circleCancelled,
          ]}
        >
          {isCompleted ? (
            <Ionicons
              name={step === OrderStatus.CANCELLED ? "close" : "checkmark"}
              size={12}
              color={theme.colors.white}
            />
          ) : (
            <View style={styles.dot} />
          )}
        </View>
        {!isLast && (
          <View
            style={[
              styles.line,
              isCompleted && styles.lineCompleted,
              isCancelled && styles.lineCancelled,
            ]}
          />
        )}
      </View>
      <View style={styles.rightColumn}>
        <Text
          style={[
            styles.statusText,
            isCompleted && styles.statusTextCompleted,
            isCurrent && styles.statusTextCurrent,
            isCancelled &&
              step === OrderStatus.CANCELLED &&
              styles.statusTextCancelled,
          ]}
        >
          {step}
        </Text>
        {historyItem && (
          <Text style={styles.timestampText}>
            {formatDate(historyItem.timestamp, true)}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  stepContainer: {
    flexDirection: "row",
    minHeight: 60,
  },
  leftColumn: {
    alignItems: "center",
    width: 30,
    marginRight: theme.spacing.md,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.white,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  circleCompleted: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  circleCurrent: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
  },
  circleCancelled: {
    backgroundColor: theme.colors.error,
    borderColor: theme.colors.error,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.border,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: theme.colors.border,
    marginVertical: 2,
  },
  lineCompleted: {
    backgroundColor: theme.colors.primary,
  },
  lineCancelled: {
    backgroundColor: theme.colors.error,
  },
  rightColumn: {
    flex: 1,
    paddingTop: 2,
  },
  statusText: {
    fontSize: theme.typography.fontSizeSM,
    fontWeight: theme.typography.fontWeightMedium,
    color: theme.colors.textSecondary,
  },
  statusTextCompleted: {
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.fontWeightBold,
  },
  statusTextCurrent: {
    color: theme.colors.primary,
  },
  statusTextCancelled: {
    color: theme.colors.error,
  },
  timestampText: {
    fontSize: theme.typography.fontSizeXS,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
});

export default React.memo(TimelineStep);
