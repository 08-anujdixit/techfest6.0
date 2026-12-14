import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import EventCard from "../components/cards/EventCard";
import Button from "../components/Button.jsx";
import "../Custom.css";
import TF_Logo from "../assets/images/TF_Logo.jpeg";

// Images for TechFest 6.0
import expo from "../assets/tf6.0_images/expo.jpeg";
import photography from "../assets/tf6.0_images/photography.jpeg";
import Prompt from "../assets/tf6.0_images/Prompt.jpeg";
import hackathon from "../assets/tf6.0_images/hackathon.jpeg";
import Comic from "../assets/tf6.0_images/Comic.jpeg";
import gaming from "../assets/tf6.0_images/gaming.jpeg";

const EventsPage = () => {
  const navigate = useNavigate();

  const [detail, setDetail] = useState({});
  const [show, setShow] = useState(false);

  // Descriptions are separated into an introduction and point-wise details.
  const events = [
    {
      name: "Expo + Pitch Deck",
      intro: `"Innovate. Present. Inspire."

        Have a groundbreaking idea, a functional prototype, or a project that deserves the spotlight? Expo + Pitch Deck provides the perfect platform to showcase your innovation and entrepreneurial vision.`,

      points: [
        "Present software applications, hardware models, prototypes, or startup ideas.",
        "Explain the problem, proposed solution, target audience, and unique features.",
        "Demonstrate project functionality and real-world applications.",
        "Highlight business potential, scalability, and future possibilities.",
        "Deliver a compelling presentation to impress judges and receive valuable feedback.",
      ],
      meta: ["Duration: 4–6 Hours", "Team Size: 1–4 Members"],
      image: expo,
    },
    {
      name: "Prompt Engineering",
      intro: `"One Prompt. Endless Possibilities."

        Artificial intelligence is changing the way we create, and the right prompt can make all the difference! Prompt Engineering challenges participants to combine research, imagination, and precision to generate a compelling AI-created image based on a given theme.`,

      points: [
        "Generate an AI image based on the given theme.",
        "Use the 20-minute preparation period to research the theme and refine your idea.",
        "Prepare and finalize your prompt within 1 hour.",
        "Generate the final image using only one prompt.",
        "Showcase creativity and effective AI communication.",
      ],
      meta: ["Duration: 3-4 Hour"],
      image: Prompt,
    },
    {
      name: "Gaming Tournament",
      intro: `"Drop In. Fight Hard. Claim the Booyah!"

        Gear up for an action-packed Free Fire Gaming Tournament at TechFest 6.0! Assemble your squad, sharpen your skills, and get ready to face off against competing teams. Put your aim, strategy, reflexes, and teamwork to the ultimate test.`,
      points: [
        "Form a team of exactly 4 main players. You may also register 1 optional substitute player.",
        "Compete against other squads in thrilling Free Fire matches.",
        "Use strategy, coordination, and quick reflexes to outplay your opponents.",
        "Demonstrate your aiming skills, game sense, and teamwork.",
        "Fight for victory and the title of TechFest 6.0 champions.",
      ],
      meta: ["Game: Free Fire", "Team Size: 4-5 Players"],
      image: gaming,
    },
    {
      name: "Hackathon",
      intro: `"Think. Build. Transform."

        Step into the world of innovation, where ideas meet technology and creativity turns into solutions! The Hackathon challenges participants to collaborate, think critically, and develop innovative solutions to real-world problems within an intensive sprint.`,
      points: [
        "Develop innovative solutions through coding and prototyping.",
        "Focus on real-world problems using technology and AI.",
        "Collaborate, brainstorm, design, and build within the event time limit.",
        "Showcase teamwork, creativity, and problem-solving skills.",
      ],
      meta: ["Duration: 10 Hours", "Team Size: 2–4 Members"],
      image: hackathon,
    },
    {
      name: "Comic Strip Making",
      intro: `"Imagine. Illustrate. Narrate."

        Stories have the power to entertain, inspire, and communicate powerful messages, sometimes with just a few frames. Comic Strip Making challenges participants to create an engaging comic by combining illustrations, characters, dialogues, and storytelling into a cohesive narrative.`,

      points: [
        "Create a comic strip consisting of 6–8 frames.",
        "Develop an engaging and meaningful storyline.",
        "Explore themes such as humour, fantasy, social issues, or futuristic adventures.",
        "Bring your own art supplies and creative resources; sheets will be provided at the venue.",
        "Use illustrations and dialogues to make every frame count.",
      ],
      meta: [
        "Duration: 3 Hours",
        "Format: As specified by organizers on event day",
      ],
      image: Comic,
    },
    {
      name: "3D Photography",
      intro: `"See Beyond. Capture Depth."

        A great photograph is more than just an image; it is a story told through perspective, lighting, composition, and creativity. In this challenge, participants will be provided with three objects at the venue and must capture one photograph within the given time.`,
      points: [
        "Use the three objects provided at the venue.",
        "Capture only one final photograph within 1 hr and 30 min",
        "Focus on creativity, composition, lighting, and perspective.",
        "Explore depth, dimensions, and shadows to create a striking visual composition.",
      ],
      meta: ["Duration: 3 Hour", "Team Size: 1–2 Members"],
      image: photography,
    },
  ];

  useEffect(() => {
    if (show) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [show]);

  return (
    <>
      {/* Events Header */}
      <section className="relative isolate px-4 pt-5 pb-8 sm:px-6 md:pb-10">
        {/* Subtle background glow */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            left-1/2 top-0 -z-10
            h-40 w-64 sm:h-52 sm:w-96
            -translate-x-1/2
            rounded-full
            bg-[#2448D8]/[0.08]
            blur-[80px]
          "
        />

        <div className="mx-auto mb-10 mt-5 max-w-4xl text-center">
          <p
            className="
              mb-3
              text-[10px] sm:text-xs md:text-sm
              font-bold uppercase
              tracking-[0.25em] sm:tracking-[0.35em]
              text-[#2563EB]
            "
          >
            Discover <span className="text-white/25">•</span> Innovate{" "}
            <span className="text-white/25">•</span> Compete
          </p>

          <h1
            className="
              text-grad
              text-5xl sm:text-6xl md:text-6xl
              font-extrabold tracking-wide
            "
          >
            Events
          </h1>

          {/* Minimal electric-blue accent */}
          <div
            className="
              mx-auto mt-4
              h-[2px] w-14 sm:w-20
              rounded-full
              bg-[#3155C8]/80
            "
          />

          <p
            className="
    relative z-10
    mx-auto mt-5
    max-w-2xl
    px-1
    text-center
    text-base sm:text-lg
    leading-relaxed
    text-white
    opacity-100
  "
          >
            Explore exciting challenges, showcase your skills, and be part of
            the innovation at{" "}
            <span className="font-semibold text-[#296af8]">TechFest 6.0.</span>
          </p>
          <br />

          <p className="mt-6 space-evenly font-extralight text-center text-sm sm:text-sm leading-relaxed text-white">
            <span className="font-bold text-white text-sm">
              NOTE: <br />{" "}
            </span>{" "}
            The total duration mentioned for each event includes participant
            registration, the main competition/activity, refreshment break,
            judging, and award distribution, wherever applicable.
          </p>
        </div>
      </section>

      {/* Events Grid */}
      <section className="px-4 pb-10 sm:px-6 md:px-8">
        <div
          className="
            mx-auto grid max-w-6xl
            grid-cols-1
            justify-items-center
            items-stretch
            gap-5 sm:gap-6 md:grid-cols-2 md:gap-8
          "
        >
          {events.map((event, index) => (
            <EventCard
              key={index}
              event={event}
              onClick={() => {
                setDetail(event);
                setShow(true);
              }}
            >
              <img
                src={event.image ? event.image : TF_Logo}
                alt={event.name}
                className="
                  m-4 h-auto w-auto
                  max-w-[calc(100%-2rem)]
                  rounded-lg
                  border border-white/[0.07]
                  object-contain
                  sm:m-6 md:m-8
                  md:w-[15rem]
                "
              />
            </EventCard>
          ))}
        </div>
      </section>

      {/* Event Details Modal */}
      <div
        className={`
          fixed inset-0 z-[1000]
          flex items-center justify-center
          pt-10 sm:pt-10 md:pt-10
          px-4
          md:pt-10
          bg-[#030611]/80
          backdrop-blur-md
          transition-opacity duration-300
          ${
            show
              ? "visible opacity-100"
              : "invisible pointer-events-none opacity-0"
          }
        `}
        onClick={() => setShow(false)}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Event details"
          className={`
            relative isolate
            flex w-full min-w-0 max-w-xl md:max-w-2xl
            h-[82dvh] sm:h-[78dvh] md:h-[min(78dvh,720px)]
            max-h-[calc(100dvh-16px)]
            min-h-0 flex-col overflow-hidden
            rounded-xl sm:rounded-2xl
            p-3 sm:p-5 md:p-6
            text-white
            bg-[linear-gradient(145deg,rgba(25,39,83,0.90),rgba(8,13,31,0.97))]
            backdrop-blur-2xl
            border border-white/[0.07]
            shadow-[0_24px_80px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.04)]
            transition-transform duration-300
            ${show ? "scale-100" : "scale-[0.98]"}
          `}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Soft ambient glow */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              right-0 top-0 -z-10
              h-28 w-28 sm:h-40 sm:w-40
              rounded-full
              bg-[#2448D8]/[0.10]
              blur-[60px]
            "
          />

          {/* Modal Header */}
          <div className="flex shrink-0 items-start justify-between gap-3">
            <div className="min-w-0">
              <p
                className="
                  text-[9px] sm:text-[10px]
                  font-bold uppercase
                  tracking-[0.25em]
                  text-[#718CEB]/80
                "
              >
                TECHFEST 6.0
              </p>

              <h2 className="mt-0.5 text-lg sm:text-xl font-bold tracking-wide text-white/95">
                {detail?.name || "Event Details"}
              </h2>
            </div>

            <button
              type="button"
              className="
                shrink-0
                flex h-8 w-8 items-center justify-center
                rounded-lg
                text-xl font-normal
                text-white/50
                transition-colors
                hover:bg-white/[0.05]
                hover:text-white
                focus:outline-none
                focus-visible:ring-1
                focus-visible:ring-[#3155C8]
              "
              onClick={() => setShow(false)}
              aria-label="Close event details"
            >
              ×
            </button>
          </div>

          {/* Subtle divider */}
          <div className="my-3 h-px w-full shrink-0 bg-white/[0.07]" />

          {/* Description */}
          <div
            className="
              relative w-full min-h-0 min-w-0 flex-1
              overflow-y-auto overscroll-contain
              pr-1
              break-words [overflow-wrap:anywhere]
              text-left
              text-sm sm:text-base
              leading-6 sm:leading-7
              tracking-[0.01em]
              font-medium
              text-white/80
            "
          >
            {detail?.intro && (
              <p className="whitespace-pre-line">{detail.intro}</p>
            )}

            {detail?.meta?.length > 0 && (
              <div className="mt-4 space-y-2">
                {detail.meta.map((item, index) => (
                  <p
                    key={`meta-${index}`}
                    className="font-semibold text-[#9DB0FF]"
                  >
                    • {item}
                  </p>
                ))}
              </div>
            )}

            {detail?.points?.length > 0 && (
              <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-[#718CEB]">
                {detail.points.map((point, index) => (
                  <li key={`point-${index}`} className="pl-1">
                    {point}
                  </li>
                ))}
              </ul>
            )}

            <p
              className="
                mt-4
                text-xs sm:text-sm
                leading-5 sm:leading-6
                font-normal
                text-white/45
              "
            >
              For more information about the event, please refer to the brochure
              or contact the event coordinators.
            </p>
          </div>

          {/* Existing Button Design — unchanged */}
          <div className="relative z-10 shrink-0 pt-2">
            <Button
              css="mt-1 sm:mt-2"
              onClick={() => {
                navigate("/register");
              }}
            >
              Register »
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EventsPage;
