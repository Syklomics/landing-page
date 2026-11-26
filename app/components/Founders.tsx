// LinkedIn profile URLs. Leave a value empty to hide that person's link.
const LINKEDIN = {
  fatima: "https://www.linkedin.com/in/fatima-oyawoye/",
  pamilerin: "https://www.linkedin.com/in/pamilerin",
  alima: "https://www.linkedin.com/in/alimat-oyawoye/",
};

function LinkedInLink({ url, name }: { url: string; name: string }) {
  if (!url) return null;
  return (
    <a
      className="founder-link"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on LinkedIn`}
    >
      LinkedIn <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Founders() {
  return (
    <div className="team-wrap" id="team">
      <div className="section-inner">
        <div className="section-label reveal">The Team</div>
        <h2 className="section-title reveal reveal-delay-1">
          Built by people<br />
          <span className="t-accent">who live the mission.</span>
        </h2>

        <div className="founders-grid">
          <div className="founder-card reveal reveal-delay-2">
            <div className="founder-head">
              <div className="founder-avatar">FO</div>
              <div>
                <div className="founder-name">Fatima Oyawoye</div>
                <div className="founder-role">CEO · Co-founder</div>
                <LinkedInLink url={LINKEDIN.fatima} name="Fatima Oyawoye" />
              </div>
            </div>
            <div className="founder-bio">
              PhD researcher with nearly a decade of experience in omics landscapes and hemoglobinopathy drug
              discovery. Fatima has sickle cell disease — giving her a perspective as patient, researcher, and
              community advocate that shapes every decision Syklomics makes.
            </div>
            <div className="founder-quote">
              &ldquo;I know what it means to wait for a drug that doesn&apos;t serve you. That&apos;s not an
              abstract problem for me.&rdquo;
            </div>
          </div>

          <div className="founder-card reveal reveal-delay-3">
            <div className="founder-head">
              <div className="founder-avatar">PI</div>
              <div>
                <div className="founder-name">Pamilerin Idowu</div>
                <div className="founder-role">CTO · Co-founder</div>
                <LinkedInLink url={LINKEDIN.pamilerin} name="Pamilerin Idowu" />
              </div>
            </div>
            <div className="founder-bio">
              Technical architect at Syklomics with over a decade of experience as a full-stack software engineer and a strong data engineering background. Pamilerin leads engineering across the entire platform — building the multi-omics data pipeline, the disease knowledge graph, and the AI models that surface drug candidates, alongside the application layer that makes it usable.
            </div>
            <div className="founder-quote">
              &ldquo;The science is ready. The data infrastructure is buildable. What&apos;s missing is
              intentionality. That&apos;s what we&apos;re building.&rdquo;
            </div>
          </div>
        </div>

        <div className="founder-card team-card reveal reveal-delay-4">
          <div className="founder-head">
            <div className="founder-avatar">AO</div>
            <div>
              <div className="founder-name">Alima Oyawoye</div>
              <div className="founder-role">Founding Sequencing Lead</div>
              <LinkedInLink url={LINKEDIN.alima} name="Alima Oyawoye" />
            </div>
          </div>
          <div className="founder-bio">
            Over four years of next-generation sequencing experience, with a research interest in drug
            discovery for rare diseases. Alima leads sample processing, library preparation, and sequencing
            QC for the cohort — bridging wet-lab data generation and the computational platform.
          </div>
        </div>
      </div>
    </div>
  );
}
