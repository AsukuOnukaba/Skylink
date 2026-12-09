# Phase 2 Maritime Implementation

## Scope

Phase 2 improves the existing maritime experience. Published URLs, the service/article registries, visual components, canonical behaviour and enquiry API remain unchanged.

## Reused components

- `ServiceDetail` and the existing service record fields for audience, scope, requirements, process, FAQs, products and related articles.
- `EnquiryForm`, `enquirySchema`, `submitEnquiry` and the existing `VITE_ENQUIRY_FORMS_ENABLED` gate.
- Existing maritime services, products, article registry, images and `PageMeta` metadata pipeline.

## Pages/resources improved

- `/services/maritime-offshore`: clearer customer scope, installation boundaries, equipment versus subscription distinction, quotation information and related-service navigation.
- Maritime article resources: inland/coastal versus offshore/ocean planning and onboard Wi-Fi planning, using cautious language about current Starlink terms.

## Vessel enquiry brief

The current form can be opened with `service=maritime-offshore` and already collects name, contact details, location, service, contact preference and a free-text requirement. A dedicated vessel brief should remain feature-gated until delivery recipients and backend configuration are confirmed. The free-text prompt should request vessel type, fleet size, operating area, users, connectivity need, existing equipment and installation/support requirements without requesting sensitive identifiers.

## Validation

Run typecheck, targeted maritime/article/enquiry tests, production build/prerender checks, canonical and robots validation, and link checks after implementation. No production deployment is included.

## Owner confirmation still required

- Current Starlink plan terminology and eligibility wording.
- Vessel/offshore service boundaries and operator requirements.
- Enquiry recipients and delivery configuration.
- Approved real project photos and permissions.
- Any partnership, authorisation or certification claims.

## Intentionally disabled

Online enquiry submission remains disabled while delivery configuration is unverified. No prices, coverage guarantees, uptime promises, reviews or authorisations are added.
