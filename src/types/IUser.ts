import { Schema, model, Document } from "mongoose";

// Interface for TypeScript type checking
interface IUser extends Document {
  name: string;
  email: string;
  age: number;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    age: { type: Number, required: true },
  },
  { collection: "Blog" },
);

export const User = model<IUser>("User", userSchema);
