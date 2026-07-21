import { createContext, useState, useEffect } from "react";
import { register, login, logout } from "../services/auth.service";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/firebase";

const AuthContext = createContext();

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const value = {
        user,
        loading,
        register,
        login,
        logout,
    }

    useEffect(() => {

        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {

            if (firebaseUser) {

                setUser({
                    uid: firebaseUser.uid,
                    email: firebaseUser.email,
                    displayName: firebaseUser.displayName
                });

            } else {

                setUser(null);

            }

            setLoading(false);

        });

        return () => unsubscribe();

    }, []);



    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export { AuthContext, AuthProvider };