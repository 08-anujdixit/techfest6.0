
import React, { useMemo, useState } from "react";
import "../../Custom.css";
import Button from "../../components/Button";
import Loader from "../../components/Loader";
import EventRules from "../../components/EventRules";
import TF_Logo from "../../assets/images/TF_Logo.jpeg";
import { register } from "../../services/registrationService.js";

// QR CODES FOR TRANSACTION
import rs50 from "../../assets/qrImages/Rs50qr.jpg";
import rs100 from "../../assets/qrImages/Rs100qr.jpg";
import rs200 from "../../assets/qrImages/Rs200qr.jpg";
import rs300 from "../../assets/qrImages/Rs300qr.jpg";
import rs450 from "../../assets/qrImages/Rs450qr.jpg";
import rs600 from "../../assets/qrImages/Rs600qr.jpg";

// EVENT CONFIGURATION
const EVENTS = [
  {
    name: "Choose Event to Enroll",
    status: true,
    fee: 0,
    qr: null,
    teamBased: false,
    minMembers: 1,
    maxMembers: 1,
  },
  {
    name: "Hackathon",
    status: true,
    fee: 150,
    qr: null,
    teamBased: true,
    minMembers: 2,
    maxMembers: 4,
    feePerMember: true,
  },
  {
    name: "Expo + Pitchdeck",
    status: true,
    fee: 75,
    qr: rs200,
    teamBased: true,
    minMembers: 2,
    maxMembers: 4,
  },
  {
    name: "Prompt Engineering",
    status: true,
    fee: 75,
    qr: rs100,
    teamBased: false,
    optionalTeam: true,
    minMembers: 1,
    maxMembers: 2,
  },
  {
    name: "3d Photography",
    status: true,
    fee: 75,
    qr: rs50,
    teamBased: false,
    optionalTeam: true,
    minMembers: 1,
    maxMembers: 2,
  },
  {
    name: "Comic Strip Making",
    status: true,
    fee: 75,
    qr: rs50,
    teamBased: false,
    minMembers: 1,
    maxMembers: 1,
  },
  {
    name: "Gaming",
    status: true,
    fee: 100,
    qr: rs100,
    teamBased: true,
    minMembers: 1,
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
  event: "",
  raftDebateRole: "",
  membercount: "",
  terms_and_conditions: false,
};

const getQR = (selectedEvent, membercount) => {
  if (!selectedEvent) return TF_Logo;

  // Hackathon retains existing ₹150-per-member QR slabs.
  if (selectedEvent.name === "Hackathon") {
    switch (Number(membercount)) {
      case 2:
        return rs300;
      case 3:
        return rs450;
      case 4:
        return rs600;
      default:
        return TF_Logo;
    }
  }

  return selectedEvent.qr || TF_Logo;
};

const RegistrationForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [fee, setFee] = useState(0);
  const [regBtn, setRegBtn] = useState(false);
  const [loader, setLoader] = useState(false);
  const [show, setShow] = useState(false);
  const [member, setMember] = useState([]);
  const [teamName, setTeamName] = useState("");

  const [response, setResponse] = useState({
    message: "Please Wait for a moment!",
    success: false,
  });

  const selectedEvent = useMemo(
    () => EVENTS.find((event) => event.name === formData.event),
    [formData.event],
  );

  const isTeamEvent = Boolean(selectedEvent?.teamBased);

  const isOptionalTeamEvent = Boolean(selectedEvent?.optionalTeam);

  const memberCount = Number(formData.membercount || 0);

  // Team details are required for normal team events.
  // Optional team events require them only when member count is 2.
  const requiresTeamDetails =
    isTeamEvent || (isOptionalTeamEvent && memberCount === 2);

  const qrCode = getQR(selectedEvent, memberCount);

  // FEE CALCULATION
  React.useEffect(() => {
    if (!selectedEvent) {
      setFee(0);
      return;
    }

    if (selectedEvent.feePerMember) {
      setFee(selectedEvent.fee * memberCount);
    } else {
      setFee(selectedEvent.fee);
    }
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
        membercount: "",
        raftDebateRole: "",
      }));

      setTeamName("");
      setMember([]);
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value.trim(),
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
        `You selected a team size of ${memberCount}. Please enter all ${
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
    return !/^[A-Za-z][A-Za-z0-9._%+-]*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
      email.trim(),
    );
  }

  // HANDLE REGISTRATION
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedEvent || selectedEvent.name === "Choose Event to Enroll") {
      showMessage("Please select an event to proceed.");
      return;
    }

    // TEAM VALIDATION
    if (requiresTeamDetails) {
      if (!teamName.trim()) {
        showMessage("Please enter your team name.");
        return;
      }

      if (
        !Number.isInteger(memberCount) ||
        memberCount < selectedEvent.minMembers ||
        memberCount > selectedEvent.maxMembers
      ) {
        showMessage(
          `For ${selectedEvent.name}, team size must be between ${selectedEvent.minMembers} and ${selectedEvent.maxMembers} member(s).`,
        );
        return;
      }

      if (member.length !== memberCount - 1) {
        showMessage(
          `You selected a team size of ${memberCount}, but have added ${
            member.length + 1
          } member(s). Please add all remaining team members.`,
        );
        return;
      }
    } else if (
      !isOptionalTeamEvent &&
      (teamName.trim() || formData.membercount || member.length)
    ) {
      showMessage(
        "Team details are applicable only for team-based events. Please remove the team information.",
      );

      setFormData((prev) => ({
        ...prev,
        membercount: "",
      }));

      setTeamName("");
      setMember([]);
      return;
    }

    // EMAIL VALIDATION
    if (validateEmail(formData.email)) {
      showMessage(
        "Please enter a valid email address (for example, abc@pqr.xyz).",
      );
      return;
    }

    // PHONE VALIDATION
    if (!/^\d{10}$/.test(formData.phone.trim())) {
      showMessage("Please enter a valid 10 digit phone number.");
      return;
    }

    // TERMS VALIDATION
    if (!formData.terms_and_conditions) {
      showMessage("Please accept the event rules and regulations to proceed.");
      return;
    }

    // REGISTRATION DATA
    const registrationData = {
      formData: {
        ...formData,

        membercount: isTeamEvent
          ? memberCount
          : isOptionalTeamEvent
            ? memberCount === 2
              ? 2
              : 1
            : null,
      },

      teamName: requiresTeamDetails ? teamName.trim() : "",

      member: requiresTeamDetails ? member : [],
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
      <container className="w-auto h-auto flex justify-center my-10">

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
              isTeamEvent &&
              (memberCount < selectedEvent.minMembers ||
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
            {isTeamEvent || isOptionalTeamEvent ? (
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

                {/* MEMBER COUNT */}
                <div className="my-4 min-w-0 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-3 transition-colors focus-within:border-[#2563EB] md:w-[30%]">
                  <input
                    disabled={regBtn}
                    required
                    value={formData.membercount}
                    onChange={(e) => {
                      const rawValue = e.target.value;
                      const value =
                        rawValue === "" ? "" : Number(rawValue);

                      if (
                        rawValue !== "" &&
                        (!Number.isInteger(value) ||
                          value < selectedEvent.minMembers ||
                          value > selectedEvent.maxMembers)
                      ) {
                        setFormData((prev) => ({
                          ...prev,
                          membercount: rawValue,
                        }));

                        setMember([]);

                        if (isOptionalTeamEvent && value !== 2) {
                          setTeamName("");
                        }

                        return;
                      }

                      setFormData((prev) => ({
                        ...prev,
                        membercount: value,
                      }));

                      setMember([]);

                      if (isOptionalTeamEvent && value !== 2) {
                        setTeamName("");
                      }
                    }}
                    name="membercount"
                    type="number"
                    min={selectedEvent.minMembers}
                    max={selectedEvent.maxMembers}
                    step="1"
                    placeholder={`Number of Members (${selectedEvent.minMembers}-${selectedEvent.maxMembers})`}
                    className="w-full min-w-0 bg-transparent p-2 text-sm text-white outline-none placeholder:text-slate-400 md:text-base"
                  />
                </div>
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

                <Button
                  type="button"
                  onClick={handleMember}
                >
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

            {/* TRANSACTION NUMBER AND QR BUTTON */}
            <div className="my-4 flex min-w-0 items-center gap-2 rounded-lg border border-[#1E40AF] bg-[#080F25] px-3 py-3 transition-colors focus-within:border-[#2563EB] md:w-[30%]">
              <input
                disabled={regBtn}
                required
                onChange={handleChange}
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
      </container>
    </>
  );
};

export default RegistrationForm;


// <container className='w-auto h-auto flex justify-center my-10'>

//   {/*MESSAGE RESPONSE BOX*/}
//   {
//     regBtn && (response?.success || response?.success==false) ?
//       <div
//       id='response-message'
//       className="fixed h-full w-full z-[1500] top-0 flex justify-center items-center bg-transparent-blur font-bold">
//         <div className="bg-grad h-[50%] w-80 md:w-[60%] p-[1px] rounded-lg text-center">
//           <div className="bg-[#001] h-full w-full rounded-lg">
//             <div className="h-full flex justify-center items-center">
//               <p className="text-white text-xl text-center text-justify p-10">
//                 {loader?<Loader/>:null}
//                 {response?.message}
//                 {
//                   response.success?(
//                   <>
//                     <br/>
//                     <div className='mt-5 text-center'>
//                     <p className="text-white text-xl text-center font-bold inline">Thank you for registering! </p>&#128522;</div>
//                   </>
//                   ):null
//                 }
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>:null
//   }

//   {/*QR CODE FOR TRANSACTION*/}
//   {
//     <div
//     id="qrcode"
//     className={`w-full h-full p-[2rem] rounded-xl fixed top-0 z-[1000] flex justify-center items-center ${show?'bg-transparent-blur':'hidden'}`}
//     >
//       <div
//       className="bg-transparent-blur border-[1px] border-gray-400 p-[1rem] w-auto md:w-[50%] text-white reverseFade"
//       >
//         <button
//           className='w-full text-end text-2xl text-white mb-4'
//           onClick={()=>{
//             setShow((p)=>!p);
//           }}
//         >X</button>
//         {formData.event?
//           ((formData.event === 'CODE-A-THON' && ! formData.membercount)?(<p className='p-2 fon t-bold'>Please enter number of members in the team to view the QR and the registration fee.</p>):(<>
//             <div className="text-white font-bold flex justify-between w-auto">
//               <p>
//                 Registration fee
//               </p>
//               <p>
//                INR {fee}
//               </p>
//             </div>
//             <hr className='w-auto'/>
//             <div className="text-white rounded-xl w-full h-auto md:flex md:justify-center">
//               <img src={returnQR(formData, events)} className="my-4 w-[100%] h-[100%] md:h-[50%] md:w-[50%] ">
//               </img>
//             </div>
//           </>
//           )):(<p className='p-2 font-bold'>Please select an event to view the QR and the registration fee.</p>)
//         }
//       </div>
//     </div>
//   }

//   <div className={`bg-grad w-[90%] flex justify-center p-[0.8px] rounded-lg
//   ${regBtn?'opacity-50':''} `}>
//     <form
//     id='regForm'
//     onSubmit={(e)=>{
//       e.preventDefault();
//       setRegBtn((p)=>!p);
//       setLoader((p)=>!p);
//       handleSubmit({formData, teamName, member,},e);
//     }}
//     className='bg-[#000011] w-full h-full rounded-lg p-5 md:flex md:flex-wrap md:justify-around md:items-start font-bold'>

