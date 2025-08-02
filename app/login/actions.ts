"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export async function login(prevState: any, formData: FormData) {
  const userId = formData.get("userId") as string // Changed from 'username' to 'userId'
  const pin = formData.get("pin") as string // Changed from 'password' to 'pin'

  // Simulate authentication
  if (userId === "demo" && pin === "password") {
    // Use 'userId' and 'pin' for validation
    cookies().set("username", userId, {
      // Store userId as username in cookie
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    })
    redirect("/lottery-dashboard")
  } else {
    return { error: "Invalid User ID or PIN." }
  }
}
