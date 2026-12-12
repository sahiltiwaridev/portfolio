import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SectionDivider from "@/components/Sectiondivider";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import {
  PAGES,
  PERSON_ID,
  absoluteUrl,
  breadcrumbNode,
  buildMetadata,
} from "@/lib/seo";
import FreelanceForm from "@/components/FreelanceForm";

export const metadata = buildMetadata({ ...PAGES.freelance });

const pageLinkStyles = "flex items-center gap-2 text-lg md:text-xl";
const arrowStyles = "transition-transform duration-200 group-hover:-rotate-45";

export default function Freelance() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="w-11/12 md:w-1/2 flex flex-col mx-auto gap-8 py-6 flex-1">
        <JsonLd
          graph={[
            {
              "@type": "Service",
              name: "Freelance web, mobile and desktop development",
              url: absoluteUrl(PAGES.freelance.path),
              description: PAGES.freelance.description,
              serviceType: "Software development",
              provider: { "@id": PERSON_ID },
              areaServed: "Worldwide",
            },
            breadcrumbNode([
              { name: "Home", path: PAGES.home.path },
              { name: "Freelance", path: PAGES.freelance.path },
            ]),
          ]}
        />
        <Header headername="Work with me (Freelance)" />
        <article className="flex flex-col gap-6">
          <SectionDivider title="intro" />
          <p>
            No client list yet. Want to be the first one? You’d get my full
            attention, because nobody else is competing for it.
          </p>
          <SectionDivider title="the honest part" />
          <p>
            Right now I don’t have any client work to show. Yeah, nobody has
            given me any yet. But I’m open to projects, and I’d rather prove
            myself on your problem than fill this page with testimonials I wrote
            myself.
          </p>
          <SectionDivider title="what can i build" />
          <ul className="flex flex-col gap-2 list-disc pl-6">
            <li>Websites and web apps with React, Next.js and TypeScript</li>
            <li>Mobile apps with React Native</li>
            <li>Desktop apps with Electron</li>
            <li>Backends with NestJS, PostgreSQL and MongoDB</li>
          </ul>
          <SectionDivider title="how it works" />
          <ul className="flex flex-col gap-2 list-decimal pl-6">
            <li>
              Drop your details and your idea in the form below. Short is fine,
              we’ll sharpen it together.
            </li>
            <li>
              I reply with questions, a rough scope and a timeline. If I’m not
              the right fit, I’ll say so.
            </li>
            <li>
              We agree, I build, and you get regular updates instead of a
              surprise at the end.
            </li>
          </ul>
          <SectionDivider title="proof i can ship" />
          <p>
            Linkly is a full app I built end to end, from the idea to a
            downloadable APK. It’s the closest thing I have to a client project,
            and the code is public if you want to judge it yourself.
          </p>
          <nav aria-label="Project navigation">
            <ul aria-label="Social links">
              <li>
                <Link
                  href="https://hashnode.com/@sahiltiwari"
                  className="group"
                >
                  <div className={pageLinkStyles}>
                    <ArrowRight className={arrowStyles} aria-hidden="true" />
                    <span>Read how it was built</span>
                  </div>
                </Link>
              </li>
              <li>
                <Link
                  href="https://linkly-website.vercel.app/"
                  className="group"
                >
                  <div className={pageLinkStyles}>
                    <ArrowRight className={arrowStyles} aria-hidden="true" />
                    <span>Download APK</span>
                  </div>
                </Link>
              </li>
              <li>
                <Link
                  href="https://github.com/sahiltiwaridev/linkly"
                  className="group"
                >
                  <div className={pageLinkStyles}>
                    <ArrowRight className={arrowStyles} aria-hidden="true" />
                    <span>Source</span>
                  </div>
                </Link>
              </li>
            </ul>
          </nav>

          <SectionDivider title="got an idea?" />
          <p>
            Drop me your contact details and your idea in short. I’ll get back
            to you within a day or two.
          </p>
          <FreelanceForm />
        </article>
      </main>
      <Footer />
    </div>
  );
}
