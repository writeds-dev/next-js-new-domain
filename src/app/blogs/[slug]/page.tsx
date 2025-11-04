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

// ----------------------------------------------------------------------
// Utility For Dynamic Headings
// ----------------------------------------------------------------------

const FaCheckCircle = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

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

// ----------------------------------------------------------------------
// Dynamic Heading Component
// ----------------------------------------------------------------------

const DynamicHeading = ({ level, id, text }: { level: number; id: string; text: string }) => {
  const headingLevel = Math.min(Math.max(level, 1), 6);
  
  const headingClasses = {
    1: "text-4xl font-bold mb-6 text-gray-800 dark:text-white pt-2",
    2: "text-3xl font-semibold mb-5 text-gray-800 dark:text-white pt-2",
    3: "text-2xl font-semibold mb-4 text-gray-800 dark:text-white pt-2",
    4: "text-xl font-semibold mb-4 text-gray-800 dark:text-white pt-2",
    5: "text-lg font-semibold mb-3 text-gray-800 dark:text-white pt-2",
    6: "text-base font-semibold mb-3 text-gray-800 dark:text-white pt-2"
  };

  const className = headingClasses[headingLevel as keyof typeof headingClasses];

  switch (headingLevel) {
    case 1:
      return <h1 id={id} className={className} dangerouslySetInnerHTML={{ __html: text }} />;
    case 2:
      return <h2 id={id} className={className} dangerouslySetInnerHTML={{ __html: text }} />;
    case 3:
      return <h3 id={id} className={className} dangerouslySetInnerHTML={{ __html: text }} />;
    case 4:
      return <h4 id={id} className={className} dangerouslySetInnerHTML={{ __html: text }} />;
    case 5:
      return <h5 id={id} className={className} dangerouslySetInnerHTML={{ __html: text }} />;
    case 6:
      return <h6 id={id} className={className} dangerouslySetInnerHTML={{ __html: text }} />;
    default:
      return <h2 id={id} className={className} dangerouslySetInnerHTML={{ __html: text }} />;
  }
};

// ----------------------------------------------------------------------
// Table of Contents
// ----------------------------------------------------------------------

