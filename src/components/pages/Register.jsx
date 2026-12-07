import { useState } from "react";
import AuthLayout from "../../components/Auth/AuthLayout";
import AuthInput from "../../components/Auth/AuthInput";
import AuthButton from "../../components/Auth/AuthButton";
import AuthDivider from "../../components/Auth/AuthDivider";
import GoogleButton from "../../components/Auth/GoogleButton";

export default function Register({ onSwitch }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("https://dummyjson.com/users/add", {
        method: "POST",
        headers: {"Content-Type": 'application/json'},
        body: JSON.stringify(formData)
      })

    const data = await response.json()
    console.log(data)
    
    } catch (error) {
      console.log(error)
    }
    
  };

  return (
    <AuthLayout
      title="Create account"
      subtitle="Enter your details to get started."
      footer={
        <>
          Already have an account?{" "}
          <button
            onClick={onSwitch}
            className="ml-1 font-semibold text-purple-900 transition hover:text-purple-700"
          >
            Sign in
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-3">
          <AuthInput
            name="firstName"
            placeholder="First name"
            value={formData.firstName}
            onChange={handleChange}
          />

          <AuthInput
            name="lastName"
            placeholder="Last name"
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>

        <AuthInput
          type="email"
          name="email"
          placeholder="Email address"
          value={formData.email}
          onChange={handleChange}
        />

        <AuthInput
          type="password"
          name="password"
          placeholder="Create password"
          value={formData.password}
          onChange={handleChange}
        />

        <div className="pt-1">
          <AuthButton>Create account</AuthButton>
        </div>

        <AuthDivider />

        <GoogleButton />

      </form>
    </AuthLayout>
  );
}
