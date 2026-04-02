import { useState, useCallback } from "react";
import { getReviews, addReview, hasUserReviewed, checkUserPurchase } from "@/services/reviewService";

const useReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [hasReviewed, setHasReviewed] = useState(false);
  const [canReview, setCanReview] = useState(false);

  const fetchReviews = useCallback(async (productId = "") => {
    if (!productId) return;
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await getReviews(productId);
    if (fetchError) {
      setError(fetchError);
    } else {
      setReviews(data);
    }
    setLoading(false);
  }, []);

  const checkHasReviewed = useCallback(async (productId = "", uid = "") => {
    if (!productId || !uid) return;
    const { data, error: checkError } = await hasUserReviewed(productId, uid);
    if (!checkError) {
      setHasReviewed(data);
    }
  }, []);

  const checkCanReview = useCallback(async (productId = "", uid = "") => {
    if (!productId || !uid) {
      setCanReview(false);
      return;
    }
    const { data, error: checkError } = await checkUserPurchase(productId, uid);
    if (!checkError) {
      setCanReview(data);
    }
  }, []);

  const submitReview = useCallback(async (productId = "", uid = "", userName = "", rating = 0, comment = "") => {
    if (rating <= 0 || !comment.trim()) {
      setError("Please provide a rating and a comment.");
      return { success: false };
    }

    setSubmitting(true);
    setError(null);
    const { data, error: submitError } = await addReview(productId, {
      uid,
      userName,
      rating,
      comment: comment.trim(),
    });

    if (submitError) {
      setError(submitError);
      setSubmitting(false);
      return { success: false };
    }

    setReviews((prev) => [data, ...prev]);
    setHasReviewed(true);
    setSubmitting(false);
    return { success: true };
  }, []);

  return {
    reviews,
    loading,
    error,
    submitting,
    hasReviewed,
    fetchReviews,
    checkHasReviewed,
    checkCanReview,
    submitReview,
  };
};

export default useReviews;
