import Registration from "../models/Registration.js";
import dotenv from "dotenv";

dotenv.config();

// Keep fees and team sizes in sync with EVENTS in RegistrationForm
const EVENTS = {
  Hackathon: { fee: 160, perMember: false, min: 2, max: 4 },
  "Expo + Pitchdeck": { fee: 75, perMember: true, min: 1, max: 4 },
  "Prompt Engineering": { fee: 75, perMember: true, min: 1, max: 2 },
  "3D Photography": { fee: 75, perMember: true, min: 1, max: 2 },
  "Comic Strip Making": { fee: 100, perMember: false, min: 1, max: 1 },
  Gaming: { fee: 300, perMember: false, min: 4, max: 4 },
};

const clean = (value) => (typeof value === "string" ? value.trim() : "");

const fail = (res, message, status = 400) =>
  res.status(status).json({ message, success: false });

export const register = async (req, res) => {
  const { formData, teamName, member, substitute } = req.body || {};

  if (!formData) {
    return fail(res, "Registration data is missing.");
  }

  const name = clean(formData.name);
  const email = clean(formData.email).toLowerCase();
  const phone = clean(formData.phone);
  const college = clean(formData.college);
  const studentID = clean(formData.studentID);
  const transactionId = clean(formData.transactionId).replace(/\s+/g, "");
  const payeeName = clean(formData.payeeName);
  const event = clean(formData.event);
  const memberCount = Number(formData.membercount || 1);

  const alreadyRegistered = () =>
    fail(
      res,
      `${name || "Participant"} with email ${email} is already registered for ${event}.`,
      200,
    );

  try {
    if (!Object.hasOwn(EVENTS, event)) {
      return fail(res, "Invalid event selected.");
    }

    const { fee, perMember, min, max } = EVENTS[event];

    if (!Number.isInteger(memberCount) || memberCount < min || memberCount > max) {
      const size = min === max ? `${min}` : `${min} to ${max}`;
      return fail(res, `${event} requires ${size} member(s).`);
    }

    if (!name) return fail(res, "Participant name is required.");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return fail(res, "Please enter a valid email address.");
    }

    if (!/^\d{10}$/.test(phone)) {
      return fail(res, "Please enter a valid 10 digit phone number.");
    }

    if (!college) return fail(res, "College/School is required.");
    if (!studentID) return fail(res, "Student ID/Roll No. is required.");

    if (!transactionId) {
      return fail(res, "Transaction ID is required for registration.");
    }

    if (!payeeName) {
      return fail(res, "Payee name (account holder) is required.");
    }

    if (!formData.terms_and_conditions) {
      return fail(res, "Please accept the event rules and regulations.");
    }

    const isTeam = memberCount > 1;
    const members =
      isTeam && Array.isArray(member) ? member.map(clean).filter(Boolean) : [];

    if (isTeam && !clean(teamName)) {
      return fail(res, "Please enter your team name.");
    }

    if (members.length !== memberCount - 1) {
      return fail(res, "Please add the names of all team members.");
    }

    if (await Registration.findOne({ email, enrolledEvent: event })) {
      return alreadyRegistered();
    }

    // One payment = one registration (ignores upper/lower case)
    const usedTransaction = await Registration.findOne({ transactionId }).collation({
      locale: "en",
      strength: 2,
    });

    if (usedTransaction) {
      return fail(
        res,
        "This transaction ID has already been used. Please check it or contact the organisers.",
        200,
      );
    }

    const substituteName = event === "Gaming" ? clean(substitute) : "";

    const registration = await Registration.create({
      regID: `TF6-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      transactionId,
      payeeName,
      name,
      email,
      phone,
      college,
      studentID,
      enrolledEvent: event,
      isTeam,
      teamName: isTeam ? clean(teamName) : "",
      teamSize: memberCount + (substituteName ? 1 : 0), // 5 with a substitute
      members,
      substitute: substituteName,
      fee: perMember ? fee * memberCount : fee, // calculated on the server
      feeIsPaid: false,
      terms_and_conditions: "I accept",
    });

    return res.status(201).json({
      message:
        "Registration submitted successfully. Your details are under verification. You will be contacted within 1–2 business days.",
      registration: {
        regID: registration.regID,
        name: registration.name,
        email: registration.email,
        phone: registration.phone,
        event: registration.enrolledEvent,
        fee: registration.fee,
      },
      success: true,
    });
  } catch (err) {
    // Unique index hit: the same registration was submitted twice at once
    if (err.code === 11000) return alreadyRegistered();

    if (err.name === "ValidationError") {
      return fail(res, "Some registration details are invalid. Please check and try again.");
    }

    console.error("Registration Error:", err);
    return fail(res, "Internal server error.", 500);
  }
};