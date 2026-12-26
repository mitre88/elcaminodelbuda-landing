import Image from "next/image";
import { APP_STORE_URL } from "../lib/appStore";

// Official App Store badge (Spanish), linked to the listing.
// The artwork is 119.66407 x 40; it is shown at 52 px tall, unmodified.
export default function AppStoreBadge() {
  return (
    <a
      href={APP_STORE_URL}
      aria-label="Descárgalo en el App Store"
      rel="noopener"
      className="inline-block shrink-0"
    >
      <Image src="/badge-es.svg" alt="" width={156} height={52} unoptimized />
    </a>
  );
}
