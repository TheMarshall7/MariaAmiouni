/**
 * GoHighLevel calendar used by each booking link.
 * All of them point to the same calendar for now. When a new calendar is made in
 * GoHighLevel, replace the id on its line with the id from its embed link.
 */
const MAIN_CALENDAR_ID = "Vtc7MSs85zh2MjJsX2g3";

export const BOOKING_CALENDARS = {
  general: MAIN_CALENDAR_ID, // /booking
  unhookable: MAIN_CALENDAR_ID, // /booking/unhookable
  pilgrimage: MAIN_CALENDAR_ID, // /booking/pilgrimage
  "human-design": MAIN_CALENDAR_ID, // /booking/human-design
};

export type BookingKind = keyof typeof BOOKING_CALENDARS;
