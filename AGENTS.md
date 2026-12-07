## Project architecture

- Keep institutional data, practice areas, FAQ answers and WhatsApp message generation in `src/lib/office.ts` so customization has a single source of truth.
- Use the shared WhatsApp button for primary contact links; desktop uses a floating control and mobile uses a safe-area bottom bar to avoid duplicate controls.
- Keep the institutional page as an anchor-navigated index, as explicitly requested; privacy is a separate route with its own metadata.
- Use empty values and visibly marked fields for missing verified information instead of invented professional claims.
- Style institutional contact buttons through the shared premium Button variant; keep the floating WhatsApp variant distinct so contact styling stays consistent.
