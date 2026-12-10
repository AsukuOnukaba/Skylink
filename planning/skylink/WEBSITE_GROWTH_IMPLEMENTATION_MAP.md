# Skylink Website Growth Implementation Map

This map records the Phase 1 assessment against the December growth plan. The PDF timeline is intentionally excluded.

| Requirement | Existing implementation | Status | Recommended action | Files affected | Owner input |
|---|---|---|---|---|---|
| Maritime/offshore hub | `/services/maritime-offshore` and related service/article registries | Needs improvement | Add clear scope, plan/equipment boundaries and links to related maritime services and guides | `src/data/services.ts`, `src/pages/ServiceDetail.tsx` | Confirm service boundaries and approved claims |
| Inland versus ocean guidance | `/blog/starlink-inland-ocean-plan-guide-nigeria` now covers Local Priority, Global Priority, Roam/coastal distinctions and plan-versus-equipment decisions, with Starlink Help Center sources | Implemented | Recheck wording when Starlink changes plan terms | `src/data/articles/articles-maritime.ts` | Confirm current plan/account assumptions |
| Vessel connectivity brief | Existing generic quote/survey form with maritime-specific message prompt | Implemented but disabled | Keep submission gated until delivery is verified | `src/components/enquiry/EnquiryForm.tsx` | Confirm recipients and required vessel fields |
| Onboard Wi-Fi planning | Existing Wi-Fi networking service, marine SD-WAN content and maritime checklist cover placement, power, users and routing; hub links to checklist | Implemented through existing resources | Improve only if an owner-approved gap is identified; do not duplicate | `src/data/services.ts`, `src/data/articles/articles-maritime.ts`, `src/pages/ServiceDetail.tsx` | Approve operational guidance |
| Service clarity | Services have audience, inclusions, requirements and limitations | Already implemented | Improve only maritime navigation and duplication | `src/data/services.ts` | None beyond claim review |
| Gallery/project evidence | `/gallery`, `/our-work`, `src/data/work.ts` | Already implemented | Add only owner-approved real projects | `src/data/work.ts` | Photos, permissions and captions |
| Guides | Existing article library | Already implemented | Map coverage before creating new guides | `src/data/articles/` | Approve any new subjects |
| Enquiries | Validation, API and analytics exist; forms remain gated | Needs improvement | Keep disabled until delivery is verified; add maritime prefill/copy | `src/config/enquiryForms.ts`, `src/components/enquiry/EnquiryForm.tsx` | Delivery configuration and recipients |
| Search/social visibility | Canonical, sitemap, robots and metadata infrastructure exists | Already implemented | Validate production output after maritime changes | `src/seo/`, `src/config/seo.ts` | Search-console account access |
| Location pages | Dynamic location registry and routes exist | Needs improvement | Improve Lagos, Abuja and Port Harcourt copy only where evidence supports it | `src/data/locations.ts` | Confirm service coverage |
| Images | Responsive image manifest and descriptive alts exist | Needs improvement | Audit maritime image dimensions, filenames and alt text | `src/data/image-manifest.json`, `public/images/` | Approve project imagery |

## Dependency order

1. Confirm claims, plan wording, recipients and approved imagery.
2. Improve maritime hub navigation and add the two customer resources.
3. Extend the enquiry interface while keeping submission feature-gated.
4. Validate metadata, links, prerender output and tests.
