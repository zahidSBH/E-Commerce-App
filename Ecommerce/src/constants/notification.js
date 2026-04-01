const NotificationConstants = Object.freeze({
  CHANNEL_ID: "default",
  CHANNEL_NAME: "Default",
  PUSH_URL: "https://exp.host/--/api/v2/push/send",
  NETWORK_TIMEOUT_MS: 8000,
  VIBRATION_PATTERN: [0, 250, 250, 250],
  LIGHT_COLOR: "#FF231F7C",
  ORDER_ID_SUFFIX_LENGTH: 6,
  PUSH_SOUND: "default",
  PUSH_PRIORITY: "high",
  TICKET_STATUS_ERROR: "error",

  TITLES: Object.freeze({
    ORDER: "Order Update",
    ACCOUNT: "Account Update",
    TEST: "Test Notification",
  }),

  TEST_BODY: "If you see this, notifications are working locally! 🎉",
});

export default NotificationConstants;
