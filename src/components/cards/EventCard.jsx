import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../Button";
import "../../Custom.css";

const EventCard = ({ children, event, onClick, ...props }) => {
  const navigate = useNavigate();

  return (
    // <container
    // className={`bg-grad p-[0.7px] rounded-xl w-[100%] h-auto`}
    // {...props}
    // >
    //     <div className="bg-[#000011] rounded-xl p-4 h-[100%] ">
    //       <h1 className="text-grad text-3xl md:text-4xl text-center md:text-[2rem] md:h-16 md:flex md:items-center md:justify-center  font-bold">
    //         {event.name?event.name:null}
    //       </h1>

    //       <div className="flex justify-center">
    //       {children}
    //       </div>

    //       <div className="flex justify-center">
    //           <Button
    //           type='button'
    //           onClick={onClick}
    //           >View Details »</Button>
    //       </div>
    //     </div>
    // </container>

    <div
      className="
    group relative isolate
    w-full h-auto
    rounded-xl p-[1px]
    bg-[#3155C8]
    transition-all duration-300 ease-out
    sm:hover:-translate-y-1
    sm:hover:bg-[#4169E1]
    sm:hover:shadow-[0_8px_30px_rgba(36,72,216,0.12)]
    focus-within:shadow-[0_0_0_1px_rgba(49,85,200,0.25)]
  "
      {...props}
    >
      <div
        className="
      relative h-full overflow-hidden
      rounded-[11px]
      bg-[linear-gradient(145deg,rgba(12,18,40,0.98),rgba(5,8,23,0.99))]
      p-3 sm:p-[18px]
      transition-colors duration-300
      sm:group-hover:bg-[linear-gradient(145deg,rgba(16,25,54,0.98),rgba(6,10,27,0.99))]
    "
      >
        {/* Subtle ambient glow on larger screens */}
        <div
          aria-hidden="true"
          className="
        pointer-events-none absolute -right-12 -top-12
        hidden sm:block
        h-28 w-28 rounded-full
        bg-[#2448D8]/[0.08]
        blur-3xl opacity-0
        transition-opacity duration-300
        sm:group-hover:opacity-100
      "
        />

        {/* Event Title */}
        <h1
          className="
        relative mb-2 min-h-9
        text-center
        text-2xl sm:text-3xl md:text-[2rem]
        font-bold tracking-wide text-grad
        transition-transform duration-300
        sm:group-hover:-translate-y-px
      "
        >
          {event.name ? event.name : null}
        </h1>

        {/* Event Image */}
        <div
          className="
        relative flex min-w-0
        items-center justify-center
        [&>img]:transition-transform
        [&>img]:duration-300
        sm:group-hover:[&>img]:scale-[1.02]
      "
        >
          {children}
        </div>

        {/* Existing Button Design — unchanged */}
        <div className="relative mt-1 flex justify-center">
          <Button type="button" onClick={onClick}>
            View Details »
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
