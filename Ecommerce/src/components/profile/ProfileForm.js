import React from "react";
import { View, StyleSheet } from "react-native";
import { useForm, Controller } from "react-hook-form";
import Input from "@/components/Input";
import PrimaryButton from "@/components/PrimaryButton";
import theme from "@/constants/theme";

const ProfileForm = ({ defaultValues, onSubmit, loading }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: defaultValues?.fullName || "",
    },
  });

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="fullName"
        rules={{ required: "Full name is required" }}
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Full Name"
            placeholder="Enter your full name"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.fullName?.message}
          />
        )}
      />

      <PrimaryButton
        label="Save Changes"
        onPress={handleSubmit(onSubmit)}
        loading={loading}
        style={styles.button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginTop: theme.spacing.xl,
    gap: theme.spacing.lg,
  },
  button: {
    marginTop: theme.spacing.md,
  },
});

export default ProfileForm;
