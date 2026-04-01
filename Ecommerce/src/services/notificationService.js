import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import Constants from "expo-constants";
import * as Device from "expo-device";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/config/firebase";

import NotificationType from "@/enums/NotificationType";
import NotificationConstants from "@/constants/notification";
import { createNotification } from "@/services/notificationHistoryService";
import { buildOrderBody, buildPushMessage } from "@/utils/notificationHelpers";

const PROJECT_ID =
  Constants.expoConfig?.extra?.eas?.projectId ??
  Constants.easConfig?.projectId;

const USERS_COLLECTION = "users";

const PERMISSION_GRANTED = "granted";

// ---------------------------------------------------------------------------
// Private helpers
// ---------------------------------------------------------------------------

const getUserPushToken = async (uid = "") => {
  if (!uid) return null;
  try {
    const userRef = doc(db, USERS_COLLECTION, uid);
    const userSnap = await getDoc(userRef);
    return userSnap.exists() ? (userSnap.data()?.expoPushToken ?? null) : null;
  } catch {
    return null;
  }
};

const sendPushNotification = async (
  expoPushToken = "",
  title = "",
  body = "",
  data = {}
) => {
  if (!expoPushToken) return;

  const message = buildPushMessage(expoPushToken, title, body, data);
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    NotificationConstants.NETWORK_TIMEOUT_MS
  );

  try {
    const response = await fetch(NotificationConstants.PUSH_URL, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Accept-encoding": "gzip, deflate",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(message),
      signal: controller.signal,
    });

    const result = await response.json();
    const ticket = Array.isArray(result?.data) ? result.data[0] : null;

    if (ticket?.status === NotificationConstants.TICKET_STATUS_ERROR) {
      console.error(
        "notificationService: Expo push ticket error:",
        ticket.message,
        ticket.details
      );
    }
  } catch (err) {
    if (err?.name !== "AbortError") {
      console.error("notificationService: sendPushNotification error:", err);
    }
  } finally {
    clearTimeout(timeoutId);
  }
};

const dispatchNotification = async (
  uid = "",
  title = "",
  body = "",
  type = NotificationType.DEFAULT,
  data = {}
) => {
  await createNotification(uid, title, body, type, data);

  const token = await getUserPushToken(uid);
  if (token) {
    await sendPushNotification(token, title, body, data);
  }
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export const setupAndroidChannel = async () => {
  if (Platform.OS !== "android") return;
  try {
    await Notifications.setNotificationChannelAsync(
      NotificationConstants.CHANNEL_ID,
      {
        name: NotificationConstants.CHANNEL_NAME,
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: NotificationConstants.VIBRATION_PATTERN,
        lightColor: NotificationConstants.LIGHT_COLOR,
      }
    );
  } catch (err) {
    console.error("notificationService: setupAndroidChannel error:", err);
  }
};

export const registerForPushNotifications = async (uid = "") => {
  if (!uid) return;
  if (!Device.isDevice) return;

  try {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== PERMISSION_GRANTED) {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== PERMISSION_GRANTED) {
      console.error(
        "notificationService: Permission was not granted for push notifications."
      );
      return;
    }

    const tokenData = await Notifications.getExpoPushTokenAsync({
      projectId: PROJECT_ID,
    });
    const token = tokenData.data;

    const userRef = doc(db, USERS_COLLECTION, uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      const storedToken = userSnap.data()?.expoPushToken ?? null;
      if (storedToken !== token) {
        await updateDoc(userRef, { expoPushToken: token });
      }
    } else {
      console.error(
        `notificationService: User document not found for UID: ${uid}`
      );
    }
  } catch (err) {
    console.error(
      "notificationService: registerForPushNotifications error:",
      err
    );
  }
};

export const sendOrderNotification = async (
  uid = "",
  orderId = "",
  status = ""
) => {
  if (!uid || !orderId || !status) return;

  const title = NotificationConstants.TITLES.ORDER;
  const body = buildOrderBody(orderId, status);
  const data = { orderId, type: NotificationType.ORDER_STATUS };

  try {
    await dispatchNotification(uid, title, body, NotificationType.ORDER_STATUS, data);
  } catch (err) {
    console.error("notificationService: sendOrderNotification error:", err);
  }
};

export const sendAccountNotification = async (uid = "", message = "") => {
  if (!uid || !message) return;

  const title = NotificationConstants.TITLES.ACCOUNT;
  const data = { type: NotificationType.ACCOUNT_UPDATED };

  try {
    await dispatchNotification(uid, title, message, NotificationType.ACCOUNT_UPDATED, data);
  } catch (err) {
    console.error("notificationService: sendAccountNotification error:", err);
  }
};

export const sendLocalTestNotification = async () => {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: NotificationConstants.TITLES.TEST,
        body: NotificationConstants.TEST_BODY,
        data: { type: NotificationType.DEFAULT },
      },
      trigger: null,
    });
  } catch (err) {
    console.error(
      "notificationService: sendLocalTestNotification error:",
      err
    );
  }
};
