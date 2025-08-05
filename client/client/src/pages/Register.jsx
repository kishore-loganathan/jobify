import React from "react";
import { Link, Form, redirect, useNavigation } from "react-router-dom";
import Wrapper from "../assets/wrappers/RegisterAndLoginPage";
import { Logo } from "../components";
import Formrow from "../components/FormRow.jsx";
import customFetch from "../utils/customFetch.js";
import { toast } from "react-toastify";
export const action = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  try {
    await customFetch.post("/auth/register", data);
    toast.success("Registration successful");
    return redirect("/login");
  } catch (error) {
    toast.error(error?.response?.data?.msg);
    return error;
  }
};
const Register = () => {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  return (
    <Wrapper>
      <div>
        <Form method="post" className="form">
          <Logo />
          <h4>Register</h4>
          <div className="form-row">
            <Formrow type="text" name="name"></Formrow>
            <br />
            <Formrow type="text" name="lastName" ></Formrow>
            <br />
            <Formrow
              type="email"
              name="email"
            ></Formrow>
            <br />
            <Formrow
              type="text"
              name="location"
            ></Formrow>
            <br />
            <Formrow
              type="password"
              name="password"
            ></Formrow>
            <br />
          </div>
          <button
            type="submit"
            className="btn btn-block"
            disabled={isSubmitting}
          >
            {isSubmitting ? "submitting..." : "submit"}
          </button>
          <p>
            Already an member?
            <Link to="/login" className="member-btn">
              {" "}
              click here{" "}
            </Link>
          </p>
        </Form>
      </div>
    </Wrapper>
  );
};

export default Register;
