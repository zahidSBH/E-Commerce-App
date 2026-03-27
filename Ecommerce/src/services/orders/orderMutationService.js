import {
  collection,
  addDoc,
  serverTimestamp,
  updateDoc,
  doc,
  getDoc,
  arrayUnion,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import createOrderModel from "@/models/orderModel";
import OrderStatus, { OrderStatusTransitions } from "@/enums/OrderStatus";

const ORDERS_COLLECTION = "orders";
 
export const saveOrder = async ({ uid = "", orderData = {} } = {}) => {
  if (!uid) return { data: null, error: "Unauthorized: User ID required." };

  try {
    const ordersRef = collection(db, ORDERS_COLLECTION);
    const now = new Date().toISOString();
    const status = orderData.status || OrderStatus.PENDING;

    const firestoreData = {
      ...orderData,
      uid,
      status,
      statusHistory: [
        {
          status,
          timestamp: now,
        },
      ],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    const docRef = await addDoc(ordersRef, firestoreData);

    const serializableData = createOrderModel({
      ...orderData,
      id: docRef.id,
      uid,
      status,
      statusHistory: firestoreData.statusHistory,
      createdAt: now,
      updatedAt: now,
    });

    return { data: serializableData, error: null };
  } catch (err) {
    console.error("Order mutation service: saveOrder error:", err);
    return { data: null, error: "Failed to place order. Please try again." };
  }
};

 
export const updateOrderStatus = async (orderId = "", status = "") => {
  if (!orderId || !status) return { data: null, error: "Missing parameters." };

  try {
    const orderRef = doc(db, ORDERS_COLLECTION, orderId);
 
    const snap = await getDoc(orderRef);
    if (!snap.exists()) {
      return { data: null, error: "Order not found." };
    }

    const currentOrder = snap.data();
    const currentStatus = currentOrder.status;
 
    const allowedTransitions = OrderStatusTransitions[currentStatus] || [];
    if (!allowedTransitions.includes(status)) {
      return {
        data: null,
        error: `Invalid status transition from ${currentStatus} to ${status}.`,
      };
    }

    const now = new Date().toISOString();

   
    await updateDoc(orderRef, {
      status,
      statusHistory: arrayUnion({
        status,
        timestamp: now,
      }),
      updatedAt: serverTimestamp(),
    });

    return { data: { id: orderId, status, updatedAt: now }, error: null };
  } catch (err) {
    console.error("Order mutation service: updateOrderStatus error:", err);
    return { data: null, error: "Failed to update order status." };
  }
};
