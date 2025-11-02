import { Schema, model } from "mongoose";
import jsonwebtoken from 'jsonwebtoken';
const { sign } = jsonwebtoken;
import passwordComplexity from "joi-password-complexity";
import Joi from "joi";
const { object, string } = Joi;


const userSchema 

= new Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    verified: { type: Boolean, default: false },
    verificationLinkSent: { type: Boolean, default: false },
    avatarLink: { type: String },
  },
  { timestamps: true }
);

userSchema.methods.generateAuthToken = function () {
  const token = sign(
    {
      _id: this._id,
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
    },
    process.env.JWTPRIVATEKEY,
    { expiresIn: "7d" }
  );
  return token;
};

const User = model("user", userSchema);
 const validateRegister = (data) => {
  const schema = object({
    firstName: string().required().label("First Name"),
    lastName: string().required().label("Last Name"),
    email: string().email().required().label("Email"),
    password: passwordComplexity().required().label("Password"),
  });
  return schema.validate(data);
};

const validateLogin = (data) => {
  const schema = object({
    email: string().email().required().label("Email"),
    password: passwordComplexity().required().label("Password"),
  });
  return schema.validate(data);
};

export default User;
export { validateRegister, validateLogin };