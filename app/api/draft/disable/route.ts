// Turns draft-mode preview off and returns to the published site.
import { draftMode } from "next/headers"
import { redirect } from "next/navigation"

export async function GET() {
  ;(await draftMode()).disable()
  redirect("/")
}
