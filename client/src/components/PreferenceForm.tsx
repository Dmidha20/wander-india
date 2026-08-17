import { useState, type FormEvent } from "react";
import { Icon } from "@iconify/react";

export const interests = [
  "History",
  "Nature",
  "Adventure",
  "Relaxation",
  "Food",
  "Spirituality",
];

export const activities = [
  "Sightseeing",
  "Beach Leisure",
  "Trekking",
  "Adventure Sports",
  "Wildlife Viewing",
  "Spiritual Exploration",
];

export type Preferences = {
  budget: number;
  interest: string;
  activity: string;
};

type PreferenceFormProps = {
  onSubmit: (preferences: Preferences) => void;
  isLoading: boolean;
};

function PreferenceForm({
  onSubmit,
  isLoading,
}: PreferenceFormProps) {
  const [budget, setBudget] = useState("");
  const [interest, setInterest] = useState("");
  const [activity, setActivity] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedBudget = Number(budget);

    if (
      !interest ||
      !activity ||
      !Number.isFinite(parsedBudget) ||
      parsedBudget <= 0
    ) {
      setError("Please complete your preferences.");
      return;
    }

    setError("");

    onSubmit({
      budget: parsedBudget,
      interest,
      activity,
    });
  }

  return (
    <form
      id="trip-planner"
      onSubmit={handleSubmit}
      className="
        mx-auto
        w-full
        max-w-6xl
        rounded-[1.7rem]
        border border-white/80
        bg-[#fffdf9]
        px-4
        py-4
        shadow-[0_22px_55px_-20px_rgba(38,45,39,0.42)]
        sm:px-6
        sm:py-5
      "
    >
      <div
        className="
          grid
          items-center
          lg:grid-cols-[220px_1fr_1.15fr_1.15fr_auto]
        "
      >
        {/* =====================================================
            INTRO
        ====================================================== */}
        <div
          className="
            flex
            min-h-[82px]
            items-center
            gap-4
            px-2
            pb-4
            lg:border-r
            lg:border-[#ebe5dd]
            lg:pb-0
            lg:pr-6
          "
        >
          {/* Compass */}
          <div className="relative grid size-12 shrink-0 place-items-center rounded-full border-2 border-[#f08a4b] text-[#ed7b39]">
            <Icon
              icon="solar:compass-bold"
              width="25"
              height="25"
            />

            {/* curved arrow */}
            <span
              className="
                absolute
                -bottom-5
                left-7
                text-[#ed7b39]
              "
            >
              <Icon
                icon="solar:arrow-down-left-linear"
                width="32"
                height="25"
                strokeWidth="1.5"
              />
            </span>
          </div>

          {/* Handwritten-style heading */}
          <div className="leading-tight">
            <p
              className="
                text-[18px]
                font-semibold
                tracking-[-0.03em]
                text-[#26352e]
                sm:text-[20px]
              "
              style={{
                fontFamily:
                  "'Comic Sans MS', 'Segoe Print', cursive",
              }}
            >
              Where do
              <br />
              you want to wander?
            </p>
          </div>
        </div>

        {/* =====================================================
            BUDGET
        ====================================================== */}
        <label
          className="
            flex
            min-h-[82px]
            cursor-text
            items-center
            gap-4
            border-t
            border-[#ebe5dd]
            px-3
            py-4
            sm:px-5
            lg:border-t-0
            lg:border-r
          "
        >
          <div className="min-w-0">
            <span
              className="
                block
                text-[10px]
                font-bold
                uppercase
                tracking-[0.16em]
                text-[#ed7735]
              "
            >
              Budget
            </span>

            <div className="mt-1 flex items-center">
              <span className="mr-2 text-[20px] font-medium text-[#343932]">
                ₹
              </span>

              <input
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
                inputMode="numeric"
                min="1"
                type="number"
                placeholder="20,000"
                className="
                  min-w-0
                  w-full
                  bg-transparent
                  text-[21px]
                  font-semibold
                  tracking-[-0.02em]
                  text-[#30352f]
                  outline-none
                  placeholder:text-[#9b9d97]
                "
              />
            </div>
          </div>

          <Icon
            icon="solar:alt-arrow-down-linear"
            width="18"
            height="18"
            className="ml-auto shrink-0 text-[#737871]"
          />
        </label>

        {/* =====================================================
            INTEREST
        ====================================================== */}
        <label
          className="
            flex
            min-h-[82px]
            cursor-pointer
            items-center
            gap-4
            border-t
            border-[#ebe5dd]
            px-3
            py-4
            sm:px-5
            lg:border-t-0
            lg:border-r
          "
        >
          {/* Icon */}
          <div className="hidden shrink-0 text-[#747a73] sm:block">
            <Icon
              icon="solar:leaf-linear"
              width="32"
              height="32"
            />
          </div>

          <div className="relative min-w-0 flex-1">
            <span
              className="
                block
                text-[10px]
                font-bold
                uppercase
                tracking-[0.15em]
                text-[#ed7735]
              "
            >
              I'm interested in
            </span>

            <select
              value={interest}
              onChange={(event) => setInterest(event.target.value)}
              className="
                mt-1
                w-full
                appearance-none
                bg-transparent
                pr-6
                text-[21px]
                font-semibold
                tracking-[-0.02em]
                text-[#30352f]
                outline-none
              "
            >
              <option value="">Choose an interest</option>

              {interests.map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}
            </select>
          </div>

          <Icon
            icon="solar:alt-arrow-down-linear"
            width="18"
            height="18"
            className="ml-auto shrink-0 text-[#737871]"
          />
        </label>

        {/* =====================================================
            ACTIVITY
        ====================================================== */}
        <label
          className="
            flex
            min-h-[82px]
            cursor-pointer
            items-center
            gap-4
            border-t
            border-[#ebe5dd]
            px-3
            py-4
            sm:px-5
            lg:border-t-0
            lg:border-r
          "
        >
          {/* Icon */}
          <div className="hidden shrink-0 text-[#747a73] sm:block">
            <Icon
              icon="solar:mountains-linear"
              width="32"
              height="32"
            />
          </div>

          <div className="relative min-w-0 flex-1">
            <span
              className="
                block
                text-[10px]
                font-bold
                uppercase
                tracking-[0.15em]
                text-[#ed7735]
              "
            >
              I want to do
            </span>

            <select
              value={activity}
              onChange={(event) => setActivity(event.target.value)}
              className="
                mt-1
                w-full
                appearance-none
                bg-transparent
                pr-6
                text-[21px]
                font-semibold
                tracking-[-0.02em]
                text-[#30352f]
                outline-none
              "
            >
              <option value="">Choose an activity</option>

              {activities.map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}
            </select>
          </div>

          <Icon
            icon="solar:alt-arrow-down-linear"
            width="18"
            height="18"
            className="ml-auto shrink-0 text-[#737871]"
          />
        </label>

        {/* =====================================================
            CTA
        ====================================================== */}
        <div
          className="
            flex
            min-h-[82px]
            items-center
            border-t
            border-[#ebe5dd]
            pt-3
            lg:border-t-0
            lg:pl-5
            lg:pt-0
          "
        >
          <button
            type="submit"
            disabled={isLoading}
            className="
              group
              flex
              h-[60px]
              w-full
              items-center
              justify-center
              gap-3
              rounded-[0.9rem]
              bg-[#ef762f]
              px-7
              text-[17px]
              font-semibold
              text-white
              shadow-[0_10px_25px_-10px_rgba(239,118,47,0.65)]
              transition-all
              duration-200
              hover:-translate-y-0.5
              hover:bg-[#df6928]
              hover:shadow-[0_14px_30px_-10px_rgba(239,118,47,0.75)]
              focus:outline-none
              focus:ring-4
              focus:ring-[#ef762f]/20
              disabled:cursor-not-allowed
              disabled:bg-[#aaa]
              disabled:shadow-none
              sm:w-auto
              sm:min-w-[165px]
            "
          >
            {isLoading ? (
              <>
                <Icon
                  icon="svg-spinners:ring-resize"
                  width="20"
                  height="20"
                />
                Finding...
              </>
            ) : (
              <>
                Let's go

                <Icon
                  icon="solar:arrow-right-linear"
                  width="22"
                  height="22"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </>
            )}
          </button>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <p className="px-2 pt-3 text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}

export default PreferenceForm;