import React, { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";

export const App = () => {
  const [formData, setformData] = useState({
    fullname: "",
    email: "",
    mobile: "",
    dob: "",
    gender: "",
    username: "",
    password: "",
    confirmpassword: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setformData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const validation = () => {
    let newError = {};

    // fullname
    if (!formData.fullname) {
      newError.fullname = "Full name is required";
    } else if (formData.fullname.length < 3) {
      newError.fullname = "Name must be at least 3 letters";
    }

    // email
    const emailregex = /^\S+@\S+\.\S+$/;

    if (!formData.email) {
      newError.email = "Email is required";
    } else if (!emailregex.test(formData.email)) {
      newError.email = "Invalid email format";
    }

    // mobile
    const mobileregex = /^[0-9]{10}$/;

    if (!formData.mobile) {
      newError.mobile = "Mobile number is required";
    } else if (!mobileregex.test(formData.mobile)) {
      newError.mobile = "Enter valid 10-digit mobile";
    }

    // dob
    if (!formData.dob) {
      newError.dob = "Date of birth is required";
    }

    // gender
    if (!formData.gender) {
      newError.gender = "Gender is required";
    }

    // username
    if (!formData.username) {
      newError.username = "Username is required";
    }

    // password
    if (!formData.password) {
      newError.password = "Password is required";
    } else if (formData.password.length < 8) {
      newError.password = "Password must be at least 8 characters";
    }

    // confirm password
    if (!formData.confirmpassword) {
      newError.confirmpassword = "Confirm password is required";
    } else if (formData.password !== formData.confirmpassword) {
      newError.confirmpassword = "Passwords do not match";
    }

    // terms
    if (!formData.terms) {
      newError.terms = "Accept Terms & Conditions";
    }

    return newError;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errorvalidation = validation();

    if (Object.keys(errorvalidation).length > 0) {
      setErrors(errorvalidation);
      setSubmitted(false);
    } else {
      setErrors({});
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-sky-200 via-blue-300 to-blue-400 from  p-3">
      <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-md">
        {submitted ? (
          <div>
            <div className="text-center w-full mb-4">
              <h1 className="text-xl text-green-700 font-bold flex justify-center items-center gap-2">
                <FaCheckCircle />
                Account Created Successfully
              </h1>
              <p>Here are your details</p>
            </div>

            <div className="border border-gray-300 rounded p-2">
              <ul>
                <li className="border-b p-2 flex justify-between">
                  <span className="font-semibold">Fullname:</span>
                  <span>{formData.fullname}</span>
                </li>

                <li className="border-b p-2 flex justify-between">
                  <span className="font-semibold">Email:</span>
                  <span>{formData.email}</span>
                </li>

                <li className="border-b p-2 flex justify-between">
                  <span className="font-semibold">Mobile:</span>
                  <span>{formData.mobile}</span>
                </li>

                <li className="border-b p-2 flex justify-between">
                  <span className="font-semibold">DOB:</span>
                  <span>{formData.dob}</span>
                </li>

                <li className="border-b p-2 flex justify-between">
                  <span className="font-semibold">Gender:</span>
                  <span className="capitalize">{formData.gender}</span>
                </li>

                <li className="border-b p-2 flex justify-between">
                  <span className="font-semibold">Username:</span>
                  <span>{formData.username}</span>
                </li>

                <li className="border-b p-2 flex justify-between">
                  <span className="font-semibold">Password:</span>
                  <span>{"*".repeat(formData.password.length)}</span>
                </li>

                <li className="p-2 flex justify-between">
                  <span className="font-semibold">Confirm Password:</span>
                  <span>{"*".repeat(formData.confirmpassword.length)}</span>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <>
            {/* heading */}
            <div className="text-center mb-4">
              <h1 className="text-xl font-bold">Create Your Account</h1>
              <p>Please fill the fields</p>
            </div>

            {/* form */}
            <form onSubmit={handleSubmit}>
              {/* fullname */}
              <div className="mb-2">
                <label className="font-semibold">Fullname</label>
                <input
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full border rounded px-2 py-1"
                />
                {errors.fullname && (
                  <p className="text-red-500 text-sm">{errors.fullname}</p>
                )}
              </div>

              {/* email */}
              <div className="mb-2">
                <label className="font-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  className="w-full border rounded px-2 py-1"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email}</p>
                )}
              </div>

              {/* mobile */}
              <div className="mb-2">
                <label className="font-semibold">Mobile</label>
                <input
                  type="text"
                  name="mobile"
                  maxLength={10}
                  inputMode="numeric"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  className="w-full border rounded px-2 py-1"
                />
                {errors.mobile && (
                  <p className="text-red-500 text-sm">{errors.mobile}</p>
                )}
              </div>

              {/* dob */}
              <div className="mb-2">
                <label className="font-semibold">Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="w-full border rounded px-2 py-1"
                />
                {errors.dob && (
                  <p className="text-red-500 text-sm">{errors.dob}</p>
                )}
              </div>

              {/* gender */}
              <div className="mb-2">
                <label className="font-semibold">Gender</label>

                <div className="flex gap-4 mt-1">
                  <label>
                    <input
                      type="radio"
                      name="gender"
                      value="male"
                      checked={formData.gender === "male"}
                      onChange={handleChange}
                    />
                    {" "}Male
                  </label>

                  <label>
                    <input
                      type="radio"
                      name="gender"
                      value="female"
                      checked={formData.gender === "female"}
                      onChange={handleChange}
                    />
                    {" "}Female
                  </label>
                </div>

                {errors.gender && (
                  <p className="text-red-500 text-sm">{errors.gender}</p>
                )}
              </div>

              {/* username */}
              <div className="mb-2">
                <label className="font-semibold">Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter username"
                  className="w-full border rounded px-2 py-1"
                />
                {errors.username && (
                  <p className="text-red-500 text-sm">{errors.username}</p>
                )}
              </div>

              {/* password */}
              <div className="mb-2">
                <label className="font-semibold">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  className="w-full border rounded px-2 py-1"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm">{errors.password}</p>
                )}
              </div>

              {/* confirm password */}
              <div className="mb-2">
                <label className="font-semibold">Confirm Password</label>
                <input
                  type="password"
                  name="confirmpassword"
                  value={formData.confirmpassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  className="w-full border rounded px-2 py-1"
                />
                {errors.confirmpassword && (
                  <p className="text-red-500 text-sm">
                    {errors.confirmpassword}
                  </p>
                )}
              </div>

              {/* checkbox */}
              <div className="mb-2">
                <label className="flex gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleChange}
                  />
                  <span>
                    Accept the{" "}
                    <a href="#" className="text-blue-700 underline">
                      Terms & Conditions
                    </a>
                  </span>
                </label>

                {errors.terms && (
                  <p className="text-red-500 text-sm">{errors.terms}</p>
                )}
              </div>

              {/* button */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 cursor-pointer"
              >
                Create Account
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};