"use server";

export type ReservationState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"name" | "partySize" | "date" | "time", string>>;
  submitted?: { name: string; partySize: string; date: string; time: string };
};

/**
 * No persistence yet — this is the seam for a future DB insert or email
 * send. The shape (state in, state out) stays the same either way.
 */
export async function requestReservation(
  _prevState: ReservationState,
  formData: FormData
): Promise<ReservationState> {
  const name = String(formData.get("name") ?? "").trim();
  const partySize = String(formData.get("partySize") ?? "").trim();
  const date = String(formData.get("date") ?? "").trim();
  const time = String(formData.get("time") ?? "").trim();

  const fieldErrors: ReservationState["fieldErrors"] = {};
  if (!name) fieldErrors.name = "Add a name for the reservation.";
  if (!partySize || Number(partySize) < 1) fieldErrors.partySize = "Add a party size.";
  if (!date) fieldErrors.date = "Pick a date.";
  if (date && date < new Date().toISOString().slice(0, 10)) {
    fieldErrors.date = "Pick a date that hasn't passed yet.";
  }
  if (!time) fieldErrors.time = "Pick a time.";

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Check the highlighted fields.", fieldErrors };
  }

  return {
    status: "success",
    message: "Reservation requested — we'll see you then.",
    submitted: { name, partySize, date, time },
  };
}
