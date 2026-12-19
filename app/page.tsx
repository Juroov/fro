import Image from "next/image";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Plus,
  ChevronDown,
} from "lucide-react";
import FloatingCTA from "./components/FloatingCTA";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  ParallaxFrame,
} from "./components/ScrollChoreography";
import ProcessTimeline from "./components/ProcessTimeline";
import SolarEstimator from "./components/SolarEstimator";
import PhotoGallery from "./components/PhotoGallery";
import OrganizationChart from "./components/OrganizationChart";
import { featuredAlbums, projectAlbums, fieldPhotos } from "./data/project-photos";
import { EnquiryProvider, SystemEnquiryLink, EnquiryContactActions } from "./components/SystemEnquiry";

const systems = [
  {
    title: "Grid-tied solar",
    description: "Lower daytime electricity costs with a system designed to work alongside your utility connection.",
    image: "/projects/4k/ricemill-rooftop.webp",
    alt: "Grid-tied rooftop solar panel installation",
    bestFor: "Homes, offices, farms, and facilities with reliable grid power",
  },
  {
    title: "Hybrid solar + battery",
    description: "Use solar through the day and store energy for evening loads or interruptions.",
    image: "/projects/4k/ultralab-storage.webp",
    alt: "Hybrid solar and battery installation",
    bestFor: "Properties that need savings with dependable backup power",
  },
  {
    title: "Off-grid systems",
    description: "Independent solar generation and battery storage for sites beyond dependable utility service.",
    image: "/projects/4k/field-arrays.webp",
    alt: "Ground-mounted solar arrays photographed during project fieldwork",
    bestFor: "Remote homes, schools, farms, and operational sites",
  },
  {
    title: "Electrical + civil works",
    description: "Coordinated cabling, mounting, site preparation, and related works for a complete installation.",
    image: "/projects/4k/field-engineering.webp",
    alt: "Engineers inspecting solar mounting connections on site",
    bestFor: "Projects that need one accountable technical team",
  },
];

