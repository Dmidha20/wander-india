import { Icon } from "@iconify/react";
import { getDestinationImage } from "../data/destinationImages";
import type { DestinationDetails as DestinationDetailsType } from "../types/destination";

type DestinationDetailsProps = {
  destination: DestinationDetailsType | null;
  isOpen: boolean;
  isLoading: boolean;
  error: string | null;
  onClose: () => void;
};

function TagList({
  title,
  items,
}: {
  title: string;
  items: { name: string }[];
}) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="h-[2px] w-6 bg-[#ed7130]" />

        <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ed7130]">
          {title}
        </h3>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item.name}
            className="
              rounded-full
              border
              border-[#eadfd4]
              bg-[#faf5ef]
              px-3.5
              py-2
              text-xs
              font-semibold
              text-[#5e645d]
            "
          >
            {item.name}
          </span>
        ))}
      </div>
    </div>
  );
}

function DestinationDetails({
  destination,
  isOpen,
  isLoading,
  error,
  onClose,
}: DestinationDetailsProps) {
  if (!isOpen) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        bg-black/45
        p-0
        backdrop-blur-sm
        sm:p-5
        lg:p-8
      "
      onClick={onClose}
    >
      <aside
        className="
          relative
          ml-auto
          h-full
          w-full
          max-w-2xl
          overflow-y-auto
          bg-[#fffdf9]
          shadow-2xl
          sm:rounded-[1.75rem]
        "
        onClick={(event) => event.stopPropagation()}
        aria-label="Destination details"
      >
        {/* =====================================================
            CLOSE BUTTON
        ====================================================== */}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close destination details"
          className="
            absolute
            right-5
            top-5
            z-20
            grid
            size-10
            place-items-center
            rounded-full
            border
            border-white/60
            bg-white/90
            text-[#30352f]
            shadow-lg
            backdrop-blur-md
            transition
            duration-200
            hover:scale-105
            hover:bg-[#ed7130]
            hover:text-white
            focus:outline-none
            focus:ring-4
            focus:ring-[#ed7130]/20
          "
        >
          <Icon
            icon="solar:close-circle-linear"
            width="22"
            height="22"
          />
        </button>

        {/* =====================================================
            LOADING
        ====================================================== */}

        {isLoading && (
          <div className="flex min-h-full flex-col items-center justify-center px-8 text-center">
            <div
              className="
                grid
                size-14
                place-items-center
                rounded-full
                bg-[#fff0e4]
                text-[#ed7130]
                animate-pulse
              "
            >
              <Icon
                icon="solar:compass-bold"
                width="25"
                height="25"
              />
            </div>

            <p className="mt-5 font-serif text-2xl font-semibold text-[#292d28]">
              Preparing your guide
            </p>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#737871]">
              Gathering the best places and experiences for you...
            </p>
          </div>
        )}

        {/* =====================================================
            ERROR
        ====================================================== */}

        {error && !isLoading && (
          <div className="flex min-h-full flex-col items-center justify-center px-8 text-center">
            <div
              className="
                grid
                size-14
                place-items-center
                rounded-full
                bg-red-50
                text-red-500
              "
            >
              <Icon
                icon="solar:danger-circle-bold"
                width="25"
                height="25"
              />
            </div>

            <p className="mt-5 font-serif text-2xl font-semibold text-[#292d28]">
              Something went wrong
            </p>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#737871]">
              {error}
            </p>
          </div>
        )}

        {/* =====================================================
            DESTINATION
        ====================================================== */}

        {destination && !isLoading && (
          <>
            {/* HERO IMAGE */}

            <div className="relative h-[320px] overflow-hidden sm:h-[380px]">
              <img
                src={getDestinationImage(destination.name)}
                alt={`${destination.name}, ${destination.state}`}
                className="
                  h-full
                  w-full
                  object-cover
                "
              />

              {/* IMAGE OVERLAY */}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/80
                  via-black/20
                  to-transparent
                "
              />

              {/* LOCATION */}

              <div className="absolute bottom-7 left-7 right-7 text-white sm:left-9 sm:bottom-9">
                <div className="flex items-center gap-2">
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
                      tracking-[0.18em]
                      text-[#f07832]
                    "
                  >
                    {destination.state}
                  </span>
                </div>

                <h2
                  className="
                    mt-2
                    font-serif
                    text-5xl
                    font-semibold
                    leading-none
                    tracking-[-0.03em]
                    sm:text-6xl
                  "
                >
                  {destination.name}
                </h2>
              </div>
            </div>

            {/* =================================================
                CONTENT
            ================================================== */}

            <div className="space-y-10 p-7 sm:p-9">
              {/* BUDGET + DESCRIPTION */}

              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#fff0e4] px-4 py-2">
                  <Icon
                    icon="solar:wallet-money-bold"
                    width="17"
                    height="17"
                    className="text-[#ed7130]"
                  />

                  <span className="text-sm font-bold text-[#d9682c]">
                    ₹ {destination.minBudget.toLocaleString("en-IN")} –{" "}
                    {destination.maxBudget.toLocaleString("en-IN")}
                  </span>
                </div>

                <p className="mt-5 text-[15px] leading-7 text-[#626861]">
                  {destination.description}
                </p>
              </div>

              {/* DIVIDER */}

              <div className="h-px bg-[#eee6dc]" />

              {/* EXPERIENCE */}

              <TagList
                title="The experience"
                items={destination.activities}
              />

              {/* MADE FOR */}

              <TagList
                title="Made for"
                items={destination.interests}
              />

              {/* =================================================
                  ATTRACTIONS
              ================================================== */}

              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="h-[2px] w-6 bg-[#ed7130]" />

                    <h3
                      className="
                        text-[11px]
                        font-bold
                        uppercase
                        tracking-[0.18em]
                        text-[#ed7130]
                      "
                    >
                      Places to linger
                    </h3>
                  </div>

                  <Icon
                    icon="solar:map-arrow-up-bold"
                    width="20"
                    height="20"
                    className="text-[#ed7130]"
                  />
                </div>

                <div className="mt-5 space-y-3">
                  {destination.attractions.map((attraction, index) => (
                    <div
                      key={attraction.name}
                      className="
                        group
                        rounded-[1.1rem]
                        border
                        border-[#e9e1d7]
                        bg-white
                        p-5
                        transition
                        duration-200
                        hover:border-[#ed7130]/40
                        hover:shadow-[0_12px_30px_-20px_rgba(45,45,40,0.4)]
                      "
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className="
                            grid
                            size-8
                            shrink-0
                            place-items-center
                            rounded-full
                            bg-[#fff0e4]
                            text-xs
                            font-bold
                            text-[#ed7130]
                          "
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div>
                          <p className="font-semibold text-[#292d28]">
                            {attraction.name}
                          </p>

                          <p className="mt-1.5 text-sm leading-6 text-[#737871]">
                            {attraction.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* BOTTOM NOTE */}

              <div
                className="
                  rounded-[1.25rem]
                  bg-[#f7f1e9]
                  p-5
                "
              >
                <div className="flex items-start gap-3">
                  <Icon
                    icon="solar:compass-bold"
                    width="20"
                    height="20"
                    className="mt-0.5 shrink-0 text-[#ed7130]"
                  />

                  <div>
                    <p className="text-sm font-semibold text-[#343932]">
                      Make it your own
                    </p>

                    <p className="mt-1 text-xs leading-5 text-[#737871]">
                      Explore at your own pace and discover the places
                      that make the journey memorable.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default DestinationDetails;