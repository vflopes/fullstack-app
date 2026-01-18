import React from "react";
import { toast } from "sonner";

import { CircleX, CircleCheck } from "lucide-react";

import { Item, ItemContent, ItemMedia, ItemTitle } from "@/components/ui/item";

export const NotificationToasterId = "notifications";

interface NotificationProps {
  id: string | number;
  message: string;
  type: "success" | "error";
  onClick?: () => void;
  closable?: boolean;
}

const Notification: React.FC<NotificationProps> = ({
  id,
  message,
  type,
  onClick,
  closable,
}) => {
  const clickable = !!(closable || onClick);

  let icon = null;
  let itemClass = "";
  let linkClass = "";

  switch (type) {
    case "success":
      icon = <CircleCheck className="size-5 text-green-500" />;
      itemClass = "text-green-700 border-green-500";
      linkClass = "cursor-pointer hover:bg-green-50";
      break;
    case "error":
      icon = <CircleX className="size-5 text-red-500" />;
      itemClass = "text-red-700 border-red-500";
      linkClass = "cursor-pointer hover:bg-red-50";
      break;
  }

  const body = (
    <>
      <ItemMedia>{icon}</ItemMedia>
      <ItemContent>
        <ItemTitle>{message}</ItemTitle>
      </ItemContent>
    </>
  );

  return (
    <div className="w-full max-w-md">
      <Item
        className={`bg-white border hover:bg-green-200 shadow-md ${itemClass} `}
        variant="outline"
        size="sm"
        asChild={clickable}
      >
        {clickable ? (
          <div
            className={linkClass}
            onClick={(e) => {
              e.preventDefault();
              onClick?.();
              if (closable) {
                toast.dismiss(id);
              }
            }}
          >
            {body}
          </div>
        ) : (
          body
        )}
      </Item>
    </div>
  );
};

export function notify({
  message,
  type = "success",
  onClick,
  closable = false,
}: Omit<NotificationProps, "id">) {
  return toast.custom(
    (id) => (
      <Notification
        id={id}
        message={message}
        type={type}
        onClick={onClick}
        closable={closable}
      />
    ),
    {
      toasterId: NotificationToasterId,
    },
  );
}
