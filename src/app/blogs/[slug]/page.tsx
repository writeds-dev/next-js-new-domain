import Image from "next/image";
import Layout from "@/components/shared/layout";
import Form from "@/shared/form";
import Link from "next/link";
import axios from "axios";
import { notFound } from "next/navigation";
import React from "react";
import ContactExpert from "@/components/contract/Advertise/Advertise";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

// --- Icons ---
const FaCheckCircle = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

const FaCalendarAlt = () => (
    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
)

const FaUser = () => (
    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
)

// --- Interfaces ---
interface BlogImage {
  imageUrl: {
    original: string;
    key: string;
  };
  altText: string;
}

interface BlogBlockData {
  level?: number;
  text?: string;
  style?: string;
  items?: string[];
  caption?: string;
  file?: { url?: string };
}

interface BlogBlock {
  type: string;
  id: string;
  data: BlogBlockData;
}

interface BlogData {
  _id: string;
  urlSlug: string;
  title: string;
  shortDescription: string;
  metaData: {
    title: string;
    description: string;
    keyword: string;
    faqSchema: unknown;
    generalSchema: unknown;
  };
  body: {
    blocks: BlogBlock[];
  };
  writer: {
    name: string;
    description: string;
    image: BlogImage;
  };
  activityDate: string;
  images: BlogImage;
}

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface FetchedData {
  blog: BlogData;
  blogList: BlogData[];
  toc: TocItem[];
}

interface BlogDetailProps {
  params: Promise<{ slug: string }>;
}

// --- Components ---

const DynamicHeading = ({ level, id, text }: { level: number; id: string; text: string }) => {
  const headingLevel = Math.min(Math.max(level, 1), 6);
  
  // Updated Styles for better Typography
  const baseClass = "font-bold text-gray-900 dark:text-white scroll-mt-24 group relative";
  
  const headingClasses = {
    1: `${baseClass} text-4xl mb-6 mt-10`,
    2: `${baseClass} text-3xl mb-5 mt-10 pb-2 border-b border-gray-100 dark:border-gray-800`,
    3: `${baseClass} text-2xl mb-4 mt-8`,
    4: `${baseClass} text-xl mb-4 mt-6`,
    5: `${baseClass} text-lg mb-3 mt-4`,
    6: `${baseClass} text-base mb-3 mt-4`
  };

  const className = headingClasses[headingLevel as keyof typeof headingClasses];

  // Common inner HTML with a hash link on hover
  const content = (
    <>
      <span dangerouslySetInnerHTML={{ __html: text }} />
      <a href={`#${id}`} className="absolute -left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-gray-400 hover:text-orange-600 transition-opacity p-1">
        #
      </a>
    </>
  );

  switch (headingLevel) {
    case 1: return <h1 id={id} className={className}>{content}</h1>;
    case 2: return <h2 id={id} className={className}>{content}</h2>;
    case 3: return <h3 id={id} className={className}>{content}</h3>;
    case 4: return <h4 id={id} className={className}>{content}</h4>;
    case 5: return <h5 id={id} className={className}>{content}</h5>;
    case 6: return <h6 id={id} className={className}>{content}</h6>;
    default: return <h2 id={id} className={className}>{content}</h2>;
  }
};

