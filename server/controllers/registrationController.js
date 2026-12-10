
import Registration from "../models/Registration.js";
import dotenv from "dotenv";

dotenv.config();

export const register = async (req, res) => {
  const { formData, teamName, member, substitute } = req.body;

  try {
    if (!formData) {
      return res.status(400).json({
        message: "Registration data is missing.",
        success: false,
      });
    }

    const email = formData.email?.trim().toLowerCase();
    const event = formData.event;
    const memberCount = Number(formData.membercount || 1);
    const transactionId = formData.transactionId?.trim();

    // Email validation
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        message: "Please enter a valid email address.",
        success: false,
      });
    }

    // Transaction ID is mandatory for ALL events
    if (!transactionId) {
      return res.status(400).json({
        message: "Transaction ID is required for registration.",
        success: false,
      });
    }

    // Event fee configuration
    const eventFees = {
      "Comic Strip Making": {
        fee: 75,
        perMember: false,
      },

      "Expo + Pitchdeck": {
        fee: 75,
        perMember: true,
      },

      Hackathon: {
        fee: 40,
        perMember: true,
      },

      Gaming: {
        fee: 300,
        perMember: false,
      },

      "Prompt Engineering": {
        fee: 50,
        perMember: true,
      },

      "3D Photography": {
        fee: 50,
        perMember: true,
      },
    };

    const selectedEvent = eventFees[event];

    if (!selectedEvent) {
      return res.status(400).json({
        message: "Invalid event selected.",
        success: false,
      });
    }

    // Validate Hackathon team size
    if (
      event === "Hackathon" &&
      ![2, 3, 4].includes(memberCount)
    ) {
      return res.status(400).json({
        message: "Hackathon requires a team of 2 to 4 members.",
        success: false,
      });
    }

    // Validate member count
    if (
      !Number.isInteger(memberCount) ||
      memberCount < 1
    ) {
      return res.status(400).json({
        message: "Invalid number of team members.",
        success: false,
      });
    }

    // Check duplicate registration
    const existingRegistration = await Registration.findOne({
      email,
      enrolledEvent: event,
    });

    if (existingRegistration) {
      return res.status(200).json({
        message: `${formData.name || "Participant"} with email ${email} is already registered for ${event}.`,
        success: false,
      });
    }

    // Calculate registration fee on the backend
    const amount = selectedEvent.perMember
      ? selectedEvent.fee * memberCount
      : selectedEvent.fee;

    // Generate registration ID
    const regID = `TF6-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // Create registration
    const newRegistration = new Registration({
      regID,
      transactionId,
      name: formData.name,
      email,
      phone: formData.phone,
      college: formData.college,
      studentID: formData.studentID,
      enrolledEvent: event,
      isTeam: memberCount > 1,
      teamName: teamName ?? "",
      teamSize: memberCount,
      members: Array.isArray(member) ? member : [],
      substitute: event === "Gaming" ? (substitute || "").trim() : "",
      fee: amount,
      feeIsPaid: false,
      terms_and_conditions: formData.terms_and_conditions ? "I accept" : "",
      createdAt: new Date(),
    });

    await newRegistration.save();

    return res.status(201).json({
      message:
        "Registration submitted successfully. Your details are under verification. You will be contacted via email within 1–2 business days.",

      registration: {
        regID: newRegistration.regID,
        name: newRegistration.name,
        email: newRegistration.email,
        phone: newRegistration.phone,
        event: newRegistration.enrolledEvent,
        fee: newRegistration.fee,
      },

      success: true,
    });

  } catch (err) {
    console.error("Registration Error:", err);

    return res.status(500).json({
      message: "Internal server error.",
      success: false,
    });
  }
};
