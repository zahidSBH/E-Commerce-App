import React, { useEffect, useCallback } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";

import useUserProfile from "@/hooks/useUserProfile";
import useAuth from "@/hooks/useAuth";
import useOrder from "@/hooks/useOrder";
import { selectTotalOrderCount } from "@/store/selectors/orderSelectors";
import { selectWishlistCount } from "@/store/selectors/wishlistSelectors";
import useWishlist from "@/hooks/useWishlist";

import Avatar from "@/components/profile/Avatar";
import LogoutButton from "@/components/profile/LogoutButton";
import ProfileNotLoaded from "@/components/profile/ProfileNotLoaded";
import ProfileInfo from "@/components/profile/ProfileInfo";
import ProfileStats from "@/components/profile/ProfileStats";

import theme from "@/constants/theme";
import ProfileRoutes from "@/enums/ProfileRoutes";
import { sendLocalTestNotification } from "@/services/notificationService";

const ProfileScreen = () => {
  const navigation = useNavigation();
  const { profile, isProfileLoaded, uid, loadProfile } = useUserProfile();
  const { logout, loading } = useAuth();
  const { loadOrderHistory, loadOrderCount } = useOrder();
  const { fetchItems: fetchWishlist } = useWishlist();

  const totalOrderCount = useSelector(selectTotalOrderCount);
  const wishlistCount = useSelector(selectWishlistCount);

  useEffect(() => {
    if (uid) {
      loadOrderHistory(uid);
      loadOrderCount(uid);
      fetchWishlist();
    }
  }, [uid, loadOrderHistory, loadOrderCount, fetchWishlist]);

  
  useFocusEffect(
    useCallback(() => {
      if (uid) {
        loadProfile(uid);
      }
    }, [uid, loadProfile])
  );

  const navigateToOrders = useCallback(() => {
    navigation.navigate(ProfileRoutes.ORDER_HISTORY);
  }, [navigation]);

  const navigateToWishlist = useCallback(() => {
    navigation.navigate(ProfileRoutes.WISHLIST);
  }, [navigation]);

  if (!isProfileLoaded) {
    return <ProfileNotLoaded />;
  }

  const orderCount = totalOrderCount !== null ? totalOrderCount.toString() : "0";

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerBand} />
        <View style={styles.card}>
          <Avatar uri={profile?.avatarUrl} />

          <TouchableOpacity 
            style={styles.editButton}
            onPress={() => navigation.navigate(ProfileRoutes.EDIT_PROFILE)}
            activeOpacity={0.7}
          >
            <Ionicons
              name="create-outline"
              size={20}
              color={theme.colors.white}
            />
          </TouchableOpacity>

          <ProfileInfo profile={profile} />

          <View style={styles.divider} />

          <ProfileStats 
            orderCount={orderCount}
            wishlistCount={wishlistCount}
            onOrdersPress={navigateToOrders}
            onWishlistPress={navigateToWishlist}
          />

          <View style={styles.divider} />

          <TouchableOpacity 
            style={styles.testButton}
            onPress={() => sendLocalTestNotification()}
            activeOpacity={0.7}
          >
            <Ionicons name="flask-outline" size={20} color={theme.colors.primary} />
            <Text style={styles.testButtonText}>Test Notifications</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <LogoutButton onPress={logout} loading={loading} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: theme.spacing.xl,
  },
  headerBand: {
    height: theme.sizes.headerBand,
    backgroundColor: theme.colors.primary,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  card: {
    marginHorizontal: theme.spacing.lg,
    marginTop: -60,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    paddingTop: 70,
    paddingBottom: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    alignItems: "center",
    ...theme.shadows.profileCard,
    marginBottom: theme.spacing.md,
  },
  editButton: {
    position: "absolute",
    top: theme.spacing.md,
    right: theme.spacing.md,
    backgroundColor: theme.colors.primary,
    width: theme.sizes.iconButton,
    height: theme.sizes.iconButton,
    borderRadius: theme.sizes.iconButton / 2,
    alignItems: "center",
    justifyContent: "center",
    ...theme.shadows.editButton,
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: theme.colors.border,
    marginBottom: theme.spacing.lg,
  },
  testButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: theme.spacing.md,
    width: "100%",
    justifyContent: "center",
  },
  testButtonText: {
    marginLeft: theme.spacing.sm,
    fontSize: 16,
    color: theme.colors.primary,
    fontWeight: "600",
  },
});

export default ProfileScreen;