const TableOfContents = ({ toc }: { toc: TocItem[] }) => {
  if (toc.length <= 1) return null;

  return (
    <div className="hidden xl:block">
      <aside className="sticky top-24 bg-gradient-to-tr from-gray-100 via-white to-gray-200 border p-4">
        <h2 className="text-xl bg-red-800 text-white p-4 mb-3 flex items-center gap-2">
          ✦︎ Blog Highlights
        </h2>
        <nav aria-label="Article sections">
          <ul className="space-y-2 max-h-[70vh] overflow-auto pr-1 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            {toc.map((h) => (
              <div key={h.id}>
                <a
                  href={`#${h.id}`}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md transition bg-white hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:underline ${
                    h.level === 3 ? "pl-6 text-sm" : "pl-3 font-medium"
                  }`}
                >
                  <span className="flex items-center justify-center h-7 w-7 rounded-full text-green-500 transition-transform duration-200 ease-in-out hover:scale-110">
                    <FaCheckCircle size={16} />
                  </span>
                  <span
                    className="font-normal text-gray-800"
                    dangerouslySetInnerHTML={{
                      __html: h.text.replace(/<[^>]*>?/gm, "").trim(),
                    }}
                  />
                </a>
              </div>
            ))}
          </ul>
        </nav>
      </aside>
    </div>
  );
};

// ----------------------------------------------------------------------
// Data Fetching
// ----------------------------------------------------------------------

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

// ----------------------------------------------------------------------
// Metadata Generation
// ----------------------------------------------------------------------

export async function generateMetadata({ params }: BlogDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const { blog } = await getBlogData(slug);

  if (!blog) return {};

  const title = blog.metaData.title || blog.title;
  const description = blog.metaData.description || blog.shortDescription;
  const imageUrl = blog.images.imageUrl.original;
  const keywords = blog.metaData.keyword.split(",").map((k) => k.trim());
  const url = `/blogs/${slug}`;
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
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: blog.images.altText,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

// ----------------------------------------------------------------------
// Main Page Component
// ----------------------------------------------------------------------

export default async function BlogDetail({ params }: BlogDetailProps) {
  const { slug } = await params;
  const { blog, blogList, toc } = await getBlogData(slug);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <>
      {blog?.metaData?.faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: String(blog.metaData.faqSchema) }}
          key="faq-schema"
        />
      )}

      {blog?.metaData?.generalSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: String(blog.metaData.generalSchema) }}
          key="general-schema"
        />
      )}

      <Layout>
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex mt-30 pt-6 bread-outer" aria-label="Breadcrumb">
            <ol className="inline-flex flex-wrap items-start space-x-1 md:space-x-2 rtl:space-x-reverse">
              <li className="inline-flex items-center">
                <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-700 dark:text-white hover:text-red-900">
                  <svg
                    className="w-3 h-3 me-2.5"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
                  </svg>
                  Home
                </Link>
              </li>
              <li>
                <div className="flex items-center">
                  <svg
                    className="rtl:rotate-180 w-3 h-3 text-gray-400 mx-1"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 6 10"
                  >
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                  </svg>
                  <Link href="/blogs" className="ms-1 text-sm font-medium text-gray-700 dark:text-white hover:text-red-900 md:ms-2">
                    Blogs
                  </Link>
                </div>
              </li>
              <li className="hidden md:block" aria-current="page">
                <div className="flex items-center">
                  <svg
                    className="rtl:rotate-180 w-3 h-3 text-gray-400 mx-1"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 6 10"
                  >
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                  </svg>
                  <span className="ms-1 text-sm font-medium text-gray-800 dark:text-white md:ms-2">
                    {blog?.urlSlug}
                  </span>
                </div>
              </li>
            </ol>
          </nav>
        </div>

        <section id="blog-details" className="blogdetails-area pb-6 pt-6">
          <div className="max-w-7xl px-4 mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 detail-outer">
            {/* Blog Main Section */}
            <div className="md:col-span-2 blog-left">
              <div className="content-img relative mb-4">
                <Image
                  width={900}
                  height={400}
                  className="object-cover mb-2"
                  src={blog?.images?.imageUrl?.original}
                  alt={blog?.images?.altText}
                />
                <div className="detail-date">
                  <span className="day text-sm">{new Date(blog?.activityDate).getDate()}</span>
                  <span className="month text-sm">{monthNames[new Date(blog?.activityDate).getMonth()]}</span>
                </div>
              </div>

              {/* Render Blog Body */}
              {blog?.body?.blocks.map((elem) => {
                switch (elem.type) {
                  case "header": {
                    const level = elem.data.level || 2;
                    return (
                      <DynamicHeading
                        key={elem.id}
                        level={level}
                        id={elem.id}
                        
                        text={elem.data.text || ""}
                      />
                    );
                  }

                  case "paragraph":
                    return (
                      <p
                        key={elem.id}
                        id={elem.id}
                        className="text-gray-800 dark:text-white mb-4"
                        dangerouslySetInnerHTML={{ __html: elem.data.text || "" }}
                      />
                    );

                  case "list":
                    return elem.data.style === "unordered" ? (
                      <ul key={elem.id} className="text-gray-800 dark:text-white unordered-list pl-5">
                        {elem.data.items?.map((item, i) => (
                          <li key={i} className="mb-3" dangerouslySetInnerHTML={{ __html: item }} />
                        ))}
                      </ul>
                    ) : (
                      <ol key={elem.id} className="text-gray-800 dark:text-white ordered-list pl-5">
                        {elem.data.items?.map((item, i) => (
                          <li key={i} className="mb-3" dangerouslySetInnerHTML={{ __html: item }} />
                        ))}
                      </ol>
                    );

                  case "image":
                    return (
                      <div key={elem.id}>
                        <Image
                          width={500}
                          height={500}
                          className="blog-image max-w-full rounded-lg mb-4"
                          src={elem.data.file?.url || ""}
                          alt={elem.data.caption || ""}
                        />
                      </div>
                    );

                  default:
                    return null;
                }
              })}

              {/* Author Info */}
              <div className="comments-area my-4 p-4 bg-gray-200 rounded-lg flex items-start">
                <Image
                  width={50}
                  height={30}
                  className="rounded-full w-12 h-12 object-cover mr-4"
                  src={blog?.writer?.image?.imageUrl?.key}
                  alt={blog?.writer?.image?.altText}
                />
                <div>
                  <p className="font-semibold text-gray-800">{blog?.writer?.name}</p>
                  <p className="text-gray-700 text-[14px]">{blog?.writer?.description}</p>
                </div>
              </div>

              {/* Form */}
              <div className="blog-form bg-white dark:pt-1 dark:pb-6 dark:px-6 dark:rounded">
                <Form />
              </div>
            </div>

            {/* Sidebar */}
            <div className="p-0 pt-0 blog-right h-full">
              <TableOfContents toc={toc} />
              <div className="featured-posts">
                <h2 className="text-2xl bg-red-800 text-white p-5 mb-4 mt-6">
                  ✦︎ Featured Posts
                </h2>
                <div className="pr-4">
                  {blogList.slice(0, 3).map((b) => (
                    <div key={b._id} className="flex items-start flex-col space-y-4 pb-4 border-b border-gray-200 mb-4">
                      <Image
                        width={400}
                        height={140}
                        className="object-cover mb-2"
                        src={b.images.imageUrl.original}
                        alt={b.images.altText || "Blog Image"}
                      />
                      <div>
                        <h3 className="text-lg font-semibold line-clamp-2">
                          <Link href={`/blogs/${b.urlSlug}`} className="hover:text-red-700 transition">
                            {b.title}
                          </Link>
                        </h3>
                        <p className="text-gray-800 text-sm line-clamp-2">{b.shortDescription}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mt-2">
                <ContactExpert />
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}