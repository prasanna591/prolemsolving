import { company } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";
import ReferencePage, {
  ReferenceCardGrid,
  ReferenceSection,
  ReferenceSteps,
} from "@/app/components/reference-page";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Custom software, practical AI, workflow automation and product engineering from PSM Innovations Private Limited in Pondicherry, India.",
  path: "/services/",
});

const serviceImages = [
  "/psm-assets/service-1.webp",
  "/psm-assets/service-2.webp",
  "/psm-assets/service-3.webp",
];

export default function ServicesPage() {
  return (
    <ReferencePage
      eyebrow="What we do"
      title="Services."
      lead={company.summary}
      image="/psm-assets/service-2.webp"
      imageAlt="PSM Innovations Private Limited service work"
      tag="Software · AI · Automation"
    >
      <ReferenceSection
        variant="dark"
        eyebrow="Capabilities"
        title="Built around the problem, not the tool."
        intro="From custom software to autonomous systems, PSM builds technology that fits the way your organization actually works."
      >
        <ReferenceCardGrid
          cards={company.services.slice(0, 9).map((service, index) => ({
            eyebrow: service.eyebrow,
            title: service.title,
            body: service.summary,
            image: serviceImages[index % serviceImages.length],
            imageAlt: service.title,
            tags: service.capabilities.slice(0, 4),
          }))}
        />
      </ReferenceSection>

      <ReferenceSection
        eyebrow="Method"
        title="From first conversation to real use."
        intro="We stay close to the problem through discovery, design, engineering, validation and continuous improvement."
      >
        <ReferenceSteps
          steps={company.approach.map((step) => ({
            label: step.n,
            title: step.title,
            body: step.desc,
          }))}
        />
      </ReferenceSection>

      <ReferenceSection
        variant="dark"
        eyebrow="Engagement models"
        title="Ways to work with PSM."
        intro="Bring us in for a specific build, a product idea, a dedicated technology team, or long-term research and development."
      >
        <ReferenceCardGrid
          dark
          compact
          cards={company.engagementModels.map((model, index) => ({
            eyebrow: `Model ${String(index + 1).padStart(2, "0")}`,
            title: model.title,
            body: model.summary,
          }))}
        />
      </ReferenceSection>
    </ReferencePage>
  );
}
