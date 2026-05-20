import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useDispatch, useSelector } from "react-redux";

import { auth } from "@/config/firebase";
import * as Notifications from "expo-notifications";
import { 
  registerForPushNotifications, 
  setupAndroidChannel 
} from "@/services/notificationService";
import {
  fetchProfile,
  clearProfile,
  setProfile,
  selectUserProfile,
} from "@/store/slices/userSlice";
import { createUserProfile } from "@/services/userService";
import { getWishlist } from "@/store/thunks/wishlistThunks";
import { fetchOrderCount } from "@/store/thunks/orderThunks";
import { clearHistory } from "@/store/slices/orderSlice";
import { clearWishlistState } from "@/store/slices/wishlistSlice";
import { clearCart } from "@/store/slices/cartSlice";
import { fetchNotifications, clearNotifications, addLocalNotification } from "@/store/slices/notificationSlice";

import AuthState from "@/enums/AuthState";
import UserRole from "@/enums/UserRole";
import AuthNavigator from "@/navigation/AuthNavigator";
import MainNavigator from "@/navigation/MainNavigator";
import AdminNavigator from "@/navigation/AdminNavigator";
import InAppNotification from "@/components/common/InAppNotification";
import theme from "@/constants/theme";

const resolveNavigator = (role = UserRole.USER) => {
  switch (role) {
    case UserRole.ADMIN:
      return <AdminNavigator />;
    default:
      return <MainNavigator />;
  }
};

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const RootNavigator = () => {
  const [authState, setAuthState] = useState(AuthState.LOADING);
  const [inAppNotif, setInAppNotif] = useState({ visible: false, title: "", body: "" });
  const dispatch = useDispatch();
  const profile = useSelector(selectUserProfile);

  const syncUserProfile = async (user = null) => {
    if (!user?.uid) return null;

    const result = await dispatch(fetchProfile({ uid: user.uid }));

    if (result.meta.requestStatus === "rejected") {
      const { data } = await createUserProfile({
        uid: user.uid,
        fullName: user.displayName ?? "",
        email: user.email ?? "",
      });
      if (data) {
        dispatch(setProfile(data));
      
        dispatch(fetchNotifications(user.uid));
        return data;
      }
      return null;
    }

    await Promise.allSettled([
      dispatch(getWishlist({ uid: user.uid })),
      dispatch(fetchOrderCount({ uid: user.uid })),
      dispatch(fetchNotifications(user.uid)),
    ]);

    return result.payload ?? null;
  };

  useEffect(() => {
    setupAndroidChannel();

    
    const notificationListener = Notifications.addNotificationReceivedListener(notification => {
      const { title, body, data } = notification.request.content;
      setInAppNotif({ visible: true, title, body });
     
      dispatch(addLocalNotification({
        id: `local-${Date.now()}`,
        title,
        body,
        data,
        type: data?.type || 'SYSTEM',
        isRead: false,
        createdAt: Date.now(),
      }));
    });
 
    const responseListener = Notifications.addNotificationResponseReceivedListener(response => {
      const data = response.notification.request.content.data;
      console.log("Notification tapped with data:", data);
      
    });

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const profileData = await syncUserProfile(user);

        if (profileData?.isDisabled) {
          await signOut(auth);
          dispatch(clearProfile());
          dispatch(clearHistory());
          dispatch(clearWishlistState());
          dispatch(clearCart());
          dispatch(clearNotifications());
          setAuthState(AuthState.DISABLED);
          return;
        }

        registerForPushNotifications(user.uid);
        setAuthState(AuthState.AUTHENTICATED);
      } else {
        setAuthState((prev) => {
          if (prev === AuthState.DISABLED) return AuthState.DISABLED;
          dispatch(clearProfile());
          dispatch(clearHistory());
          dispatch(clearWishlistState());
          dispatch(clearCart());
          dispatch(clearNotifications());
          return AuthState.UNAUTHENTICATED;
        });
      }
    });

    return () => {
      unsubscribe();
      Notifications.removeNotificationSubscription(notificationListener);
      Notifications.removeNotificationSubscription(responseListener);
    };
  }, [dispatch]);

  if (authState === AuthState.LOADING) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {authState === AuthState.AUTHENTICATED ? (
        resolveNavigator(profile?.role)
      ) : (
        <AuthNavigator disabledError={authState === AuthState.DISABLED} />
      )}
      
      <InAppNotification
        visible={inAppNotif.visible}
        title={inAppNotif.title}
        body={inAppNotif.body}
        onClose={() => setInAppNotif(prev => ({ ...prev, visible: false }))}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.background,
  },
});

export default RootNavigator;
