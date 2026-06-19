import * as React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";
import { X } from "lucide-react";

const ToastProvider = ToastPrimitives.Provider;
export { ToastProvider };

export const ToastViewport = React.forwardRef((props, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className="fixed top-4 right-4 z-50 flex flex-col gap-2 w-96"
    {...props}
  />
));

export const Toast = React.forwardRef(
  ({ className = "", ...props }, ref) => (
    <ToastPrimitives.Root
      ref={ref}
      className={`bg-white border rounded-lg shadow-lg p-4 flex justify-between items-center ${className}`}
      {...props}
    />
  )
);

export const ToastTitle = React.forwardRef((props, ref) => (
  <ToastPrimitives.Title
    ref={ref}
    className="font-semibold"
    {...props}
  />
));

export const ToastDescription = React.forwardRef((props, ref) => (
  <ToastPrimitives.Description
    ref={ref}
    className="text-sm text-gray-600"
    {...props}
  />
));

export const ToastAction = React.forwardRef((props, ref) => (
  <ToastPrimitives.Action
    ref={ref}
    className="px-2 py-1 border rounded"
    {...props}
  />
));

export const ToastClose = React.forwardRef((props, ref) => (
  <ToastPrimitives.Close
    ref={ref}
    className="ml-2"
    {...props}
  >
    <X size={16} />
  </ToastPrimitives.Close>
));

Toast.displayName = "Toast";
ToastTitle.displayName = "ToastTitle";
ToastDescription.displayName = "ToastDescription";
ToastAction.displayName = "ToastAction";
ToastClose.displayName = "ToastClose";
ToastViewport.displayName = "ToastViewport";