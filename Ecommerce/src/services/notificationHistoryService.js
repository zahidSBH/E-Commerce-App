import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  writeBatch,
  doc,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import { createNotificationModel } from "@/models/notificationModel";

const NOTIFICATIONS_COLLECTION = "notifications";

 
export const createNotification = async (uid, title, body, type = "SYSTEM", data = {}) => {
  if (!uid) {
    console.warn("notificationHistoryService: createNotification skipped - Missing UID");
    return null;
  }

  try {
    const notificationData = createNotificationModel(uid, title, body, type, data);
    const notificationsRef = collection(db, NOTIFICATIONS_COLLECTION);
    const docRef = await addDoc(notificationsRef, notificationData);

    console.log(`notificationHistoryService: Notification saved for user ${uid} with ID: ${docRef.id}`);
    return {
      ...notificationData,
      id: docRef.id,
      createdAt: Date.now(),  
    };
  } catch (error) {
    console.error("notificationHistoryService: Error creating notification:", error);
    return null;
  }
};
 
export const getUserNotifications = async (uid) => {
  if (!uid) {
    console.warn("notificationHistoryService: getUserNotifications skipped - Missing UID");
    return { data: [], error: "Missing UID" };
  }

  try {
    const notificationsRef = collection(db, NOTIFICATIONS_COLLECTION);
    const q = query(
      notificationsRef,
      where("uid", "==", uid)
    );

    const snapshot = await getDocs(q);
    const notifications = snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ...data,
       
        createdAt: data.createdAt?.toMillis?.() ?? Date.now(),
      };
    });

  
    notifications.sort((a, b) => b.createdAt - a.createdAt);

    return { data: notifications, error: null };
  } catch (error) {
    console.error("notificationHistoryService: Error fetching notifications:", error);
    return { data: [], error: error.message };
  }
};

 
export const markNotificationsAsRead = async (notificationIds = []) => {
  if (!notificationIds || notificationIds.length === 0) return { error: null };

  try {
    const batch = writeBatch(db);
    
    notificationIds.forEach((id) => {
      const docRef = doc(db, NOTIFICATIONS_COLLECTION, id);
      batch.update(docRef, { isRead: true });
    });

    await batch.commit();
    return { error: null };
  } catch (error) {
    console.error("notificationHistoryService: Error marking notifications as read:", error);
    return { error: error.message };
  }
};
