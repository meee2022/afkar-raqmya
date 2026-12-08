import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { loadEnv } from "vite";
import { ConvexHttpClient } from "convex/browser";
import { makeFunctionReference } from "convex/server";

const env = {
  ...loadEnv("production", process.cwd(), "VITE_"),
  ...process.env,
};
const origin = env.VITE_SITE_URL?.replace(/\/$/, "");
if (
  origin &&
  (!origin.startsWith("https://") || new URL(origin).origin !== origin)
)
  throw new Error(
    "VITE_SITE_URL must be the official HTTPS origin without a path.",
  );
const site = "كود وورلد";
const routes = [
  {
    path: "/",
    title: "Code World",
    description:
      "كود وورلد. برامج ومواقع وتطبيقات وفيديو وأبحاث وعروض تقديمية وهوية بصرية، من الفكرة إلى الإطلاق.",
  },
  {
    path: "/services",
    title: "خدماتنا",
    description:
      "خدمات كود وورلد: المواقع والتطبيقات والبرامج والأنظمة والهوية البصرية والعروض التقديمية والفيديو والأبحاث والدعوات الرقمية.",
  },
  {
    path: "/portfolio",
    title: "أعمالنا",
    description:
      "اكتشف أعمال كود وورلد، من المواقع والتطبيقات إلى الهويات البصرية.",
  },
  {
    path: "/packages",
    title: "الباقات والأسعار",
    description:
      "اختر الباقة المناسبة لمشروعك مع كود وورلد، وناقش نطاق العمل والمخرجات.",
  },
  {
    path: "/about",
    title: "من نحن",
    description:
      "تعرّف على كود وورلد وطريقتنا في تحويل الأفكار إلى تجارب رقمية.",
  },
  {
    path: "/contact",
    title: "تواصل معنا",
    description:
      "شارك كود وورلد تفاصيل مشروعك عبر النموذج أو تواصل مباشرة عبر واتساب.",
  },
  {
    path: "/terms",
    title: "الشروط والأحكام",
    description: "شروط استخدام موقع كود وورلد وطلب خدماتها والدفع والتسليم.",
  },
  {
    path: "/refund-policy",
    title: "سياسة الاسترجاع والإلغاء",
    description: "متى يمكن إلغاء الطلب واسترداد المبلغ لدى كود وورلد، ومدة الاسترداد.",
  },
  {
    path: "/complaints",
    title: "الشكاوى وحماية المستهلك",
    description: "طريقة رفع شكوى لدى كود وورلد ومدة الرد والتزاماتنا تجاه العملاء.",
  },
  {
    path: "/privacy",
    title: "سياسة الخصوصية",
    description: "ما البيانات التي تجمعها كود وورلد وكيف تستخدمها وحقوقك فيها.",
  },
];
const escape = (value) =>
  value.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const dist = resolve("dist");
const template = await readFile(resolve(dist, "index.html"), "utf8");
if (origin && env.VITE_CONVEX_URL) {
  try {
    const client = new ConvexHttpClient(env.VITE_CONVEX_URL);
    const rows = await Promise.race([
      client.query(makeFunctionReference("projects:list"), {}),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("timeout")), 8000),
      ),
    ]);
    for (const row of rows)
      if (row.slug && /^[a-zA-Z0-9-]+$/.test(row.slug))
        routes.push({
          path: `/portfolio/${row.slug}`,
          title: row.titleAr,
          description: row.descriptionAr,
          image: row.imageUrl,
        });
  } catch {
    console.warn(
      "Project SEO snapshots skipped: public project data unavailable. Main routes generated.",
    );
  }
}
for (const route of routes) {
  const title = `${route.title} | ${site}`;
  let html = template.replace(
    /<title>[^<]*<\/title>/,
    `<title>${escape(title)}</title>`,
  );
  for (const key of ["description", "og:description", "twitter:description"])
    html = html.replace(
      new RegExp(
        `(<meta[^>]+(?:name|property)="${key}"[^>]+content=")[^"]*(")`,
      ),
      `$1${escape(route.description)}$2`,
    );
  for (const key of ["og:title", "twitter:title"])
    html = html.replace(
      new RegExp(
        `(<meta[^>]+(?:name|property)="${key}"[^>]+content=")[^"]*(")`,
      ),
      `$1${escape(title)}$2`,
    );
  if (origin) {
    const image = route.image
      ? new URL(route.image, origin).href
      : `${origin}/og-image.png`;
    html = html.replace(
      /((?:property="og:image"|name="twitter:image")\s+content=")[^"]*/g,
      `$1${escape(image)}`,
    );
    const org = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: site,
      alternateName: "Code World",
      legalName: "Code World for Digital and Software Solutions W.L.L.",
      identifier: { "@type": "PropertyValue", propertyID: "Qatar C.R.", value: "259466" },
      url: origin,
      logo: `${origin}/cw-globe.svg`,
      areaServed: "QA",
      email: "info@codeworld.qa",
      telephone: "+97466488228",
    }).replace(/</g, "\\u003c");
    html = html.replace(
      "</head>",
      `<link rel="canonical" href="${escape(origin + route.path)}" /><meta property="og:url" content="${escape(origin + route.path)}" /><script type="application/ld+json">${org}</script></head>`,
    );
  }
  const dir = route.path === "/" ? dist : resolve(dist, route.path.slice(1));
  await mkdir(dir, { recursive: true });
  await writeFile(resolve(dir, "index.html"), html);
}
await writeFile(
  resolve(dist, "robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /admin\n${origin ? `\nSitemap: ${origin}/sitemap.xml\n` : ""}`,
);
if (origin)
  await writeFile(
    resolve(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((r) => `<url><loc>${escape(origin + r.path)}</loc></url>`).join("")}</urlset>`,
  );
else {
  await rm(resolve(dist, "sitemap.xml"), { force: true });
  console.warn(
    "Official domain is not set. Configure VITE_SITE_URL before publishing; legacy domains are never assumed.",
  );
}
console.log(`SEO metadata prepared for ${routes.length} routes.`);
