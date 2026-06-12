import React from "react"
import { RouterProvider } from "react-router"
import { GoogleOAuthProvider } from "@react-oauth/google"
import { router } from "./routes"

// Substitua pelo seu Client ID do Google Cloud Console
// https://console.cloud.google.com/apis/credentials
const GOOGLE_CLIENT_ID = "SEU_CLIENT_ID_AQUI.apps.googleusercontent.com"

export default function App() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <RouterProvider router={router} />
    </GoogleOAuthProvider>
  )
}