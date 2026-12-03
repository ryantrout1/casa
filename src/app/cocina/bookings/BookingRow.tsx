"use client";

import { useRouter } from "next/navigation";

type Props = {
  id: string;
  received: string;
  pkg: string;
  name: string;
  eventDate: string;
  guests: string;
  est: string;
  status: string;
  emailed: boolean;
};

export default function BookingRow({
  id,
  received,
  pkg,
  name,
  eventDate,
  guests,
  est,
  status,
  emailed,
}: Props) {
  const router = useRouter();
  const href = `/cocina/bookings/${id}`;
  const go = () => router.push(href);

  return (
    <tr
      className="row-link"
      onClick={go}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      }}
      tabIndex={0}
      role="link"
      aria-label={`Open booking for ${name}`}
    >
      <td data-label="Received">{received}</td>
      <td data-label="Package">{pkg}</td>
      <td className="t-lead" data-label="">{name}</td>
      <td data-label="Event date">{eventDate}</td>
      <td data-label="Guests">{guests}</td>
      <td data-label="Est.">{est}</td>
      <td data-label="Status">
        {status === "new" ? <strong>new</strong> : status}
        {!emailed ? <span className="muted"> · ✉︎ not sent</span> : null}
      </td>
    </tr>
  );
}
