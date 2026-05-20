import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";

import theme from "@/constants/theme";
import ProfileRoutes from "@/enums/ProfileRoutes";  
import { selectUnreadCount } from "@/store/slices/notificationSlice";

const BADGE_LIMIT = 99;
const BADGE_LIMIT_TEXT = "99+";
const ICON_NAME = "notifications-outline";
const ICON_SIZE = 24;
const ACTIVE_OPACITY = 0.7;
const HIT_SLOP = Object.freeze({ top: 10, bottom: 10, left: 10, right: 10 });

const getBadgeText = (count = 0) => {
  const safeCount = count ?? 0;
  return safeCount > BADGE_LIMIT ? BADGE_LIMIT_TEXT : safeCount.toString();
};

const HeaderNotificationIcon = ({ color = theme.colors.text } = {}) => {
  const navigation = useNavigation();
  const rawUnreadCount = useSelector(selectUnreadCount);
  
  const unreadCount = rawUnreadCount ?? 0;
  const showBadge = unreadCount > 0;
  const badgeText = getBadgeText(unreadCount);
  const iconColor = color ?? theme.colors.text;

  const handlePress = () => {
    navigation?.navigate?.(ProfileRoutes.NOTIFICATIONS);
  };

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={handlePress}
      activeOpacity={ACTIVE_OPACITY}
      hitSlop={HIT_SLOP}
      accessibilityRole="button"
      accessibilityLabel={`Notifications, ${unreadCount} unread`}
    >
      <Ionicons name={ICON_NAME} size={ICON_SIZE} color={iconColor} />
      
      {showBadge ? (
        <View style={styles.badgeContainer}>
          <Text style={styles.badgeText}>
            {badgeText}
          </Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
    padding: theme.spacing.xs,
  },
  badgeContainer: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: theme.colors.error,
    borderRadius: theme.borderRadius.full,
    minWidth: theme.sizes.badge,
    height: theme.sizes.badge,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: theme.spacing.xxs,
    borderWidth: theme.borderWidth.mdPlus,
    borderColor: theme.colors.white,
  },
  badgeText: {
    color: theme.colors.white,
    fontSize: theme.typography.xs,
    fontWeight: theme.typography.fontWeightBold,
    textAlign: "center",
  },
});

export default HeaderNotificationIcon;

