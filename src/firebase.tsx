// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from "firebase/auth";
import { useEffect, useState } from 'react'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA9g59DKO2leZsPG7zD32hqSgtvgVESc7s",
  authDomain: "puntostock-71c7b.firebaseapp.com",
  projectId: "puntostock-71c7b",
  storageBucket: "puntostock-71c7b.firebasestorage.app",
  messagingSenderId: "166580029683",
  appId: "1:166580029683:web:f5b06dea391edc3e474f86",
  measurementId: "G-K2N5REM02Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)

// Iniciar sesión con email y contraseña
export async function loginWithEmail(email: string, password: string) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
}
// cerrar sesion
export async function logout() {
  await signOut(auth);
}
// verificar login
export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  return { user, loading }
}
