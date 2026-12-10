import React from "react";
import { useNavigate } from "react-router-dom";
import "../Custom.css";
import Button from "../components/Button";

const Gaming = () => {
  const navigate = useNavigate();

  const scrollToRules = () => {
    document.getElementById("gaming-rules")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const eventDetails = [
    { label: "Game", value: "Free Fire" },
    { label: "Team Size", value: "4-5 Players" },
    { label: "Registration Fee", value: "₹300 per team" },
    {
      label: "Organizers",
      value: "Computer Science Department, National PG College",
    },
  ];

  return (
    <div className="min-h-screen w-full overflow-hidden text-white">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 md:pt-20 pb-12 text-center">
        <p className="text-xs sm:text-sm md:text-base uppercase tracking-[0.25em] text-gray-400">
          TechFest 6.0 Presents
        </p>

        <h1 className="mt-4 text-4xl sm:text-5xl md:text-7xl lg:text-7xl font-extrabold tracking-wide">
          FREE FIRE GAMING
        </h1>

        <h2 className="mt-2 text-xl sm:text-2xl md:text-4xl font-bold text-[#2563EB]">
          TOURNAMENT
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-gray-300">
          Squad up, bring your best strategy, and get ready to compete. Only
          teamwork, quick decisions, and skill will lead your team to victory.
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

          <p className="mt-5 text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-gray-300">
            Gear up for an action-packed Free Fire Gaming Tournament at TechFest
            6.0! Assemble your squad of four players, sharpen your skills, and
            get ready to face off against competing teams. Put your aim,
            strategy, reflexes, and teamwork to the ultimate test. Every battle
            counts, every decision matters, and only the strongest squad will
            emerge victorious. Drop in, fight hard, and claim the Booyah!
          </p>
        </div>
      </section>

      {/* Event Details */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <h2 className="mb-7 text-center text-2xl sm:text-3xl md:text-4xl font-bold">
          Event <span className="text-[#2563EB]">Details</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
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

      {/* Team Structure */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="rounded-xl border border-[#1D4ED8]/40 bg-[#080F25] p-5 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold">
            Team <span className="text-[#2563EB]">Structure</span>
          </h2>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
            <p className="text-gray-300 text-sm sm:text-base">
              <span className="font-bold text-white">4 Players</span>
              <span className="text-gray-400"> — Main team</span>
            </p>

            <p className="text-gray-300 text-sm sm:text-base">
              <span className="font-bold text-white">1 Substitute</span>
              <span className="text-gray-400"> — Optional</span>
            </p>
          </div>
        </div>
      </section>

      {/* Rules Section — organized most-important-first */}
      <section
        id="gaming-rules"
        className="scroll-mt-24 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
      >
        <div className="rounded-xl border border-[#1D4ED8]/40 bg-[#080F25] p-5 sm:p-8 md:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Event <span className="text-[#2563EB]">Rules</span>
          </h2>

          <div className="mt-6 space-y-6 text-sm sm:text-base leading-relaxed text-gray-300">

            {/* 1. TOURNAMENT FORMAT — most important: what the tournament is, when, who advances */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                1. Tournament Format
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <span className="font-semibold text-white">
                    Round 1 — Online Qualifiers (21 January 2027):
                  </span>{" "}
                  48 teams divided into 4 groups of 12. Each group plays 1
                  match. Top 6 teams from each group qualify (24 teams advance).
                  No points carry forward to Round 2.
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Round 2 — Offline Knockout (23 January 2027, National P.G.
                    College, Lucknow):
                  </span>{" "}
                  24 qualified teams divided into 2 groups of 12. Each group
                  plays 1 match. Top 6 teams from each group qualify (12 teams
                  advance to Grand Finals). No points carry forward to Round 3.
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Round 3 — Offline Grand Finals (23 January 2027):
                  </span>{" "}
                  12 qualified teams compete in 6 matches. Every team begins
                  with 0 points. The team with the highest cumulative score
                  across all 6 matches wins.
                </li>
              </ul>
            </div>

            {/* 2. TEAM REGISTRATION — who can play, squad rules, substitutes */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                2. Team Registration Rules
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>A maximum of 5 players may be registered per team.</li>
                <li>Only 4 players may participate in a match.</li>
                <li>The fifth player may act as a substitute.</li>
                <li>
                  Substitutions are allowed only between matches with organizer
                  approval.
                </li>
                <li>Unregistered players are prohibited.</li>
                <li>Players cannot represent multiple teams.</li>
                <li>Registered Free Fire accounts must be used.</li>
                <li>
                  Unauthorized roster changes may result in disqualification.
                </li>
              </ul>
            </div>

            {/* 3. SCORING — how the winner is decided, points table */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                3. Official Scoring System (Grand Finals — 6 Matches)
              </h3>
              <p className="mb-2 text-gray-400">Placement Points:</p>
              <ul className="list-disc list-inside space-y-1 mb-2">
                <li>
                  1st — 12 pts &nbsp; 2nd — 9 pts &nbsp; 3rd — 8 pts &nbsp; 4th
                  — 7 pts &nbsp; 5th — 6 pts
                </li>
                <li>
                  6th — 5 pts &nbsp; 7th — 4 pts &nbsp; 8th — 3 pts &nbsp; 9th —
                  2 pts &nbsp; 10th — 1 pt
                </li>
                <li>11th &amp; 12th — 0 pts</li>
              </ul>
              <ul className="list-disc list-inside space-y-1">
                <li>1 Elimination = 1 Point</li>
                <li>
                  Total Match Points = Placement Points + Elimination Points
                </li>
                <li>
                  Final Score = Sum of Points from All 6 Grand Finals Matches
                </li>
                <li>Points from Rounds 1 and 2 will not carry forward.</li>
                <li>
                  The highest cumulative scorer after six Grand Finals matches
                  will be declared the winner.
                </li>
                <li>
                  Tie-breaker criteria will be announced by the organizers.
                </li>
              </ul>
            </div>

            {/* 4. GENERAL RULES — schedule, rooms, captains, fair play */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                4. General Rules
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>All teams must follow the tournament schedule.</li>
                <li>Teams must join their assigned custom rooms and slots.</li>
                <li>
                  Late arrival or failure to join may result in
                  disqualification.
                </li>
                <li>
                  Each team must nominate a captain for official communication.
                </li>
                <li>Players must follow tournament officials' instructions.</li>
                <li>Account sharing and impersonation are prohibited.</li>
                <li>All teams must maintain fair play.</li>
              </ul>
            </div>

            {/* 5. GAMEPLAY & FAIR PLAY — cheating, glitches, emulators */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                5. Gameplay &amp; Fair Play Rules
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Hacks, cheats, scripts, macros and unauthorized third-party
                  software are prohibited.
                </li>
                <li>Teaming with opponents is prohibited.</li>
                <li>
                  Exploiting glitches or bugs for unfair advantages is
                  prohibited.
                </li>
                <li>
                  Ghosting, stream sniping and unauthorized outside assistance
                  are prohibited.
                </li>
                <li>Intentional match manipulation is prohibited.</li>
                <li>Players must remain in their assigned squads.</li>
                <li>
                  Emulators are prohibited unless expressly authorized by
                  organizers.
                </li>
                <li>Violations may result in penalties or disqualification.</li>
              </ul>
            </div>

            {/* 6. ONLINE QUALIFIERS — Round 1 remote rules */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                6. Online Qualifier Rules
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Round 1 takes place online on 22 January 2027.</li>
                <li>Teams may participate remotely.</li>
                <li>
                  Group allocations and match timings will be announced in
                  advance.
                </li>
                <li>Players must maintain their own internet connectivity.</li>
                <li>
                  All players must enter the custom room before the scheduled
                  match.
                </li>
                <li>
                  Individual network failures or disconnections will not
                  automatically qualify for a rematch.
                </li>
                <li>
                  Organizer-side technical issues will be reviewed by officials.
                </li>
              </ul>
            </div>

            {/* 7. OFFLINE VENUE — reporting, identity check, discipline, Wi-Fi */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                7. Offline Venue Rules
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Qualified teams must report to National P.G. College on 23
                  January 2027.
                </li>
                <li>Teams must report at the time announced by organizers.</li>
                <li>Player identity and game accounts may be verified.</li>
                <li>Players must maintain discipline at the venue.</li>
                <li>Unauthorized external assistance is prohibited.</li>
                <li>Damage to venue equipment or property is prohibited.</li>
                <li>
                  Only authorized participants and officials may access
                  designated competition areas.
                </li>
                <li>Wi-Fi will be provided at the venue.</li>
                <li>
                  Teams must arrange their own backup internet connection.
                </li>
                <li>
                  The organizing committee will not be responsible for
                  network-related disruptions.
                </li>
              </ul>
            </div>

            {/* 8. TECHNICAL & NETWORK — devices, backup net, no auto-rematch */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                8. Technical &amp; Network Rules
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Players are responsible for keeping their devices functional
                  and charged.
                </li>
                <li>Players must install the required game version.</li>
                <li>
                  Wi-Fi will be provided at the offline venue, but uninterrupted
                  connectivity is not guaranteed.
                </li>
                <li>
                  Teams must have an independent backup internet connection,
                  such as mobile data or a personal hotspot.
                </li>
                <li>
                  Network-related issues, whether on venue Wi-Fi or personal
                  connections, are the responsibility of participating teams.
                </li>
                <li>
                  The organizing committee will not be liable for high ping,
                  lag, packet loss, network fluctuations or disconnections.
                </li>
                <li>
                  Network problems will not automatically qualify teams for
                  rematches, restarts or compensation.
                </li>
                <li>
                  Individual device failures will not automatically qualify for
                  a rematch.
                </li>
                <li>
                  Match restart decisions remain at the discretion of tournament
                  officials.
                </li>
              </ul>
            </div>

            {/* 9. DISCIPLINE & DISQUALIFICATION — penalties, abuse, removal */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                9. Discipline &amp; Disqualification
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Cheating or deliberate rule violations may result in immediate
                  disqualification.
                </li>
                <li>
                  Abuse, threats, harassment and physical aggression are
                  prohibited.
                </li>
                <li>Players must cooperate with tournament officials.</li>
                <li>
                  Officials will review disputes using available evidence.
                </li>
                <li>
                  Serious violations may result in removal from the tournament.
                </li>
              </ul>
            </div>

            {/* 10. RESULTS & DISPUTES — least important: how results are finalized */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                10. Results &amp; Disputes
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Match results will be recorded by officials.</li>
                <li>
                  Scoring errors must be reported immediately after the relevant
                  match.
                </li>
                <li>Only team captains may submit official disputes.</li>
                <li>
                  Officials may review screenshots, recordings and match data.
                </li>
                <li>Final standings will be announced after verification.</li>
                <li>
                  The organizing committee's decision will be final after
                  reviewing available evidence.
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14">
        <p className="text-center text-xs sm:text-sm leading-relaxed text-gray-500">
          Free Fire is a trademark of Garena. This event is independently
          organized by the Computer Science Department, National PG College,
          Lucknow, as part of TechFest 6.0. This event is not officially
          affiliated with, sponsored by, or endorsed by Garena or Free Fire.
        </p>
      </section>
    </div>
  );
};

export default Gaming;