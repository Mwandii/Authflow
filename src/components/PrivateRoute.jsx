import { Navigate } from "react-router-dom";
import { userAuth } from "../Context/AuthContext"

export const PrivatRoute = ({children}) => {

    const {session} = userAuth();

    if (session === undefined) {
       return <p>Loading ....</p>
    }

    return (
        <>{session ? <>{children}</> : <Navigate to={'/signUp'}/>}</>
    )
}