const TableOfContents = ({ toc }: { toc: TocItem[] }) => {
  if (toc.length <= 1) return null;

  return (
    <div className="hidden lg:block animate-fade-in-up">
      <div className="sticky top-24 bg-white dark:bg-[#1e1e1e] rounded-xl border border-gray-100 dark:border-gray-800 shadow-lg p-6 overflow-hidden">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2 border-b border-gray-100 dark:border-gray-700 pb-3">
            <span className="text-orange-600">✦</span> Contents
        </h2>
        <nav aria-label="Article sections">
          <ul className="space-y-1 max-h-[60vh] overflow-auto pr-2 custom-scrollbar">
            {toc.map((h) => (
              <li key={h.id}>
                <a
                  href={`#${h.id}`}
                  className={`block py-1.5 transition-all duration-200 text-sm hover:text-orange-600 dark:hover:text-orange-400 ${
                    h.level === 3 
                        ? "pl-6 text-gray-500 dark:text-gray-400 border-l-2 border-transparent hover:border-orange-200" 
                        : "pl-2 font-medium text-gray-700 dark:text-gray-300 border-l-2 border-transparent hover:border-orange-500"
                  }`}
                >
                  <span dangerouslySetInnerHTML={{__html: h.text.replace(/<[^>]*>?/gm, "").trim()}} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

const AuthorCard = ({ writer, date }: { writer: BlogData['writer'], date: string }) => {
    return (
        <div className="flex items-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700 mb-8 mt-12">
            <div className="relative">
                <Image 
                    src={writer.image?.imageUrl?.key || "/placeholder-avatar.jpg"} 
                    alt={writer.name}
                    width={64}
                    height={64}
                    className="rounded-full w-16 h-16 object-cover border-2 border-white shadow-md"
                />
            </div>
            <div className="ml-4 flex-1">
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">Written by</p>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-none mb-1">{writer.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-1">{writer.description}</p>
            </div>
        </div>
    )
}

// --- Data Fetching ---

async function getBlogData(slug: string): Promise<FetchedData> {
  try {
    const blogUrl = `https://api.tablacuisine.com/api/website/activity/${slug}?website=TABLACATERING`;
    const blogListUrl = `https://api.tablacuisine.com/api/website/activity?pagination=true&type=BLOG&page=1&limit=6&website=TABLACATERING`;

    const [blogResponse, blogListResponse] = await Promise.all([
      axios.get(blogUrl),
      axios.get(blogListUrl),
    ]);

    if (!blogResponse.data?.status) {
      notFound();
    }

    const blog: BlogData = blogResponse.data.data;
    const allBlogs: BlogData[] = blogListResponse.data.data;
    const blogList: BlogData[] = allBlogs.filter((res) => res._id !== blog._id);

    const toc: TocItem[] = blog.body.blocks
      .filter(
        (block) =>
          block.type === "header" &&
          block.data.text &&
          (block.data.level === 2 || block.data.level === 3)
      )
      .map((block) => ({
        id: block.id,
        text: block.data.text || "",
        level: block.data.level as number,
      }));

    return { blog, blogList, toc };
  } catch (error) {
    console.error("Error fetching blog data:", error);
    notFound();
  }
}

export async function generateMetadata({ params }: BlogDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const { blog } = await getBlogData(slug);

  if (!blog) return {};
  const baseUrl ="https://www.tablacatering.com";

  const title = blog.metaData.title || blog.title;
  const description = blog.metaData.description || blog.shortDescription;
  const imageUrl = blog.images.imageUrl.original;
  const keywords = blog.metaData.keyword.split(",").map((k) => k.trim());
  const url = `${baseUrl}/blogs/${slug}`;
  
  const activityDate = new Date(blog.activityDate).toISOString();

  return {
    title,
    description,
    keywords,
    authors: [{ name: blog.writer.name, url: "#" }],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      publishedTime: activityDate,
      authors: [blog.writer.name],
      images: [{ url: imageUrl, width: 1200, height: 630, alt: blog.images.altText }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

// --- Main Page Component ---

export default async function BlogDetail({ params }: BlogDetailProps) {
  const { slug } = await params;
  const { blog, blogList, toc } = await getBlogData(slug);

  const formattedDate = new Date(blog?.activityDate).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
  });

  return (
    <>
      {blog?.metaData?.faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: String(blog.metaData.faqSchema) }} key="faq-schema" />
      )}
      {blog?.metaData?.generalSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: String(blog.metaData.generalSchema) }} key="general-schema" />
      )}

      <Layout>
        {/* --- Hero Section with Overlay --- */}
        <section className="relative w-full h-[50vh] min-h-[400px] flex items-end justify-start bg-gray-900">
            <Image
                src={blog?.images?.imageUrl?.original}
                alt={blog?.images?.altText}
                fill
                className="object-cover opacity-60"
                priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 pb-12 sm:pb-16">
                {/* Breadcrumb inside Hero */}
                <nav className="flex mb-6 text-sm font-medium text-gray-300" aria-label="Breadcrumb">
                    <ol className="inline-flex items-center space-x-2">
                        <li><Link href="/" className="hover:text-orange-400 transition-colors">Home</Link></li>
                        <li className="text-gray-500">/</li>
                        <li><Link href="/blogs" className="hover:text-orange-400 transition-colors">Blogs</Link></li>
                        <li className="text-gray-500">/</li>
                        <li className="text-white truncate max-w-[200px]">{blog.title}</li>
                    </ol>
                </nav>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 max-w-4xl">
                    {blog.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-6 text-gray-200 text-sm sm:text-base">
                    <div className="flex items-center">
                        <FaUser />
                        <span className="ml-2 font-medium">{blog.writer.name}</span>
                    </div>
                    <div className="flex items-center">
                        <FaCalendarAlt />
                        <span className="ml-2">{formattedDate}</span>
                    </div>
                </div>
            </div>
        </section>

        {/* --- Main Content Area --- */}
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                
                {/* Left Column: Blog Content (8 cols) */}
                <article className="lg:col-span-8 w-full">
                    
                    {/* Intro / Short Description */}
                    <div className="mb-10 p-6 bg-orange-50 dark:bg-orange-900/10 border-l-4 border-orange-500 rounded-r-lg">
                        <p className="text-xl text-gray-700 dark:text-gray-300 italic leading-relaxed">
                            {blog.shortDescription}
                        </p>
                    </div>

                    {/* Blog Blocks */}
                    <div className="prose prose-lg dark:prose-invert prose-headings:text-gray-900 dark:prose-headings:text-white prose-a:text-orange-600 max-w-none">
                        {blog?.body?.blocks.map((elem) => {
                            switch (elem.type) {
                                case "header": {
                                    const level = elem.data.level || 2;
                                    return <DynamicHeading key={elem.id} level={level} id={elem.id} text={elem.data.text || ""} />;
                                }
                                case "paragraph":
                                    return (
                                        <p key={elem.id} id={elem.id} 
                                            className="text-gray-700 dark:text-gray-300 leading-8 mb-6 text-[18px]"
                                            dangerouslySetInnerHTML={{ __html: elem.data.text || "" }} 
                                        />
                                    );
                                case "list":
                                    const ListTag = elem.data.style === "unordered" ? "ul" : "ol";
                                    const listClass = elem.data.style === "unordered" ? "list-disc" : "list-decimal";
                                    return (
                                        <ListTag key={elem.id} className={`${listClass} pl-6 mb-6 space-y-2 text-gray-700 dark:text-gray-300`}>
                                            {elem.data.items?.map((item, i) => (
                                                <li key={i} className="pl-2 leading-7" dangerouslySetInnerHTML={{ __html: item }} />
                                            ))}
                                        </ListTag>
                                    );
                                case "image":
                                    return (
                                        <figure key={elem.id} className="my-10">
                                            <Image
                                                width={800}
                                                height={500}
                                                className="w-full rounded-2xl shadow-lg"
                                                src={elem.data.file?.url || ""}
                                                alt={elem.data.caption || "Blog image"}
                                            />
                                            {elem.data.caption && (
                                                <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                                                    {elem.data.caption}
                                                </figcaption>
                                            )}
                                        </figure>
                                    );
                                default:
                                    return null;
                            }
                        })}
                    </div>

                    {/* Author Box */}
                    <AuthorCard writer={blog.writer} date={formattedDate} />
                    
                    {/* Inquiry Form Area */}
                    <div className="mt-12 p-8 bg-white dark:bg-[#1e1e1e] border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm">
                        <h3 className="text-2xl font-bold mb-6 text-center">Looking for Catering?</h3>
                        <div className="blog-form">
                            <Form />
                        </div>
                    </div>
                </article>

                {/* Right Column: Sidebar (4 cols) */}
                <aside className="lg:col-span-4 space-y-8">
                    
                    {/* Table of Contents */}
                    <TableOfContents toc={toc} />

                    {/* Featured Posts */}
                    <div className="bg-white fixed dark:bg-[#1e1e1e] rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm p-6 sticky top-[30rem]">
                         <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-100 dark:border-gray-700 pb-3">
                            Featured Stories
                        </h3>
                        <div className="space-y-6">
                            {blogList.slice(0, 4).map((b) => (
                                <Link key={b._id} href={`/blogs/${b.urlSlug}`} className="group flex gap-4 items-start">
                                    <div className="shrink-0 w-24 h-24 relative overflow-hidden rounded-lg">
                                        <Image
                                            src={b.images.imageUrl.original}
                                            alt={b.images.altText || "Blog"}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white leading-tight mb-2 group-hover:text-orange-600 transition-colors line-clamp-2">
                                            {b.title}
                                        </h4>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                                            {b.shortDescription}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Ad Component */}
                    <div className="mt-8">
                        <ContactExpert />
                    </div>

                </aside>
            </div>
        </div>
      </Layout>
    </>
  );
}