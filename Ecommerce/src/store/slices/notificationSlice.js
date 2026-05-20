import { createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";
import { getUserNotifications, markNotificationsAsRead } from "@/services/notificationHistoryService";
import SliceStatus from "@/enums/SliceStatus";

export const fetchNotifications = createAsyncThunk(
  "notifications/fetchNotifications",
  async (uid, { rejectWithValue }) => {
    const { data, error } = await getUserNotifications(uid);
    if (error) {
      return rejectWithValue(error);
    }
    return data;
  }
);

export const markAsRead = createAsyncThunk(
  "notifications/markAsRead",
  async (notificationIds, { rejectWithValue }) => {
    const { error } = await markNotificationsAsRead(notificationIds);
    if (error) {
      return rejectWithValue(error);
    }
    return notificationIds;  
  }
);

const initialState = {
  items: [],
  status: SliceStatus.IDLE,
  error: null,
};

const notificationSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    clearNotifications: (state) => {
      state.items = [];
      state.status = SliceStatus.IDLE;
      state.error = null;
    },
    
    addLocalNotification: (state, action) => {
      state.items.unshift(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
     
      .addCase(fetchNotifications.pending, (state) => {
        state.status = SliceStatus.LOADING;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.status = SliceStatus.SUCCEEDED;
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.status = SliceStatus.FAILED;
        state.error = action.payload;
      })
     
      .addCase(markAsRead.fulfilled, (state, action) => {
        const ids = action.payload;
        state.items = state.items.map(item => 
          ids.includes(item.id) ? { ...item, isRead: true } : item
        );
      });
  },
});

export const { clearNotifications, addLocalNotification } = notificationSlice.actions;

 
export const selectNotifications = (state) => state.notifications.items;
export const selectNotificationStatus = (state) => state.notifications.status;

export const selectUnreadCount = createSelector(
  [selectNotifications],
  (items) => (items || []).filter(item => !item?.isRead).length
);

export default notificationSlice.reducer;
