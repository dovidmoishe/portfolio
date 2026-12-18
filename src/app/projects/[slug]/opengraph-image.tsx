import { ImageResponse } from "next/og";
import { getProjectBySlug, getProjectsViewModel } from "@/features/projects/store";
import { OgFrame, ogFonts, ogImage, ogSize } from "@/lib/og";

export const alt = "Case study by Dave Baiye";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getProjectsViewModel().projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const [fonts, logo, preview] = await Promise.all([ogFonts(), ogImage(project?.logoSrc), ogImage(`/og/${slug}.jpg`)]);
  const name = project?.name ?? "Case study";
  const line = project?.shortDescription ?? project?.description ?? "";

  return new ImageResponse(
    (
      <OgFrame>
        <div style={{ display: "flex", flexDirection: "column", padding: "72px 104px", width: preview ? 640 : 1000 }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 3, color: "rgba(28,26,22,0.45)" }}>CASE STUDY</div>
          <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 36 }}>
            {logo && <img src={logo} width={88} height={88} style={{ borderRadius: 22, objectFit: "cover" }} alt="" />}
            <div style={{ fontFamily: "Serif", fontSize: 104, lineHeight: 1 }}>{name}</div>
          </div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 26, lineHeight: 1.5, color: "rgba(28,26,22,0.62)" }}>{line}</div>
          {project?.role && (
            <div style={{ display: "flex", marginTop: 28, alignSelf: "flex-start", padding: "6px 16px", borderRadius: 999, border: "2px dashed rgba(60,45,20,0.2)", fontSize: 20, color: "rgba(28,26,22,0.7)" }}>
              {project.role}
            </div>
          )}
        </div>
        {preview && (
          <img
            src={preview}
            width={600}
            height={375}
            alt=""
            style={{ position: "absolute", right: -70, top: 150, borderRadius: 18, border: "2px solid rgba(60,45,20,0.14)", objectFit: "cover", objectPosition: "top" }}
          />
        )}
      </OgFrame>
    ),
    { ...size, fonts }
  );
}
