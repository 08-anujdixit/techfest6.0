import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../Custom.css";
import CodeAthon from "../../assets/logo/codeAthon.png";
import Button from "../../components/Button";

const CodeAThon = () => {
  const navigate = useNavigate();

  const schedule = [
    {
      time: "8:00 – 9:00 AM",
      details: "Registration",
    },
    {
      time: "9:00 – 9:30 AM",
      details: "Opening & Briefing",
    },
    {
      time: "9:30 – 2:00 PM",
      details: "Coding Phase 1",
    },
    {
      time: "2:00 – 2:30 PM",
      details: "Afternoon Refreshment",
    },
    {
      time: "2:30 – 4:30 PM",
      details: "Coding Phase 2",
    },
    {
      time: "4:30 – 5:00 PM",
      details: "Project Submission",
    },
    {
      time: "Next Day",
      details: "Presentation, Judging & Certificate Distribution",
    },
  ];

  //   const hackathonRules = [
  //   "Any violation of rules will result in immediate disqualification.",

  //   "Latecomers will be disqualified.",

  //   "All participants must maintain a respectful and collaborative environment. Harassment, discrimination, or any form of misconduct will lead to immediate disqualification.",

  //   "The organizing team reserves the right to modify event dates, schedules, rules, or other details as required. In case of event cancellation, a full refund of the registration fee will be provided.",

  //   "The Code-a-thon is open to students from any college or university.",

  //   "Teams must consist of a minimum of 2 and a maximum of 4 members.",

  //   "All team members must be officially registered before the hackathon begins.",

  //   "No changes to team members are allowed after the hackathon has officially started.",

  //   "Participants cannot cancel their registration once submitted, except in the case of event cancellation by the organizers.",

  //   "Teams will be given a total of 8 hours to build, deploy, and submit their project. The first 30 minutes will be reserved for the welcome session, rules explanation, judging criteria, submission process, and announcement of the problem statement.",

  //   "Teams must start all development from scratch at the beginning of the event.",

  //   "Teams are required to work on only one problem statement.",

  //   "All team members must be present for the entire duration of the event.",

  //   "Teams may use any preferred technology stack such as MERN, MEAN, MEVN, Django, etc.",

  //   "Teams are required to implement minimum 4 backend functionalities.",

  //   "Mentorship will be provided to teams during the event to guide teams as needed.",

  //   "Projects without backend functionality will be accepted; however, no marks will be awarded for backend implementation.",

  //   "Use of pre-written code is strictly prohibited. Only approved open-source libraries may be used.",

  //   "Teams retain full ownership of their projects. Organizers may showcase the projects for promotional purposes with proper credit.",

  //   "Participants must bring their own technical equipment such as laptops, chargers, and required accessories.",

  //   "Internet access is allowed throughout the event for documentation, package installation, debugging, and deployment.",

  //   "Internet will be provided only if participants do not have their own; otherwise, they must arrange it themselves.",

  //   "Teams must push their complete project to GitHub and deploy the project.",

  //   "Final evaluation will be based on the GitHub repository state at the submission deadline.",

  //   "The submission timestamp will be considered as the GitHub push time, not the local commit time.",

  //   "Any changes made to the project after submission will result in disqualification.",

  //   "Teams must present their projects to the judges either on the same day after coding or on the following day, depending on the event schedule.",

  //   "Teams must submit the project abstract, source code or snapshots, final GitHub push screenshot, presentation file, GitHub repository link, and a working deployment URL.",

  //   "Project submissions must be made via email, Google Forms, or any other platform specified by the organizers. Late submissions will not be accepted."
  // ];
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

  const rules_judging = [
    {
      heading: "Competition Rules",
      rules: hackathonRules,
    },
    {
      heading: "Judging Criteria",
      rules: [
        "UI/UX (50%)",
        "Functionality and Technical Complexity (30%)",
        "Innovation (10%)",
        "Presentation Skills (10%)",
      ],
    },
  ];

  return (
    <div className="h-auto w-full">
      {/* LOGO PNG*/}
      <div className="pt-0 mt-5 h-[20rem] flex justify-center ">
        {/* <img src={CodeAthon} /> */}
        <h1 className="mt-5 w-full text-center text-5xl md:text-7xl font-black uppercase tracking-[0.15em] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 drop-shadow-[0_0_15px_rgba(0,150,255,0.6)] ">
          HACKATHON
        </h1>
      </div>

      <div className=" flex justify-center">
        <Button
          onClick={() => {
            navigate("/register");
          }}
        >
          Register Now »
        </Button>
      </div>

      <section className="p-6 space-y-8 text-gray-300">
        {/* Event Overview */}
        <div>
          <h2 className="text-2xl font-bold mb-2 text-grad">
            1. Event Overview
          </h2>
          <p className="text-justify">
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
          <ul className="list-disc mt-3 ml-3 space-y-2">
            <li>
              <strong>Objective:</strong> To challenge participants to design
              and build a functional web site within a set time frame, while
              fostering teamwork, creativity, and technical skills.
            </li>

            <li>
              <strong>Team Size:</strong> 2–4 members per team.
            </li>
          </ul>
        </div>

        {/* Rules & Judging Criteria */}
        <div>
          <h2 className="text-2xl font-bold mb-2 text-grad">
            2. Rules &amp; Judging Criteria
          </h2>
          {rules_judging.map((rj, index) => (
            <>
              <h3 className="text-xl mt-4 ml-2 font-semibold">{rj.heading}</h3>
              <ul className="list-disc ml-6 space-y-2">
                {rj.rules.map((rule, i) => (
                  <li className="my-3 text-justify" key={i}>
                    {rule}
                  </li>
                ))}
              </ul>
            </>
          ))}
        </div>

        {/* Schedule */}
        <div>
          <h2 className="text-2xl font-bold mb-4 text-grad">
            3. Day-of-Event Schedule
          </h2>
          <table className="table-auto border-collapse border border-gray-400 w-full text-left">
            <tbody>
              {schedule.map((element, index) => (
                <tr key={index}>
                  <td className="border border-gray-400 p-2 w-[40%] md:w-auto">
                    {element.time}
                  </td>
                  <td className="border border-gray-400 p-2 w-auto">
                    {element.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default CodeAThon;
