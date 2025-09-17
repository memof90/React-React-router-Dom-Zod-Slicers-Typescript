import type { StateCreator } from "zustand";

type Notification = {
  text: string;
  error: boolean;
  show: boolean;
};

export type NotificationSliceType = {
  notification: Notification;
  showNotification: (paylod: Pick<Notification, "text" | "error">) => void;
  hiddenNotification: () => void;
};

export const createNotificationSlice: StateCreator<NotificationSliceType> = (
  set,
  get
) => ({
  notification: {
    text: "",
    error: false,
    show: false,
  },
  showNotification: (paylod) => {
    set({
      notification: {
        text: paylod.text,
        error: paylod.error,
        show: true,
      },
    });
    setTimeout(() => {
      get().hiddenNotification();
    }, 3000);
  },
  hiddenNotification: () => {
    set({
      notification: {
        text: "",
        error: false,
        show: false,
      },
    });
  },
});
