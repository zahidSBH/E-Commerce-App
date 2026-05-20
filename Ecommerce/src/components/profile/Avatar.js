import React from "react";
import { View, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/constants/theme";

const Avatar = ({ uri }) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.ring}>
        <View style={styles.inner}>
          {uri ? (
            <Image 
              key={uri} 
              source={{ uri }}
              cachePolicy="none"
              contentFit="cover"
              style={styles.image} 
            />
          ) : (
            <Ionicons
              name="person"
              size={theme.iconSizes.xl}
              color={theme.colors.primary}
            />
          )}
        </View>
      </View>
      <View style={styles.onlineBadge} />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    top: theme.spacing.avatarOverlap,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
  },

  
  outerRing: {
    width: theme.sizes.avatarOuter,
    height: theme.sizes.avatarOuter,
    borderRadius: theme.borderRadius.full,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    opacity: 0.4,
    position: "absolute",
  },

 
  ring: {
    width: theme.sizes.avatarOuter,
    height: theme.sizes.avatarOuter,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.white,
    alignItems: "center",
    justifyContent: "center",
    ...theme.shadows.avatar,
    borderWidth: 3,
    borderColor: theme.colors.white,
  },

  
  inner: {
    width: theme.sizes.avatarInner,
    height: theme.sizes.avatarInner,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primaryFaded,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    ...theme.shadows.avatarInner,
  },
  image: {
    width: "100%",
    height: "100%",
  },

  
  onlineBadge: {
    position: "absolute",
    bottom: theme.spacing.xs,
    right: theme.spacing.xs,
    width: theme.sizes.onlineBadge,
    height: theme.sizes.onlineBadge,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.online,
    borderWidth: 2,
    borderColor: theme.colors.white,
    shadowColor: theme.colors.online,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 4,
  },
});

export default Avatar;