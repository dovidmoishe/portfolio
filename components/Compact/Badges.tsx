import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiDatabase } from "react-icons/fi";
import { SiGo, SiJavascript, SiKotlin, SiPython, SiRust, SiSolidity, SiSwift, SiTypescript } from "react-icons/si";
import { getProjectBySlug, getProjectsViewModel } from "@/features/projects/store";
import { languages } from "@/features/stack/service";
import DetailPill from "./DetailPill";

const tools = {
  TypeScript: [SiTypescript, "https://www.typescriptlang.org/docs/"],
  JavaScript: [SiJavascript, "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
  Rust: [SiRust, "https://www.rust-lang.org/learn"],
  Swift: [SiSwift, "https://www.swift.org/documentation/"],
  Kotlin: [SiKotlin, "https://kotlinlang.org/docs/home.html"],
  Go: [SiGo, "https://go.dev/doc/"],
  Python: [SiPython, "https://docs.python.org/3/"],
  SQL: [FiDatabase, "https://www.postgresql.org/docs/current/tutorial-sql.html"],
  Solidity: [SiSolidity, "https://docs.soliditylang.org/"],
} as const;

export function Language({ name }: { name: keyof typeof tools }) {
  const [Icon, url] = tools[name];
  const projects = getProjectsViewModel().projects.filter(project =>
    project.technologies.some(tech => tech.name === name || (name === "SQL" && tech.name === "PostgreSQL"))
  );
  const color = languages.find(item => item.name === name)?.color;
  return (
    <DetailPill name={name} icon={<Icon size={17} color={color} className={name === "JavaScript" ? "bg-black" : name === "TypeScript" ? "bg-white" : ""} />}>
      {projects.length > 0 && <span className="mb-1 block text-foreground/60">Built with {name}</span>}
      {projects.map(project => (
        <Link key={project.slug} href={`/projects/${project.slug}`} className="flex items-center justify-between border-b border-border py-2 hover:underline">
          {project.name}<FiArrowUpRight />
        </Link>
      ))}
      <a href={url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 py-1 text-foreground/70 hover:text-foreground">
        {name} documentation <FiArrowUpRight />
      </a>
    </DetailPill>
  );
}

export function Product({ slug }: { slug: string }) {
  const product = getProjectBySlug(slug);
  if (!product?.logoSrc) return product?.name ?? slug;
  return (
    <DetailPill name={product.name} icon={<Image src={product.logoSrc} alt="" width={18} height={18} className="size-[18px] rounded-[5px] object-cover" />}>
      <Image src={product.previewImage} alt={`${product.name} interface`} width={560} height={315}
        className="mb-3 aspect-video w-full rounded-lg object-cover object-top" />
      <span className="block text-foreground/75">{product.shortDescription ?? product.description}</span>
      <span className="mt-3 flex items-center gap-2">
        <Link href={`/projects/${slug}`} className="portfolio-action bg-foreground text-background">Case study</Link>
        <a href={product.link} target="_blank" rel="noreferrer" className="portfolio-action bg-surface-muted">Visit <FiArrowUpRight /></a>
      </span>
    </DetailPill>
  );
}
