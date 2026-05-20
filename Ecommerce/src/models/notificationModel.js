import { serverTimestamp } from "firebase/firestore";
 
export const DEFAULT_NOTIFICATION_MODEL = {
  id: "",
  uid: "",
  title: "",
  body: "",
  data: {},
  type: "",  
  isRead: false,
  createdAt: null,  
};

 
export const createNotificationModel = (uid, title, body, type = "SYSTEM", data = {}) => {
  return {
    ...DEFAULT_NOTIFICATION_MODEL,
    uid,
    title,
    body,
    type,
    data,
    createdAt: serverTimestamp(),
  };
};
