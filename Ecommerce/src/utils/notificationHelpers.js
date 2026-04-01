// @/utils/notificationHelpers.js

import NotificationType from "@/enums/NotificationType";
import NotificationConstants from "@/constants/notification";

export const getIconName = (type = "") => {
  switch (type) {
    case NotificationType.ORDER_STATUS:
      return "cube-outline";
    case NotificationType.ACCOUNT_UPDATED:
      return "person-outline";
    default:
      return "notifications-outline";
  }
};

export const buildOrderBody = (orderId = "", status = "") => {
  const suffix = orderId.slice(-NotificationConstants.ORDER_ID_SUFFIX_LENGTH);
  return `Your order #${suffix} is now ${status}.`;
};

export const buildPushMessage = (
  token = "",
  title = "",
  body = "",
  data = {}
) => ({
  to: token,
  sound: NotificationConstants.PUSH_SOUND,
  priority: NotificationConstants.PUSH_PRIORITY,
  channelId: NotificationConstants.CHANNEL_ID,
  title,
  body,
  data,
});