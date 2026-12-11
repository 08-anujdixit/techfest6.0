import React, { useEffect, useState } from "react";
import "../Custom.css";

const EventRules = ({ event }) => {
  const [showRules, setShowRules] = useState(true);
  const [rules, setRules] = useState([]);

  // TechFest 6.0 Event Rules

  const eventRules = {
    "Comic Strip Making": [
      "Format: Each participant must create an original comic strip consisting of 6–8 frames. The comic strip must be based on the theme provided by the organizers, if applicable. The comic must have a clear beginning, middle, and conclusion, ensuring a coherent and engaging narrative.",
      "Originality & Supplies: Participants must independently develop their characters, illustrations, dialogues, and storyline. Participants must bring their own art supplies, including pencils, erasers, sketch pens, colour pencils, markers, rulers, etc. Drawing sheets will be provided by the organizers at the venue. Tracing, copying, or reproducing existing comics, characters, or artwork is strictly prohibited. The use of mobile phones, the internet, AI image generators, or other digital assistance is prohibited unless explicitly permitted by the organizers. The comic strip must be neat, presentable, and easy to understand. Participants must ensure that their submissions are entirely their own work.",
      "Time Limit: Participants must complete their artwork within the allotted 3 hours. No additional time will be provided beyond the stipulated duration unless announced by the organizers.",
      "Discipline & Code of Conduct: Participants must report to the venue on time. Late arrivals may be denied entry at the discretion of the organizers. Participants must maintain proper discipline and decorum throughout the competition. Unnecessary talking, shouting, or disturbing other participants is strictly prohibited. Participants must remain within their designated competition areas and must not leave the venue without permission. Interference with another participant's artwork, materials, or creative process will not be tolerated. Participants must follow all instructions issued by the event coordinators, volunteers, and organizing committee. Any form of misbehaviour, intimidation, disrespect, or argument with fellow participants, judges, volunteers, or organizers may invite disciplinary action. Participants must maintain cleanliness and take responsibility for their workstations and personal belongings. Participants must not attempt to influence judges through personal contact, persuasion, gifts, or any other means.",
      "Unfair Practices & Disqualification: The following activities are strictly prohibited and may lead to immediate disqualification: plagiarism, tracing, copying, or reproducing another participant's work or existing artwork; seeking or accepting unauthorized assistance from teachers, friends, fellow participants, or external individuals; sharing ideas, drawings, or partially completed work with other participants when individual participation is required; using pre-prepared artwork, unauthorized reference materials, or digital files prohibited by the organizers; using mobile phones, smart devices, or external digital resources without permission; tampering with another participant's artwork or deliberately damaging their materials; submitting artwork created wholly or partially by another person; providing false information or impersonating another participant; attempting to bribe, threaten, or improperly influence judges or organizers; deliberately disrupting the competition or refusing to comply with official instructions.",
      "Judging Criteria (Total: 100 marks): Creativity and originality — 25 marks; Storyline and narration — 25 marks; Illustration and artistic skills — 20 marks; Character development and dialogues — 15 marks; Presentation and overall impact — 15 marks.",
    ],

    "Expo + Pitchdeck": [
      "Event Overview: The event showcases advancements in robotics, software, AI, and machine learning models, combined with pitch presentations. Participation is open to all college students, individually or in teams of 2–4 members.",
      "Team Composition: A team can have a minimum of 2 and a maximum of 4 members. Each team can present only one idea related to technology, innovation, or problem-solving.",
      "Registration: Participants must register before the deadline and provide correct details about their team and idea. All participants and visitors must pre-register online or on-site before entering the expo.",
      "Project Requirements: Project dimensions (if a physical model) and a brief description (within 20 words) must be provided. Only major, capstone, or fully realized projects are permitted; mini-projects or basic academic tutorials are strictly prohibited.",
      "Originality & Verification: All displayed projects must be original and developed by the participants. Teams must be prepared to present source code repositories, commit histories, circuit schematics, or CAD files upon judge request to substantiate originality. Plagiarized content is strictly prohibited and may lead to disqualification.",
      "Presentation Format: Each team will get 10 minutes to present their idea and 5 minutes for the Q&A round. Participants can use a maximum of 10 slides. A working prototype is not compulsory, but the idea should be practical and clearly explained. The pitch should cover the problem, proposed solution, working, and usefulness of the idea. Participants must present their own ideas honestly. All teams must report on time and follow the presentation order given by the organizers. Participants must stop presenting when the time limit is over. All candidates must present 15 minutes before the allotted time with all their gadgets (laptop, charger, etc.).",
      "Booth & Venue: At least one registered team member must remain stationed at the booth throughout all judging and exhibition hours. Booths must be set up within the allotted time frame before the expo begins. Maintain cleanliness in and around the booth area. Limit presentations or demonstrations to the designated area to avoid overcrowding.",
      "Technical & Safety: Shared venue Wi-Fi will be available; however, teams must arrange a backup internet option for them. Ensure all electrical equipment and setups comply with safety standards. The use of open flames, volatile chemicals, combustible fuels, or exposed high-voltage wiring is strictly prohibited.",
      "Evaluation: Judges will evaluate ideas based on innovation, presentation, technical complexity, usefulness, feasibility, and relevance. The judges' decision will be final. In case of a tie, the team with better feasibility and problem-solving approach will be preferred.",
      "Conduct & Disqualification: Any misbehavior, unfair means, or disruption during the event may lead to disqualification. All participants and visitors should behave professionally and respectfully; any disrespectful behavior towards anyone will lead to disqualification. Participants are responsible for any damage or loss of their belongings. Participants retain full ownership of their projects, but permit the organizers to photograph, record, and feature their work for event promotion and records.",
      "Identity & Arrival: All participants are to bring their identity proof (Aadhaar card + college ID card) for validation. Latecomers will be disqualified.",
      "Schedule Changes: The organizing team may make necessary changes to the schedule or rules if required.",
    ],

    Hackathon: [
      "Acceptance of Rules: All participants are expected to read and follow these rules. Registration and participation in the event will be treated as acceptance of these rules.",
      "Eligibility: The hackathon is open to students from eligible colleges and universities as specified by the organizers. Participants can be from different colleges to form a single team.",
      "Team Composition: Each team must consist of a minimum of 2 and a maximum of 4 members. All team members must be officially registered before the hackathon begins, and a participant can be a member of only one team.",
      "Roster Freeze: No change in team composition will be allowed after the hackathon has officially started.",
      "Conduct: Participants must maintain professional, respectful, and collaborative conduct. Harassment, discrimination, disruption, or serious misconduct may lead to immediate disqualification.",
      "Changes & Cancellation: The organizing committee reserves the right to modify the schedule, format, rules, or other event details when necessary. In case of event cancellation by the organizers, the applicable registration fee will be refunded.",
      "Duration & Format: Teams will be given 8 hours to build, deploy, and submit their project. The first 30 minutes will be reserved for the opening, rules, judging criteria, submission process, and announcement of the problem statement(s). The official theme or problem statement(s) will be announced by the organizers at the designated briefing. Each team must select and work on one problem statement unless the organizers specify otherwise.",
      "From-Scratch Requirement: All project development must begin from scratch at the official start of the hackathon. Pre-written project code, previously completed projects, or substantially pre-built solutions are not allowed. Open-source libraries, frameworks, APIs, SDKs, packages, and development tools may be used, provided their use is lawful and complies with the event guidelines and applicable licenses.",
      "Technology Stack: Teams may use any programming language, framework, platform, or technology stack unless a specific problem statement imposes a restriction.",
      "AI Tools Policy: The use of AI tools is allowed for activities such as ideation, research, code generation, debugging, documentation, testing, UI/UX assistance, and technical problem-solving. Teams remain fully responsible for all AI-generated or AI-assisted material included in their project and must be able to understand, explain, modify, and defend the submitted implementation. AI tools may assist development, but a team must not submit a complete externally generated project without meaningful development, integration, customization, or technical contribution by its members.",
      "Mentorship: Official mentors may provide conceptual or technical guidance, but mentors must not directly develop substantial portions of a team's solution.",
      "Internet Usage: Internet access may be used for documentation, package installation, debugging, API access, version control, and deployment, but must not be used to obtain or copy a complete solution in violation of the originality requirements.",
      "Attendance: All team members are expected to remain present during the event and final presentation. Late arrival may result in disqualification or loss of participation time at the organizers' discretion.",
      "Equipment: Participants must bring the technical equipment required for development, including laptops, chargers, adapters, and other necessary accessories unless the organizers state otherwise.",
      "Version Control: Each team must maintain its complete project in the version-control or repository platform specified by the organizers, such as GitHub. The final project submission will be determined by the state of the official repository at the submission deadline. The project must be pushed to the submitted GitHub repository before the submission deadline; code that is committed locally but not pushed before the deadline will not be considered part of the final submission. Any unauthorized change to the project or repository after the official submission deadline may result in disqualification.",
      "Submission Requirements: The final submission must include the project title, team details, problem statement, project abstract or description, complete source code, repository link, presentation file, final repository or push proof, and a working deployment/demo URL where applicable. Submissions must be made through the official platform specified by the organizers. Late submissions will not be accepted unless an exception is formally announced by the organizing committee.",
      "Presentation & Demo: Each team must produce a working prototype or demonstrable solution that is relevant to its selected problem statement. Teams must provide a working deployment or demonstrable build where technically applicable and must ensure that repository and deployment links are accessible to the judges. Every qualifying team must present and demonstrate its project to the judging panel within the allotted presentation time.",
      "Verification: Judges and organizers may inspect source code, repository history, files, project records, and AI-assisted portions of the work, and may question team members to verify originality and understanding.",
      "Ownership & Showcase: Teams retain ownership of the original work they create. The organizers may showcase project names, descriptions, screenshots, photographs, videos, or demonstrations for event-related promotional or educational purposes with appropriate credit to the team.",
      "Originality & Fair Play: Cross-team sharing of project code, complete solutions, or implementation work during the competition is prohibited. Plagiarism, submission of previously developed work, falsification of development activity, unauthorized collaboration, misrepresentation of authorship, deliberate rule violations, or other unfair practices may result in disqualification. The decision of the organizers and judging panel will be final and binding.",
      "Evaluation Criteria: UI/UX - 50%; Functionality and Technical Complexity - 30%; Innovation - 10%; Presentation Skills - 10%.",
    ],

    Gaming: [
      "Event Overview: The Free Fire Gaming Tournament is organized by the Computer Science Department, National PG College, Lucknow, as part of TechFest 6.0. The registration fee is ₹300 per team.",

      // TODO: Add/update Round 1 date here when finalized.
      "Tournament Format – Round 1 (Online Qualifiers): 48 teams will be divided into 4 groups of 12. Each group plays 1 match, and the top 6 teams from each group qualify (24 teams advance). No points carry forward to Round 2.",

      // TODO: Add/update Round 2 date and venue here when finalized.
      "Tournament Format – Round 2 (Offline Knockout): The 24 qualified teams will be divided into 2 groups of 12. Each group plays 1 match, and the top 6 teams from each group qualify for the Grand Finals (12 teams advance). No points carry forward to Round 3.",

      // TODO: Add/update Grand Finals date here when finalized.
      "Tournament Format – Round 3 (Offline Grand Finals): The 12 qualified teams compete in 6 matches. Every team begins with 0 points, and the team with the highest cumulative score across all 6 matches wins.",

      "Team Registration: A maximum of 5 players may be registered per team. Only 4 players may participate in a match, and the fifth player may act as an optional substitute. Substitutions are allowed only between matches with organizer approval.",

      "Roster Rules: Unregistered players are prohibited. Players cannot represent multiple teams, and registered Free Fire accounts must be used. Unauthorized roster changes may result in disqualification.",

      "Scoring – Placement Points: 1st – 12 pts, 2nd – 9 pts, 3rd – 8 pts, 4th – 7 pts, 5th – 6 pts, 6th – 5 pts, 7th – 4 pts, 8th – 3 pts, 9th – 2 pts, 10th – 1 pt, 11th & 12th – 0 pts.",

      "Scoring – Eliminations & Final Score: Each elimination earns 1 point. Total Match Points = Placement Points + Elimination Points. The Final Score is the sum of points from all 6 Grand Finals matches. Points from Rounds 1 and 2 will not carry forward. The highest cumulative scorer after six Grand Finals matches will be declared the winner. Tie-breaker criteria will be announced by the organizers.",

      "Schedule & Rooms: All teams must follow the tournament schedule and join their assigned custom rooms and slots. Late arrival or failure to join may result in disqualification.",

      "Captain & Conduct: Each team must nominate a captain for official communication, and players must follow tournament officials' instructions. Account sharing and impersonation are prohibited. All teams must maintain fair play.",

      "Fair Play Prohibitions: Hacks, cheats, scripts, macros, and unauthorized third-party software are prohibited. Teaming with opponents, exploiting glitches or bugs for unfair advantages, ghosting, stream sniping, unauthorized outside assistance, and intentional match manipulation are prohibited. Players must remain in their assigned squads. Emulators are prohibited unless expressly authorized by organizers. Violations may result in penalties or disqualification.",

      // TODO: Add/update Round 1 date here when finalized.
      "Online Qualifier Rules: Round 1 takes place online, and teams may participate remotely. Group allocations and match timings will be announced in advance. Players must maintain their own internet connectivity, and all players must enter the custom room before the scheduled match. Individual network failures or disconnections will not automatically qualify for a rematch. Organizer-side technical issues will be reviewed by officials.",

      // TODO: Add/update offline reporting date here when finalized.
      "Offline Venue Rules: Qualified teams must report to National P.G. College, Lucknow, at the time announced by organizers. Player identity and game accounts may be verified. Players must maintain discipline at the venue. Unauthorized external assistance and damage to venue equipment or property are prohibited. Only authorized participants and officials may access designated competition areas.",

      "Technical & Network Rules: Players are responsible for keeping their devices functional and charged and must install the required game version. Wi-Fi will be provided at the offline venue, but uninterrupted connectivity is not guaranteed, so teams must have an independent backup internet connection such as mobile data or a personal hotspot. Network-related issues, whether on venue Wi-Fi or personal connections, are the responsibility of participating teams. The organizing committee will not be liable for high ping, lag, packet loss, network fluctuations, or disconnections.",

      "Rematches & Restarts: Network problems or individual device failures will not automatically qualify teams for rematches, restarts, or compensation. Match restart decisions remain at the discretion of tournament officials.",

      "Discipline & Disqualification: Cheating or deliberate rule violations may result in immediate disqualification. Abuse, threats, harassment, and physical aggression are prohibited. Players must cooperate with tournament officials. Officials will review disputes using available evidence, and serious violations may result in removal from the tournament.",

      "Results & Disputes: Match results will be recorded by officials. Scoring errors must be reported immediately after the relevant match, and only team captains may submit official disputes. Officials may review screenshots, recordings, and match data. Final standings will be announced after verification. The organizing committee's decision will be final after reviewing available evidence.",

      "Disclaimer: Free Fire is a trademark of Garena. This event is independently organized by the Computer Science Department, National PG College, Lucknow, as part of TechFest 6.0, and is not officially affiliated with, sponsored by, or endorsed by Garena or Free Fire.",
    ],

    "Prompt Engineering": [
      "Theme & Preparation: Participants will be provided with a specific theme by the organizers. A preparation and research period of 20 minutes will be provided. During the preparation period, participants may research the theme, brainstorm ideas, and plan their prompts.",
      "Token & Prompt Rules: Participants will receive a limited token allowance, which will be announced by the organizers before the competition. After the preparation period, participants must submit only ONE final prompt to generate their image. Once the final prompt has been submitted, no modifications, corrections, or additional prompts will be allowed. Participants must ensure that their prompts are original, creative, and relevant to the given theme.",
      "Platform Restrictions: Only the AI image-generation platform specified by the organizers may be used. Participants must not use pre-generated images, downloaded images, or previously created artwork as their final submission. The use of multiple AI platforms or external image-generation tools is prohibited unless explicitly permitted by the organizers.",
      "Compliance: Participants must strictly adhere to the token allowance and time limits. The final AI-generated image must be submitted in the prescribed format before the deadline. Participants must not share their prompts or generated outputs with other competitors during the competition. The organizers reserve the right to inspect prompt history, generation records, or other relevant activity to verify compliance with competition rules.",
      "Discipline & Code of Conduct: Participants must report to the venue on time. Late arrivals may be denied entry at the discretion of the organizers. Participants must maintain discipline and decorum throughout the competition. Unnecessary communication, shouting, or disturbance to other participants is strictly prohibited. Participants must not access another participant's device, account, prompt, or generated output. Sharing prompts, research findings, or technical assistance with other participants during the competition is prohibited. Participants must follow all instructions issued by the event coordinators and technical team. Participants must not attempt to interfere with the AI platform, network, devices, or competition infrastructure. Any form of misbehaviour, disrespect, intimidation, or argument with judges, volunteers, or organizers may result in disciplinary action. Participants must not attempt to influence judges or organizers through personal contact, persuasion, gifts, or any other means.",
      "Unfair Practices & Disqualification: The following activities are strictly prohibited and may lead to immediate disqualification: using multiple accounts or devices to bypass the prescribed token allowance or competition restrictions; submitting more than one final prompt or attempting to modify the submitted prompt after final submission; taking unauthorized external assistance from teachers, friends, fellow participants, or any other individual; copying another participant's prompt, concept, or creative approach without authorization; using pre-generated images, previously created outputs, or downloaded images as final submissions; using unauthorized AI tools, websites, software, or platforms to gain an unfair advantage; attempting to manipulate, exploit, or bypass the technical restrictions of the AI platform; sharing login credentials or allowing another person to operate one's account; providing false information, impersonating another participant, or submitting someone else's work; tampering with another participant's submission or attempting to disrupt the competition's technical infrastructure; attempting to bribe, threaten, or improperly influence judges or organizers; deliberately violating token limits, time restrictions, or other competition instructions.",
      "Judging Criteria (Total: 100 marks): Creativity and originality of concept — 25 marks; Prompt quality and precision — 25 marks; Relevance to the given theme — 20 marks; Visual appeal and composition — 20 marks; Effective use of limited tokens — 10 marks.",
    ],

    "3D Photography": [
      "Event Overview: The event is open to individuals and teams of a maximum of 2 members. Each participant/team will be provided with 3 everyday objects by the organizers. The objective is to create a unique, creative photograph using the given objects to produce a 3D effect, illusion, or visually engaging composition. Participants may use their imagination, perspective, angles, lighting, and object placement to create an impactful photograph.",
      "Time Limit: The total duration of the event will be 60 minutes, as decided by the organizers. Participants must complete the photography and submit their final photograph within the allotted time. Late submissions may be disqualified.",
      "Materials & Equipment: Participants must use all 3 objects provided by the organizers. Participants may use their own smartphones or cameras. Basic accessories such as a tripod or external lighting may be allowed, subject to the organizers' instructions. Additional props or objects are not permitted unless explicitly allowed by the organizers.",
      "Photography Guidelines: The photograph must be captured during the event. Participants are encouraged to experiment with perspective, depth, shadows, lighting, and composition. The final photograph must be original and created by the participant/team. The photograph must clearly incorporate all 3 provided objects. Downloaded images, pre-existing photographs, and AI-generated images are not permitted. Basic cropping, brightness, contrast, and colour adjustments may be allowed. Adding or removing objects digitally is prohibited.",
      "Submission Rules: Each individual/team may submit only one final photograph. The photograph must be submitted in the format and through the platform specified by the organizers. Participants must provide a suitable title for their photograph. The organizers' decision regarding submission eligibility will be final.",
      "Judging Criteria (Total: 100 marks): Creativity & Originality — 30 marks (uniqueness of the concept and idea); 3D Effect & Perspective — 25 marks (effective use of depth, angles, and visual illusion); Composition & Aesthetics — 20 marks (framing, lighting, balance, and visual appeal); Use of Provided Objects — 15 marks (creative and effective incorporation of all 3 objects); Concept Presentation — 10 marks (the photograph's title and the clarity of its idea).",
      "Code of Conduct: Participants must maintain discipline and follow the instructions of the event coordinators. Damaging, altering, or replacing the provided objects is prohibited. Plagiarism, unfair practices, and the use of unauthorized assistance may lead to disqualification. Participants must respect other teams and their equipment.",
      "Disqualification: A participant/team may be disqualified for: submitting after the deadline; failing to use all 3 provided objects; submitting a previously captured or plagiarized photograph; using prohibited digital manipulation or unauthorized props; violating the instructions given by the organizers.",
      "Final Decision: The judges' decision will be final and binding. All participants are expected to follow the rules and ensure fair competition.",
    ],

    // // Hackathon and Gaming have extensive event-specific rules. Only general
    // // registration rules are shown here; the full rules live on their event pages.
    // _fullRulesLinks: {
    //   Hackathon: "/hackathon",
    //   Gaming: "/gaming"
    // }
  };

  useEffect(() => {
    setRules(eventRules[event] || []);
  }, [event]);

  const fullRulesLink =
    eventRules._fullRulesLinks && eventRules._fullRulesLinks[event];

  return (
    <div
      className="
        my-5 w-full rounded-xl
        border border-[#1D4ED8]/60
        bg-[#071329]/95 px-3 py-4
        shadow-[0_0_18px_rgba(37,99,235,0.10)]
        text-center
      "
    >
      {/* RULES AND REGULATIONS HEADER */}
      <button
        type="button"
        className="
          mb-0 flex w-full items-center justify-between
          rounded-lg px-3 py-3 text-left
          text-lg font-bold text-[#60A5FA]
          transition-colors duration-200
          hover:bg-[#1D4ED8]/10
          focus-visible:outline-none
          focus-visible:ring-2 focus-visible:ring-[#3B82F6]
        "
        aria-expanded={showRules}
        onClick={() => setShowRules((prev) => !prev)}
      >
        <span>Rules and Regulations</span>

        <span
          className={`ml-3 shrink-0 text-[#3B82F6] transition-transform duration-200 ${
            showRules ? "rotate-90" : ""
          }`}
        >
          »
        </span>
      </button>

      {showRules && (
        <div className="mt-4 border-t border-[#3155C8]/30 pt-4">
          {/* GENERAL PARTICIPATION GUIDELINES */}
          <h2 className="mb-3 text-left text-base font-bold text-white">
            Participation Guidelines
          </h2>

          <ul className="list-disc space-y-3 text-left text-sm leading-relaxed text-white/70">
            <li className="ml-6 pl-1 marker:text-[#4169E1]">
              Participants must complete registration for their selected event
              before the registration deadline.
            </li>

            <li className="ml-6 pl-1 marker:text-[#4169E1]">
              Participants must bring a valid School, College, or University ID
              card along with their Aadhaar Card on the day of the event for
              verification.
            </li>

            <li className="ml-6 pl-1 marker:text-[#4169E1]">
              Participants must report to the registration desk at the
              designated verification time before their event begins.
            </li>

            <li className="ml-6 pl-1 marker:text-[#4169E1]">
              Participants are advised to carefully read all event-related
              details, rules, and instructions before participating.
            </li>
          </ul>

          {/* EVENT-SPECIFIC RULES */}
          <div className="mt-5 border-t border-[#3155C8]/30 pt-4">
            <h2 className="mb-3 text-left text-base font-bold text-white">
              Event-Specific Rules
            </h2>

            {rules.length > 0 ? (
              <ol className="list-decimal space-y-3 pl-6 text-left text-sm leading-relaxed text-white/70">
                {rules.map((rule, index) => (
                  <li key={index} className="pl-1">
                    {rule}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-left text-sm leading-relaxed text-white/50">
                Please Select an Event!
              </p>
            )}

            {fullRulesLink && (
              <p className="mt-4 text-left text-sm leading-relaxed text-white/70">
                <span className="font-semibold text-white">Note:</span> Only the
                general registration rules are shown above. For the complete
                event-specific rules and regulations, please visit the{" "}
                <a
                  href={fullRulesLink}
                  className="text-[#60A5FA underline underline-offset-2 hover:text-[#93C5FD]"
                >
                  {event} event page
                </a>{" "}
                to read the full rules.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default EventRules;
