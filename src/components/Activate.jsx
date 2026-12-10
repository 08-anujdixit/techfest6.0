import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Logo from "./Logo";
import BinaryRain from "./background/BinaryRain";
import ScrambleText from "./animations/ScrambleText";
import "../Custom.css";
import "./animations/activate-fx.css";

const STEP = 140;
const LOOP_MS = 14000;
const MAX_CYCLES = 6;
const MODES = ["converge", "down", "up"];

const BASE = "hero-text text-grad text-center";

const LINES = [
  {
    text: "TechFest 6.0",
    className: `${BASE} font-bold text-[13vw] sm:text-[60px] md:text-[5.5rem] leading-tight whitespace-nowrap`,
    as: "h1",
    wrapperClassName: "w-full",
  },
  {
    text: "Technology Driven",
    className: `${BASE} uppercase font-semibold text-lg sm:text-2xl md:text-3xl`,
    wrapperClassName: "mt-1 mb-2 md:mb-3",
  },
  {
    text: "( 21st, 22nd & 23rd January 2027 )",
    className: `${BASE} text-base sm:text-xl md:text-2xl`,
    wrapperClassName: "my-1",
  },
  {
    text: "Presented by",
    className: `${BASE} text-lg sm:text-2xl md:text-3xl`,
  },
  {
    text: "Department of Computer Science",
    className: `${BASE} text-xl sm:text-2xl md:text-3xl`,
    wrapperClassName: "mt-1",
  },
  {
    text: "National P.G. College",
    className: `${BASE} text-2xl sm:text-3xl md:text-4xl`,
    wrapperClassName: "mt-1",
  },
  {
    text: "Lucknow",
    className: `${BASE} text-2xl sm:text-3xl md:text-4xl`,
    wrapperClassName: "mt-1 mb-6 md:mb-8",
  },
];

const N = LINES.length;

const DELAYS = {
  down: LINES.map((_, i) => i * STEP),
  up: LINES.map((_, i) => (N - 1 - i) * STEP),
  converge: LINES.map((_, i) => Math.min(i, N - 1 - i) * STEP),
};

const LOGO_INDEX_BEFORE = 2;
const LOGO_DELAYS = Object.fromEntries(
  Object.entries(DELAYS).map(([mode, d]) => [
    mode,
    (d[LOGO_INDEX_BEFORE] + d[LOGO_INDEX_BEFORE + 1]) / 2,
  ]),
);

const StaticRain = memo(BinaryRain);
const StaticLogo = memo(Logo);
const StaticButton = memo(Button);
const Scramble = memo(ScrambleText);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function usePageVisible() {
  const [visible, setVisible] = useState(
    typeof document === "undefined" ? true : !document.hidden,
  );
  useEffect(() => {
    const onChange = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);
  return visible;
}

const ScrambleLine = ({ index, runKey, delays }) => {
  const { text, className, as, wrapperClassName } = LINES[index];
  return (
    <Scramble
      text={text}
      delay={delays[index]}
      runKey={runKey}
      className={className}
      as={as}
      wrapperClassName={wrapperClassName}
    />
  );
};

const Activate = () => {
  const navigate = useNavigate();
  const visible = usePageVisible();
  const [runKey, setRunKey] = useState(0);

  const loopEnabled =
    LOOP_MS > 0 &&
    visible &&
    (MAX_CYCLES === 0 || runKey < MAX_CYCLES) &&
    !prefersReducedMotion();

  useEffect(() => {
    if (!loopEnabled) return undefined;
    const id = setTimeout(() => setRunKey((k) => k + 1), LOOP_MS);
    return () => clearTimeout(id);
  }, [loopEnabled, runKey]);

  const mode = MODES[runKey % MODES.length];
  const delays = DELAYS[mode];
  const logoDelay = LOGO_DELAYS[mode];

  const logoRef = useRef(null);
  useEffect(() => {
    const el = logoRef.current;
    if (!el) return undefined;
    el.classList.remove("logo-glitch");
    void el.offsetWidth;
    const id = setTimeout(() => el.classList.add("logo-glitch"), logoDelay);
    return () => clearTimeout(id);
  }, [runKey, logoDelay]);

  const handleExplore = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigate("/home");
  }, [navigate]);

  const renderLines = useMemo(
    () => (from, to) =>
      LINES.slice(from, to).map((_, offset) => (
        <ScrambleLine
          key={from + offset}
          index={from + offset}
          runKey={runKey}
          delays={delays}
        />
      )),
    [runKey, delays],
  );

  return (
    <main className="activation-print relative isolate flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#020b16]">
      <div className="absolute inset-0 z-0 pointer-events-none">
        {visible && <StaticRain />}
      </div>

      <div className="hero-scrim absolute inset-0 z-[1] pointer-events-none" />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center px-4 py-8 sm:px-6 md:py-10">
        <div className="w-full">{renderLines(0, 3)}</div>

        <div className="mt-4 mb-5 flex w-full justify-center md:mt-5 md:mb-6">
          <div
            ref={logoRef}
            className="w-[250px] sm:w-[300px] md:w-[340px]
              [&_img]:h-auto [&_img]:w-full [&_svg]:h-auto [&_svg]:w-full"
          >
            <StaticLogo />
          </div>
        </div>

        <div className="w-full text-center">
          {renderLines(3, N)}

          <StaticButton
            type="button"
            onClick={handleExplore}
            aria-label="Enter TechFest 6.0 website"
          >
            Explore More
          </StaticButton>
        </div>
      </div>
    </main>
  );
};

export default Activate;