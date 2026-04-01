import { useEffect, useRef } from "react";
import * as Notifications from "expo-notifications";
import { setupAndroidChannel } from "@/services/notificationService";

 Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

const useNotificationSetup = () => {
  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    setupAndroidChannel();

    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log("App: Foreground notification received:", notification);
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log("App: Notification tapped:", response);
      });

    return () => {
      notificationListener.current?.remove();
      responseListener.current?.remove();
    };
  }, []);
};

export default useNotificationSetup;
