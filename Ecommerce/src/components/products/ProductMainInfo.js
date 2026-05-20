import React from "react";
import { View, Text, StyleSheet } from "react-native";
import ProductRating from "@/components/common/ProductRating";
import PriceRow from "@/components/products/PriceRow";
import theme from "@/constants/theme";

const ProductMainInfo = ({ product }) => {
  const safePrice = product?.price ?? 0;
  const safeOriginalPrice = product?.originalPrice ?? 0;

  return (
    <View style={styles.container}>
      <Text style={styles.category}>{product.category}</Text>
      <Text style={styles.name}>{product.name}</Text>
      <ProductRating
        rating={product.rating}
        reviewCount={product.reviewCount}
      />
      <PriceRow
        price={safePrice}
        originalPrice={safeOriginalPrice}
        discount={product.discount}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  category: {
    fontSize: theme.typography.fontSizeSM,
    color: theme.colors.primary,
    fontWeight: theme.typography.fontWeightSemiBold,
    textTransform: "uppercase",
  },
  name: {
    fontSize: theme.typography.fontSizeXXL,
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.textPrimary,
  },
});

export default React.memo(ProductMainInfo);
