import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyBody } from "@/components/case-study/CaseStudyBody";
import { CaseStudyFooterNav } from "@/components/case-study/CaseStudyFooterNav";
import { CaseStudyHeader } from "@/components/case-study/CaseStudyHeader";
import { CaseStudyToc } from "@/components/case-study/CaseStudyToc";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import {
  CASE_STUDIES,
  CASE_STUDIES_BY_SLUG,
  getCaseStudyBySlug,
} from "@/data/case-studies";
import { SITE_IDENTITY } from "@/data/profile";
import {
  buildAbsoluteUrl,
  buildCanonicalAlternates,
  buildSocialImage,
  getCaseStudySocialImage,
  SITE_LOCALE,
} from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((caseStudy) => ({
    slug: caseStudy.slug,
  }));
}

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) {
    return {
      title: "Proyecto no encontrado",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const routePath = `/proyectos/${caseStudy.slug}`;
  const fullTitle = `${caseStudy.seo.title} | ${SITE_IDENTITY.fullName}`;
  const canonicalUrl = buildAbsoluteUrl(routePath);
  const alternates = buildCanonicalAlternates(routePath);
  const socialImage =
    getCaseStudySocialImage(caseStudy.slug) ??
    buildSocialImage(caseStudy.screenshots[0]);

  return {
    title: caseStudy.seo.title,
    description: caseStudy.seo.description,
    authors: [{ name: SITE_IDENTITY.fullName }],
    ...(alternates ? { alternates } : {}),
    openGraph: {
      title: fullTitle,
      description: caseStudy.seo.description,
      siteName: SITE_IDENTITY.fullName,
      locale: SITE_LOCALE.openGraph,
      type: "article",
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      ...(socialImage ? { images: [socialImage] } : {}),
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title: fullTitle,
      description: caseStudy.seo.description,
      ...(socialImage ? { images: [socialImage] } : {}),
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  const otherCaseStudy = CASE_STUDIES_BY_SLUG[caseStudy.nextSlug];

  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-ink-primary">
      <Navbar />

      <main
        id="contenido-principal"
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        <CaseStudyHeader caseStudy={caseStudy} />

        <div className="py-12 sm:py-16 lg:py-20">
          <Container>
            <div className="lg:grid lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-3">
                <CaseStudyToc
                  items={caseStudy.toc}
                  projectName={caseStudy.shortName}
                />
              </div>

              <article className="min-w-0 lg:col-span-9">
                <CaseStudyBody caseStudy={caseStudy} />
              </article>
            </div>
          </Container>
        </div>

        <CaseStudyFooterNav
          currentCaseStudy={caseStudy}
          otherCaseStudy={otherCaseStudy}
        />
      </main>

      <Footer />
    </div>
  );
}
