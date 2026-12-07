import { office } from "@/lib/office";
export function OfficeBrand() {
  return (
    <span className="office-brand">
      <span className="brand-monogram" aria-hidden="true">
        F<span>N</span>
      </span>
      <span>
        <strong>{office.name}</strong>
        <small>ADVOCACIA & CONSULTORIA</small>
      </span>
    </span>
  );
}
