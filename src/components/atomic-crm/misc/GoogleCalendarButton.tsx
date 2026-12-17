import { CalendarPlus } from "lucide-react";
import { useTranslate } from "ra-core";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import {
  type CalendarEventInput,
  getGoogleCalendarUrl,
} from "./googleCalendar";

interface GoogleCalendarButtonProps extends CalendarEventInput {
  /** Icon only, for tight rows such as a task list */
  iconOnly?: boolean;
  className?: string;
}

/** Opens Google Calendar in a new tab with the event filled in. */
export const GoogleCalendarButton = ({
  iconOnly,
  className,
  ...event
}: GoogleCalendarButtonProps) => {
  const translate = useTranslate();
  const url = getGoogleCalendarUrl(event);
  if (!url) return null;
  const label = translate("crm.action.add_to_google_calendar");
  return (
    <Button
      variant={iconOnly ? "ghost" : "outline"}
      size={iconOnly ? "icon" : "sm"}
      className={cn(iconOnly && "size-8", className)}
      nativeButton={false}
      aria-label={label}
      title={label}
      render={<a href={url} target="_blank" rel="noreferrer" />}
    >
      <CalendarPlus className="size-5 md:size-4" />
      {iconOnly ? null : label}
    </Button>
  );
};
