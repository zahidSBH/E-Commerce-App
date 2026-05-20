 

import React, { useCallback } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import theme from "@/constants/theme";
import { formatDistanceToNow } from "@/utils/date";
import { getIconName } from "@/utils/notificationHelpers";

const NotificationItem = ({
  item = {},
  onPress = () => {},
}) => {
  const isUnread = !item?.isRead;

  const handlePress = useCallback(() => {
    onPress(item);
  }, [item, onPress]);

  return (
    <TouchableOpacity
      style={[
        styles.notificationCard,
        isUnread && styles.unreadCard,
      ]}
      onPress={handlePress}
      activeOpacity={theme.opacity.buttonPress}
    >
      <View
        style={[
          styles.iconContainer,
          isUnread && styles.unreadIconContainer,
        ]}
      >
        <Ionicons
          name={getIconName(item?.type)}
          size={theme.iconSizes.md}
          color={
            isUnread
              ? theme.colors.primary
              : theme.colors.textMuted
          }
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={[styles.title, isUnread && styles.unreadTitle]}>
          {item?.title || ""}
        </Text>

        <Text style={styles.body}>{item?.body || ""}</Text>

        <Text style={styles.time}>
          {formatDistanceToNow(item?.createdAt)}
        </Text>
      </View>

      {isUnread && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  notificationCard: {
    flexDirection: "row",
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderBottomWidth: theme.borderWidth.hairline,
    borderBottomColor: theme.colors.border,
    alignItems: "flex-start",
  },
  unreadCard: {
    backgroundColor: theme.colors.primaryOpacity08,
  },
  iconContainer: {
    width: theme.sizes.avatarSM,
    height: theme.sizes.avatarSM,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surface,
    justifyContent: "center",
    alignItems: "center",
    marginRight: theme.spacing.md,
  },
  unreadIconContainer: {
    backgroundColor: theme.colors.primaryOpacity20,
  },
  textContainer: {
    flex: 1,
    marginRight: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.fontSizeMD,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  unreadTitle: {
    fontWeight: theme.typography.fontWeightBold,
  },
  body: {
    fontSize: theme.typography.fontSizeSM,
    color: theme.colors.textSecondary,
    lineHeight: theme.typography.lineHeightSM,
    marginBottom: theme.spacing.sm,
  },
  time: {
    fontSize: theme.typography.fontSizeXS,
    color: theme.colors.textMuted,
  },
  unreadDot: {
    position: "absolute",
    right: theme.spacing.md,
    top: "50%",
    marginTop: -(theme.sizes.dotSM / 2),
    width: theme.sizes.dotSM,
    height: theme.sizes.dotSM,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary,
  },
});

export default React.memo(NotificationItem);