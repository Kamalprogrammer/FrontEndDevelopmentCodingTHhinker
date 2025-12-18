import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // login logic
    navigate("/dashboard");
  };

  return <button onClick={handleLogin}>Login</button>;
}
