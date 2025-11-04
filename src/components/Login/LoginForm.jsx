import React, { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto"}}>
      <h2>Login</h2>
      <form>
        <div style={{ marginBottom: "15px" }}>
          <label>Email</label><br />
          <input
            type="email"
            placeholder="Enter your email"
            required
            style={{ width: "100%", padding: "10px" }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Password</label><br />
          <input
            type="password"
            placeholder="Enter your password"
            required
            style={{ width: "100%", padding: "10px" }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
         onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "10px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