//       <div className='my-5 px-3 py-4 bg-transparent-blur border-[1px] border-gray-400 md:w-[30%]
//       '>

//         <select
//         disabled={regBtn}
//         required
//         className="w-full bg-transparent-blur text-gray-50 p-2 "
//         name='event'
//         onChange={handleChange}
//         >
//           {
//             events.map((event, index) =>(
//               <option
//               disabled={!event.status}
//               selected={!event.status && index===0}
//               >
//                 {event.name}
//               </option>
//             ))
//           }
//         </select>
//       </div>

//       { formData.event==='Last Protocol'?
//         (
//           <div className='my-5 px-3 py-4 bg-transparent-blur border-[1px] border-gray-400 md:w-[30%]
//       '>
//         <select
//         disabled={regBtn}
//         required
//         className="w-full bg-transparent-blur text-gray-50 p-2 "
//         name='raftDebateRole'
//         onChange={handleChange}
//         >
//           {
//             techRoles.map((tr, i) =>(
//               <option
//               disabled={!tr.status}
//               selected={!tr.status && i===0}
//               >
//                 {tr.role}
//               </option>
//             ))
//           }
//         </select>
//       </div>):null
//       }

//       {
//         (formData.event === 'CODE-A-THON' || formData.event === 'Expo Renaissance' || formData.event ==='IT Quiz') ? (
//           <>
//           <div className='my-5 px-3 py-4 bg-transparent-blur border-[1px] border-gray-400 md:w-[30%]
//         '>
//           <input
//           disabled={regBtn}
//           required
//           onChange={(e)=>{
//             setTeamName(e.target.value)
//           }}
//           name='teamName'
//           type='text'
//           placeholder="Team Name"
//           className="w-full bg-transparent-blur text-gray-50 p-2"
//           />
//         </div>

