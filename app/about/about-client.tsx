import { company } from "@/lib/company";
import { founders } from "@/lib/founders";
import ReferencePage, {
  ReferenceCardGrid,
  ReferenceSection,
  ReferenceSteps,
} from "@/app/components/reference-page";

export function AboutClient() {
  return (
    <ReferencePage
      eyebrow={company.about.eyebrow}
      title={company.about.title}
      lead={company.summary}
      image="/psm-assets/founder.webp"
      imageAlt="PSM Innovations Private Limited team"
      tag="Problem Solving Mind"
    >
      <ReferenceSection
        eyebrow="Our approach"
        title="Technology with a purpose."
        intro="We don't begin with a technology and search for a use case. We begin with the problem."
      >
        {company.about.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </ReferenceSection>

      <ReferenceSection
        eyebrow="What we believe"
        title={company.philosophy.title}
      >
        {company.philosophy.statements.map((statement, index) => (
          <p key={index}>{statement}</p>
        ))}
      </ReferenceSection>

      <ReferenceSection
        eyebrow="Our people"
        title="The team behind the work."
      >
        <ReferenceCardGrid
          cards={founders.map((founder) => ({
            eyebrow: founder.role,
            title: founder.name,
            body: founder.summary,
            tags: founder.focus,
          }))}
        />
      </ReferenceSection>

      <ReferenceSection
        eyebrow="How we work"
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
    </ReferencePage>
  );
}
