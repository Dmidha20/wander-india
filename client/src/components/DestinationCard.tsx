import { Icon } from "@iconify/react";
import { getDestinationImage } from "../data/destinationImages";
import type { Destination } from "../types/destination";

type DestinationCardProps = {
  destination: Destination;
  onSelect: (destination: Destination) => void;
  tags?: string[];
  featured?: boolean;
};

function DestinationCard({
  destination,
  onSelect,
  tags = [],
  featured = false,
}: DestinationCardProps) {
  return (
    <article
      className="
        group
        overflow-hidden
        rounded-[1.4rem]
        border
        border-[#e8e0d6]
        bg-[#fffdf9]
        shadow-[0_16px_40px_-25px_rgba(38,45,38,0.4)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-[0_25px_50px_-25px_rgba(38,45,38,0.45)]
      "
    >
      {/* =====================================================
          IMAGE
      ====================================================== */}

      <div
        className={`
          relative
          overflow-hidden
          ${featured ? "h-72 sm:h-[350px]" : "h-60 sm:h-64"}
        `}
      >
        <img
          src={getDestinationImage(destination.name)}
          alt={`${destination.name}, ${destination.state}`}
          className="
            h-full
            w-full
            object-cover
            transition-transform
            duration-700
            ease-out
            group-hover:scale-[1.04]
          "
        />

        {/* IMAGE GRADIENT */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/75
            via-black/15
            to-transparent
          "
        />

        {/* LOCATION */}
        <div
          className="
            absolute
            bottom-5
            left-5
            flex
            items-center
            gap-2
          "
        >
          <Icon
            icon="solar:map-point-bold"
            width="16"
            height="16"
            className="text-[#f07832]"
          />

          <span
            className="
              text-[10px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-[#f07832]
            "
          >
            {destination.state}
          </span>
        </div>

        {/* BUDGET */}
        <div
          className="
            absolute
            right-4
            top-4
            rounded-full
            border
            border-white/60
            bg-white/90
            px-3.5
            py-2
            text-xs
            font-semibold
            text-[#30352f]
            shadow-sm
            backdrop-blur-md
          "
        >
          ₹ {destination.minBudget.toLocaleString("en-IN")} –{" "}
          {destination.maxBudget.toLocaleString("en-IN")}
        </div>
      </div>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="p-5 sm:p-6">
        {/* NAME + DETAILS */}
        <div className="flex items-center justify-between gap-4">
          <h3
            className="
              font-serif
              text-[28px]
              font-semibold
              leading-none
              tracking-[-0.025em]
              text-[#292d28]
            "
          >
            {destination.name}
          </h3>

          <button
            type="button"
            onClick={() => onSelect(destination)}
            aria-label={`View details for ${destination.name}`}
            className="
              group/button
              flex
              shrink-0
              items-center
              gap-1.5
              rounded-full
              border
              border-[#e6d9cc]
              bg-[#fff7ef]
              px-4
              py-2
              text-xs
              font-semibold
              text-[#d9682c]
              transition-all
              duration-200
              hover:border-[#ed7130]
              hover:bg-[#ed7130]
              hover:text-white
              focus:outline-none
              focus:ring-4
              focus:ring-[#ed7130]/15
            "
          >
            Details
            <Icon
              icon="solar:arrow-up-right-linear"
              width="15"
              height="15"
              className="
                transition-transform
                duration-200
                group-hover/button:translate-x-0.5
                group-hover/button:-translate-y-0.5
              "
            />
          </button>
        </div>

        {/* DESCRIPTION */}
        <p
          className="
            mt-3
            text-sm
            leading-6
            text-[#6b706a]
          "
        >
          {destination.description}
        </p>

        {/* TAGS */}
        {tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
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
                  bg-[#faf5ef]
                  px-3
                  py-1.5
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.08em]
                  text-[#6c716b]
                "
              >
                <span className="size-1.5 rounded-full bg-[#ed7130]" />
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default DestinationCard;