//         <div className='my-5 px-3 py-4 bg-transparent-blur border-[1px] border-gray-400 md:w-[30%]
//             '>
//               <input
//               disabled={regBtn}
//               required
//               onChange={(e)=>{

//                 if( (e.target.value>4 || e.target.value<1) || (e.target.value<2 && formData.event==="CODE-A-THON")){
//                   e.target.value=null;
//                 }

//                 if(formData.event==='IT Quiz'){
//                   e.target.value=2;
//                 }
//                 handleChange(e);
//               }}
//               name='membercount'
//               type='number'
//               placeholder={
//                 `Number of Members (${formData.event!='IT Quiz'?((formData.event=="CODE-A-THON")?"2-4":"1-4"):'only 2'})`
//               }
//               className="w-full bg-transparent-blur text-gray-50 p-2"
//               />
//             </div>
//           </>
//         ) : null
//       }

//       <div className='my-5 px-3 py-4 bg-transparent-blur border-[1px] border-gray-400 md:w-[30%]
//       '>
//         <input
//         disabled={regBtn}
//         required
//         onChange={handleChange}
//         name='name'
//         type='text'
//         placeholder="Participant's Name"
//         className="w-full bg-transparent-blur text-gray-50 p-2"
//         />
//       </div>

//       <div className='my-5 px-3 py-4 bg-transparent-blur border-[1px] border-gray-400 md:w-[30%]
//       '>
//         <input
//         disabled={regBtn}
//         required
//         maxLength={10}
//         pattern ="[0-9]{10}"
//         inputMode = 'numeric'
//         onChange={handleChange}
//         name='phone'
//         type='tel'
//         placeholder='Contact Number'
//         value={formData.phone}
//         className="w-full bg-transparent-blur text-gray-50 p-2"/>
//       </div>

