# Skylink Website Growth Implementation Map

This map records the Phase 1 assessment against the December growth plan. The PDF timeline is intentionally excluded.

| Requirement | Existing implementation | Status | Recommended action | Files affected | Owner input |
|---|---|---|---|---|---|
| Maritime/offshore hub | `/services/maritime-offshore` and related service/article registries | Implemented | Maintain source-backed plan guidance and related links | `src/data/services.ts`, `src/pages/ServiceDetail.tsx` | Confirm service boundaries and approved claims |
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

## Phase 3 residential, business and remote-site additions

| Requirement | Existing implementation | Status | Recommended action | Files affected | Owner input |
|---|---|---|---|---|---|
| Service explanations | Residential, business, Wi-Fi and backup-power records already expose audience, scope, preparation and limitations | Implemented with targeted additions | Keep explanations tied to real quotation factors | `src/data/services.ts`, `src/pages/ServiceDetail.tsx` | Confirm service boundaries |
| Kit selection | Existing equipment comparison article and product catalogue cover Mini, Standard and High Performance classes, with use cases, installation implications and purchase checks | Implemented with current-source caveat | Recheck manufacturer specifications when products change; do not treat catalogue availability as stock confirmation | `src/data/articles/articles-batch1.ts`, `src/data/articles/articles-equipment.ts`, `src/data/products.ts` | Confirm current product availability |
| Wi-Fi checklist | Wi-Fi service and whole-premises/dead-zone articles exist | Implemented | Use the new checklist on the service page; avoid duplicate guide | `src/pages/ServiceDetail.tsx`, `src/data/articles/` | None |
| Backup-power worksheet | Backup-power service and power-planning article exist | Implemented | Use the lightweight printable checklist; no runtime guarantee | `src/pages/ServiceDetail.tsx`, `src/data/articles/` | Electrical scope and electrician confirmation |
| Business failover/remote sites | Business connectivity and failover articles exist | Implemented | Link the service checklist and retain no-uptime-guarantee wording | `src/pages/ServiceDetail.tsx`, `src/data/articles/` | Confirm network support boundaries |

## Phase 4 customer guides and trust

| Requirement | Existing implementation | Status | Recommended action | Files affected | Owner input |
|---|---|---|---|---|---|
| Customer guide discovery | `/guide/starlink-nigeria` and 100+ article registry | Implemented | Use topic links on the guide; do not duplicate articles | `src/pages/Guide.tsx`, `src/data/articles/` | None |
| Gallery/project discovery | `/gallery`, `/our-work`, verified field records | Implemented | Keep factual records and add category navigation | `src/pages/Gallery.tsx`, `src/pages/OurWork.tsx`, `src/data/work.ts` | Photo permissions already documented; add only new approvals |
| About/trust | About page describes scope and boundaries | Implemented | Preserve no-history/no-certification claims and keep contact/service links | `src/pages/About.tsx`, `src/config/site.ts` | Confirm any future claims |
| Testimonials/reviews | No permission-cleared testimonials or verified review URL found | Needs owner input | Do not display placeholders; add only approved feedback | None currently | Authentic feedback, consent and verified review URL |

## Phase 5 service-specific enquiries

| Requirement | Existing implementation | Status | Recommended action | Files affected | Owner input |
|---|---|---|---|---|---|
| Service-specific prompts | Shared `EnquiryForm` with service/product prefill and free-text message | Implemented | Keep prompts concise and service-aware; retain shared API schema | `src/components/enquiry/EnquiryForm.tsx` | Confirm final fields |
| WhatsApp messages | Contact flow builds encoded messages from approved WhatsApp number | Implemented | Maintain page-aware greetings without personal data in URLs | `src/pages/Contact.tsx`, `src/config/whatsapp.ts` | None |
| Delivery | `/api/enquiry` validates and calls configured delivery adapter; feature gate remains off | Not activation-ready | Verify recipient/provider credentials and durable handoff before enabling | `api/enquiry.ts`, `src/shared/processEnquiry.ts`, `src/shared/enquiryDelivery.ts` | Provider credentials and recipients |

## Phase 6 digital visibility and local SEO

| Requirement | Existing implementation | Status | Recommended action | Files affected | Owner input |
|---|---|---|---|---|---|
| Canonical/robots/sitemap | Production SEO gate, canonical URLs, robots and sitemap generator | Implemented | Validate production artefacts after releases | `src/config/seo.ts`, `src/seo/` | Search Console access already configured |
| Social previews | Shared prerender metadata for title, description, URL, image and X card | Implemented; location image defect fixed | Keep approved assets and validate initial HTML | `src/seo/applyDocumentMeta.ts`, `src/seo/pageRegistry.ts` | None |
| Bing Webmaster Tools | No verification token or authenticated account state in repository | Owner setup required | Add owner-controlled verification method only when supplied; submit sitemap manually | `public/`, deployment configuration | Bing account/token |
| Google Business Profile | Completed and already in place; website identity and service areas are documented | Implemented / externally confirmed | Keep website name/contact/area wording consistent; do not create duplicate profile | `src/config/site.ts`, `src/data/locations.ts` | Ongoing owner profile maintenance only |
| Lagos/Abuja/Port Harcourt pages | Canonical pages include local context, services, FAQs and quote links | Implemented | Maintain evidence-based local copy | `src/data/locations.ts`, `src/pages/LocationDetail.tsx` | Confirm future coverage changes |
| Image SEO | Responsive image manifest and descriptive alt text exist | Implemented; location OG images now emitted | Continue asset audit when new images are added | `src/data/image-manifest.json`, `src/seo/pageRegistry.ts` | Image permissions |

## Dependency order

1. Confirm claims, plan wording, recipients and approved imagery.
2. Improve maritime hub navigation and add the two customer resources.
3. Extend the enquiry interface while keeping submission feature-gated.
4. Validate metadata, links, prerender output and tests.

## Final release-readiness verification (2026-12-10)

The Phase 2 maritime hub, inland/ocean plan guidance, maritime enquiry prompts and onboard Wi-Fi guidance are implemented and covered by the focused verification run. Phase 3 customer preparation resources, Phase 4 guide/project navigation and Phase 5 service-aware enquiry/WhatsApp messaging are also present. The Phase 6 location Open Graph image defect is fixed and production prerender output was regenerated successfully.

The online enquiry delivery gate remains intentionally disabled pending owner-controlled recipient/provider credentials and an end-to-end notification test. No deployment or external account changes were performed.

## December content closeout (2026-12-13)

The December plan's twelve customer-guide needs are satisfied by the stable guide page plus existing published articles: installation preparation, sky obstructions, mounting and roof access, cable routing, power and backup planning, kit selection, Wi-Fi coverage, troubleshooting, relocation, business/failover, maritime planning, and local/site-survey preparation. No duplicate article was required. The Lagos, Abuja and Port Harcourt pages already contain distinct evidence-based local conditions, preparation guidance, FAQs, service links and quotation paths. `/our-work` and `/gallery` retain explicit DataGram field-library attribution; genuine Skylink project evidence and customer permissions remain owner-dependent.
