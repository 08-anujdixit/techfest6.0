import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import EventCard from "../components/cards/EventCard";
import Button from "../components/Button.jsx";
import "../Custom.css";
// import tflogo from "../assets/images/Tflogo.jpg";
// import TF_Logo from "../assets/images/TF_Logo.jpeg";
// import expo from "../assets/images/expo-renaissance.jpg";
// import thumbnail from "../assets/images/thumbnail-making.jpg";
// import character from "../assets/images/character-designing.jpg";
// import hackathon from "../assets/images/hackathon.jpg";
// import logodesign from "../assets/images/logo-designing.jpg";
// import debate from "../assets/images/raft-debate.jpg";
// import quize from "../assets/images/it-quiz.jpg";

// Images for techfest 6.0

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

  const events = [
    {
      name: "Expo + Pitch Deck",
      description:
        "Have a groundbreaking idea, a functional prototype, or a project that deserves the spotlight? Expo + Pitch Deck provides the perfect platform to showcase your innovation and entrepreneurial vision. Participants can present software applications, hardware models, or hybrid prototypes, as well as startup concepts and market-scalable ideas with real-world potential. Demonstrate how your creation works, explain the problem it solves, highlight its unique features, and identify its target market and business potential. Participants may submit a PowerPoint presentation and pitch their concept within a maximum of 10 minutes. A working prototype is optional, allowing participants to focus on communicating their vision, receiving feedback, and inspiring others with their creativity.",
      image: expo,
    },
    {
      name: "Prompt Engineering ",
      description:
        "Artificial intelligence is changing the way we create, and the right prompt can make all the difference! Prompt Engineering challenges participants to combine research, imagination, and precision to generate a compelling AI-created image based on a given theme. Participants will receive a limited token allowance and have 20 minutes to research the theme, explore possibilities, and refine their creative approach. Once the preparation phase is over, they must generate their final image using only one prompt. With no opportunity for repeated prompting, every word, instruction, and detail matters. Test your ability to communicate ideas effectively to AI, think creatively under pressure, and transform a carefully crafted prompt into a visually striking result.",
      image: Prompt,
    },
    {
      name: "Gaming Arena",
      description:
        "Step into the ultimate gaming battleground, where strategy, skill, teamwork, and quick reflexes determine who rises to the top! Gaming Arena brings together passionate gamers to compete in an exciting and high-energy environment that celebrates competitive gaming and sportsmanship. Participants will face off in thrilling matches, test their tactical abilities, and prove their mastery of the game under pressure. Every match is an opportunity to outplay opponents, adapt to new challenges, and demonstrate precision, coordination, and strategic thinking. Whether you're a seasoned player or a rising gaming enthusiast, gear up for six hours of intense competition, unforgettable moments, and the chance to establish yourself as a champion. Bring your A-game, trust your strategy, and let the battles begin!",
      image: gaming,
    },
    {
      name: "Hackathon",
      description:
        "Step into the world of innovation, where ideas meet technology and creativity turns into solutions! The Hackathon challenges participants to collaborate, think critically, and develop innovative solutions to real-world problems within an intensive 8-hour sprint. From brainstorming and designing to coding and prototyping, teams must make the most of their time to bring their ideas to life. Whether you're passionate about software development, AI, or solving everyday challenges through technology, this is your opportunity to showcase your technical expertise, teamwork, and problem-solving abilities.",
      image: hackathon,
    },
    {
      name: "Comic Strip Making",
      description:
        "Stories have the power to entertain, inspire, and communicate powerful messages, sometimes with just a few frames. Comic Strip Making challenges participants to create an engaging comic consisting of 6–8 frames, combining illustrations, characters, dialogues, and storytelling into a cohesive narrative. Participants must bring their own required art supplies and creative resources, while sheets will be provided at the venue. From humour and fantasy to social themes and futuristic adventures, the possibilities are endless. Make every frame count, build a compelling storyline, and let your imagination flow through your artwork. Whether your strength lies in drawing, writing, or visual storytelling, this is your chance to turn a simple idea into a memorable comic!",
      image: Comic,
    },
    {
      name: "3D Photography",
      description:
        "A great photograph is more than just an image; it is a story told through perspective, lighting, composition, and creativity. In this challenge, participants will be provided with three objects at the venue and must capture one single photograph within 30 minutes. The goal is to transform ordinary objects into an extraordinary visual composition by exploring depth, dimensions, shadows, and perspective. With limited time and a fixed set of objects, participants must rely on their artistic vision and photographic skills to create a striking image that stands out. Observe closely, experiment creatively, and capture the unexpected!",
      image: photography,
    },
  ];

  useEffect(() => {
    if (show) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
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
            text-[#718CEB]
          "
          >
            Discover <span className="text-white/25">•</span> Innovate{" "}
            <span className="text-white/25">•</span> Compete
          </p>

          <h1
            className="
            text-grad
            text-4xl sm:text-5xl md:text-6xl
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
            mx-auto mt-5
            max-w-2xl
            px-1
            text-center
            text-xs sm:text-sm md:text-base
            leading-relaxed
            text-white/55
          "
          >
            Explore exciting challenges, showcase your skills, and be part of
            the innovation at{" "}
            <span className="font-semibold text-white/85">TechFest 6.0.</span>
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
    p-2 sm:p-4 md:p-5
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
      w-full min-w-0 max-w-xl
      max-h-[calc(100dvh-16px)]
      overflow-y-auto overscroll-contain
      rounded-xl sm:rounded-2xl
      p-2.5 sm:p-4 md:p-5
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
    <div className="flex items-start justify-between gap-3">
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
          Event Details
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
    <div className="my-2.5 sm:my-3 h-px w-full bg-white/[0.07]" />

    {/* Description */}
    <div
      className="
        relative w-full min-w-0
        whitespace-normal
        break-words [overflow-wrap:anywhere]
        text-left sm:text-justify
        text-sm sm:text-base
        leading-6 sm:leading-7
        tracking-[0.01em]
        font-medium
        text-white/80
      "
    >
      {detail?.description || null}

      <p
        className="
          mt-2.5 sm:mt-3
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
    <div className="relative z-10">
      <Button
        css="mt-2.5 sm:mt-3"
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
