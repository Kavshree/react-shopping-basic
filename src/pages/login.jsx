import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function Login() {
    const [username, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate()
    function login() {
        if(username === "admin" && password==="admin") {
            localStorage.setItem("loggedIn", true);
            navigate("/orders");
        }
    }
    return (
        <div className="d-flex">
            Username <input type="text" value={username} onChange={(e) => setUserName(e.target.value) } />
            Password <input type="text" value={password} onChange={(e) => setPassword(e.target.value) } />
            <button onClick={() => login()}> Login </button>
        </div>
    )
}