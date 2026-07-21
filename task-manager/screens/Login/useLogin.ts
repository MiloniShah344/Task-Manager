import { useState } from "react";

export function useLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleLogin = () => {
    if (!email.trim()) {
      setEmailError("Email is required");
      return;
    }

    if (!password.trim()) {
      setPasswordError("Password is required");
      return;
    }

    setEmailError("");
    setPasswordError("");
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    setEmail(text.toLowerCase());

    if (emailError) {
        setEmailError("");
    }
};

const handlePasswordChange = (text: string) => {
    setPassword(text);

    if (passwordError) {
        setPasswordError("");
    }
};

  return {
    email,
    setEmail,

    password,
    setPassword,

    emailError,
    passwordError,

    handleEmailChange,
    handlePasswordChange,

    handleLogin,
  };
}
