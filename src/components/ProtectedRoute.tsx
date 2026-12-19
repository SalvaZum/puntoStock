import type { ReactNode } from "react"
import { useAuth } from "../firebase.tsx"

export function ProtectedRoute({ children, fallback }: { children: ReactNode, fallback: ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) return <p className="p-5">Verificando sesión...</p>
  if (!user) return <>{fallback}</>

  return <>{children}</>
}