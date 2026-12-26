import type { ReactNode } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { Router } from "wouter";
import { SITE_URL } from "@/components/seo";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfUse from "@/pages/terms-of-use";
import { privacySeo, termsSeo, type PolicySeo } from "./seo";

// Usado só no build (scripts/service-shell.mjs): política e termos com texto e
// metadados próprios no HTML.
function renderPage({ title, description, path, lastmod }: PolicySeo, page: ReactNode) {
  const url = `${SITE_URL}${path}`;
  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </>,
  );
  return { path, url, lastmod, head, content: renderToString(<Router ssrPath={path}>{page}</Router>) };
}

export function renderPages() {
  return [renderPage(privacySeo, <PrivacyPolicy />), renderPage(termsSeo, <TermsOfUse />)];
}
