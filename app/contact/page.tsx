import { company } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";
import ReferencePage, {
  ReferenceContactPanel,
  ReferenceSection,
  ReferenceSteps,
} from "@/app/components/reference-page";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Talk to PSM Innovations Private Limited about custom software, AI automation, robotics and product engineering.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <ReferencePage
      showCta={false}
      eyebrow="Contact"
      title="Let's talk."
      lead={`${company.contact.title}. ${company.contact.closing}`}
      image="/psm-assets/insight-2.webp"
      imageAlt="PSM Innovations Private Limited working on a product"
      tag="Start a conversation"
    >
      <ReferenceSection
        eyebrow="Start here"
        title={company.contact.title}
        intro="Tell us what you are trying to solve. We will respond with an honest, practical next step."
      >
        <ReferenceContactPanel lines={company.contact.lines} />
      </ReferenceSection>

      <ReferenceSection
        variant="dark"
        eyebrow="What happens next"
        title="A direct, honest first conversation."
        intro="No generic sales script. We start with your problem and decide together whether technology is the right answer."
      >
        <ReferenceSteps
          steps={[
            {
              label: "01",
              title: "Tell us the problem",
              body: "Share the process, system or idea you want to improve, and what success should look like.",
            },
            {
              label: "02",
              title: "We ask the hard questions",
              body: "We look at users, constraints, data, integrations and the real environment around the problem.",
            },
            {
              label: "03",
              title: "We shape the right build",
              body: "You get a practical view of the smallest useful solution, the technology involved and the path to delivery.",
            },
            {
              label: "04",
              title: "We build and validate",
              body: "We design, engineer and test in real conditions, then refine the solution from actual feedback.",
            },
          ]}
        />
      </ReferenceSection>
    </ReferencePage>
  );
}
