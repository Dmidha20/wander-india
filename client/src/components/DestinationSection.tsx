import { Icon } from "@iconify/react";
import DestinationCard from "./DestinationCard";
import type { Destination } from "../types/destination";

type DestinationSectionProps = {
  title: string;
  description: string;
  destinations: Destination[];
  onSelect: (destination: Destination) => void;
  featured?: boolean;
  tags?: string[];
};

function DestinationSection({
  title,
  description,
  destinations,
  onSelect,
  featured = false,
  tags,
}: DestinationSectionProps) {
  return (
    <section
      className={
        featured
          ? `
            relative
            overflow-hidden
            rounded-[1.75rem]
            bg-[#f5f0e9]
            p-5
            sm:p-7
            lg:p-8
          `
          : ""
      }
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div
        className={
          featured
            ? "relative mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
            : "mb-7"
        }
      >
        <div>
          {/* Eyebrow */}
          <div className="flex items-center gap-2">
            <span className="h-[2px] w-7 bg-[#ed7130]" />

            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ed7130]">
              {featured ? "Your next adventure" : "Curated for you"}
            </p>
          </div>

          {/* TITLE */}
          <h2
            className={`
              mt-3
              font-serif
              font-semibold
              leading-[0.98]
              tracking-[-0.03em]
              text-[#292c27]
              ${
                featured
                  ? "text-4xl sm:text-5xl"
                  : "text-3xl sm:text-[2.4rem]"
              }
            `}
          >
            {title}
          </h2>

          {/* DESCRIPTION */}
          <p
            className={`
              mt-3
              max-w-2xl
              text-sm
              leading-6
              text-[#6b706a]
              ${featured ? "sm:text-[15px]" : ""}
            `}
          >
            {description}
          </p>

          {/* TAGS */}
          {tags && tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-full
                    border
                    border-[#eadfd4]
                    bg-white/70
                    px-3
                    py-1.5
                    text-[11px]
                    font-semibold
                    text-[#656b64]
                  "
                >
                  <span className="size-1.5 rounded-full bg-[#ed7130]" />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* MATCH COUNT */}
        {featured && (
          <div
            className="
              flex
              w-fit
              shrink-0
              items-center
              gap-2
              rounded-full
              border
              border-[#e6d9cb]
              bg-white/80
              px-4
              py-2
              text-xs
              font-semibold
              text-[#555b54]
            "
          >
            <Icon
              icon="solar:check-circle-bold"
              width="16"
              height="16"
              className="text-[#ed7130]"
            />

            {destinations.length}{" "}
            {destinations.length === 1 ? "match" : "matches"}
          </div>
        )}
      </div>

      {/* =====================================================
          DESTINATIONS
      ====================================================== */}

      {destinations.length > 0 ? (
        <div
          className={`
            grid
            gap-4
            ${
              featured
                ? "lg:grid-cols-2"
                : "sm:grid-cols-2"
            }
          `}
        >
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onSelect={onSelect}
              featured={featured}
              tags={tags}
            />
          ))}
        </div>
      ) : (
        /* =====================================================
            EMPTY STATE
        ====================================================== */

        <div
          className="
            flex
            min-h-[180px]
            flex-col
            items-center
            justify-center
            rounded-[1.25rem]
            border
            border-dashed
            border-[#dfd5c9]
            bg-white/60
            px-6
            py-10
            text-center
          "
        >
          <div
            className="
              mb-4
              grid
              size-12
              place-items-center
              rounded-full
              bg-[#fff0e4]
              text-[#ed7130]
            "
          >
            <Icon
              icon="solar:compass-bold"
              width="22"
              height="22"
            />
          </div>

          <p className="max-w-md text-sm leading-6 text-[#6b706a]">
            No destinations match this combination yet.
            Try changing your preferences and discover another
            route.
          </p>
        </div>
      )}
    </section>
  );
}

export default DestinationSection;