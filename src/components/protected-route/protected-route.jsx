import { Login } from "../../pages/login";

export function ProtectedRoute({children}) {
    const loggedIn = localStorage.getItem("loggedIn") === "true";
    if(loggedIn) {
        return <>{children}</>
    } else {
        return <Login />
    }
}