const credentials = [
  {
    title: "DTI registered",
    detail: "Business Name No. 5981531",
    validity: "Valid through 24 Mar 2029",
  },
  {
    title: "Business permit",
    detail: "No. 2026-1102403000-3925",
    validity: "Valid through 31 Dec 2026",
  },
  {
    title: "TESDA NC II",
    detail: "Electrical Installation and Maintenance — Certificate No. 24112402018725",
    validity: "Valid through 2 Sep 2029",
  },
  {
    title: "IOSH Managing Safely",
    detail: "TWI Middle East, Cert No. 9826",
    validity: "Issued 18 Feb 2011",
  },
];

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <ScrollProgress placement="header-bottom" />
      <FloatingCTA />

      <EnquiryProvider>
      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="shell hero__inner">
            <div className="hero__content">
              <h1 id="hero-title">Solar installations for homes and businesses.</h1>
              <p className="hero__lead">Grid-tied, hybrid, and off-grid systems. Site assessment, installation, and commissioning by a team with 28 years in the power industry.</p>
              <div className="hero__actions">
                <a className="button button--primary button--large" href="#contact">Request a site assessment</a>
                <a className="hero__project-link" href="#projects">See our projects <ArrowRight size={17} aria-hidden="true" /></a>
              </div>
              <p className="hero__location">Philippines</p>
            </div>
            <figure className="hero__visual">
              <ParallaxFrame className="hero__image-frame" offset={4} scaleRange={[1.02, 1.005]}>
                <Image quality={90} className="hero__image" src="/projects/4k/ultralab-installation.webp" alt="Technicians installing the Ultralab rooftop solar array" fill preload sizes="(max-width: 900px) 100vw, 55vw" />
              </ParallaxFrame>
              <figcaption><span>Ultralab — 32 kW hybrid installation</span><span>AI-enhanced photograph</span></figcaption>
            </figure>
          </div>
        </section>

        <section className="section systems" id="systems" aria-labelledby="systems-title">
          <div className="shell">
            <Reveal className="section-heading section-heading--split">
              <div>
                <h2 id="systems-title">Solar systems</h2>
              </div>
              <p>
                Choose a starting point. We assess your site and electricity use before recommending a system.
              </p>
            </Reveal>

            <StaggerGroup className="systems-grid">
              {systems.map((system) => {
                return (
                  <StaggerItem as="article" className="system-card" key={system.title}>
                    <div className="system-card__media">
                      <Image quality={90} src={system.image} alt={system.alt} fill loading="eager" sizes="(max-width: 760px) 100vw, (max-width: 1280px) 48vw, 608px" />
                    </div>
                    <div className="system-card__body">
                      <div className="system-card__title"><h3>{system.title}</h3></div>
                      <p>{system.description}</p>
                      <div className="system-card__fit"><strong>Best for</strong><span>{system.bestFor}</span></div>
                      <SystemEnquiryLink system={system.title} />
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </section>

        <section className="section projects" id="projects" aria-labelledby="projects-title">
          <div className="shell">
            <Reveal className="section-heading section-heading--dark">
              <h2 id="projects-title">Selected projects</h2>
              <p>Rooftop arrays, storage, and electrical installations from our project records. Select a photograph to view the full gallery.</p>
            </Reveal>

            <StaggerGroup className="project-feature-grid">
              {featuredAlbums.map((project) => (
                <StaggerItem as="article" className="project-feature" key={project.name}>
                  <PhotoGallery photos={project.photos} title={project.name} cover />
                  <div className="project-feature__body">
                    <div><span className="project-spec">{project.capacity} / {project.type}</span><h3>{project.name}</h3><p>{project.description}</p></div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
            <Reveal className="project-archive">
              <div className="project-archive__heading"><h3>Project archive</h3><p>Open a project to see its photographs.</p></div>
              {projectAlbums.map((project) => (
                <details className="project-album" name="project-albums" key={project.name}>
                  <summary>
                    <span className="project-album__thumb"><Image quality={90} src={project.photos[0].src} alt="" fill sizes="76px" /></span>
                    <span className="project-album__name"><strong>{project.name}</strong><span>{project.label}</span></span>
                    <span className="project-album__count">{project.photos.length} {project.photos.length === 1 ? "photo" : "photos"}</span><span className="disclosure-plus"><Plus size={20} aria-hidden="true" /></span>
                  </summary>
                  <div className="project-album__content"><PhotoGallery photos={project.photos} title={project.name} /></div>
                </details>
              ))}
              <details className="project-album project-album--records">
                <summary><span className="project-album__name"><strong>Further documented installations</strong><span>Project records</span></span><span className="disclosure-plus"><Plus size={20} aria-hidden="true" /></span></summary>
                <div className="project-album__content project-records"><p>Lt. Col. Solamo Residence <strong>24 kW / 50 kWh · Hybrid + battery</strong></p><p>Kapalong Banana Plantation <strong>30 kW · Grid-tied</strong></p><p>Encar Resort <strong>18 kW / 36 kWh · Hybrid + battery</strong></p><p>Leon Evelyn Residence <strong>12 kW · Hybrid</strong></p></div>
              </details>
            </Reveal>
          </div>
        </section>

        <section className="section about" id="about" aria-labelledby="about-title">
          <div className="shell about__grid">
            <ParallaxFrame className="about__media">
              <Image
                quality={90}
                src="/projects/4k/field-team.webp"
                alt="Solar fieldwork team wearing protective equipment on site"
                fill
                sizes="(max-width: 900px) 100vw, (max-width: 1280px) 48vw, 580px"
              />
            </ParallaxFrame>
            <Reveal className="about__content">
              <h2 id="about-title">Experience in power generation</h2>
              <p className="about__lead">
                FRO Solar brings 28 years of industry expertise to solar and power-generation projects in the Philippines.
              </p>
              <p>
                That experience includes project management, installation, testing, commissioning, operation, and maintenance across Iraq, Kurdistan, Afghanistan, Lebanon, Saudi Arabia, Israel, and Jordan.
              </p>
              <ul className="experience-scope"><li>Gas, diesel, HFO, and solar technologies</li><li>Residential, commercial, and industrial projects</li></ul>
              <dl className="experience-notes">
                <div><dt>Industry experience</dt><dd>28 years</dd></div>
                <div><dt>Largest plant commissioned</dt><dd>175 MW</dd></div>
                <div><dt>Documented solar projects</dt><dd>10</dd></div>
                <div><dt>International field locations</dt><dd>7</dd></div>
              </dl>
            </Reveal>
          </div>
          <div className="shell">
            <OrganizationChart />
          </div>
        </section>

        <section className="fieldwork" id="fieldwork" aria-label="Fieldwork photographs">
          <div className="shell"><details className="fieldwork-index"><summary>View fieldwork photographs <ChevronDown size={20} aria-hidden="true" /></summary><PhotoGallery photos={fieldPhotos} title="Solar fieldwork" /></details></div>
        </section>

        <section className="section process" id="process" aria-labelledby="process-title">
          <div className="shell">
            <Reveal className="section-heading section-heading--split">
              <div>
                <h2 id="process-title">From assessment to installation</h2>
              </div>
              <p>Four stages, from the first conversation to testing and handover.</p>
            </Reveal>
            <ProcessTimeline />
            <Reveal className="process-cta" delay={0.12}>
              <p><strong>Not sure where to begin?</strong> The estimator gives you a useful starting point before a site assessment.</p>
              <a className="text-link" href="#estimator">Estimate your system <ArrowRight size={17} aria-hidden="true" /></a>
            </Reveal>
          </div>
        </section>

        <section className="estimator-section" id="estimator" aria-label="Solar system estimator">
          <SolarEstimator />
        </section>

        <section className="section credentials" id="credentials" aria-labelledby="credentials-title">
          <div className="shell">
            <Reveal className="section-heading section-heading--split">
              <div>
                <h2 id="credentials-title">Registration & qualifications</h2>
              </div>
              <p>Registration numbers and validity dates are available below.</p>
            </Reveal>
            <StaggerGroup className="credential-grid">
              {credentials.map((credential) => {
                return (
                  <StaggerItem as="article" key={credential.title}>
                    <h3>{credential.title}</h3>
                    <span>{credential.validity}</span>
                    <details className="credential-details"><summary>View registration details <ChevronDown size={16} aria-hidden="true" /></summary><p>{credential.detail}</p></details>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <Reveal className="shell contact__grid" amount={0.1}>
            <div className="contact__copy">
              <h2 id="contact-title">Let’s plan your installation.</h2>
              <p>Tell us your property location, typical electricity bill, and whether you need backup power. We’ll take it from there.</p>
              <EnquiryContactActions />
            </div>
            <address className="contact__details">
              <div><Phone size={19} aria-hidden="true" /><span><strong>Phone</strong><a href="tel:+63822720011">082 272 0011</a><a href="tel:+639063665473">0906 366 5473</a></span></div>
              <div><Mail size={19} aria-hidden="true" /><span><strong>Email</strong><a href="mailto:frosolar.energysolutions@gmail.com">frosolar.energysolutions@gmail.com</a></span></div>
              <div><MapPin size={19} aria-hidden="true" /><span><strong>Location</strong>Philippines</span></div>
            </address>
          </Reveal>
        </section>
      </main>
      </EnquiryProvider>

      <footer className="footer">
        <div className="shell footer__inner">
          <a className="brand brand--footer" href="#home" aria-label="Back to top">
            <span className="brand__mark"><Image quality={90} src="/fro-logo-transparent.png" alt="" width={48} height={48} /></span>
            <span className="brand__copy"><strong>FRO Solar</strong><span>Power Installation Services</span></span>
          </a>
          <p>Empowering your home with Sun&apos;s brilliance.</p>
          <p>&copy; {new Date().getFullYear()} FRO Solar. Philippines.</p>
        </div>
      </footer>
    </>
  );
}
