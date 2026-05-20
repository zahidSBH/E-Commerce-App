import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from "react-native";
import useReviews from "@/hooks/useReviews";
import theme from "@/constants/theme";
import ReviewItem from "./ReviewItem";
import ReviewForm from "./ReviewForm";

const ReviewSection = ({ productId = "", currentUserId = "", currentUserName = "" }) => {
  const {
    reviews,
    loading,
    error,
    submitting,
    hasReviewed,
    canReview,
    fetchReviews,
    checkHasReviewed,
    checkCanReview,
    submitReview,
  } = useReviews();

  const [selectedRating, setSelectedRating] = useState(0);
  const [comment, setComment] = useState("");

  useEffect(() => {
    if (productId) {
      fetchReviews(productId);
      if (currentUserId) {
        checkHasReviewed(productId, currentUserId);
        checkCanReview(productId, currentUserId);
      }
    }
  }, [productId, currentUserId, fetchReviews, checkHasReviewed, checkCanReview]);

  const handleSubmit = async () => {
    const { success } = await submitReview(
      productId,
      currentUserId,
      currentUserName,
      selectedRating,
      comment
    );

    if (success) {
      setSelectedRating(0);
      setComment("");
    }
  };

  const renderReviewItem = useCallback(({ item }) => <ReviewItem item={item} />, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Customer Reviews</Text>
      <View style={styles.divider} />

      {error && <Text style={styles.errorText}>{error}</Text>}

      {!currentUserId ? (
        <View style={styles.loginRequired}>
          <Text style={styles.loginRequiredText}>Please login to write a review</Text>
        </View>
      ) : hasReviewed ? (
        <View style={styles.alreadyReviewed}>
          <Text style={styles.alreadyReviewedText}>You have already reviewed this product</Text>
        </View>
      ) : !canReview ? (
        <View style={styles.loginRequired}>
          <Text style={styles.loginRequiredText}>Only verified buyers can review this product</Text>
        </View>
      ) : (
        <ReviewForm
          selectedRating={selectedRating}
          setSelectedRating={setSelectedRating}
          comment={comment}
          setComment={setComment}
          submitting={submitting}
          onSubmit={handleSubmit}
        />
      )}

      <View style={styles.divider} />

      {loading && reviews.length === 0 ? (
        <ActivityIndicator style={styles.loader} color={theme.colors.primary} />
      ) : reviews.length === 0 ? (
        <Text style={styles.emptyText}>No reviews yet. Be the first to review!</Text>
      ) : (
        <FlatList
          data={reviews}
          renderItem={renderReviewItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
  },
  title: {
    fontSize: theme.typography.fontSizeLG,
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
  },
  divider: {
    height: theme.borderWidth.sm,
    backgroundColor: theme.colors.border,
    marginVertical: theme.spacing.md,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: theme.typography.fontSizeSM,
    marginBottom: theme.spacing.md,
    textAlign: "center",
  },
  loginRequired: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    alignItems: "center",
    borderWidth: theme.borderWidth.sm,
    borderColor: theme.colors.border,
    borderStyle: "dashed",
  },
  loginRequiredText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSizeMD,
  },
  alreadyReviewed: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.successFaded,
    borderRadius: theme.borderRadius.md,
    alignItems: "center",
  },
  alreadyReviewedText: {
    color: theme.colors.success,
    fontSize: theme.typography.fontSizeMD,
    fontWeight: theme.typography.fontWeightMedium,
  },
  listContent: {
    gap: theme.spacing.lg,
  },
  emptyText: {
    textAlign: "center",
    color: theme.colors.textMuted,
    marginTop: theme.spacing.md,
  },
  loader: {
    marginVertical: theme.spacing.xl,
  },
});

export default React.memo(ReviewSection);
