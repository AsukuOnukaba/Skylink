# Phase 3 Residential, Business and Remote-Site Implementation

## Implemented changes

- Added a customer-facing Wi-Fi preparation checklist to `/services/wifi-networking`, covering property size, floors, rooms, walls, router position, users, devices, mesh and wired access points.
- Added a printable backup-power worksheet to `/services/backup-power`. It records kit type, other loads, desired duration, existing UPS/inverter/generator/battery arrangements, ratings and electrical-safety needs. It explicitly does not certify electrical design or guarantee runtime.
- Added business and remote-site failover guidance to `/services/business-connectivity`, including fibre/5G pairing, router policy, power dependencies and quotation information without uptime or speed promises.
- Preserved existing product and article URLs; the existing equipment comparison and product catalogue remain the kit-selection resources rather than creating a duplicate guide.

## Reused content and components

- Existing `ServiceDetail`, `TextLink`, service records, product catalogue and article registry.
- Existing product data for Mini, Standard and High Performance equipment.
- Existing Wi-Fi, generator/inverter, business failover and remote-site articles.
- Existing feature-gated enquiry flow and SEO metadata pipeline.

## Validation

- TypeScript and targeted tests should be run with the bounded Vitest settings documented in the Phase 2 diagnosis.
- Build/prerender validation must confirm the three service routes contain the new sections and retain canonical metadata.
- No deployment was performed.

## Remaining owner dependencies

- Confirm current manufacturer specifications and product availability before publishing any new figures.
- Confirm electrical scope and qualified electrician responsibilities.
- Confirm business network support boundaries and any approved failover hardware.
- Enquiry delivery remains feature-gated until recipients and backend delivery are verified.
