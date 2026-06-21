"use client";

import { useActionState, useRef, useState } from "react";
import { requestReservation, type ReservationState } from "@/app/actions";
import { Button } from "@/components/Button";
import { ReservationTicketStub } from "@/components/ReservationTicketStub";
import { CloseIcon } from "@/components/icons";

const initialReservationState: ReservationState = { status: "idle", message: "" };

const TIME_SLOTS = [
  "7:00 AM", "7:30 AM", "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM",
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
];

function ReservationForm({ onClose }: { onClose: () => void }) {
  const [state, formAction, pending] = useActionState(
    requestReservation,
    initialReservationState
  );
  const today = new Date().toISOString().slice(0, 10);

  if (state.status === "success" && state.submitted) {
    return <ReservationTicketStub submitted={state.submitted} onClose={onClose} />;
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div>
        <p className="font-mono-ticket text-xs uppercase tracking-[0.08em] text-terracotta-600">
          Reserve a table
        </p>
        <h3 className="mt-1 font-display text-2xl text-espresso-900">
          Save us a seat by the window.
        </h3>
      </div>

      <label className="flex flex-col gap-1">
        <span className="font-sans text-sm font-medium text-espresso-700">Name</span>
        <input
          name="name"
          type="text"
          required
          className="h-11 rounded-sm border border-cream-400 bg-cream-50 px-3 font-sans text-base text-espresso-900 outline-none focus:border-terracotta-600 focus:ring-2 focus:ring-terracotta-600/30"
        />
        {state.fieldErrors?.name && (
          <span className="font-sans text-xs text-terracotta-700">{state.fieldErrors.name}</span>
        )}
      </label>

      <label className="flex flex-col gap-1">
        <span className="font-sans text-sm font-medium text-espresso-700">Party size</span>
        <input
          name="partySize"
          type="number"
          min={1}
          max={12}
          defaultValue={2}
          required
          className="h-11 rounded-sm border border-cream-400 bg-cream-50 px-3 font-sans text-base text-espresso-900 outline-none focus:border-terracotta-600 focus:ring-2 focus:ring-terracotta-600/30"
        />
        {state.fieldErrors?.partySize && (
          <span className="font-sans text-xs text-terracotta-700">
            {state.fieldErrors.partySize}
          </span>
        )}
      </label>

      <div className="flex gap-3">
        <label className="flex flex-1 flex-col gap-1">
          <span className="font-sans text-sm font-medium text-espresso-700">Date</span>
          <input
            name="date"
            type="date"
            min={today}
            required
            className="h-11 rounded-sm border border-cream-400 bg-cream-50 px-3 font-sans text-base text-espresso-900 outline-none focus:border-terracotta-600 focus:ring-2 focus:ring-terracotta-600/30"
          />
          {state.fieldErrors?.date && (
            <span className="font-sans text-xs text-terracotta-700">{state.fieldErrors.date}</span>
          )}
        </label>

        <label className="flex flex-1 flex-col gap-1">
          <span className="font-sans text-sm font-medium text-espresso-700">Time</span>
          <select
            name="time"
            required
            defaultValue=""
            className="h-11 rounded-sm border border-cream-400 bg-cream-50 px-3 font-sans text-base text-espresso-900 outline-none focus:border-terracotta-600 focus:ring-2 focus:ring-terracotta-600/30"
          >
            <option value="" disabled>
              Select
            </option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {state.fieldErrors?.time && (
            <span className="font-sans text-xs text-terracotta-700">{state.fieldErrors.time}</span>
          )}
        </label>
      </div>

      {state.status === "error" && (
        <p role="alert" className="font-sans text-sm text-terracotta-700">
          {state.message}
        </p>
      )}

      <Button type="submit" disabled={pending} className="mt-2 w-full">
        {pending ? "Requesting…" : "Reserve a table"}
      </Button>
    </form>
  );
}

export function ReserveTableButton({ className = "" }: { className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [resetKey, setResetKey] = useState(0);

  const open = () => {
    setResetKey((key) => key + 1);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <Button className={className} onClick={open}>
        Reserve a table
      </Button>
      <dialog
        ref={dialogRef}
        className="rounded-md border-0 bg-transparent p-0 backdrop:bg-transparent"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        <div className="ticket relative w-[min(90vw,28rem)] p-6 pt-8">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-stamp text-espresso-500 transition-colors hover:bg-cream-100 hover:text-espresso-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-600"
          >
            <CloseIcon className="size-5" />
          </button>
          <ReservationForm key={resetKey} onClose={close} />
        </div>
      </dialog>
    </>
  );
}
