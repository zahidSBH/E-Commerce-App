// @/features/notifications/hooks/useNotifications.js

import { useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useFocusEffect } from "@react-navigation/native";

import {
  selectNotifications,
  selectNotificationStatus,
  markAsRead,
} from "@/store/slices/notificationSlice";

export const useNotifications = () => {
  const dispatch = useDispatch();
  const notifications = useSelector(selectNotifications);
  const status = useSelector(selectNotificationStatus);

  useFocusEffect(
    useCallback(() => {
      const unreadIds = notifications
        .filter((n) => !n.isRead)
        .map((n) => n.id);

      if (unreadIds.length > 0) {
        dispatch(markAsRead(unreadIds));
      }
    }, [notifications, dispatch])
  );

  return {
    notifications,
    status,
  };
};