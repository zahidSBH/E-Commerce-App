import React, { useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/constants/theme";

const { width } = Dimensions.get("window");

const InAppNotification = ({
  visible = false,
  title = "",
  body = "",
  onClose = () => {},
  duration = 5000,
}) => {
  const [shouldRender, setShouldRender] = React.useState(visible);
  const slideAnim = useRef(new Animated.Value(-150)).current;
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      if (!visible) return;
    }

    if (visible) {
      setShouldRender(true);
      Animated.spring(slideAnim, {
        toValue: 20,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      }).start();

      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => clearTimeout(timer);
    } else {
      handleClose();
    }
  }, [visible]);

  const handleClose = () => {
    Animated.timing(slideAnim, {
      toValue: -150,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setShouldRender(false);
      onClose();
    });
  };

  if (!shouldRender) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        { transform: [{ translateY: slideAnim }] },
      ]}
    >
      <TouchableOpacity
        style={styles.content}
        activeOpacity={0.9}
        onPress={handleClose}
      >
        <View style={styles.iconContainer}>
          <Ionicons
            name="notifications"
            size={24}
            color={theme.colors.white}
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          <Text style={styles.body} numberOfLines={2}>
            {body}
          </Text>
        </View>
        <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
          <Ionicons name="close" size={20} color={theme.colors.textMuted} />
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: theme.shadows.layout?.screenPadding ?? 15,
    right: theme.shadows.layout?.screenPadding ?? 15,
    zIndex: theme.shadows.zIndex?.notification ?? 1000,
  },

  content: {
    flexDirection: "row",
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    alignItems: "center",

    ...theme.shadows.modal,

    borderWidth: theme.borderWidth.sm,
    borderColor: theme.colors.border,
  },

  iconContainer: {
    width: theme.sizes.iconButton,
    height: theme.sizes.iconButton,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: theme.spacing.sm,
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontSize: theme.typography.fontSizeLG,
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xxs,
  },

  body: {
    fontSize: theme.typography.fontSizeMD,
    color: theme.colors.textSecondary,
    lineHeight: theme.typography.lineHeightSM,
  },

  closeButton: {
    marginLeft: theme.spacing.xs,
    padding: theme.spacing.xxs,
  },
});
export default InAppNotification;
