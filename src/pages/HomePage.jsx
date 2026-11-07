import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import EventCard from "../components/cards/EventCard";
import Button from "../components/Button";
import "../Custom.css";
import { Link } from "react-router-dom";
//COMPLETE TIMELINE FOR EVENT
function Timeline() {
  // const timeline = [
  //   {
  //     day: "21",
  //     events_day: [
  //       {
  //         title: "Registration",
  //         location: "Science Block",
  //         time: "8:00 a.m. - 9:00 a.m.",
  //       },
  //       {
  //         title: "Inauguration Ceremony",
  //         location: "Auditorium 1",
  //         time: "9:00 a.m. - 10:00 a.m.",
  //       },
  //       {
  //         title: "Guest lecture",
  //         location: "Auditorium 1",
  //         time: "10:00 a.m. - 11:00 a.m.",
  //       },
  //       {
  //         title: "Expo Renaissance",
  //         location: "Science Block",
  //         time: "11:00 a.m. - 3:00 p.m.",
  //       },
  //       {
  //         title: "Last Protocol",
  //         location: "Auditorium 1",
  //         time: "11:00 a.m. - 1:00 p.m.",
  //       },
  //       {
  //         title: "IT Quiz",
  //         location: "Lab 1",
  //         time: "1:00 p.m. - 2:00 p.m.",
  //       },
  //       {
  //         title: "Brand Blitz",
  //         location: "Lab 3",
  //         time: "2:00 p.m. - 3:00 p.m.",
  //       },
  //       {
  //         title: "IT Quiz (Final Round)",
  //         location: "Auditorium 1",
  //         time: "3:00 p.m. - 4:00 p.m.",
  //       },
  //       {
  //         title: "Awards & Closing",
  //         location: "Auditorium 1",
  //         time: "",
  //       },
  //     ],
  //   },
  //   {
  //     day: "22",
  //     events_day: [
  //       {
  //         title: "Registration",
  //         location: "Science Block",
  //         time: "8:00 a.m. - 9:00 a.m.",
  //       },
  //       {
  //         title: "CODE-A-THON",
  //         location: "Auditorium 1",
  //         time: "9:00 a.m. - 5:00 p.m.",
  //       },
  //       {
  //         title: "Pixel Perfect",
  //         location: "Lab 4",
  //         time: "11:30 a.m. - 12:30 p.m.",
  //       },
  //       {
  //         title: "Future Forge",
  //         location: "Lab 3",
  //         time: "12:30 a.m. - 2:30 p.m.",
  //       },
  //     ],
  //   },
  //   {
  //     day: "23",
  //     events_day: [
  //       {
  //         title: "CODE-A-THON (Presentation)",
  //         location: "Auditorium 1",
  //         time: "09:00 a.m. - 11:00 p.m.",
  //       },
  //       {
  //         title: "Prize Distribution",
  //         location: "Auditorium 1",
  //         time: "11:00 a.m. - 12 p.m.",
  //       },
  //     ],
  //   },
  // ];
  const timeline = [
  {
    day: "21",
    events_day: [
      {
        title: "Inauguration",
        location: "Auditorium",
        time: "9:00 a.m. - 11:00 a.m.",
      },
      {
        title: "Expo + Pitch Deck",
        location: "Auditorium",
        time: "11:00 a.m. - 5:00 p.m.",
      },
      {
        title: "3D Photography",
        location: "Open Campus",
        time: "11:00 a.m. - 1:00 p.m.",
      },
      {
        title: "Comic Making",
        location: "Labs",
        time: "1:00 p.m. - 5:00 p.m.",
      },
    ],
  },
  {
    day: "22",
    events_day: [
      {
        title: "Hackathon Presentations",
        location: "Auditorium",
        time: "8:00 a.m. - 5:00 p.m.",
      },
      {
        title: "Prompt Engineering",
        location: "Labs",
        time: "9:00 a.m. - 1:00 p.m.",
      },
      {
        title: "Gaming Event",
        location: "Computer Labs",
        time: "10:00 a.m. - 4:00 p.m.",
      },
    ],
  },
  {
    day: "23",
    events_day: [
      {
        title: "Judging & Result Preparation",
        location: "Auditorium",
        time: "1:00 p.m. - 2:00 p.m.",
      },
      {
        title: "Prize Distribution",
        location: "Auditorium",
        time: "2:00 p.m. - 4:00 p.m.",
      },
      {
        title: "Closing Ceremony",
        location: "Auditorium",
        time: "4:00 p.m. - 5:00 p.m.",
      },
    ],
  },
];
  return (
<div className="flex flex-col items-center py-2 px-4">
  {/* Title */}
  <h1
    id="timeline"
    className="text-5xl md:text-6xl font-bold text-grad tracking-wide mb-6 scroll-mt-28"
  >
    Timeline
  </h1>

  <div className="md:gap-36 px-7 font-mono">
    {timeline.map((tl, index) => (
      <div key={index} className="text-center w-full my-4 mx-auto p-6">
        <h2 className="text-3xl font-extrabold text-white mb-12">
          {tl.day}
          <sup className="text-white">
            {Number(tl.day) === 21
              ? "st"
              : Number(tl.day) === 22
                ? "nd"
                : "rd"}
          </sup>{" "}
          January
        </h2>

        {/* Timeline container */}
        <div className="relative border-l-4 border-gray-400 pl-10 md:ml-16 h-auto">
          {tl.events_day.map((event, index) => (
            <div key={index} className="mb-10 relative text-start">
              {/* Circle */}
              <div className="absolute top-[8px] -left-[22px] w-2 h-2 rounded-full bg-grad border-[1.2px] border-gray-400"></div>

              {/* Event details */}
              <div className="block mx-0">
                <h3 className="text-lg font-bold text-white">
                  {event.title}
                </h3>
                <p className="text-sm font-bold text-gray-300 italic">
                  {event.location}
                </p>
                <p className="text-sm font-bold text-gray-400">
                  {event.time || null}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
</div>
  );
}

//EVENT INTRODUCTION
const HomePage = () => {
  const navigate = useNavigate();
  return (
    <container className="">
      <section className="my-8">
        <h1
          className={`text-grad text-5xl md:text-6xl font-bold tracking-wide text-center w-full my-4`}
        >
          Introduction
        </h1>
        <div className=" my-2 w-[100%] flex-wrap">
          <p className="text-gray-300 w-auto px-5 text-justify">
            At{" "}
            <a href="/">
              <span className="text-grad font-extrabold font-mono">
                TechFest 6.0
              </span>
            </a>
            , we bring together curious minds, passionate innovators, creative
            thinkers, and technology enthusiasts for an exciting celebration of
            technology, innovation, and creativity. This year, we’re taking
            things further with a dynamic lineup of events designed to challenge
            skills, spark ideas, and turn imagination into action. From coding
            and technology challenges to creative and innovative competitions,
            TechFest 6.0 offers a platform for students from schools, colleges,
            and universities to showcase their talent, learn something new,
            compete, and inspire.
          </p>
          <p className="text-gray-300 w-auto px-5 text-justify mt-3 ">
            The mission of{" "}
            <a href="/">
              <span className="text-grad font-extrabold font-mono">
                TechFest 6.0
              </span>
            </a>{" "}
            is to drive forward innovation and foster a culture of
            collaboration, learning, and exploration among students and young
            professionals. By offering a platform where technology meets
            creativity, we empower the next generation of problem-solvers,
            entrepreneurs, and coders. This fest is a movement that highlights
            the ever-expanding role of technology in shaping our future.
          </p>
        </div>
      </section>
      <div className="flex justify-center">
        <Button
          css="m-[2rem] text-2xl"
          onClick={() => {
            navigate("/register");
          }}
        >
          Register Now »
        </Button>
      </div>
      <section className="my-8 py-2 md:flex md:justify-center">
        <Timeline />
      </section>
    </container>
  );
};

export default HomePage;
