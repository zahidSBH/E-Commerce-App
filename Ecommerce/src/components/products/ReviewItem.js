import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/constants/theme";

const ReviewItem = ({ item }) => {
  const renderStars = (rating) => (
    <View style={styles.starRow}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Ionicons
          key={i}
          name={i <= rating ? "star" : "star-outline"}
          size={14}
          color="#F59E0B"
        />
      ))}
    </View>
  );

  return (
    <View style={styles.reviewItem}>
      <View style={styles.reviewHeader}>
        <Text style={styles.userName}>{item.userName}</Text>
        <Text style={styles.date}>{new Date(item.createdAt).toLocaleDateString()}</Text>
      </View>
      {renderStars(item.rating)}
      <Text style={styles.comment}>{item.comment}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  reviewItem: {
    gap: theme.spacing.xs,
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  userName: {
    fontSize: theme.typography.fontSizeMD,
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.textPrimary,
  },
  date: {
    fontSize: theme.typography.fontSizeXS,
    color: theme.colors.textMuted,
  },
  starRow: {
    flexDirection: "row",
    gap: 2,
  },
  comment: {
    fontSize: theme.typography.fontSizeMD,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },
});

export default React.memo(ReviewItem);