//       <div className='my-5 px-3 py-4 bg-transparent-blur border-[1px] border-gray-400 flex gap-2 items-center md:w-[30%]
//       '>
//         <input
//         disabled={regBtn}
//         required
//         onChange={handleChange}
//         name='email'
//         type='text'
//         placeholder='Email'
//         value={formData.email}
//         className="w-full bg-transparent-blur text-gray-50 p-2"/>
//       </div>

//       {
//         ((formData.event === 'CODE-A-THON' || formData.event === 'Expo Renaissance' || formData.event ==='IT Quiz' ) && formData.membercount > 1 )?(<div
//         className="my-5 px-3 py-4 bg-transparent-blur border-[1px] border-gray-400 md:w-[100%] md:mx-6"
//         >
//           <label className='text-grad text-xl md:text-2xl block'>
//             Enter other member's details
//           </label>
//           { /*———— TEAM MEMBERS ————*/
//             Array.from(
//             {length: formData.membercount - 1 }).map((_, i) => (
//                 <input
//                   disabled={regBtn}
//                   required
//                   key={i}
//                   id={`member${i}`}
//                   name={`member${i}`}
//                   type="text"
//                   placeholder={`Member ${i + 2} Name`}
//                   className="w-full bg-transparent-blur text-gray-50 p-2 my-2"
//                 />
//                 ))
//           }
//         <Button
//         css='mt-2 w-auto'
//         type='button'
//         onClick={(e)=>{
//           handleMember(e)}
//         }
//         >Add Members</Button>
//          </div>) : null
//       }

