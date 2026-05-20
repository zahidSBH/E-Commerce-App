import React from "react";
import { useSelector } from "react-redux";
import ProductDetailContent from "./ProductDetailContent";
import ReviewSection from "@/components/products/ReviewSection";

const ProductDetailScreen = ({ navigation, route }) => {
  const { productId = "" } = route?.params ?? {};
  const user = useSelector((state) => state.user.profile);

  return (
    <ProductDetailContent
      navigation={navigation}
      route={route}
      reviewSlot={
        <ReviewSection
          productId={productId}
          currentUserId={user?.uid ?? ""}
          currentUserName={user?.fullName ?? ""}
        />
      }
    />
  );
};

export default ProductDetailScreen;