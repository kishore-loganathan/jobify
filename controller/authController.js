import { StatusCodes } from "http-status-codes";
import User from "../models/userModel.js";
import { application } from "express";
import { createJWT } from "../utilss/tokenUtils.js";
import { hashPassword } from "../utilss/passwordUtils.js";
import { comparePassword } from "../utilss/passwordUtils.js";
export const register = async (req, res) => {
  const firstlogin = (await User.countDocuments({})) === 0;
  req.body.role = firstlogin ? "admin" : "user";
  const hashedPassword = await hashPassword(req.body.password);
  req.body.password = hashedPassword;
  const user = await User.create(req.body);
  res.status(StatusCodes.CREATED).json({ msg: "user created" });
};
export const login = async (req, res) => {
  res.clearCookie("token");
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: "invalid credentials" });
  }
  const isMatch = await comparePassword(req.body.password, user.password);
  if (!isMatch) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: "invalid credentials" });
  }
  const token = createJWT({ userId: user._id, role: user.role });
  const oneDay = 1000 * 60 * 60 * 24;
  res.clearCookie("token");
  res.cookie("token", token, {
    httpOnly: true,
    expires: new Date(Date.now() + oneDay),
    // secure: process.env.NODE_ENV === "production",
    secure: false,
    sameSite: "strict",
  });
  console.log(token);
  res.status(StatusCodes.CREATED).json({ msg: "user logged in" });
};
export const logout = (req, res) => {
  res.cookie("token", "logout", {
    httpOnly: true,
    expires: new Date(Date.now()),
  });
  res.status(StatusCodes.OK).json({ msg: "user logged out!" });
};
