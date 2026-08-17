function Navbar() {
  return (
    <nav className="flex items-center justify-between">
      {/* LOGO */}
      <a
        href="/"
        className="text-2xl font-semibold tracking-tight text-white"
      >
        Wander India
      </a>

      {/* NAVIGATION */}
      {/* <div className="hidden items-center gap-8 md:flex">
        <a
          href="#destinations"
          className="text-sm font-medium text-white/85 transition hover:text-white"
        >
          Destinations
        </a>

        <a
          href="#experiences"
          className="text-sm font-medium text-white/85 transition hover:text-white"
        >
          Experiences
        </a>

        <a
          href="#about"
          className="text-sm font-medium text-white/85 transition hover:text-white"
        >
          About
        </a>

        <a
          href="#plan"
          className="rounded-full border border-white/50 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-[#26352e]"
        >
          Plan My Trip
        </a>
      </div> */}

      {/* MOBILE MENU */}
      <button
        type="button"
        aria-label="Open menu"
        className="grid size-10 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm md:hidden"
      >
        <span className="flex flex-col gap-1.5">
          <span className="h-px w-5 bg-white" />
          <span className="h-px w-5 bg-white" />
        </span>
      </button>
    </nav>
  );
}

export default Navbar;