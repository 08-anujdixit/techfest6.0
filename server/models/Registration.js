import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema({
  regID: {
    type: String,
    default: "",
  },

  payeeName: {
    type: String,
    required: true,
    trim: true,
  },

  transactionId: {
    type: String,
    required: true,
    trim: true,
  },

  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },

  phone: {
    type: String,
    match: /^[0-9]{10}$/,
    default: "",
  },

  college: {
    type: String,
    trim: true,
    default: "",
  },

  studentID: {
    type: String,
    trim: true,
    default: "",
  },

  enrolledEvent: {
    type: String,
    default: "",
  },

  isTeam: {
    type: Boolean,
    default: false,
  },

  teamName: {
    type: String,
    trim: true,
    default: "",
  },

  teamSize: {
    type: Number,
    default: 1,
    min: 1,
    max: 5, // Gaming: 4 players + 1 substitute
  },

  members: {
    type: [String],
    default: [],
  },

  substitute: {
    type: String,
    trim: true,
    default: "",
  },

  fee: {
    type: Number,
    required: true,
    min: 0,
  },

  feeIsPaid: {
    type: Boolean,
    default: false,
  },

  terms_and_conditions: {
    type: String,
    default: "",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// One registration per email per event, even if two requests arrive together
registrationSchema.index({ email: 1, enrolledEvent: 1 }, { unique: true });

export default mongoose.model("Registration", registrationSchema);