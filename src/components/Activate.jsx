
import React from 'react';
import Logo from './Logo';
import '../Custom.css';
import { useNavigate } from 'react-router-dom';

const Activate = () => {
  const navigate = useNavigate();

  return (
    <main className="activation-print w-full min-h-screen">

      {/* TECHFEST INTRO */}
      <div className="w-full py-10 md:py-2">

        {/* MAIN HEADING */}
        <h1
          className="
            font-bold
            text-[62px]
            md:text-[6rem]
            text-grad
            text-center
            w-full
          "
        >
          TechFest 6.0
        </h1>

        {/* TAGLINE */}
        <p
          className="
            text-xl md:text-3xl
            text-grad
            text-center
            mb-[18px]
            uppercase
            font-semibold
          "
        >
          Technology Driven
        </p>

        {/* EVENT DATE */}
        <p
          className="
            text-lg md:text-2xl
            text-grad
            text-center
            my-2
          "
        >
          ( 21<sup>st</sup>, 22<sup>nd</sup> &amp;
          23<sup>rd</sup> January 2027 )
        </p>

        {/* TECHFEST LOGO */}
   <div className="mt-5 w-full flex justify-center">
  <button
    type="button"
    onClick={() => {
      window.scrollTo({
        top: 0,
        behavior: 'instant',
      });

      navigate('/home');
    }}
    aria-label="Enter TechFest 6.0 website"
  >
    <Logo />
  </button>
</div>

      </div>

      {/* COLLEGE DETAILS */}
      <div className="w-full pb-20 text-center">

        <h1 className="text-xl text-grad text-center md:text-3xl">
          Presented by
        </h1>

        <p className="text-[22px] md:text-2xl text-grad text-center">
          Department of Computer Science
        </p>

        <p className="text-[22px] md:text-4xl text-grad text-center">
          National P.G. College
        </p>

        <p className="text-[22px] md:text-4xl text-grad text-center">
          Lucknow
        </p>

      </div>

    </main>
  );
};

export default Activate;
