import React from "react";
import "../Custom.css";
import RegistrationForm from "../components/forms/RegistrationForm.jsx";
// import ParticlesBackground from "../components/background/ParticleBG.jsx";
// import { FiLock } from "react-icons/fi";

const RegistrationPage = () => {
  const notices = [
    // 'Registration verification may take 1–2 business days.',
    // 'Ensure valid email and phone details for communication.',
    "Stay Tuned! Registrations Open Soon.",
  ];

  //  return (
  //   <div className="min-h-[60vh] flex justify-center items-center px-4">
  //     <div className="bg-grad p-[1px] rounded-2xl w-full max-w-xl">
  //       <div className="bg-[#000011] rounded-2xl p-8 text-center">

  //         <div className="flex justify-center mb-4 text-[#FF1F6A] text-5xl">
  //           <FiLock />
  //         </div>

  //         <h1 className="text-3xl font-bold text-white mb-3">
  //           Registrations Closed
  //         </h1>

  //         <p className="text-gray-300 text-lg mb-6">
  //           Thank you for your interest in <span className="text-grad font-semibold">TechFest 5.0</span>.
  //           <br />
  //           Registrations are now closed.
  //         </p>

  //         <p className="text-sm text-gray-400">
  //           Please keep checking our official WhatsApp group for updates.
  //         </p>

  //         <div className="mt-6 text-[#FF1F6A] font-semibold animate-pulse">
  //           Stay Tuned 🚀
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );

  return (
    <container className="">
      <div className="relative my-0 h-auto px-4 py-4 text-center">
        {/* Subtle electric-blue glow */}
        <div
          aria-hidden="true"
          className="
          pointer-events-none absolute inset-0 -z-10
          mx-auto h-20 max-w-md
          rounded-full
         bg-[#2448D8]/[0.08]
          blur-3xl
        "
        />

        <h1
          className="
          bg-gradient-to-r
          from-[#2e5fff]
          via-[#245c97]
          to-[#1f54ff]
          bg-clip-text
          text-transparent
          text-3xl sm:text-4xl md:text-6xl
          font-bold tracking-wide
          py-3
          "
        >
          Registration Form
        </h1>

        <div
          className="
            mx-auto h-[2px] w-16 sm:w-20
            rounded-full
            bg-[#1a2e6e]
          "
        />
      </div>

      {/* NOTICES */}
      {notices.length > 0 && (
        <div
          className="
            my-6 mx-auto w-[90%] rounded-xl
            border border-[#1D4ED8]/60
            bg-[#071329]/95 p-5
            shadow-[0_0_18px_rgba(37,99,235,0.10)]
          "
        >
          <h3
            className="
            mb-3 flex items-center gap-2
            border-b border-[#1D4ED8]/40
            pb-3 text-xl font-bold
            text-[#60A5FA]
          "
          >
            <span className="text-[#3B82F6]">✧</span>
            Notices
          </h3>

          <div className="space-y-2">
            {notices.map((n, i) => (
              <p
                key={i}
                className="
            flex items-start gap-2
            pt-1 text-left text-sm
            font-medium leading-relaxed
            text-blue-100
          "
              >
                <span className="mt-0.5 shrink-0 text-[#3B82F6]">✧</span>
                <span>{n}</span>
              </p>
            ))}
          </div>
        </div>
      )}

      <RegistrationForm />
      <div id="particlesBg">{/* <ParticlesBackground/> */}</div>
    </container>
  );
};

export default RegistrationPage;
