"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { invite, type Edition } from "@/lib/invite";

type Stop = { label: string; title: string; name?: string; detail: string; href?: string };

const { venue } = invite;
const day: Stop = { label: "The day", title: invite.weekday, detail: invite.date };

const stopsFor = (departure: Edition["departure"]): Stop[] =>
  departure
    ? [
        day,
        {
          label: "Departure",
          title: departure.time,
          name: departure.name,
          detail: departure.address,
          href: departure.mapsUrl,
        },
        { label: "Arrival", title: invite.time, name: venue.name, detail: venue.address, href: venue.mapsUrl },
      ]
    : [
        day,
        { label: "The hour", title: invite.time, detail: "From golden afternoon into sunset" },
        { label: "The place", title: venue.name, detail: venue.address, href: venue.mapsUrl },
      ];

/** Each lantern lights when it comes into view. */
export function Lanterns({ departure }: Pick<Edition, "departure">) {
  return (
    <ul className="lanterns">
      {stopsFor(departure).map((stop, i) => (
        <motion.li
          key={stop.label}
          className="lantern"
          initial="unlit"
          whileInView="lit"
          viewport={{ once: true, amount: 0.55 }}
          transition={{ delay: i * 0.45 }}
        >
          <div className="lantern-hang" aria-hidden="true">
            <motion.span
              className="lantern-glow"
              variants={{ unlit: { opacity: 0 }, lit: { opacity: 1 } }}
              transition={{ duration: 1.6, delay: i * 0.45 }}
            />
            <Image
              className="lantern-body"
              src="/images/lantern.webp"
              alt=""
              width={320}
              height={1287}
              sizes="150px"
            />
            <motion.div
              className="lantern-flame"
              variants={{ unlit: { opacity: 0 }, lit: { opacity: 1 } }}
              transition={{ duration: 1.1, delay: i * 0.45 }}
            >
              <Image
                className="lantern-body"
                src="/images/lantern.webp"
                alt=""
                width={320}
                height={1287}
                sizes="150px"
              />
            </motion.div>
          </div>
          <div className="lantern-copy">
            <p className="lantern-label">{stop.label}</p>
            <h2>{stop.title}</h2>
            {stop.name && <p className="lantern-name">{stop.name}</p>}
            <p>{stop.detail}</p>
            {stop.href && (
              <a
                href={stop.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${stop.name ?? stop.title} in Google Maps`}
              >
                Open in Google Maps
              </a>
            )}
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
