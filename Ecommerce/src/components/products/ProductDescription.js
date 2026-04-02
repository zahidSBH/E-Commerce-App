import React from "react";
import { View, Text, StyleSheet } from "react-native";
import theme from "@/constants/theme";

const ProductDescription = ({ description }) => {
  if (!description) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.descriptionTitle}>Description</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.sm,
  },
  descriptionTitle: {
    fontSize: theme.typography.fontSizeLG,
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.textPrimary,
  },
  description: {
    fontSize: theme.typography.fontSizeMD,
    color: theme.colors.textSecondary,
    lineHeight: theme.typography.fontSizeLG + theme.spacing.sm,
  },
});

export default React.memo(ProductDescription);
