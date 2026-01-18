import React from "react";
import { Toaster } from "sonner";
import { NotificationToasterId } from "@/features/Notification/Notification.component";

const NotificationsStack: React.FC = () => {
  return (
    <Toaster
      id={NotificationToasterId}
      expand
      position="top-right"
      duration={6000}
    />
  );
};

export default NotificationsStack;
