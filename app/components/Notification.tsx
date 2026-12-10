"use client";

import { useNotification } from "./NotificationContext";

export default function Notification() {
  const { message, type } = useNotification();

  if (!message) return null;

  return (
    <div
      data-testid="notification"
      className={`flex justify-center border rounded p-2 m-2 ${type === "success" ? "bg-green-400" : "bg-red-400"}`}
    >
      {message}
    </div>
  );
}
