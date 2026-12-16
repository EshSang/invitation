import { NextResponse } from "next/server";
import { mockGuests } from "@/data/guests";

function normalize(value: string) { return value.normalize("NFKC").trim().replace(/\s+/g, " ").toLocaleLowerCase(); }

export async function POST(request: Request) {
  let body: { name?: unknown; invitationCode?: unknown };
  try { body = await request.json(); }
  catch { return NextResponse.json({ status: "error", message: "Please enter a valid name." }, { status: 400, headers: { "Cache-Control": "no-store" } }); }
  if (typeof body.name !== "string" || body.name.trim().length === 0 || body.name.length > 100) return NextResponse.json({ status: "error", message: "Please enter your name to search." }, { status: 400, headers: { "Cache-Control": "no-store" } });

  const searchName = normalize(body.name);
  const invitationCode = typeof body.invitationCode === "string" ? body.invitationCode.trim().toLocaleUpperCase() : "";
  const exactMatches = mockGuests.filter((guest) => normalize(guest.guestName) === searchName);
  if (exactMatches.length > 0) {
    const matches = invitationCode ? exactMatches.filter((guest) => guest.invitationCode?.toLocaleUpperCase() === invitationCode) : exactMatches;
    if (matches.length === 1) {
      const guest = matches[0];
      return NextResponse.json({ status: "found", guestName: guest.guestName, tableName: guest.tableName, ...(guest.seatNumber ? { seatNumber: guest.seatNumber } : {}) }, { headers: { "Cache-Control": "no-store" } });
    }
    if (matches.length > 1 || (exactMatches.length > 1 && !invitationCode)) return NextResponse.json({ status: "ambiguous", message: "We found more than one invitation with that name. Please check your invitation code or contact the organizers." }, { headers: { "Cache-Control": "no-store" } });
  }
  if (!invitationCode) {
    const partialMatches = mockGuests.filter((guest) => normalize(guest.guestName).includes(searchName));
    const suggestions = [...new Set(partialMatches.map((guest) => guest.guestName))];
    if (suggestions.length === 1) return NextResponse.json({ status: "suggestion", suggestedName: suggestions[0] }, { headers: { "Cache-Control": "no-store" } });
    if (suggestions.length > 1) return NextResponse.json({ status: "ambiguous", message: "More than one invitation matches. Please enter your full name or invitation code." }, { headers: { "Cache-Control": "no-store" } });
  }
  return NextResponse.json({ status: "notFound", message: "We couldn't find your invitation. Please check the spelling or contact the wedding organizers." }, { headers: { "Cache-Control": "no-store" } });
}
