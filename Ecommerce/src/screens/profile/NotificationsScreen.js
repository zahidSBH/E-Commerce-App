// @/features/notifications/NotificationsScreen.js

import React, { useCallback } from "react";
import { View, FlatList, ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import SliceStatus from "@/enums/SliceStatus";
import ProfileRoutes from "@/enums/ProfileRoutes";

import theme from "@/constants/theme";
import { useNotifications } from "@/hooks/useNotifications";
import NotificationItem from "@/components/notifications/NotificationItem";
import NotificationHeader from "@/components/notifications/NotificationHeader";
import EmptyState from "@/components/notifications/EmptyState";

const NotificationsScreen = () => {
  const navigation = useNavigation();
  const { notifications, status } = useNotifications();

  const handlePress = useCallback(
    (notification = {}) => {
      if (notification.data?.orderId) {
        navigation.navigate(ProfileRoutes.ORDER_HISTORY, {
          orderId: notification.data.orderId,
        });
      }
    },
    [navigation]
  );

  const renderItem = useCallback(
    ({ item }) => (
      <NotificationItem item={item} onPress={handlePress} />
    ),
    [handlePress]
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <NotificationHeader onBack={navigation.goBack} />

      {status === SliceStatus.LOADING && notifications.length === 0 ? (
        <ActivityIndicator color={theme.colors.primary} />
      ) : notifications.length === 0 ? (
        <EmptyState />
      ) : (
        <FlatList
          data={notifications}
          renderItem={renderItem}
          keyExtractor={(item, index) =>
            item?.id?.toString() || `fallback-${index}`
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});

export default NotificationsScreen;