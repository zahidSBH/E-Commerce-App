import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/constants/theme";

const ReviewForm = ({ 
  selectedRating, 
  setSelectedRating, 
  comment, 
  setComment, 
  submitting, 
  onSubmit 
}) => {
  return (
    <View style={styles.form}>
      <View style={styles.ratingSelector}>
        {[1, 2, 3, 4, 5].map((i) => (
          <TouchableOpacity key={i} onPress={() => setSelectedRating(i)}>
            <Ionicons
              name={i <= selectedRating ? "star" : "star-outline"}
              size={28}
              color="#F59E0B"
            />
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={styles.input}
        placeholder="Write your review..."
        placeholderTextColor={theme.colors.textMuted}
        multiline
        numberOfLines={3}
        value={comment}
        onChangeText={setComment}
      />

      <TouchableOpacity
        style={[
          styles.submitButton,
          (submitting || !selectedRating || !comment.trim()) && styles.submitButtonDisabled,
        ]}
        onPress={onSubmit}
        disabled={submitting || !selectedRating || !comment.trim()}
      >
        {submitting ? (
          <ActivityIndicator color={theme.colors.white} />
        ) : (
          <Text style={styles.submitButtonText}>Submit Review</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    gap: theme.spacing.md,
  },
  ratingSelector: {
    flexDirection: "row",
    gap: theme.spacing.sm,
  },
  input: {
    borderWidth: theme.borderWidth.sm,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    color: theme.colors.textPrimary,
    textAlignVertical: "top",
    minHeight: 80,
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  submitButtonDisabled: {
    opacity: theme.opacity.disabled,
  },
  submitButtonText: {
    color: theme.colors.white,
    fontWeight: theme.typography.fontWeightBold,
    fontSize: theme.typography.fontSizeMD,
  },
});

export default React.memo(ReviewForm);
