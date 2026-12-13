import React from "react";
import { useNavigate } from "react-router-dom";
import "../../Custom.css";
import Button from "../../components/Button";

const CodeAThon = () => {
  const navigate = useNavigate();

  const scrollToRules = () => {
    document.getElementById("hackathon-rules")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const schedule = [
    { time: "8:00 – 9:00 AM", details: "Participants Check-in and Setup" },
    { time: "9:00 – 9:30 AM", details: "Opening & Briefing" },
    { time: "9:30 – 10:00 AM", details: "Problem Statement Announcement & Guidelines" },
    { time: "10:00 – 1:00 PM", details: "Development Phase 1" },
    { time: "1:00 – 1:30 PM", details: "Refreshment Break" },
    { time: "1:30 – 3:30 PM", details: "Development Phase 2" },
    { time: "1:30 – 3:30 PM", details: "Development Phase 2" },
    { time: "3:30 – 5:30 PM", details: "Final Development and Testing" },
    { time: "5:30 – 6:00 PM", details: "Project Submission" },
    {
      time: "Next Day",
      details: "Presentation, Judging & Certificate Distribution",
    },
  ];

  const hackathonRules = [
    "All participants are expected to read and follow the rules. Registration and participation in the event will be treated as acceptance of these rules.",
    "The hackathon is open to students from eligible colleges and universities as specified by the organizers.",
    "Each team must consist of a minimum of 2 and a maximum of 4 members.",
    "All team members must be officially registered before the hackathon begins, and a participant can be a member of only one team.",
    "No change in team composition will be allowed after the hackathon has officially started.",
    "Participants must maintain professional, respectful, and collaborative conduct. Harassment, discrimination, disruption, or serious misconduct may lead to immediate disqualification.",
    "The organizing committee reserves the right to modify the schedule, format, rules, or other event details when necessary. In case of event cancellation by the organizers, the applicable registration fee will be refunded.",
    "Teams will be given 8 hours to build, deploy, and submit their project. The first 30 minutes will be reserved for the opening, rules, judging criteria, submission process, and announcement of the problem statement(s).",
    "The official theme or problem statement(s) will be announced by the organizers at the designated briefing.",
    "Each team must select and work on one problem statement unless the organizers specify otherwise.",
    "All project development must begin from scratch at the official start of the hackathon.",
    "Pre-written project code, previously completed projects, or substantially pre-built solutions are not allowed.",
    "Open-source libraries, frameworks, APIs, SDKs, packages, and development tools may be used, provided their use is lawful and complies with the event guidelines and applicable licenses.",
    "The use of AI tools is allowed for activities such as ideation, research, code generation, debugging, documentation, testing, UI/UX assistance, and technical problem-solving.",
    "Teams remain fully responsible for all AI-generated or AI-assisted material included in their project and must be able to understand, explain, modify, and defend the submitted implementation.",
    "AI tools may assist development, but a team must not submit a complete externally generated project without meaningful development, integration, customization, or technical contribution by its members.",
    "Teams may use any programming language, framework, platform, or technology stack unless a specific problem statement imposes a restriction.",
    "Official mentors may provide conceptual or technical guidance, but mentors must not directly develop substantial portions of a team's solution.",
    "Cross-team sharing of project code, complete solutions, or implementation work during the competition is prohibited.",
    "Each team must produce a working prototype or demonstrable solution that is relevant to its selected problem statement.",
    "All team members are expected to remain present during the event and final presentation. Late arrival may result in disqualification or loss of participation time at the organizers' discretion.",
    "Participants must bring the technical equipment required for development, including laptops, chargers, adapters, and other necessary accessories unless the organizers state otherwise.",
    "Internet access may be used for documentation, package installation, debugging, API access, version control, and deployment, but must not be used to obtain or copy a complete solution in violation of the originality requirements.",
    "Each team must maintain its complete project in the version-control or repository platform specified by the organizers, such as GitHub.",
    "Teams must provide a working deployment or demonstrable build where technically applicable and must ensure that repository and deployment links are accessible to the judges.",
    "The final project submission will be determined by the state of the official repository at the submission deadline.",
    "The project must be pushed to the submitted GitHub repository before the submission deadline. Code that is committed locally but not pushed to GitHub before the deadline will not be considered part of the final submission.",
    "Any unauthorized change to the project or repository after the official submission deadline may result in disqualification.",
    "The final submission must include the project title, team details, problem statement, project abstract or description, complete source code, repository link, presentation file, final repository or push proof, and a working deployment/demo URL where applicable.",
    "Submissions must be made through the official platform specified by the organizers. Late submissions will not be accepted unless an exception is formally announced by the organizing committee.",
    "Every qualifying team must present and demonstrate its project to the judging panel within the allotted presentation time.",
    "Judges and organizers may inspect source code, repository history, files, project records, and AI-assisted portions of the work, and may question team members to verify originality and understanding.",
    "Teams retain ownership of the original work they create. The organizers may showcase project names, descriptions, screenshots, photographs, videos, or demonstrations for event-related promotional or educational purposes with appropriate credit to the team.",
    "Plagiarism, submission of previously developed work, falsification of development activity, unauthorized collaboration, misrepresentation of authorship, deliberate rule violations, or other unfair practices may result in disqualification. The decision of the organizers and judging panel will be final and binding.",
    "Participants from different colleges may form a single team, provided all other eligibility and registration requirements are met.",
  ];

  const judgingCriteria = [
    { heading: "UI/UX", percentage: "50%" },
    { heading: "Functionality and Technical Complexity", percentage: "30%" },
    { heading: "Innovation", percentage: "10%" },
    { heading: "Presentation Skills", percentage: "10%" },
  ];

  const eventDetails = [
    { label: "Duration", value: "10 Hours" },
    { label: "Team Size", value: "2–4 Members" },
    { label: "Development", value: "Build from Scratch" },
    { label: "Technology", value: "Any Preferred Tech Stack" },
    { label: "Submission", value: "GitHub Repository & Deployment" },
    { label: "Presentation", value: "Next Day" },
  ];

  return (
    <div className="min-h-screen w-full overflow-hidden text-white">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 md:pt-20 pb-12 text-center">
        <p className="text-xs sm:text-sm md:text-base uppercase tracking-[0.25em] text-gray-400">
          TechFest 6.0 Presents
        </p>

        <div className="mt-5 flex items-center justify-center gap-3 sm:gap-5">
          <span className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#2563EB]">
            {"</>"}
          </span>

          <h1 className="hackathon-typing text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-wide">
            HACKATHON
          </h1>

          <span className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#2563EB]">
            {"</>"}
          </span>
        </div>

        <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-gray-300">
          Innovate. Build. Transform. Bring your ideas to life through
          technology, teamwork, and creativity in an intensive 8-hour
          development challenge.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-5">
          <Button onClick={() => navigate("/register")}>Register Now »</Button>

          <Button onClick={scrollToRules}>Explore Rules ↓</Button>
        </div>
      </section>

      {/* About Event */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="rounded-xl border border-[#1D4ED8]/40 bg-[#080F25] p-5 sm:p-8 md:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold">
            About the <span className="text-[#2563EB]">Event</span>
          </h2>

          <p className="mt-5 text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-gray-300 text-justify">
            Step into the world of innovation, where creativity meets technology
            and ideas transform into impactful solutions! The TechFest Hackathon
            is an intensive 8-hour coding sprint that challenges participants to
            collaborate, think critically, and develop innovative solutions to
            real-world problems. From brainstorming ideas and designing concepts
            to coding and building functional prototypes, teams will push their
            limits to turn their vision into reality within a limited timeframe.
            Whether your passion lies in software development, artificial
            intelligence, or solving everyday challenges through technology,
            this is your opportunity to showcase your technical skills,
            teamwork, and problem-solving abilities. Think innovatively, build
            collaboratively, and create solutions that make a difference!
          </p>

          <div className="mt-6 space-y-3 text-sm sm:text-base text-gray-300">
            <p>
              <span className="font-semibold text-white">Objective:</span> To
              challenge participants to design and build a functional website
              within a set time frame, while fostering teamwork, creativity, and
              technical skills.
            </p>

            <p>
              <span className="font-semibold text-white">Team Size:</span> 2–4
              members per team.
            </p>
          </div>
        </div>
      </section>

      {/* Event Details */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <h2 className="mb-7 text-center text-2xl sm:text-3xl md:text-4xl font-bold">
          Event <span className="text-[#2563EB]">Details</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {eventDetails.map((detail, index) => (
            <div
              key={index}
              className="rounded-lg border border-[#1D4ED8]/40 bg-[#080F25] p-5 sm:p-6 transition-all duration-300 hover:border-[#2563EB] hover:shadow-[0_0_15px_rgba(37,99,235,0.12)]"
            >
              <p className="text-xs sm:text-sm uppercase tracking-wider text-gray-400">
                {detail.label}
              </p>

              <p className="mt-2 text-base sm:text-lg font-semibold leading-relaxed text-white">
                {detail.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Schedule */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <h2 className="mb-7 text-2xl sm:text-3xl font-bold">
          Event <span className="text-[#2563EB]">Schedule</span>
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#1D4ED8]/40 bg-[#080F25]">
          <table className="w-full min-w-[320px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#1D4ED8]/40 text-xs sm:text-sm uppercase tracking-wider text-gray-400">
                <th className="p-3 sm:p-4 w-[38%]">Time</th>
                <th className="p-3 sm:p-4">Activity</th>
              </tr>
            </thead>

            <tbody>
              {schedule.map((element, index) => (
                <tr
                  key={index}
                  className="border-b border-[#1D4ED8]/20 last:border-0 hover:bg-[#1D4ED8]/5 transition-colors"
                >
                  <td className="p-3 sm:p-4 text-sm sm:text-base font-medium text-[#60A5FA]">
                    {element.time}
                  </td>

                  <td className="p-3 sm:p-4 text-sm sm:text-base text-gray-300">
                    {element.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Rules & Judging */}
      <section
        id="hackathon-rules"
        className="scroll-mt-24 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
      >
        <h2 className="mb-7 text-2xl sm:text-3xl md:text-4xl font-bold">
          Rules &amp; <span className="text-[#2563EB]">Judging Criteria</span>
        </h2>

        {/* Competition Rules */}
        <div className="rounded-xl border border-[#1D4ED8]/40 bg-[#080F25] p-5 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-bold">
            Competition <span className="text-[#2563EB]">Rules</span>
          </h3>

          <ol className="mt-6 list-decimal pl-5 sm:pl-7 space-y-4 text-sm sm:text-base leading-7 text-gray-300">
            {hackathonRules.map((rule, index) => (
              <li key={index} className="pl-2 text-justify">
                {rule}
              </li>
            ))}
          </ol>
        </div>

        {/* Judging Criteria */}
        <div className="mt-6 rounded-xl border border-[#1D4ED8]/40 bg-[#080F25] p-5 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-bold">
            Judging <span className="text-[#2563EB]">Criteria</span>
          </h3>

          <div className="mt-6 space-y-5">
            {judgingCriteria.map((criteria, index) => (
              <div key={index}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                  <p className="text-sm sm:text-base font-medium text-gray-300">
                    {criteria.heading}
                  </p>

                  <p className="text-sm font-bold text-[#60A5FA]">
                    {criteria.percentage}
                  </p>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-[#111D38]">
                  <div
                    className="h-full rounded-full bg-[#2563EB]"
                    style={{ width: criteria.percentage }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 sm:px-6 pb-12 sm:pb-16 text-center">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
          Ready to <span className="text-[#2563EB]">Build Something?</span>
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-gray-400">
          Gather your team, bring your ideas, and turn innovation into reality.
        </p>

        <div className="mt-6 flex justify-center">
          <Button onClick={() => navigate("/register")}>Register Now »</Button>
        </div>
      </section>
    </div>
  );
};

export default CodeAThon;
