import React, { useState } from "react";

const validationSchema = {
  userName: {
    required: {
      value: true,
      message: "UserName is required",
    },
  },
  email: {
    required: {
      value: true,
      message: "Email is required",
    },
    pattern: {
      value: /^[^\$@]+@[^\$@]+\.[^\$@]+$/,
      message: "Please Enter valid Email address",
    },
  },
  password: {
    required: {
      value: true,
      message: "Password is required",
    },
    minLength: {
      value: 6,
      message: "Enter at least 6 character",
    },
    confirmPassword: {
      required: {
        value: true,
        message: "Confirm Password is required",
      },
      match: {
        value: "password",
        message: "Passwords do not match",
      },
    },
  },
};

function Register() {
  const [formData, SetFormData] = useState({
    userName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    SetFormData({ ...formData, [name]: value });

    const error = validateField(name, value);

    // Validate single field here and update formErrors
    setErrors({ ...errors, [name]: error });
  };

  const validateField = (name, value) => {
    const rules = validationSchema[name];
    if (!rules) return "";

    // Required validation
    if (rules.required?.value && !value.trim()) {
      return rules.required.message;
    }
    if (rules.minLength?.value && value.length < rules.minLength.value) {
      return rules.minLength.message;
    }
    if (rules.pattern?.value && !rules.pattern.value.test(value)) {
      return rules.pattern.message;
    }
    if (rules.match?.value && value !== formData[rules.match.value]) {
      return rules.match.message;
    }
    return "";
  };

  const validateForm = (e) => {
    const newErrors = {};

    Object.keys(validationSchema).forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
      }
    });
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  // form submit
  const handleForm = (e) => {
    e.preventDefault();

    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Clear errors
    setErrors({});

    SetFormData({ userName: "", email: "", password: "", confirmPassword: "" });

    //log formData
    console.log(formData);
  };
  return (
      <main>
        <div className="w-50 border border-2 border-dark p-5 m-auto rounded mt-5">
          <h2 className="text-center">Register</h2>
          <form action="" onSubmit={handleForm}>
            <div className="mb-3">
              <label htmlFor="userName" className="mb-2">
                UserName:
              </label>
              <input
                type="text"
                className={`form-control ${errors.userName ? "is-invalid" : ""}`}
                name="userName"
                id="userName"
                value={formData.userName}
                onChange={handleChange}
                placeholder="Enter Your userName"
              />
              {errors.userName && (
                <p className="invalid-feedback">{errors.userName}</p>
              )}
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="mb-2">
                Email:
              </label>
              <input
                type="text"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Your Email"
              />
              {errors.email && (
                <p className="invalid-feedback">{errors.email}</p>
              )}
            </div>
            <div>
              <label htmlFor="password" className="mb-2">
                Password:
              </label>
              <input
                type="password"
                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                name="password"
                id="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter Your Password"
              />
              {errors.password && (
                <p className="invalid-feedback">{errors.password}</p>
              )}
            </div>
            <div className="mt-3">
              <label htmlFor="confirmPassword" className="mb-2">
                Confirm Password:
              </label>
              <input
                type="password"
                className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
                name="confirmPassword"
                id="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Your Password"
              />
              {errors.confirmPassword && (
                <p className="invalid-feedback">{errors.confirmPassword}</p>
              )}
            </div>
            <div className="text-center mt-4">
              <button type="submit" className="btn btn-primary px-5">
                Register
              </button>
            </div>
          </form>
        </div>
      </main>
  );
}

export default Register;
