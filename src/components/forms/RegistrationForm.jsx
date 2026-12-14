import React, { useMemo, useState } from "react";
import "../../Custom.css";
import Button from "../../components/Button";
import Loader from "../../components/Loader";
import EventRules from "../../components/EventRules";
import TF_Logo from "../../assets/images/TF_Logo.jpeg";
import { register } from "../../services/registrationService.js";

// QR CODES FOR TRANSACTION
import rs50 from "../../assets/tf6.0_images/TechFest_Payment_QRs/Rs50.png";
import rs80 from "../../assets/tf6.0_images/TechFest_Payment_QRs/Rs80.png";
import rs75 from "../../assets/tf6.0_images/TechFest_Payment_QRs/Rs75.png";
import rs100 from "../../assets/tf6.0_images/TechFest_Payment_QRs/Rs100.png";
import rs120 from "../../assets/tf6.0_images/TechFest_Payment_QRs/Rs120.png";
import rs150 from "../../assets/tf6.0_images/TechFest_Payment_QRs/Rs150.png";
import rs160 from "../../assets/tf6.0_images/TechFest_Payment_QRs/Rs160.png";
import rs225 from "../../assets/tf6.0_images/TechFest_Payment_QRs/Rs225.png";
import rs300 from "../../assets/tf6.0_images/TechFest_Payment_QRs/Rs300.png";

// EVENT CONFIGURATION
const EVENTS = [
  {
    name: "Choose Event to Enroll",
    status: true,
    fee: 0,
    minMembers: 1,
    maxMembers: 1,
  },
  {
    name: "Hackathon",
    status: true,
    fee: 40,
    feePerMember: true,
    minMembers: 2,
    maxMembers: 4,
  },
  {
    name: "Expo + Pitchdeck",
    status: true,
    fee: 75,
    feePerMember: true,
    minMembers: 1,
    maxMembers: 4,
  },
  {
    name: "Prompt Engineering",
    status: true,
    fee: 50,
    feePerMember: true,
    minMembers: 1,
    maxMembers: 2,
  },
  {
    name: "3D Photography",
    status: true,
    fee: 50,
    feePerMember: true,
    minMembers: 1,
    maxMembers: 2,
  },
  {
    name: "Comic Strip Making",
    status: true,
    fee: 75,
    feePerMember: false,
    minMembers: 1,
    maxMembers: 1,
  },
  {
    name: "Gaming",
    status: true,
    fee: 300,
    feePerMember: false,
    minMembers: 4,
    maxMembers: 4,
  },
];

const INITIAL_FORM_DATA = {
  name: "",

  phone: "",

  studentID: "",

  college: "",

  email: "",

  transactionId: "",

  payeeName: "",

  event: "",

  membercount: "",

  terms_and_conditions: false,
};

const getEventFee = (selectedEvent, memberCount) => {
  if (!selectedEvent) return 0;

  if (selectedEvent.name === "Hackathon") {
    const hackathonFees = { 2: 80, 3: 120, 4: 160 };
    return hackathonFees[Number(memberCount)] || 0;
  }

  return selectedEvent.feePerMember
    ? selectedEvent.fee * Number(memberCount || 0)
    : selectedEvent.fee;
};

const getQR = (selectedEvent, memberCount) => {
  if (!selectedEvent) return TF_Logo;

  if (selectedEvent.name === "Hackathon") {
    switch (Number(memberCount)) {
      case 2:
        return rs80;
      case 3:
        return rs120;
      case 4:
        return rs160;
      default:
        return TF_Logo;
    }
  }

  const amount = getEventFee(selectedEvent, memberCount);

  switch (amount) {
    case 50:
      return rs50;
    case 75:
      return rs75;
    case 100:
      return rs100;
    case 150:
      return rs150;
    case 225:
      return rs225;
    case 300:
      return rs300;
    default:
      return TF_Logo;
  }
};

const RegistrationForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const [fee, setFee] = useState(0);

  const [regBtn, setRegBtn] = useState(false);

  const [loader, setLoader] = useState(false);

  const [show, setShow] = useState(false);

  const [member, setMember] = useState([]);

  const [teamName, setTeamName] = useState("");

  // OPTIONAL 5TH (SUBSTITUTE) PLAYER - GAMING ONLY
  const [substitute, setSubstitute] = useState("");

  const [response, setResponse] = useState({
    message: "Please Wait for a moment!",

    success: false,
  });

  const selectedEvent = useMemo(
    () => EVENTS.find((event) => event.name === formData.event),

    [formData.event],
  );

  const memberCount = Number(formData.membercount || 0);
  const requiresTeamDetails = Boolean(selectedEvent && memberCount > 1);
  const isGaming = selectedEvent?.name === "Gaming";
  // Gaming and Comic have fixed team sizes, so their member count is preset and hidden.
  const hasMemberCount =
    selectedEvent?.name !== "Comic Strip Making" && !isGaming;
  const qrCode = getQR(selectedEvent, memberCount);

  // FEE CALCULATION
  React.useEffect(() => {
    if (!selectedEvent) {
      setFee(0);
      return;
    }

    setFee(getEventFee(selectedEvent, memberCount));
  }, [selectedEvent, memberCount]);

  // RESPONSE MESSAGE

  const showMessage = (message, success = false, duration = 3000) => {
    setResponse({ message, success });

    setLoader(false);

    setRegBtn(true);

    window.setTimeout(() => {
      setRegBtn(false);

      setResponse((prev) => ({
        ...prev,

        message: "Please Wait for a moment!",
      }));
    }, duration);
  };

  // HANDLE FORM CHANGES

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "event") {
      setFormData((prev) => ({
        ...prev,

        event: value,

        membercount:
          value === "Gaming" ? 4 : value === "Comic Strip Making" ? 1 : "",
      }));

      setTeamName("");

      setMember([]);

      setSubstitute("");

      setShow(false);

      return;
    }

    setFormData((prev) => ({
      ...prev,

      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // HANDLE MEMBER DETAILS

  const handleMember = (e) => {
    e.preventDefault();

    if (!requiresTeamDetails || memberCount <= 1) {
      setMember([]);

      return;
    }

    const memberArray = [];

    for (let i = 0; i < memberCount - 1; i += 1) {
      const input = document.getElementById(`member${i}`);

      const memberName = input?.value?.trim() || "";

      if (memberName) {
        memberArray.push(memberName);
      }
    }

    if (memberArray.length !== memberCount - 1) {
      showMessage(
        isGaming
          ? "Gaming requires the participant name and all 3 additional member names. Please fill all 3 member fields and click Add Members."
          : `You selected a team size of ${memberCount}. Please enter all ${
              memberCount - 1
            } additional member name(s).`,
      );

      return;
    }

    setMember(memberArray);

    showMessage("Team members added successfully!");
  };

  // EMAIL VALIDATION
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  }

  // HANDLE REGISTRATION
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedEvent || selectedEvent.name === "Choose Event to Enroll") {
      showMessage("Please select an event to proceed.");
      return;
    }

    if (
      !Number.isInteger(memberCount) ||
      memberCount < selectedEvent.minMembers ||
      memberCount > selectedEvent.maxMembers
    ) {
      showMessage(
        isGaming
          ? "Gaming requires exactly 4 members."
          : `For ${selectedEvent.name}, team size must be between ${selectedEvent.minMembers} and ${selectedEvent.maxMembers} member(s).`,
      );
      return;
    }

    if (requiresTeamDetails) {
      if (!teamName.trim()) {
        showMessage("Please enter your team name.");
        return;
      }

      if (member.length !== memberCount - 1) {
        showMessage(
          isGaming
            ? "Gaming requires the participant name and all 3 additional member names. Please fill all 3 member fields and click Add Members."
            : `You selected a team size of ${memberCount}, but have added ${member.length + 1} member(s). Please add all remaining team members.`,
        );
        return;
      }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      showMessage(
        "Please enter a valid email address (for example, abc@pqr.xyz).",
      );
      return;
    }

    if (!/^\d{10}$/.test(formData.phone.trim())) {
      showMessage("Please enter a valid 10 digit phone number.");
      return;
    }

    if (!formData.transactionId.trim()) {
      showMessage(
        "Please enter the transaction number after completing payment.",
      );
      return;
    }

    if (!formData.payeeName.trim()) {
      showMessage(
        "Please enter the payee name (account holder's name) used for the payment.",
      );
      return;
    }

    if (!formData.terms_and_conditions) {
      showMessage("Please accept the event rules and regulations to proceed.");
      return;
    }

    const registrationData = {
      formData: {
        ...formData,
        // All events, including Hackathon, require a transaction ID.
        transactionId: formData.transactionId.trim(),
        payeeName: formData.payeeName.trim(),
        membercount: memberCount,
      },
      teamName: requiresTeamDetails ? teamName.trim() : "",
      member: requiresTeamDetails ? member : [],
      // Optional 5th (substitute) player - only for Gaming, empty string if not entered
      substitute: isGaming ? substitute.trim() : "",
    };

    setRegBtn(true);
    setLoader(true);

    try {
      const res = await register(registrationData);

      setResponse(
        res || {
          message: "Registration response received.",
          success: false,
        },
      );

      setLoader(false);

      if (res?.success) {
        setFormData(INITIAL_FORM_DATA);
        setTeamName("");
        setMember([]);
        setSubstitute("");
        e.target.reset();

        window.setTimeout(() => {
          window.location.reload();
        }, 5000);
      } else {
        window.setTimeout(() => {
          setRegBtn(false);
          setResponse((prev) => ({
            ...prev,
            message: "Please Wait for a moment!",
          }));
        }, 5000);
      }
    } catch (error) {
      console.error("Registration failed:", error);
      setResponse({
        message:
          error?.response?.data?.message ||
          "Something went wrong while submitting your registration. Please try again.",
        success: false,
      });
      setLoader(false);

      window.setTimeout(() => {
        setRegBtn(false);
      }, 5000);
    }
  };

  // PREVENT BACKGROUND SCROLLING

  React.useEffect(() => {
    if (regBtn || show) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [regBtn, show]);

  return (
    <>
      <div className="w-auto h-auto flex justify-center my-10">
        {/* MESSAGE RESPONSE BOX */}

        {regBtn && (response?.success || response?.success === false) ? (
          <div
            id="response-message"
            className="fixed inset-0 z-[1500] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 font-bold"
          >
            <div className="w-full max-w-2xl rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] p-[1px]">
              <div className="min-h-[240px] rounded-xl bg-[#050816] p-6 md:p-10 flex items-center justify-center">
                <div className="text-center text-white">
                  {loader ? <Loader /> : null}

                  <p className="text-base md:text-xl break-words">
                    {response?.message}
                  </p>

                  {response?.success ? (
                    <div className="mt-5 text-center">
                      <p className="inline text-base md:text-xl font-bold text-[#2563EB]">
                        Thank you for registering! 😊
                      </p>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* QR CODE FOR TRANSACTION */}

        <div
          id="qrcode"
          className={`fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-8 ${
            show ? "bg-black/70 backdrop-blur-md" : "hidden"
          }`}
        >
          <div className="w-full max-w-xl rounded-xl border border-[#1D4ED8] bg-[#050816]/95 p-4 md:p-6 text-white shadow-[0_0_30px_rgba(29,78,216,0.18)]">
            <button
              type="button"
              aria-label="Close QR code"
              className="mb-4 w-full text-end text-2xl text-[#2563EB] transition-colors hover:text-white"
              onClick={() => setShow(false)}
            >
              X
            </button>

            {formData.event ? (
              hasMemberCount &&
              (!Number.isInteger(memberCount) ||
                memberCount < selectedEvent.minMembers ||
                memberCount > selectedEvent.maxMembers) ? (
                <p className="p-2 font-bold text-center text-sm md:text-base">
                  Please enter a valid team size to view the registration fee
                  and payment QR code.
                </p>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-4 font-bold text-sm md:text-base">
                    <p>Registration fee</p>

                    <p className="text-[#2563EB]">INR {fee}</p>
                  </div>

                  <hr className="my-3 border-[#1E40AF]" />

                  <div className="flex w-full justify-center">
                    <img
                      src={qrCode}
                      alt="Registration payment QR code"
                      className="my-4 h-auto w-full max-w-[280px] rounded-lg object-contain"
                    />
                  </div>
                </>
              )
            ) : (
              <p className="p-2 text-center text-sm font-bold md:text-base">
                Please select an event to view the QR code and registration fee.
              </p>
            )}
          </div>
        </div>

        {/* MAIN REGISTRATION FORM */}

        <div
          className={`flex w-[95%] justify-center rounded-xl bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#2563EB] p-[1px] shadow-[0_0_20px_rgba(37,99,235,0.10)] md:w-[90%] ${
            regBtn ? "opacity-60" : ""
          }`}
        >
          <form
            id="regForm"
            onSubmit={handleSubmit}
            className="h-full w-full rounded-xl bg-[#050816] p-4 font-bold text-white md:flex md:flex-wrap md:items-start md:justify-around md:p-5"
          >
            {/* EVENT SELECT */}

            <div className="my-4 min-w-0 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-3 transition-colors focus-within:border-[#2563EB] md:w-[30%]">
              <select
                disabled={regBtn}
                required
                className="w-full min-w-0 rounded-md border border-[#1E40AF] bg-[#080F25] p-2 text-sm text-white outline-none focus:border-[#2563EB] md:text-base"
                name="event"
                value={formData.event}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Choose Event to Enroll
                </option>

                {EVENTS.filter(
                  (event) => event.name !== "Choose Event to Enroll",
                ).map((event) => (
                  <option
                    key={event.name}
                    value={event.name}
                    disabled={!event.status}
                    className="bg-[#080F25] text-white"
                  >
                    {event.name}
                  </option>
                ))}
              </select>
            </div>

            {/* TEAM NAME AND MEMBER COUNT */}

            {selectedEvent && (hasMemberCount || isGaming) ? (
              <>
                {/* TEAM NAME */}

                {requiresTeamDetails ? (
                  <div className="my-4 min-w-0 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-3 transition-colors focus-within:border-[#2563EB] md:w-[30%]">
                    <input
                      disabled={regBtn}
                      required
                      value={teamName}
                      onChange={(e) => {
                        setTeamName(e.target.value);

                        setMember([]);
                      }}
                      name="teamName"
                      type="text"
                      placeholder="Team Name"
                      className="w-full min-w-0 bg-transparent p-2 text-sm text-white outline-none placeholder:text-slate-400 md:text-base"
                    />
                  </div>
                ) : null}

                {/* MEMBER COUNT: Gaming and Comic are fixed, so this dropdown is hidden for them. */}
                {hasMemberCount ? (
                  <div className="my-4 min-w-0 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-3 transition-colors focus-within:border-[#2563EB] md:w-[30%]">
                    <select
                      disabled={regBtn}
                      required
                      name="membercount"
                      value={formData.membercount}
                      onChange={(e) => {
                        const value =
                          e.target.value === "" ? "" : Number(e.target.value);

                        setFormData((prev) => ({
                          ...prev,
                          membercount: value,
                        }));

                        setMember([]);

                        if (value <= 1) {
                          setTeamName("");
                        }
                      }}
                      className="w-full min-w-0 rounded-md border border-[#1E40AF] bg-[#080F25] p-2 text-sm text-white outline-none focus:border-[#2563EB] md:text-base [color-scheme:dark] [&>option]:bg-[#080F25] [&>option]:text-white [&>option:checked]:bg-[linear-gradient(#1D4ED8,#1D4ED8)] [&>option:checked]:text-white"
                    >
                      <option value="" disabled>
                        Number of Members
                      </option>

                      {Array.from(
                        {
                          length:
                            selectedEvent.maxMembers -
                            selectedEvent.minMembers +
                            1,
                        },
                        (_, i) => selectedEvent.minMembers + i,
                      ).map((count) => (
                        <option
                          key={count}
                          value={count}
                          className="bg-[#080F25] text-white"
                        >
                          {count}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}
              </>
            ) : null}

            {/* PARTICIPANT NAME */}

            <div className="my-4 min-w-0 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-3 transition-colors focus-within:border-[#2563EB] md:w-[30%]">
              <input
                disabled={regBtn}
                required
                onChange={handleChange}
                name="name"
                type="text"
                placeholder="Participant's Name"
                className="w-full min-w-0 bg-transparent p-2 text-sm text-white outline-none placeholder:text-slate-400 md:text-base"
              />
            </div>

            {/* PHONE */}

            <div className="my-4 min-w-0 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-3 transition-colors focus-within:border-[#2563EB] md:w-[30%]">
              <input
                disabled={regBtn}
                required
                maxLength={10}
                pattern="[0-9]{10}"
                inputMode="numeric"
                onChange={handleChange}
                name="phone"
                type="tel"
                placeholder="Contact Number"
                value={formData.phone}
                className="w-full min-w-0 bg-transparent p-2 text-sm text-white outline-none placeholder:text-slate-400 md:text-base"
              />
            </div>

            {/* EMAIL */}

            <div className="my-4 min-w-0 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-3 transition-colors focus-within:border-[#2563EB] md:w-[30%]">
              <input
                disabled={regBtn}
                required
                onChange={handleChange}
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                className="w-full min-w-0 bg-transparent p-2 text-sm text-white outline-none placeholder:text-slate-400 md:text-base"
              />
            </div>

            {/* OTHER TEAM MEMBERS */}

            {requiresTeamDetails && memberCount > 1 ? (
              <div className="my-4 w-full min-w-0 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-4 md:mx-6">
                <label className="mb-3 block text-lg font-bold text-[#2563EB] md:text-xl">
                  Enter other member's details
                </label>

                {Array.from({ length: memberCount - 1 }).map((_, i) => (
                  <input
                    disabled={regBtn}
                    required
                    key={`${formData.event}-${memberCount}-${i}`}
                    id={`member${i}`}
                    name={`member${i}`}
                    type="text"
                    placeholder={`Member ${i + 2} Name`}
                    className="my-2 w-full min-w-0 rounded-md border border-[#1E40AF] bg-[#050816] p-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-[#2563EB] md:text-base"
                    onChange={() => setMember([])}
                  />
                ))}

                {/* OPTIONAL SUBSTITUTE PLAYER (GAMING ONLY) */}
                {isGaming ? (
                  <>
                    <label className="mb-1 mt-4 block text-sm font-semibold text-slate-300 md:text-base">
                      Substitute Player (Optional)
                    </label>

                    <input
                      disabled={regBtn}
                      id="substitute"
                      name="substitute"
                      type="text"
                      value={substitute}
                      placeholder="Member 5 Name (Substitute) - Optional"
                      className="my-2 w-full min-w-0 rounded-md border border-[#1E40AF] bg-[#050816] p-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-[#2563EB] md:text-base"
                      onChange={(e) => setSubstitute(e.target.value)}
                    />

                    <p className="mb-3 text-sm text-slate-300">
                      Team size: {substitute.trim() ? 5 : 4}
                    </p>
                  </>
                ) : null}

                <Button type="button" onClick={handleMember}>
                  Add Members
                </Button>

                {member.length > 0 ? (
                  <p className="mt-2 text-sm text-green-400">
                    {member.length} additional member(s) added successfully.
                  </p>
                ) : null}
              </div>
            ) : null}

            {/* STUDENT ID */}

            <div className="my-4 min-w-0 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-3 transition-colors focus-within:border-[#2563EB] md:w-[30%]">
              <input
                disabled={regBtn}
                required
                onChange={handleChange}
                name="studentID"
                type="text"
                placeholder="Student ID/Roll No."
                value={formData.studentID}
                className="w-full min-w-0 bg-transparent p-2 text-sm text-white outline-none placeholder:text-slate-400 md:text-base"
              />
            </div>

            {/* COLLEGE / SCHOOL */}

            <div className="my-4 min-w-0 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-3 transition-colors focus-within:border-[#2563EB] md:w-[30%]">
              <input
                disabled={regBtn}
                required
                onChange={handleChange}
                name="college"
                type="text"
                placeholder="College/School"
                className="w-full min-w-0 bg-transparent p-2 text-sm text-white outline-none placeholder:text-slate-400 md:text-base"
              />
            </div>

            {/* TRANSACTION DETAILS AND QR BUTTON */}

            {selectedEvent &&
            selectedEvent.name !== "Choose Event to Enroll" ? (
              <>
                {/* TRANSACTION NUMBER */}
                <div className="my-4 flex min-w-0 items-center gap-2 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-3 transition-colors focus-within:border-[#2563EB] md:w-[30%]">
                  <input
                    disabled={regBtn}
                    required
                    onChange={handleChange}
                    value={formData.transactionId}
                    name="transactionId"
                    type="text"
                    placeholder="Transaction Number"
                    className="w-full min-w-0 bg-transparent p-2 text-sm text-white outline-none placeholder:text-slate-400 md:text-base"
                  />

                  <Button
                    css="m-0 h-auto"
                    btnCss="p-0 md:text-[12px]"
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();

                      setShow(true);
                    }}
                  >
                    QR
                  </Button>
                </div>

                {/* PAYEE NAME / PAYMENT ACCOUNT HOLDER */}
                <div className="my-4 min-w-0 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-3 transition-colors focus-within:border-[#2563EB] md:w-[30%]">
                  <input
                    disabled={regBtn}
                    required
                    onChange={handleChange}
                    value={formData.payeeName}
                    name="payeeName"
                    type="text"
                    autoComplete="name"
                    placeholder="Payee Name (Account Holder)"
                    aria-label="Payee Name (Account Holder)"
                    className="w-full min-w-0 bg-transparent p-2 text-sm text-white outline-none placeholder:text-slate-400 md:text-base"
                  />
                  <p className="px-2 pb-1 text-xs font-normal text-slate-400">
                    Enter the account holder's name used to make the payment.
                  </p>
                </div>
              </>
            ) : null}

            {/* EVENT RULES */}

            <div className="my-4 w-full rounded-lg border border-[#1E40AF] bg-[#071329] p-3 text-blue-100 [&_*]:border-[#1E40AF]">
              <EventRules event={formData.event} />
            </div>

            {/* TERMS AND CONDITIONS */}

            <div className="my-4 min-w-0 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-4 md:w-[30%]">
              <div className="flex items-center justify-between gap-3 p-2">
                <label className="text-sm text-slate-200">
                  I agree to all rules and regulations for the event.
                </label>

                <input
                  disabled={regBtn}
                  required
                  checked={Boolean(formData.terms_and_conditions)}
                  onChange={handleChange}
                  name="terms_and_conditions"
                  type="checkbox"
                  className="h-5 w-5 shrink-0 cursor-pointer accent-[#2563EB]"
                />
              </div>
            </div>

            {/* SUBMIT BUTTON */}

            <div className="my-4 w-full text-center">
              <Button
                disabled={regBtn}
                type="submit"
                css={`
                  ${regBtn ? "opacity-25" : ""}
                `}
              >
                Submit »
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default RegistrationForm;