/* Mongoose model for congress registrations. */
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IRegistration extends Document {
  id: string;           // RSM27-XXXX — human-readable ID
  title: string;
  first: string;
  last: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  type: "mu" | "intl";
  category: string;
  days: ("fri" | "sat" | "sun")[];
  amount: number;
  usd?: number;
  workplace: string;
  mcr: string;
  dietary: string;
  hotel: boolean;
  registeredAt: string;
  paidAt: string;
  txn: string;
  status: "paid" | "pending" | "failed" | "refunded" | "cancelled";
  passwordHash: string; // HMAC-derived password stored for verification
  attendance: Partial<Record<"fri" | "sat" | "sun", string>>;
  notes: string;
  twofa?: boolean;
  otp?: string;
  otpExpiresAt?: Date;
}

const RegSchema = new Schema<IRegistration>(
  {
    id:           { type: String, required: true, unique: true, index: true },
    title:        { type: String, default: "" },
    first:        { type: String, required: true },
    last:         { type: String, required: true },
    email:        { type: String, required: true, lowercase: true, index: true },
    phone:        { type: String, default: "" },
    country:      { type: String, default: "" },
    city:         { type: String, default: "" },
    type:         { type: String, enum: ["mu", "intl"], required: true },
    category:     { type: String, required: true },
    days:         [{ type: String, enum: ["fri", "sat", "sun"] }],
    amount:       { type: Number, required: true },
    usd:          { type: Number },
    workplace:    { type: String, default: "" },
    mcr:          { type: String, default: "" },
    dietary:      { type: String, default: "None" },
    hotel:        { type: Boolean, default: false },
    registeredAt: { type: String, required: true },
    paidAt:       { type: String, required: true },
    txn:          { type: String, default: "" },
    status:       { type: String, enum: ["paid", "pending", "failed", "refunded", "cancelled"], default: "paid" },
    passwordHash: { type: String, required: true },
    attendance:   { type: Schema.Types.Mixed, default: {} },
    notes:        { type: String, default: "" },
    twofa:        { type: Boolean, default: false },
    otp:          { type: String },
    otpExpiresAt: { type: Date },
  },
  { timestamps: true }
);

export const Registration: Model<IRegistration> =
  mongoose.models["Registration"] as Model<IRegistration> ||
  mongoose.model<IRegistration>("Registration", RegSchema);

/* ── Admin User Model ─────────────────────────────────────────── */
export interface IAdminUser extends Document {
  email: string;
  password: string;
  name: string;
  title: string;
  role: "admin";
  otp?: string;
  otpExpiresAt?: Date;
}

const AdminUserSchema = new Schema<IAdminUser>(
  {
    email:        { type: String, required: true, unique: true, lowercase: true, index: true },
    password:     { type: String, required: true },
    name:         { type: String, default: "Secretariat" },
    title:        { type: String, default: "Super admin" },
    role:         { type: String, default: "admin" },
    otp:          { type: String },
    otpExpiresAt: { type: Date },
  },
  { timestamps: true }
);

export const AdminUser: Model<IAdminUser> =
  mongoose.models["AdminUser"] as Model<IAdminUser> ||
  mongoose.model<IAdminUser>("AdminUser", AdminUserSchema);

