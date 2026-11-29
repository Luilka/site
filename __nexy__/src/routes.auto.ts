// @ts-nocheck
export type NexyRoute = {
  path: string;
  file: string;
  layout: string | null;
  layouts: string[];
  params: string[];
  csr: boolean;
};

export const NEXY_ROUTES: NexyRoute[] = [
  { path: "/", file: "/src/routes/index.tsx", layout: "/src/routes/layout.tsx", layouts: ["/src/routes/layout.tsx"], params: [], csr: true },
  { path: "/{lang}/about", file: "/src/routes/[lang]/about.tsx", layout: "/src/routes/layout.tsx", layouts: ["/src/routes/layout.tsx"], params: ["lang"], csr: true },
  { path: "/{lang}/blog/{slug}", file: "/src/routes/[lang]/blog/[slug].tsx", layout: "/src/routes/layout.tsx", layouts: ["/src/routes/layout.tsx"], params: ["lang", "slug"], csr: true },
  { path: "/{lang}/blog", file: "/src/routes/[lang]/blog/index.tsx", layout: "/src/routes/layout.tsx", layouts: ["/src/routes/layout.tsx"], params: ["lang"], csr: true },
  { path: "/{lang}/contact", file: "/src/routes/[lang]/contact.tsx", layout: "/src/routes/layout.tsx", layouts: ["/src/routes/layout.tsx"], params: ["lang"], csr: true },
  { path: "/{lang}/dependencies", file: "/src/routes/[lang]/dependencies.py", layout: "/src/routes/layout.tsx", layouts: [], params: ["lang"], csr: true },
  { path: "/{lang}/job", file: "/src/routes/[lang]/job.tsx", layout: "/src/routes/layout.tsx", layouts: ["/src/routes/layout.tsx"], params: ["lang"], csr: true },
  { path: "/{lang}/products/{slug}", file: "/src/routes/[lang]/products/[slug].tsx", layout: "/src/routes/layout.tsx", layouts: ["/src/routes/layout.tsx"], params: ["lang", "slug"], csr: true },
  { path: "/{lang}/products", file: "/src/routes/[lang]/products/index.tsx", layout: "/src/routes/layout.tsx", layouts: ["/src/routes/layout.tsx"], params: ["lang"], csr: true },
  { path: "/{lang}/services/{slug}", file: "/src/routes/[lang]/services/[slug].tsx", layout: "/src/routes/layout.tsx", layouts: ["/src/routes/layout.tsx"], params: ["lang", "slug"], csr: true },
  { path: "/{lang}/services", file: "/src/routes/[lang]/services/index.tsx", layout: "/src/routes/layout.tsx", layouts: ["/src/routes/layout.tsx"], params: ["lang"], csr: true },
  { path: "/{lang}/work/{slug}", file: "/src/routes/[lang]/work/[slug].tsx", layout: "/src/routes/layout.tsx", layouts: ["/src/routes/layout.tsx"], params: ["lang", "slug"], csr: true },
  { path: "/{lang}/works", file: "/src/routes/[lang]/works.tsx", layout: "/src/routes/layout.tsx", layouts: ["/src/routes/layout.tsx"], params: ["lang"], csr: true },
  { path: "/{lang}", file: "/src/routes/[lang]/index.tsx", layout: "/src/routes/layout.tsx", layouts: ["/src/routes/layout.tsx"], params: ["lang"], csr: true },
];

export type Route = "/" | `/${string}/about` | `/${string}/blog/${string}` | `/${string}/blog` | `/${string}/contact` | `/${string}/dependencies` | `/${string}/job` | `/${string}/products/${string}` | `/${string}/products` | `/${string}/services/${string}` | `/${string}/services` | `/${string}/work/${string}` | `/${string}/works` | `/${string}`;
