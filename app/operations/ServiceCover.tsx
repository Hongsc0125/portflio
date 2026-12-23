import Image from "next/image";
import { services, type ServiceSlug } from "./services";

export default function ServiceCover({ slug }: { slug: ServiceSlug }) {
  const { title, photos, cover } = services[slug];
  const [desktop, mobile] = [photos[cover.desktop], photos[cover.mobile]];
  return (
    <span className={"service-cover " + slug} aria-hidden="true">
      <span className="pc-window">
        <span className="pc-bar">
          {cover.address ? (
            <span className="pc-address">{cover.address}</span>
          ) : (
            <span>{title}</span>
          )}
          <svg viewBox="0 0 64 12" fill="none" stroke="currentColor">
            <path d="M2 6h9M28 2h8v8h-8zM53 2l8 8M61 2l-8 8" />
          </svg>
        </span>
        <Image
          src={desktop.src}
          width={desktop.width}
          height={desktop.height}
          alt=""
          unoptimized
          priority
        />
      </span>
      <span className="phone">
        <span className="phone-screen">
          <Image
            src={mobile.src}
            width={mobile.width}
            height={mobile.height}
            alt=""
            unoptimized
            priority
          />
        </span>
      </span>
    </span>
  );
}
