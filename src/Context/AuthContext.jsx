import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../supaBaseClient";

const AuthContext = createContext();

export const AuthContextProvider = ({children}) => {
    const [session, setSession] = useState(undefined)

    //Sign Up function
    const signUpNewUser = async (email, password) => {
    const {data, error} = await supabase.auth.signUp({
    email: email,
    password: password,
});

if (error) {
    console.error("there was an error signing up:", error);
    return {success: false, error};
}
return {success: true, data}
    };

    // Sign In
    const signInNewUser = async (email, password) => {
        try {
            const {data, error} = await supabase.auth.signInWithPassword({
                email: email,
                password: password,
            });
            if (error) {
                console.error("sign in error occured:", error);
                return {success: false, error: error.message};
            } 
            console.log("sign-In success:", data )
            return {success: true, data}
        } catch(error) {
                console.error("an error occured:", error);
            }
    };

    useEffect(() => {
        supabase.auth.getSession().then(({data: {session}}) => {
            setSession(session);
        })

        supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        })
    },[])

    //SIgn Out
    const signOut = () => {
        const {error} = supabase.auth.signOut();
        if (error) {
            console.error("there was an error:", error);
        }
    }

    return (
        <AuthContext.Provider value={{session, signUpNewUser, signInNewUser, signOut}}>
            {children}
        </AuthContext.Provider>
    )
}

export const userAuth = () => {
    return useContext(AuthContext);
}