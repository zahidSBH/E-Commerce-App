import {
  collection,
  doc,
  addDoc,
  serverTimestamp,
  getDocs,
  query,
  orderBy,
  where,
} from "firebase/firestore";
import { db } from "@/config/firebase";

const REVIEWS_COLLECTION = "reviews";

const getReviews = async (productId = "") => {
  if (!productId) return { data: [], error: null };
  try {
    const q = query(
      collection(db, REVIEWS_COLLECTION, productId, "items"),
      orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    const reviews = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      reviews.push({
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toMillis?.() || Date.now(),
      });
    });
    return { data: reviews, error: null };
  } catch (err) {
    console.error("Get reviews error:", err);
    return { data: [], error: "Failed to fetch reviews." };
  }
};

const addReview = async (productId = "", reviewData = {}) => {
  const { uid = "", userName = "", rating = 0, comment = "" } = reviewData;
  if (!productId || !uid) return { data: null, error: "Invalid data." };
  try {
    const docRef = await addDoc(
      collection(db, REVIEWS_COLLECTION, productId, "items"),
      {
        uid,
        userName,
        rating,
        comment,
        createdAt: serverTimestamp(),
      }
    );
    return {
      data: {
        id: docRef.id,
        uid,
        userName,
        rating,
        comment,
        createdAt: Date.now(),
      },
      error: null,
    };
  } catch (err) {
    console.error("Add review error:", err);
    return { data: null, error: "Failed to add review." };
  }
};

const hasUserReviewed = async (productId = "", uid = "") => {
  if (!productId || !uid) return { data: false, error: null };
  try {
    const q = query(
      collection(db, REVIEWS_COLLECTION, productId, "items"),
      where("uid", "==", uid)
    );
    const querySnapshot = await getDocs(q);
    return { data: !querySnapshot.empty, error: null };
  } catch (err) {
    console.error("Has user reviewed error:", err);
    return { data: false, error: "Failed to check review status." };
  }
};

const checkUserPurchase = async (productId = "", uid = "") => {
  if (!productId || !uid) return { data: false, error: null };
  try {
    const ordersRef = collection(db, "orders");
    const q = query(ordersRef, where("uid", "==", uid));
    const querySnapshot = await getDocs(q);
    
    let hasPurchased = false;
    querySnapshot.forEach((doc) => {
      const orderData = doc.data();
      const items = orderData.items || [];
      const found = items.find((item) => item.id === productId);
      if (found) {
        hasPurchased = true;
      }
    });

    return { data: hasPurchased, error: null };
  } catch (err) {
    console.error("Check user purchase error:", err);
    return { data: false, error: "Failed to verify purchase." };
  }
};

export { getReviews, addReview, hasUserReviewed, checkUserPurchase };
