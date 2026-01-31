import { useState } from "react";
import { loginApi } from "../api/authApi";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("ADMIN");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // 🔥 THIS FUNCTION IS handleSubmit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await loginApi({ email, password });

      // 🔐 ROLE VALIDATION
      if (data.role !== role) {
        setError(`You are registered as ${data.role}`);
        return;
      }

      // Save JWT
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("email", data.email);

      // Redirect
      if (data.role === "ADMIN") navigate("/admin/dashboard");
else if (data.role === "MANAGER") navigate("/manager/dashboard");
else if (data.role === "GRAPHICDESIGNER") navigate("/designer/dashboard");
else if (data.role === "VIDEOEDITOR") navigate("/editor/dashboard");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="ADMIN">Admin</option>
          <option value="MANAGER">Manager</option>
          <option value="GRAPHICDESIGNER">Graphic Designer</option>
          <option value="VIDEOEDITOR">Video Editor</option>
        </select>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "300px",
  },
};

export default Login;
