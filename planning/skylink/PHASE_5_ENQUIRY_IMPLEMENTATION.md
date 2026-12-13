# Phase 5 Service-Specific Enquiry Implementation

## Existing architecture

The shared `EnquiryForm` validates with `src/shared/enquirySchema.ts`, submits to `POST /api/enquiry` through `submitEnquiry`, and reports accepted, validation, delivery, unavailable and network outcomes separately. The API delegates to `processEnquiry` and a configured delivery adapter. The `VITE_ENQUIRY_FORMS_ENABLED` gate remains the public activation switch.

The approved public enquiry recipient is `skylinkglobalnetwork@gmail.com`, recorded in `.env.example` as `ENQUIRY_TO_EMAIL`. This is a recipient setting only: `ENQUIRY_FROM_EMAIL` must be a provider-verified sender address and is intentionally unset here. The email delivery adapter remains unconfigured until provider credentials and an authorised end-to-end delivery test are completed.

## Changes made

- Added service-aware message prompts for residential, business/enterprise, maritime, product, support and relocation contexts without changing the API payload contract.
- Improved Contact WhatsApp messages with page/service-specific wording and the approved WhatsApp number. Values remain URL-encoded and are limited to published service/product/location labels.
- Preserved the maritime vessel prompt and feature-gated submission behaviour.

## Delivery status

The interface and server validation are implemented, but public form submission remains disabled. No provider credentials, recipient confirmation or end-to-end durable delivery test was available in this workspace. An HTTP acceptance response must not be interpreted as confirmed email/notification delivery.

## Validation

Run the bounded enquiry tests, API handler tests, WhatsApp tests, TypeScript validation and focused build/prerender checks. Do not enable the feature gate until a controlled test recipient confirms the complete handoff and notification path.

## Owner actions before activation

- Provide and configure the approved delivery provider credentials and recipient address/queue.
- Confirm retention, retry and operational logging policy.
- Approve a clearly identified test recipient and test submission.
- Approve activation of `VITE_ENQUIRY_FORMS_ENABLED=true` only after delivery evidence is recorded.
