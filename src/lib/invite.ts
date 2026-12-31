/** Every fact on the invitation lives here. Keep the .ics files in public/ in step. */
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

type Departure = { time: string; name: string; address: string; mapsUrl: string };
type Contact = { name: string; phone: string };
export type Edition = { contacts: Contact[]; departure?: Departure; calendarFile: string };

/** The same invitation for each family: "/" for the bride's guests, "/groom" for the groom's. */
export const editions = {
  bride: {
    contacts: [{ name: "Muhammad Zahid", phone: "0300-4457449" }],
    calendarFile: "/barat.ics",
  },
  groom: {
    contacts: [
      { name: "Hassan Din", phone: "0301-4239623" },
      { name: "Mohib Hafeez", phone: "0322-5200062" },
    ],
    // Only these guests travel with the barat, so only they see where it sets out from.
    departure: {
      time: "11 am",
      name: "Dev Race",
      address: "46/6, Street 11, Ameer Road, Bilal Gunj, Lahore",
      mapsUrl:
        "https://www.google.com/maps/place/Dev+Race/@31.5824586,74.2959654,17z/data=!3m1!4b1!4m6!3m5!1s0x39191d44b32a73ab:0xb05a49eba2ef7b57!8m2!3d31.5824541!4d74.2985403!16s%2Fg%2F11nr7v7y54",
    },
    calendarFile: "/barat-groom.ics",
  },
} satisfies Record<string, Edition>;

/** 0300-4457449 becomes tel:+923004457449, which also dials from abroad. */
export const telUrl = (phone: string) => `tel:+92${phone.replace(/\D/g, "").replace(/^0/, "")}`;

/** 3 pm to 6 pm, Pakistan time. */
export function googleCalendarUrl({ departure }: Edition) {
  const details = [
    `You are warmly invited to the barat of ${invite.groom.name} and ${invite.bride.fullName}.`,
    departure &&
      `Departure: ${departure.time} from ${departure.name}, ${departure.address}\n${departure.mapsUrl}`,
    `${departure ? `Arrival: ${invite.time} at ${invite.venue.name}` : "Directions:"}\n${invite.venue.mapsUrl}`,
  ];
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: "TEMPLATE",
    text: `Barat of ${invite.groom.name} & ${invite.bride.fullName}`,
    dates: "20270320T150000/20270320T180000",
    ctz: "Asia/Karachi",
    details: details.filter(Boolean).join("\n\n"),
    location: `${invite.venue.name}, ${invite.venue.address}`,
  })}`;
}
