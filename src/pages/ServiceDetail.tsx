import { useParams } from "react-router-dom";
import { CtaBand } from "@/components/home/CtaBand";
import { AppShell } from "@/components/layout/AppShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageMeta } from "@/components/seo/PageMeta";
import {
  RelatedProductCards,
  RelatedServiceCards,
  ServiceFitAndBenefits,
  ServiceHero,
  ServiceProcess,
  ServiceRequirements,
} from "@/components/service/ServicePageSections";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { enquiryContactCtaLabel } from "@/config/enquiryCta";
import { articlesForServicePath } from "@/data/articles/articles";
import { hasPublishedLocations } from "@/data/locations";
import { getPublishedProduct } from "@/data/products";
import {
  getPublishedService,
  maritimeServiceSlugs,
  relatedPublishedServices,
} from "@/data/services";
import { NotFound } from "@/pages/NotFound";

export function ServiceDetail() {
  const { slug = "" } = useParams();
  const service = getPublishedService(slug);

  if (!service) return <NotFound />;

  const relatedProducts = service.relatedProductSlugs
    .map((productSlug) => getPublishedProduct(productSlug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const relatedServices = relatedPublishedServices(service.slug);
  const relatedArticles = articlesForServicePath(`/services/${service.slug}`);
  const maritimePage = (maritimeServiceSlugs as readonly string[]).includes(service.slug);
  const contactTo = `/contact?intent=${service.primaryCta}&service=${encodeURIComponent(service.slug)}`;
  const ctaLabel = enquiryContactCtaLabel(service.primaryCta);

  return (
    <AppShell>
      <PageMeta path={`/services/${service.slug}`} />
      <main id="main">
        <section className="bg-slate-100 py-[var(--space-section)]">
          <Container>
            <div className="max-w-3xl">
              <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: service.title }]} />
              <h1 className="mt-4 text-3xl font-bold text-navy-950 sm:text-4xl">{service.title}</h1>
            </div>
            <ServiceHero service={service} contactTo={contactTo} ctaLabel={ctaLabel} />
          </Container>
        </section>

        <section aria-labelledby="service-overview-heading" className="bg-white py-[var(--space-section)]">
          <Container className="grid gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-sky-700">Overview</p>
              <h2 id="service-overview-heading" className="mt-2 text-2xl font-bold text-navy-950">Plan for the actual environment</h2>
            </div>
            <div>
              <p className="text-base leading-relaxed text-slate-700">{service.description}</p>
              {hasPublishedLocations() ? (
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Local mounting, access, and weather notes are published for{" "}
                  <TextLink to="/locations">confirmed service areas</TextLink>{" "}
                  across Nigeria.
                </p>
              ) : null}
            </div>
          </Container>
        </section>

        {maritimePage ? (
          <section aria-labelledby="maritime-planning-heading" className="bg-slate-100 py-[var(--space-section)]">
            <Container className="max-w-4xl">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-sky-700">Before you enquire</p>
              <h2 id="maritime-planning-heading" className="mt-2 text-2xl font-bold text-navy-950">Separate the connection, the installation and the plan</h2>
              <div className="mt-4 grid gap-5 text-base leading-relaxed text-slate-700 md:grid-cols-2">
                <p>The terminal and accessories are one part of a vessel project. Mounting, cable routing, protection and power are installation decisions. Router placement, access points and network separation are onboard networking decisions. The Starlink subscription is a separate account and plan decision; its current terms and eligibility must be confirmed for the waters where the vessel operates.</p>
                <p>For an initial quotation conversation, share the vessel type, number of vessels, usual operating area, likely onboard users, current connectivity problem, equipment already available and the installation or support needed. Photos of possible mounting areas and a simple deck or power note can help, but do not send sensitive vessel identifiers unless they are needed later.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <TextLink to="/services/boat-installation">Boat installation</TextLink>
                <TextLink to="/services/marine-sdwan">Marine network design</TextLink>
                <TextLink to="/services/offshore-hse">Offshore HSE support</TextLink>
                <TextLink to="/blog/starlink-maritime-nigeria-planning-checklist">Maritime planning checklist</TextLink>
                <TextLink to="/contact?intent=quote&service=maritime-offshore">Start a marine enquiry</TextLink>
              </div>
            </Container>
          </section>
        ) : null}

        {service.slug === "wifi-networking" ? (
          <section aria-labelledby="wifi-checklist-heading" className="bg-white py-[var(--space-section)]">
            <Container className="max-w-4xl">
              <h2 id="wifi-checklist-heading" className="text-2xl font-bold text-navy-950">Wi-Fi planning checklist</h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700">Before you enquire, note the property size, number of floors, rooms or buildings that need coverage, thick walls or other obstructions, and how many people and devices use the network at busy times.</p>
              <ul className="mt-5 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                <li>Where can the main router sit with stable power?</li>
                <li>Which rooms, floors or annexes have weak signal?</li>
                <li>Are walls concrete, metal or unusually thick?</li>
                <li>Would a cable to an access point be practical?</li>
                <li>Do guests, staff, cameras or smart devices need separate access?</li>
                <li>Have you tested beside the router as well as in the weak area?</li>
              </ul>
              <p className="mt-5 text-sm text-slate-600">Mesh adds wireless nodes; a wired access point uses a network cable back to the main network. Neither fixes an obstructed dish or unstable power. See the <TextLink to="/blog/starlink-whole-premises-wifi-nigeria">whole-premises Wi-Fi guide</TextLink> and <TextLink to="/blog/starlink-wifi-dead-zones-nigeria">dead-zone checklist</TextLink>.</p>
            </Container>
          </section>
        ) : null}

        {service.slug === "backup-power" ? (
          <section aria-labelledby="power-worksheet-heading" className="bg-white py-[var(--space-section)]">
            <Container className="max-w-4xl">
              <h2 id="power-worksheet-heading" className="text-2xl font-bold text-navy-950">Backup-power worksheet</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">Copy this checklist into your enquiry. It is a planning aid, not an electrical design or a runtime guarantee.</p>
              <ol className="mt-5 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                <li>1. Equipment: Standard, Mini, Performance, router, mesh or other devices.</li>
                <li>2. Other loads: modem, switch, access points, cameras or work equipment.</li>
                <li>3. Desired backup: short changeover, several hours, or overnight.</li>
                <li>4. Existing supply: UPS, inverter, battery, solar, generator or none.</li>
                <li>5. Ratings: record inverter/battery capacity if known; do not guess.</li>
                <li>6. Safety: identify any mains or distribution-board work for an electrician.</li>
              </ol>
              <p className="mt-5 text-sm text-slate-600">The published Standard-kit estimate is about 75–100 W, but the exact terminal, router and network load must be confirmed before sizing. See <TextLink to="/blog/starlink-generator-inverter-power-nigeria">generator and inverter planning</TextLink>.</p>
            </Container>
          </section>
        ) : null}

        {service.slug === "business-connectivity" ? (
          <section aria-labelledby="business-failover-heading" className="bg-white py-[var(--space-section)]">
            <Container className="max-w-4xl">
              <h2 id="business-failover-heading" className="text-2xl font-bold text-navy-950">Business and remote-site failover</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">Failover means a suitable router changes to another internet path when the main one fails. A business may pair fibre or 5G with Starlink where the site, sky view, power and plan make that sensible. The router policy, testing and backup power matter as much as the second link.</p>
              <p className="mt-4 text-sm text-slate-600">For a useful quote, provide the primary connection, site location, critical systems, user count, expected outage pattern, available power and whether the site is fixed or remote. We do not promise uptime or a specific speed.</p>
              <TextLink to="/blog/starlink-backup-fibre-business-nigeria" className="mt-4 inline-flex">Read the business failover guide</TextLink>
            </Container>
          </section>
        ) : null}

        {(service.suitableFor.length > 0 || service.inclusions.length > 0) ? (
          <section aria-labelledby="service-fit-heading" className="bg-slate-100 py-[var(--space-section)]">
            <Container>
              <h2 id="service-fit-heading" className="text-2xl font-bold text-navy-950">Fit and scope</h2>
              <div className="mt-6"><ServiceFitAndBenefits service={service} /></div>
            </Container>
          </section>
        ) : null}

        {(service.customerProvides.length > 0 || service.limitations.length > 0) ? (
          <section aria-labelledby="service-requirements-heading" className="bg-white py-[var(--space-section)]">
            <Container>
              <h2 id="service-requirements-heading" className="text-2xl font-bold text-navy-950">Requirements and boundaries</h2>
              <div className="mt-6"><ServiceRequirements service={service} /></div>
            </Container>
          </section>
        ) : null}

        {service.processSteps.length > 0 ? (
          <section aria-labelledby="service-process-heading" className="bg-slate-100 py-[var(--space-section)]">
            <Container>
              <div className="max-w-2xl">
                <h2 id="service-process-heading" className="text-2xl font-bold text-navy-950">How it usually works</h2>
                <p className="mt-3 text-base text-slate-700">The final sequence is agreed around the site, access, equipment, and service scope.</p>
              </div>
              <div className="mt-6"><ServiceProcess steps={service.processSteps} /></div>
            </Container>
          </section>
        ) : null}

        {relatedServices.length > 0 ? (
          <section aria-labelledby="service-related-heading" className="bg-white py-[var(--space-section)]">
            <Container>
              <h2 id="service-related-heading" className="text-2xl font-bold text-navy-950">Related services</h2>
              <div className="mt-6"><RelatedServiceCards services={relatedServices} /></div>
            </Container>
          </section>
        ) : null}

        {relatedProducts.length > 0 ? (
          <section aria-labelledby="service-products-heading" className="bg-slate-100 py-[var(--space-section)]">
            <Container>
              <h2 id="service-products-heading" className="text-2xl font-bold text-navy-950">Related products</h2>
              <div className="mt-6"><RelatedProductCards products={relatedProducts} /></div>
            </Container>
          </section>
        ) : null}

        {service.faqs.length > 0 ? (
          <section aria-labelledby="service-faq-heading" className="bg-white py-[var(--space-section)]">
            <Container className="max-w-4xl">
              <h2 id="service-faq-heading" className="text-2xl font-bold text-navy-950">Questions about this service</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {service.faqs.map((faq) => (
                  <details key={faq.question} className="h-fit rounded-md border border-slate-200 bg-white px-5 py-4">
                    <summary className="cursor-pointer font-semibold text-navy-800">{faq.question}</summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </Container>
          </section>
        ) : null}

        {relatedArticles.length > 0 ? (
          <section
            aria-labelledby="service-articles-heading"
            className="bg-slate-100 py-[var(--space-section)]"
          >
            <Container className="max-w-3xl">
              <h2
                id="service-articles-heading"
                className="text-2xl font-bold text-navy-950"
              >
                Related articles
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-700">
                {relatedArticles.map((article) => (
                  <li key={article.slug}>
                    <TextLink to={`/blog/${article.slug}`}>
                      {article.title}
                    </TextLink>
                  </li>
                ))}
                <li>
                  <TextLink to="/blog">All articles</TextLink>
                </li>
              </ul>
            </Container>
          </section>
        ) : null}

        <CtaBand
          title={maritimePage ? "Contact Skylink about a marine project" : `Talk through ${service.title.toLowerCase()}`}
          description={`Contact Skylink with the location, equipment, and requirement for ${service.title.toLowerCase()}. Online form submission remains unavailable until delivery is configured.`}
          primary={{ to: contactTo, label: maritimePage ? "Discuss a Marine Project" : ctaLabel }}
          secondary={{ to: "/services", label: "All Services" }}
        />
      </main>
    </AppShell>
  );
}
