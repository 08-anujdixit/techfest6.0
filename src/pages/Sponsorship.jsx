

import React from "react";
import {
  FaInstagram,
  FaDiscord,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";
import "../Custom.css";

//sponsor images
import IDP from "../assets/sponsors/idp.png"
// import IT from "../assets/sponsors/it-vedant.png"
// import learntrail from "../assets/sponsors/LearnTrail.jpg";
// import ims from "../assets/sponsors/IMS.jpeg";
// import kabeer from "../assets/sponsors/kabeer.png";
import INSANE from "../assets/sponsors/INSANE.jpeg"
// import Monster from "../assets/sponsors/Monster.jpeg";
// import Mehkko from "../assets/sponsors/MEHKKO.jpeg";
// import Eventliner from "../assets/sponsors/Eventliner.jpeg";
// import MAAC from "../assets/sponsors/MAAC.jpg";
// import Fellaride from "../assets/sponsors/Fellaride.jpeg";
const sponsorGroups = [
  {
    title: "Education Sponsors",
    sponsors: [
      { name: "IDP", tagline: "Education Partnership", image: IDP, instagram: "https://www.instagram.com/idp.india/?hl=en", discord: "", website: "https://www.idp.com/india/", map: "https://share.google/IFnPhQmmN7HBVJOzE" },
      //{ name: "IT Vedant", tagline: "Education Partnership", image: IT, instagram: "https://www.instagram.com/itvedant_lucknow/", discord: "", website: " https://www.itvedant.com/", map: "https://maps.app.goo.gl/A2DAufPNPXVC748w8?g_st=aw" },
      // { name: "Learn Trail", tagline: "Education Partnership", image: learntrail, instagram: "https://www.instagram.com/learntrail/", discord: "", website: "https://www.learntrail.in/", map: "" },
      //{ name: "IMS", tagline: "Education Partnership", image: ims, instagram: "https://www.instagram.com/ims.india/", discord: "", website: "https://www.imsindia.com/", map: "https://share.google/Gteuqc9VEuAPPmrGk" },
    ],
  },
  // {
  //   title: "Food Sponsor",
  //   sponsors: [
  //     { name: "Kabeer's 99 Cafe", tagline: "Food Partnership", image: kabeer, instagram: "https://www.instagram.com/kabeers99cafe/", discord: "", website: "", map: "https://share.google/yfe5o3S881yFzF2YL" },
  //   ],
  // },
  {
    title: "Gaming Sponsor",
    sponsors: [
      { name: "INSANE GAMING", tagline: "Gaming Partnership", image: INSANE, instagram: "https://www.instagram.com/org.insaneesports/", discord: "https://discord.gg/RKc6ArNJR", website: "", map: "" },
    ],
  },

  // {
  //   title: "Energy Drink Partner",
  //   sponsors: [
  //     { name: "Monster", tagline: "Energy Drink Partnership", image: Monster, instagram: "https://www.instagram.com/monsterenergy/", discord: "", website: "https://www.monsterenergy.com/en-in/", map: "" },
  //   ],
  // },
  // {
  //   title: "Gifting Partner",
  //   sponsors: [
  //     { name: "Mehko", tagline: "Gifting Partnership", image: Mehkko, instagram: "https://www.instagram.com/mehkko?bqrl=MXNmaHhsbzVnemUycg==", discord: "", website: "", map: "" },
  //   ],
  // },
  // {
  //   title: "Other Partners",
  //   sponsors: [
  //     { name: "Fellaride", tagline: "Official Sponsor of TechFest 6.0", image: Fellaride, instagram: "https://www.instagram.com/fellaride/", discord: "", website: "https://fellaride.com/", map: "https://maps.app.goo.gl/vKoLGkdQr2bJiA4b7"},
  //     { name: "MAAC", tagline: "Official Sponsor of TechFest 6.0", image: MAAC, instagram: "https://www.instagram.com/maacindiaofficial/?hl=en", discord: "", website: "https://www.maacindia.com/", map: "https://maps.app.goo.gl/v7c8Jjpki59syr3A6" },
  //     // { name: "Solar", tagline: "Official Sponsor of TechFest 6.0", image: "", instagram: "", discord: "", website: "", map: ""},
      
  //   ],
  // },
];


const SponsorCard = ({ sponsor }) => {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#1D4ED8]/40 bg-[#080F25] transition-all duration-300 hover:border-[#2563EB] hover:shadow-[0_0_18px_rgba(37,99,235,0.12)]">

      {/* Sponsor Logo */}
      <div className="flex h-48 items-center justify-center bg-[#050B1B] p-5 sm:h-52 sm:p-6">
        {sponsor.image ? (
          <img
            src={sponsor.image}
            alt={`${sponsor.name} logo`}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-lg border border-dashed border-[#1D4ED8]/40 text-center text-xs uppercase tracking-[0.18em] text-gray-500">
            Sponsor Image
          </div>
        )}
      </div>

      {/* Sponsor Details */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-white">
            {sponsor.name}
          </h3>

          {sponsor.status && (
            <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[10px] font-medium tracking-wide text-amber-300">
              {sponsor.status}
            </span>
          )}
        </div>

        <p className="mt-2 min-h-10 text-sm leading-6 text-gray-400">
          {sponsor.tagline}
        </p>

        {/* Social Links */}
        <div className="mt-auto flex items-center justify-between border-t border-[#1D4ED8]/20 pt-4">

          {/* Instagram - Left */}
          <div className="flex items-center gap-4 text-lg text-gray-400">
            {sponsor.instagram && (
              <a
                href={sponsor.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label={`${sponsor.name} on Instagram`}
                className="transition-colors hover:text-[#60A5FA]"
              >
                <FaInstagram />
              </a>
            )}
          </div>

          {/* Discord + Location - Right */}
          <div className="flex items-center gap-4 text-lg text-gray-400">
            {sponsor.discord && (
              <a
                href={sponsor.discord}
                target="_blank"
                rel="noreferrer"
                aria-label={`${sponsor.name} on Discord`}
                className="transition-colors hover:text-[#60A5FA]"
              >
                <FaDiscord />
              </a>
            )}

            {sponsor.map && (
              <a
                href={sponsor.map}
                target="_blank"
                rel="noreferrer"
                aria-label={`${sponsor.name} map location`}
                title="Map location"
                className="transition-colors hover:text-[#60A5FA]"
              >
                <FaMapMarkerAlt />
              </a>
            )}
          </div>
        </div>

        {/* Full-width Website Button */}
        {sponsor.website && (
          <a
            href={sponsor.website}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-[#2563EB]/60 bg-[#2563EB]/10 px-4 py-3 text-sm font-semibold text-[#93C5FD] transition-all duration-300 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
          >
            Official Website
            <FaExternalLinkAlt className="text-xs" />
          </a>
        )}
      </div>
    </article>
  );
};




const Sponsorship = () => {
  return (
    <main className="min-h-screen w-full overflow-hidden text-white">
      {/* Hero */}
      <section className="px-4 pb-8 pt-12 text-center sm:px-6 sm:pb-10 sm:pt-16 lg:px-8">
        <p className="text-xs uppercase tracking-[0.25em] text-gray-400 sm:text-sm">
          TechFest 6.0
        </p>

        <h1 className="mt-4 text-3xl font-extrabold tracking-wide sm:text-5xl md:text-6xl">
          OUR <span className="text-[#2563EB]">SPONSORS</span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
          The partners supporting TechFest 6.0.
        </p>
      </section>

      {/* Sponsor Categories */}
      <div className="mx-auto w-full max-w-6xl space-y-8 px-4 pb-14 sm:space-y-10 sm:px-6 sm:pb-16 lg:px-8">
        {sponsorGroups.map((group) => {
          const count = group.sponsors.length;

          return (
            <section
              key={group.title}
              className="rounded-xl border border-[#1D4ED8]/40 bg-[#080F25]/70 p-4 sm:p-6 md:p-7"
            >
              <div className="mb-5 flex items-center gap-3 sm:mb-6">
                <span className="h-6 w-1 rounded-full bg-[#2563EB]" />

                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  {group.title}
                </h2>
              </div>

              {/* Responsive Sponsor Grid */}
              <div
                className={`grid grid-cols-1 gap-4 sm:gap-5 ${
                  count === 1
                    ? "sm:grid-cols-2 lg:grid-cols-3"
                    : count === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {group.sponsors.map((sponsor, index) => (
                  <div
                    key={sponsor.name}
                    className={
                      count === 1
                        ? "sm:col-span-2 sm:col-start-1 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:col-start-2 lg:w-full"
                        : count === 4 && index === 3
                        ? "sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:col-start-2 lg:w-full"
                        : ""
                    }
                  >
                    <SponsorCard sponsor={sponsor} />
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
};



export default Sponsorship;
