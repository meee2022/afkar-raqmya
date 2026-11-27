import {
  ArrowLeft,
  ArrowUpLeft,
  Monitor,
  Smartphone,
  PenTool,
  Presentation,
  Clapperboard,
  Mail,
  Code2,
  BookOpen,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { AgencyProject } from "../../shared/projects";

export function ServiceIcon({ name }: { name: string }) {
  const Icon =
    {
      web: Monitor,
      app: Smartphone,
      brand: PenTool,
      slides: Presentation,
      video: Clapperboard,
      invite: Mail,
      sys: Code2,
      research: BookOpen,
    }[name] ?? Monitor;
  return <Icon size={25} strokeWidth={1.5} aria-hidden="true" />;
}
export function PageIntro({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="page-intro">
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  );
}
export function ProjectTile({
  project,
  large = false,
  headingLevel = "h3",
}: {
  project: AgencyProject;
  large?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className={`project-tile ${large ? "project-tile-large" : ""}`}>
      <div
        className={`project-image ${project.phone ? "project-image-phone" : ""}`}
      >
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={`واجهة ${project.titleAr}`}
            loading="lazy"
            decoding="async"
            width={1200}
            height={800}
          />
        ) : (
          <div className="project-image-empty">
            <ServiceIcon name="web" />
            <span>{project.titleAr}</span>
          </div>
        )}
      </div>
      <div className="project-caption">
        <span className="project-category">{project.category}</span>
        <Heading className="project-title">
          <Link to={`/portfolio/${project.slug || project._id}`}>
            <bdi>{project.titleAr.split(" — ")[0]}</bdi>
          </Link>
        </Heading>
        <span className="project-open" aria-hidden="true">
          <ArrowUpLeft size={22} strokeWidth={1.4} aria-hidden="true" />
        </span>
        <p>{project.descriptionAr}</p>
      </div>
    </article>
  );
}
export function ProjectSkeletons({ selected = false }: { selected?: boolean }) {
  return (
    <div
      className={selected ? "selected-grid" : "project-grid portfolio-grid"}
      role="status"
    >
      <div
        className={
          selected ? "skeleton-project project-tile-large" : "skeleton-project"
        }
      />
      <div className="skeleton-project" />
      {selected && <div className="skeleton-project" />}
      <span className="sr-only">جارٍ تحميل الأعمال…</span>
    </div>
  );
}
export function StudioCta() {
  return (
    <section className="studio-cta">
      <div className="container cta-inner">
        <div>
          <h2>كل فكرة تستحق عالمًا.</h2>
          <p>شاركنا ما تطمح إليه، ولنبدأ من الخطوة المناسبة لمشروعك.</p>
        </div>
        <Link className="button button-cream" to="/contact">
          نتحدث عن مشروعك <ArrowLeft size={20} aria-hidden="true" />
        </Link>
        <img
          src="/cw-globe-ondark.svg"
          alt=""
          className="cta-mark"
          width={330}
          height={330}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
