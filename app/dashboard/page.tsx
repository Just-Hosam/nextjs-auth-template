import { Button } from "@/components/ui/button"
import { authOptions } from "@/lib/auth-options"
import prisma from "@/lib/prisma"
import { PlusIcon } from "lucide-react"
import { getServerSession } from "next-auth"
import Image from "next/image"
import Link from "next/link"
import { redirect } from "next/navigation"

export default async function Dashboard() {
  const session = await getServerSession(authOptions)
  const isNotAuthenticated = !session?.user

  if (isNotAuthenticated) redirect("/")

  return (
    <div>
      <header className="flex justify-between items-center gap-4 pb-8 sticky top-[88px] bg-white">
        <h1 className="text-3xl font-bold">Dashboard</h1>
      </header>
      
      <div className="space-y-6">
        <div className="bg-gray-50 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">Welcome back, {session?.user?.name}!</h2>
          <p className="text-gray-600">This is your personalized dashboard. Start building your application here.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white border rounded-lg p-6">
            <h3 className="font-semibold mb-2">Getting Started</h3>
            <p className="text-sm text-gray-600 mb-4">
              Customize this dashboard to fit your application needs.
            </p>
            <Button size="sm">
              <PlusIcon className="w-4 h-4 mr-2" />
              Add Feature
            </Button>
          </div>
          
          <div className="bg-white border rounded-lg p-6">
            <h3 className="font-semibold mb-2">User Profile</h3>
            <div className="flex items-center space-x-3">
              {session?.user?.image && (
                <Image
                  src={session.user.image}
                  alt={session.user.name || "User"}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              )}
              <div>
                <p className="text-sm font-medium">{session?.user?.name}</p>
                <p className="text-xs text-gray-500">{session?.user?.email}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white border rounded-lg p-6">
            <h3 className="font-semibold mb-2">Quick Actions</h3>
            <p className="text-sm text-gray-600 mb-4">
              Add your application-specific actions here.
            </p>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
