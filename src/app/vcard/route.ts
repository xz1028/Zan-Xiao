import { NextResponse } from "next/server"
import { decodeEmail, decodePhoneNumber } from "@/utils/string"
import VCard from "vcard-creator"

import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

export const revalidate = false
export const dynamic = "force-static"
export const dynamicParams = false

export async function GET() {
  const card = new VCard()

  // Contact fields are optional: an unpublished one is left out of the card
  // rather than emitted empty.
  card.addName(USER.lastName, USER.firstName)

  card.addURL(SOCIAL.github.href)

  if (USER.phoneNumberB64) {
    card.addPhoneNumber(decodePhoneNumber(USER.phoneNumberB64))
  }

  if (USER.address) {
    card.addAddress(USER.address)
  }

  if (USER.emailB64) {
    card.addEmail(decodeEmail(USER.emailB64))
  }

  if (USER.jobs.length > 0) {
    const company = USER.jobs[0]
    card.addCompany(company.company).addJobtitle(company.title)
  }

  return new NextResponse(card.toString(), {
    status: 200,
    headers: {
      "Content-Type": "text/x-vcard",
      "Content-Disposition": `attachment; filename=${USER.username}-vcard.vcf`,
    },
  })
}
