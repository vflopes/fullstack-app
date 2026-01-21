import React from "react";
import { toast } from "sonner";

import { CircleX, CircleCheck } from "lucide-react";

import { Item, ItemContent, ItemMedia, ItemTitle } from "@/components/ui/item";

export const NotificationToasterId = "notifications";

interface NotificationProps {
  message: string;
  type: "success" | "error";
  onClick?: () => void;
}

const Notification: React.FC<NotificationProps> = ({
  message,
  type,
  onClick,
}) => {
  const clickable = !!onClick;

  let icon = null;
  let itemClass = "";
  let clickableClass = "";

  switch (type) {
    case "success":
      icon = <CircleCheck className="size-5 text-green-500" />;
      itemClass = "text-green-700 border-green-500";
      clickableClass = "cursor-pointer hover:bg-green-50";
      break;
    case "error":
      icon = <CircleX className="size-5 text-red-500" />;
      itemClass = "text-red-700 border-red-500";
      clickableClass = "cursor-pointer hover:bg-red-50";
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
            className={clickableClass}
            onClick={(e) => {
              e.preventDefault();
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

interface NotificationTracing {
  error?: Error;
  metadata?: Record<string, any>;
}

interface NotificationOptions extends Omit<NotificationProps, "id"> {
  closable?: boolean;
  tracing?: NotificationTracing;
}

export function notify({
  message,
  type = "success",
  onClick,
  closable = false,
  tracing,
}: NotificationOptions) {
  if (tracing?.error) {
    console.error("Notification Error:", tracing.error, tracing.metadata ?? {});
  }

  return toast.custom(
    (id) => {
      let onClickHandler: (() => void) | undefined = onClick;

      if (closable) {
        onClickHandler = () => {
          onClick?.();
          toast.dismiss(id);
        };
      }
      return (
        <Notification message={message} type={type} onClick={onClickHandler} />
      );
    },
    {
      toasterId: NotificationToasterId,
    },
  );
}
