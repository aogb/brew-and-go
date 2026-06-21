import type { ReservationState } from "@/app/actions";
import { Button } from "@/components/Button";

function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function ReservationTicketStub({
  submitted,
  onClose,
}: {
  submitted: NonNullable<ReservationState["submitted"]>;
  onClose: () => void;
}) {
  return (
    <div className="p-2">
      <p className="font-mono-ticket text-xs uppercase tracking-[0.08em] text-terracotta-600">
        Reservation requested
      </p>
      <h3 className="mt-2 font-display text-2xl text-espresso-900">We&rsquo;ll see you then.</h3>

      <hr className="perf-divider my-5" />

      <dl className="grid grid-cols-2 gap-y-3 font-sans text-sm">
        <dt className="text-espresso-500">Name</dt>
        <dd className="text-right font-mono-ticket text-espresso-900">{submitted.name}</dd>
        <dt className="text-espresso-500">Party size</dt>
        <dd className="text-right font-mono-ticket text-espresso-900">{submitted.partySize}</dd>
        <dt className="text-espresso-500">Date</dt>
        <dd className="text-right font-mono-ticket text-espresso-900">
          {formatDate(submitted.date)}
        </dd>
        <dt className="text-espresso-500">Time</dt>
        <dd className="text-right font-mono-ticket text-espresso-900">{submitted.time}</dd>
      </dl>

      <Button variant="secondary" className="mt-6 w-full" onClick={onClose}>
        Done
      </Button>
    </div>
  );
}
