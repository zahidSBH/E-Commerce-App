import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import theme from "@/constants/theme";

const StatusButton = ({
  statusValue = "",
  isSelected = false,
  onSelect = () => {},
  disabled = false,
}) => (
  <TouchableOpacity
    style={[
      styles.statusOption,
      isSelected && styles.statusOptionSelected,
      disabled && styles.statusOptionDisabled,
    ]}
    onPress={() => onSelect(statusValue)}
    disabled={disabled}
  >
    <Text
      style={[
        styles.statusOptionText,
        isSelected && styles.statusOptionTextSelected,
        disabled && styles.statusOptionTextDisabled,
      ]}
    >
      {statusValue}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  statusOption: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  statusOptionSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryFaded,
  },
  statusOptionDisabled: {
    opacity: 0.3,
    backgroundColor: theme.colors.border,
    borderColor: theme.colors.border,
  },
  statusOptionText: {
    fontSize: theme.typography.fontSizeXS,
    color: theme.colors.textSecondary,
  },
  statusOptionTextSelected: {
    color: theme.colors.primary,
    fontWeight: theme.typography.fontWeightBold,
  },
  statusOptionTextDisabled: {
    color: theme.colors.textSecondary,
  },
});

export default React.memo(StatusButton);
