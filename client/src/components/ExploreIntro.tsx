import { Icon } from "@iconify/react";

type DestinationCardData = {
  name: string;
  title: string;
  image: string;
  large?: boolean;
};

const destinations: DestinationCardData[] = [
  {
    name: "Rajasthan",
    title: "Forts, heritage & timeless stories",
    image: "/destinations/rajasthan.jpg",
    large: true,
  },
  {
    name: "Kerala",
    title: "Backwaters, greenery & slow mornings",
    image: "/destinations/kerala.jpg",
    large: true,
  },
  {
    name: "Himachal Pradesh",
    title: "Mountains, trails & fresh air",
    image: "/destinations/himachal.jpg",
  },
  {
    name: "Goa",
    title: "Beaches, sunsets & good vibes",
    image: "/destinations/goa.jpg",
  },
  {
    name: "Varanasi",
    title: "Spirituality, culture & inner peace",
    image: "/destinations/varanasi.jpg",
  },
];

const features = [
  {
    icon: "solar:medal-star-bold",
    title: "Curated for you",
    description: "Handpicked destinations that match your vibe",
  },
  {
    icon: "solar:map-point-wave-bold",
    title: "Real experiences",
    description: "Not just places, but meaningful moments",
  },
  {
    icon: "solar:heart-bold",
    title: "Travel your way",
    description: "Flexible, personalized and stress-free",
  },
  {
    icon: "solar:shield-check-bold",
    title: "Trusted & seamless",
    description: "Reliable stays, safe travels & 24x7 support",
  },
];

function DestinationCard({
  destination,
}: {
  destination: DestinationCardData;
}) {
  return (
    <article
      className={`
        group
        relative
        overflow-hidden
        rounded-[1.25rem]
        ${destination.large ? "h-[390px]" : "h-[275px]"}
      `}
    >
      {/* IMAGE */}
      <img
        src={destination.image}
        alt={destination.name}
        loading="lazy"
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
          transition-transform
          duration-700
          ease-out
          group-hover:scale-105
        "
      />

      {/* DARK GRADIENT */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black/85
          via-black/25
          to-transparent
        "
      />

      {/* CARD CONTENT */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        {/* LOCATION */}
        <div className="mb-2 flex items-center gap-1.5">
          <Icon
            icon="solar:map-point-bold"
            width="15"
            height="15"
            className="text-[#f07832]"
          />

          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#f07832]">
            {destination.name}
          </span>
        </div>

        {/* TITLE + ARROW */}
        <div className="flex items-end justify-between gap-4">
          <h3
            className={`
              max-w-[78%]
              font-serif
              font-semibold
              leading-[1.05]
              text-white
              ${
                destination.large
                  ? "text-[28px] sm:text-[32px]"
                  : "text-[24px] sm:text-[26px]"
              }
            `}
          >
            {destination.title}
          </h3>

          <button
            type="button"
            aria-label={`Explore ${destination.name}`}
            className="
              grid
              size-11
              shrink-0
              place-items-center
              rounded-full
              border
              border-white/80
              bg-black/10
              text-white
              backdrop-blur-sm
              transition-all
              duration-300
              group-hover:border-[#f07832]
              group-hover:bg-[#f07832]
            "
          >
            <Icon
              icon="solar:arrow-right-linear"
              width="21"
              height="21"
            />
          </button>
        </div>
      </div>
    </article>
  );
}

function ExploreIntro() {
  return (
    <section
      id="destinations"
      className="
        mx-auto
        max-w-7xl
        px-5
        py-12
        sm:px-8
        sm:py-16
      "
    >
      {/* =====================================================
          SECTION INTRO
      ====================================================== */}

      <div className="mb-8 grid gap-6 lg:grid-cols-[1fr_360px] lg:items-end">
        {/* LEFT */}
        <div>
          <div className="mb-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ed7130]">
              India, waiting to be wandered
            </p>

            <div className="mt-3 h-[2px] w-9 bg-[#ed7130]" />
          </div>

          <div className="relative inline-block">
            <h2
              className="
                max-w-2xl
                font-serif
                text-4xl
                font-semibold
                leading-[0.98]
                tracking-[-0.035em]
                text-[#292c27]
                sm:text-5xl
                lg:text-[3.5rem]
              "
            >
              Go places that
              <br />
              stay with you forever.
            </h2>

            {/* HAND-DRAWN STYLE UNDERLINE */}
            <svg
              className="
                absolute
                -bottom-5
                right-0
                h-6
                w-32
              "
              viewBox="0 0 130 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 17C31 8 75 4 124 10"
                stroke="#ED7130"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* RIGHT DESCRIPTION */}
        <p
          className="
            max-w-sm
            text-sm
            leading-6
            text-[#656b64]
            lg:pb-1
          "
        >
          From mountains to coastlines, forts to forests — India is full of
          stories. Which one will you live?
        </p>
      </div>

      {/* =====================================================
          DESTINATION CARDS
      ====================================================== */}

      {/* TWO LARGE CARDS */}
      <div className="grid gap-3 lg:grid-cols-2">
        {destinations
          .filter((destination) => destination.large)
          .map((destination) => (
            <DestinationCard
              key={destination.name}
              destination={destination}
            />
          ))}
      </div>

      {/* THREE SMALL CARDS */}
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {destinations
          .filter((destination) => !destination.large)
          .map((destination) => (
            <DestinationCard
              key={destination.name}
              destination={destination}
            />
          ))}
      </div>

      {/* =====================================================
          FEATURE STRIP
      ====================================================== */}

      <div
        className="
          mt-7
          grid
          overflow-hidden
          rounded-[1.25rem]
          border
          border-[#ebe3d9]
          bg-[#fffdf9]
          shadow-[0_12px_40px_-25px_rgba(40,45,38,0.25)]
          sm:grid-cols-2
          lg:grid-cols-4
        "
      >
        {features.map((feature, index) => (
          <div
            key={feature.title}
            className={`
              flex
              items-center
              gap-4
              p-5
              sm:p-6
              ${
                index !== features.length - 1
                  ? "border-b border-[#ebe3d9]"
                  : ""
              }
              ${
                index === 0 || index === 1
                  ? "sm:border-r sm:border-[#ebe3d9]"
                  : ""
              }
              ${
                index !== features.length - 1
                  ? "lg:border-b-0 lg:border-r"
                  : ""
              }
              ${index === 3 ? "lg:border-r-0" : ""}
            `}
          >
            {/* ICON */}
            <div
              className="
                grid
                size-11
                shrink-0
                place-items-center
                rounded-full
                bg-[#fff0e4]
                text-[#ed7130]
              "
            >
              <Icon
                icon={feature.icon}
                width="21"
                height="21"
              />
            </div>

            {/* TEXT */}
            <div>
              <p className="text-sm font-semibold text-[#292d28]">
                {feature.title}
              </p>

              <p className="mt-1 text-xs leading-5 text-[#737871]">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ExploreIntro;