//       <div className='my-5 px-3 py-4 bg-transparent-blur border-[1px] border-gray-400 flex gap-2 items-center md:w-[30%]
//       '>
//         <input
//         disabled={regBtn}
//         required
//         onChange={handleChange}
//         name='studentID'
//         type='text'
//         placeholder='Student ID/Roll No.'
//         value={formData.studentID}
//         className="w-full bg-transparent-blur text-gray-50 p-2"/>
//       </div>

//       <div className='my-5 px-3 py-4 bg-transparent-blur border-[1px] border-gray-400 md:w-[30%]
//       '>
//         <input
//         disabled={regBtn}
//         required
//         onChange={handleChange}
//         name='college'
//         type='text'
//         placeholder='College/School'
//         rows="4"
//         className="w-full bg-transparent-blur text-gray-50 p-2"/>
//       </div>

//       <div className='my-5 p-3 bg-transparent-blur border-[1px] border-gray-400 md:w-[30%] flex gap-4 justify-center items-center
//       '>
//         <input
//         disabled={regBtn}
//         required
//         onChange={handleChange}
//         name='transactionId'
//         type='text'
//         placeholder='Transaction Number'
//         rows="4"
//         className="w-full bg-transparent-blur text-gray-50 p-2"/>

//         <Button
//         css='m-0 h-auto'
//         btnCss='p-0 md:text-[12px]'
//         type='button'
//         onClick={(e)=>{
//           e.preventDefault();
//           !show?setShow((prev)=>!prev):null;
//         }}
//         >QR</Button>
//       </div>

//       <EventRules event={formData.event} />

//       <div className='my-5 px-3 py-4 bg-transparent-blur border-[1px] border-gray-400 md:w-[30%] text-center
//       '>
//         <div className="bg-transparent-blur flex justify-between items-center gap-2 p-2">
//           <label
//           className="w-auto text-gray-50 text-sm">
//           I agree to all rules and regulations for the event.
//           </label>
//           <input
//           disabled={regBtn}
//           required
//           onChange={handleChange}
//           name='terms_and_conditions'
//           type='checkbox'
//           className='w-auto h-[20px] accent-[#FF1F6A]'
//           />
//         </div>
//       </div>

//       <div className="w-full text-center">
//         <Button
//         disabled={regBtn}
//         type='submit'
//         css={`${regBtn?'opacity-25':''}`}
//         >
//           Submit  »
//         </Button>
//       </div>
//     </form>
//   </div>
// </container>
