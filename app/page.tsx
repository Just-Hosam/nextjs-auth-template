import AuthCheck from "@/components/layout/AuthCheck"
import { GoogleSigninButton } from "@/components/layout/GoogleSigninButton"
import { authOptions } from "@/lib/auth-options"
import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"

export default async function Home() {
  const session = await getServerSession(authOptions)
  const isAuthenticated = !!session?.user

  if (isAuthenticated) redirect("/dashboard")

  return (
    <AuthCheck showIfNotAuthenticated>
      <div className="h-[500px] flex flex-col items-center justify-center text-center">
        <h1 className="mb-4 text-4xl font-bold">Welcome to Your App</h1>
        <p className="mb-7 text-lg text-gray-600">
          Sign in to get started with your personalized experience.
        </p>
        <GoogleSigninButton />
      </div>
    </AuthCheck>
  )
}
