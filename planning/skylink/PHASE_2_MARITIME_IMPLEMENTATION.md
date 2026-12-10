# Phase 2 Maritime Implementation

## Scope

Phase 2 improves the existing maritime experience. Published URLs, the service/article registries, visual components, canonical behaviour and enquiry API remain unchanged.

## Reused components

- `ServiceDetail` and the existing service record fields for audience, scope, requirements, process, FAQs, products and related articles.
- `EnquiryForm`, `enquirySchema`, `submitEnquiry` and the existing `VITE_ENQUIRY_FORMS_ENABLED` gate.
- Existing maritime services, products, article registry, images and `PageMeta` metadata pipeline.

## Pages/resources improved

- `/services/maritime-offshore`: clearer customer scope, installation boundaries, equipment versus subscription distinction, quotation information and related-service navigation.
- `/blog/starlink-inland-ocean-plan-guide-nigeria`: a new, source-backed plain-language guide covering Local Priority, Global Priority, Roam/coastal distinctions, operating areas and the separation between plan eligibility and equipment suitability.
- Existing maritime checklist content remains the onboard preparation resource; the maritime hub now links to it. A separate onboard Wi-Fi article was not duplicated because the existing Wi-Fi service and maritime networking content already cover the planning topics.

## Vessel enquiry brief

The form can be opened with `service=maritime-offshore` and collects name, contact details, location, service, contact preference and a free-text requirement. When that service is selected, the message prompt now explicitly requests vessel type, number of vessels, operating area, onboard users, current connectivity problem, existing equipment and installation/support requirements. Submission remains feature-gated until delivery recipients and backend configuration are confirmed; this is an implemented interface, not a verified delivery system.

## Validation

## Verification results

- `pnpm exec tsc --noEmit --pretty false` — passed.
- Targeted Vitest with one worker and no file parallelism — passed: 5 files, 20 tests.
- `pnpm exec vite build` — passed; 2,125 modules transformed. Vite emitted existing unresolved public-asset placeholder warnings and Zod annotation warnings only.
- Production `seo:generate` — passed: 160 routes prerendered and 158 indexable sitemap URLs. The new guide was emitted at `/blog/starlink-inland-ocean-plan-guide-nigeria` and appears in `dist/spa/sitemap.xml`.
- `seo:generate` and `seo:check` log an `EPERM` WebSocket listen warning on `0.0.0.0:24678`; Vite continues and the generation completes. This is an execution-environment restriction, not a route or content failure.
- The original unbounded commands appeared to stall because they used the default Vitest/Vite execution path in this restricted environment. The bounded Vitest worker settings complete normally.

No production deployment is included.

## Owner confirmation still required

- Current Starlink plan terminology and eligibility wording.
- Vessel/offshore service boundaries and operator requirements.
- Enquiry recipients and delivery configuration.
- Approved real project photos and permissions.
- Any partnership, authorisation or certification claims.

## Intentionally disabled

Online enquiry submission remains disabled while delivery configuration is unverified. No prices, coverage guarantees, uptime promises, reviews or authorisations are added.
