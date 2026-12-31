/** Every fact on the invitation lives here. Keep public/barat.ics in step. */
export const invite = {
  groom: { name: "Shahbaz", father: "Hassan Din" },
  bride: { name: "Tehreem", fullName: "Tehreem Fatima", father: "Muhammad Zahid" },
  startsAt: "2027-03-20T15:00:00+05:00",
  weekday: "Saturday",
  date: "20 March 2027",
  time: "3 to 6 pm",
  venue: {
    name: "Sar e Rah Restaurant",
    address: "Lahore – Sheikhupura – Faisalabad Road, Mananwala",
    town: "Mananwala",
    mapsUrl:
      "https://www.google.com/maps/place/Sar+e+Rah+Restaurant+Mananwala/@31.5912813,73.6851582,17z/data=!3m1!4b1!4m6!3m5!1s0x39189716390e05c1:0x89a68825478bd70!8m2!3d31.5912813!4d73.6851582!16s%2Fg%2F1tftpgz_",
  },
} as const;

/** 3 pm to 6 pm, Pakistan time. */
export const googleCalendarUrl = `https://calendar.google.com/calendar/render?${new URLSearchParams({
  action: "TEMPLATE",
  text: `Barat of ${invite.groom.name} & ${invite.bride.fullName}`,
  dates: "20270320T150000/20270320T180000",
  ctz: "Asia/Karachi",
  details: `You are warmly invited to the barat of ${invite.groom.name} and ${invite.bride.fullName}.\n\nDirections: ${invite.venue.mapsUrl}`,
  location: `${invite.venue.name}, ${invite.venue.address}`,
})}`;
