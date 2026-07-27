import { auth } from "../firebase/firebase";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile
} from "firebase/auth";

//register
async function register(name, email, password) {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        await updateProfile(user, {
            displayName: name
        })
        return {
            uid: user.uid,
            email: user.email,
            displayName: name
        };

    } catch (error) {
        handleFirebaseError(error);
    }
}

async function login(email, password) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        const token = await user.getIdToken(true);

        //to be removed
        console.log("Firebase ID Token:");
        console.log(token);
        return {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName
        };
    } catch (error) {
        throw handleFirebaseError(error);
    }
}

async function logout() {
    try {
        await signOut(auth);
    } catch (error) {
        handleFirebaseError(error);
    }
}

function getCurrentUser() {
    return auth.currentUser;
}

function handleFirebaseError(error) {
    switch (error.code) {

        case "auth/email-already-in-use":
            throw new Error("Email is already registered.");

        case "auth/invalid-email":
            throw new Error("Please enter a valid email.");

        case "auth/weak-password":
            throw new Error("Password should be at least 6 characters.");

        case "auth/user-not-found":
            throw new Error("No account found with this email.");

        case "auth/wrong-password":
            throw new Error("Incorrect password.");

        case "auth/invalid-credential":
            throw new Error("Invalid email or password.");

        default:
            throw new Error("Something went wrong. Please try again.");
    }
}

export { register, login, logout, getCurrentUser }
