import axios from "axios";
import { React, useState } from "react";

const Login = ({ token, setToken }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const loginHandler = () => {
    setError("");
    setPassword("");
    setUsername("");

    axios({
      method: "POST",
      url: "https://fakestoreapi.com/auth/login",
      data: {
        username: username,
        password: password,
      },
    })
      .then((res) => {
        console.log(res.data);
        setToken(res.data.token);
        localStorage.setItem("userToken", res.data.token);
      })
      .catch((err) => {
        console.log(err.response.data);
        setError(err.response.data);
      });
  };
  return (
    <div className="login">
      <div className="login-inputs">
        <input
          placeholder="user name"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        ></input>
        <input
          placeholder="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        ></input>
        {error && <small>{error}</small>}
        <button onClick={loginHandler}>Login</button>
      </div>
    </div>
  );
};

export default Login;
