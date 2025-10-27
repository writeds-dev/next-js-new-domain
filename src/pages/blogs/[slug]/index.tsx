import Image from "next/image";
import Layout from "@/components/shared/layout";
import Form from "@/shared/form";
import Link from "next/link";
import axios from "axios";
import { GetServerSideProps } from "next";
import { notFound } from "next/navigation";
import React from "react";
import Head from "next/head";

// 💡 FIX 1: Add mock imports for the icons to resolve the errors.
// You'll need to install 'react-icons' (`npm install react-icons` or `yarn add react-icons`)
// or replace these with icons from your own library.
const FaCompass = ({ size }: { size: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM15.5 8.5L12 17l-3.5-8.5L12 7l3.5 1.5z"/></svg>;
const FaCheckCircle = ({ size }: { size: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>;

// Define types for the blog and blog list
interface BlogImage {
  imageUrl: {
    original: string;
    key: string
  };
  altText: string;
}

interface BlogData {
  _id: string;
  urlSlug: string;
  title: string;
  shortDescription: string;
  metaData: {
    title: string,
    description: string,
    keyword: string,
    faqSchema: unknown,
    generalSchema: unknown
  },
  body: {
    blocks: Array<{
      type: string;
      id: string;
      data: {
        level?: number;
        text?: string;
        style?: string;
        items?: string[];
        caption?: string;
        file?: { url?: string };
        title?: string;
        message?: string;
        code?: string;
        content?: string[][];
      };
      tunes?: {
        textVariant?: string;
      };
    }>;
  };
  writer: {
    name: string,
    description: string
    image: BlogImage;
  }
  activityDate: string;
  images: BlogImage;
}

// New interface for TOC items
interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface BlogDetailProps {
  blog: BlogData;
  blogList: BlogData[];
  toc: TocItem[]; // Added TOC property
}

// ----------------------------------------------------------------------
// Table of Contents (TOC) Component
// ----------------------------------------------------------------------

const TableOfContents = ({ toc }: { toc: TocItem[] }) => {
  // Only render if there are 2 or more items in the TOC
  if (toc.length <= 1) return null; 

  return (
    <div className="hidden xl:block">
      <aside className="sticky top-24 mt-6 bg-gradient-to-tr from-gray-100 via-white to-gray-200 border p-4 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-center  bg-red-800 text-white p-4 mb-3 flex items-center justify-center gap-2 ">
          <FaCompass size={20} />
          Blog Highlights
        </h2>
        <nav aria-label="Article sections">
          <ul className="space-y-2 max-h-[70vh] overflow-auto pr-1 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            {toc.map((h) => (
              <div key={h.id}>
                <a
                  href={`#${h.id}`}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md transition bg-white hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:underline ${
                    h.level === 1 ? 'pl-6 text-sm' : 'pl-3 font-medium'
                  }`}
                >
                  <span className="flex items-center justify-center h-7 w-7 rounded-full text-green-500 transition-transform duration-200 ease-in-out hover:scale-110">
                    <FaCheckCircle size={16} />
                  </span>
                  {/* Clean up HTML from text for display */}
                  <span className="font-normal text-gray-800" dangerouslySetInnerHTML={{ __html: h.text.replace(/<[^>]*>?/gm, "").trim() }} />
                </a>
              </div>
            ))}
          </ul>
        </nav>
      </aside>
    </div>

  );
};


export default function BlogDetail({ blog, blogList, toc }: BlogDetailProps) {
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  console.log(blog, "Thisis ...");

  return (
    <>

      <Head>
        {/* Primary Meta Tags */}
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content={blog?.metaData?.description} />
        <meta name="author" content="Tabla Catering" />
        <meta name="keywords" content={blog?.metaData?.keyword} />
        <title>{blog?.metaData?.title}</title>
        {/* <link rel="canonical" href={url} /> */}

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={blog?.metaData?.title} />
        <meta property="og:description" content={blog?.metaData?.description} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={blog?.metaData?.title} />
        <meta name="twitter:description" content={blog?.metaData?.description} />

        {blog?.metaData?.faqSchema ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: String(blog?.metaData?.faqSchema) }}
            key="faq-schema"
          />
        ) : null}

        {blog?.metaData?.generalSchema ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: String(blog?.metaData?.generalSchema) }}
            key="general-schema"
          />
        ) : null}
      </Head>

      <Layout>
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex mt-30 pt-6 bread-outer" aria-label="Breadcrumb">
            <ol className=" inline-flex flex-wrap items-start space-x-1 md:space-x-2 rtl:space-x-reverse">
              <li className="inline-flex items-center">
                <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-red-900 dark:text-gray-300 dark:hover:text-white">
                  <svg className="w-3 h-3 me-2.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                    <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
                  </svg>
                  Home
                </Link>
              </li>
              <li>
                <div className="flex items-center">
                  <svg className="rtl:rotate-180 w-3 h-3 text-gray-400 dark:text-gray-300 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                  </svg>
                  <Link href="/blogs" className="ms-1 text-sm font-medium text-gray-700 hover:text-red-900 md:ms-2 dark:text-gray-300 dark:hover:text-white">Blogs</Link>
                </div>
              </li>
              <li className="hidden md:block" aria-current="page">
                <div className="flex items-center">
                  <svg className="rtl:rotate-180 w-3 h-3 text-gray-400 dark:text-gray-300 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                  </svg>
                  <span className="ms-1 text-sm font-medium text-gray-800 md:ms-2 dark:text-gray-300">{blog?.urlSlug}</span>
                </div>
              </li>
            </ol>
          </nav>
        </div>

        <section id="blog-details" className="blogdetails-area pb-6 pt-6">
          <div className="max-w-7xl px-4 mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 detail-outer">
            
            {/* Blog Content (2/3 width) */}
            <div className="md:col-span-2 blog-left">
              <div className="content-img relative mb-4">

                <Image
                  width={900}
                  height={400}
                  className="object-cover mb-2 rounded-xl"
                  src={blog?.images?.imageUrl?.original}
                  alt={blog?.images?.altText}
                />
                <div className="detail-date">
                  <span className="day">{new Date(blog?.activityDate).getDate()}</span>
                  <span className="month">{monthNames[new Date(blog?.activityDate).getMonth()]}</span>
                </div>
              </div>

              {blog?.body?.blocks.map((elem) => {
                switch (elem.type) {
                  case 'header':
                    return (
                      <React.Fragment key={elem.id}>
                        {/* Added ID to all headers for anchor linking, and pt-2 for better scroll target */}
                        {elem.data.level === 1 && (
                          <h1 id={elem.id} className="text-3xl font-semibold mb-4 text-red-800 pt-2" dangerouslySetInnerHTML={{ __html: elem.data.text || '' }} />
                        )}
                        {elem.data.level === 2 && (
                          <h2 id={elem.id} className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white pt-2" dangerouslySetInnerHTML={{ __html: elem.data.text || '' }} />
                        )}
                        {elem.data.level === 3 && (
                          <h3 id={elem.id} className="text-xl font-semibold mb-4 text-gray-800 dark:text-white pt-2" dangerouslySetInnerHTML={{ __html: elem.data.text || '' }} />
                        )}
                        {elem.data.level === 4 && (
                          <h4 id={elem.id} className="text-lg font-semibold mb-4 text-gray-800 dark:text-white pt-2" dangerouslySetInnerHTML={{ __html: elem.data.text || '' }} />
                        )}
                        {elem.data.level === 5 && (
                          <h5 id={elem.id} className="text-md font-semibold mb-4 text-gray-800 dark:text-white pt-2" dangerouslySetInnerHTML={{ __html: elem.data.text || '' }} />
                        )}
                        {elem.data.level === 6 && (
                          <h6 id={elem.id} className="text-sm font-semibold mb-4 text-gray-800 dark:text-white pt-2" dangerouslySetInnerHTML={{ __html: elem.data.text || '' }} />
                        )}
                      </React.Fragment>
                    );

                  case 'paragraph':
                    return (
                      <React.Fragment key={elem.id}>
                        {elem.tunes?.textVariant === '' && (
                          <p id={elem.id} className="text-gray-800 dark:text-gray-300 mb-4" dangerouslySetInnerHTML={{ __html: elem.data.text || '' }} />
                        )}
                        {elem.tunes?.textVariant === 'call-out' && (
                          <p id={elem.id} className="call-out text-gray-800 dark:text-gray-300 mb-4" dangerouslySetInnerHTML={{ __html: elem.data.text || '' }} />
                        )}
                        {elem.tunes?.textVariant === 'citation' && (
                          <p id={elem.id} className="italic text-gray-800 dark:text-gray-300 mb-4" dangerouslySetInnerHTML={{ __html: elem.data.text || '' }} />
                        )}
                        {elem.tunes?.textVariant === 'details' && (
                          <p id={elem.id} className="text-gray-800 dark:text-gray-300 mb-4" dangerouslySetInnerHTML={{ __html: elem.data.text || '' }} />
                        )}
                      </React.Fragment>
                    );

                  case 'list':
                    return (
                      <React.Fragment key={elem.id}>
                        {elem.data.style === 'unordered' && (
                          <ul id={elem.id} className="text-gray-800 unordered-list pl-5">
                            {elem.data.items?.map((item, i) => (
                              <li key={i} className="mb-3 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: item }} />
                            ))}
                          </ul>
                        )}
                        {elem.data.style === 'ordered' && (
                          <ol id={elem.id} className="text-gray-800 ordered-list pl-5">
                            {elem.data.items?.map((item, i) => (
                              <li key={i} className="mb-3 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: item }} />
                            ))}
                          </ol>
                        )}
                      </React.Fragment>
                    );

                  case 'image':
                    return (
                      <div id={elem.id} className="position-relative" key={elem.id}>
                        {/* <caption dangerouslySetInnerHTML={{ __html: elem.data.caption || '' }} /> */}
                        <Image width={500} height={500} className="blog-image max-w-full rounded-lg mb-4" src={elem.data.file?.url || ''} alt={'' + elem?.data?.caption} />
                      </div>
                    );

                  case 'warning':
                    return (
                      <div id={elem.id} className="warning bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4" key={elem.id}>
                        <i className="material-icons">report_problem</i>
                        <div>
                          <p dangerouslySetInnerHTML={{ __html: elem.data.title || '' }} />
                          <p dangerouslySetInnerHTML={{ __html: elem.data.message || '' }} />
                        </div>
                      </div>
                    );

                  case 'code':
                    return (
                      <div id={elem.id} className="code bg-gray-800 text-white p-4 rounded mb-4" key={elem.id}>
                        <code dangerouslySetInnerHTML={{ __html: elem.data.code || '' }} />
                      </div>
                    );

                  case 'table':
                    return (
                      <table id={elem.id} className="mb-4 mt-4 table-auto border-collapse w-full" key={elem.id}>
                        <thead>
                          <tr className="bg-gray-200">
                            {elem.data.content?.[0].map((column, colIndex) => (
                              <th key={colIndex} className="border px-4 py-2" dangerouslySetInnerHTML={{ __html: column }} />
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {elem.data.content?.slice(1).map((row, rowIndex) => (
                            <tr key={rowIndex}>
                              {row.map((column, colIndex) => (
                                <td key={colIndex} className="border px-4 py-2" dangerouslySetInnerHTML={{ __html: column }} />
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    );

                  default:
                    return null;
                }
              })}

              <div className="comments-area my-4 p-4 bg-gray-200 rounded-lg flex items-start">

                <Image
                  width={50}
                  height={30}
                  className="rounded-full w-12 h-12 object-cover mr-4" 
                  src={blog?.writer?.image?.imageUrl?.key}
                  alt={blog?.writer?.image?.altText}
                />
                <div className="w-full">
                  <p className="font-semibold text-gray-800">{blog?.writer?.name}</p>
                  <p className="text-gray-700 text-[14px]">
                    {blog?.writer?.description}
                  </p>
                </div>
              </div>

              <div className="blog-form bg-white dark:pt-1 dark:pb-6 dark:px-6 dark:rounded">
                <Form />
              </div>
            </div>
            <div className="p-0 pt-0 blog-right h-full">
              {/* Table of Contents is placed here */}
              <TableOfContents toc={toc} />

              {/* Featured Posts */}
              <div className="featured-posts p-6">
                <h2 className="text-2xl bg-red-800 text-white p-5  mb-4 mt-6">
                  🌟 Featured Posts
                </h2>
                <div className="featured-posts-inner pr-4">
                  {blogList.map((blog) => (
                    <div key={blog._id} className="flex items-start flex-col space-y-4 pb-4 border-b border-gray-200 mb-4">
                      <Image
                        width={400}
                        height={140}
                        className="object-cover mb-2 rounded-lg w-full"
                        src={blog.images.imageUrl.original}
                        alt={blog.images.altText || 'Blog Image'}
                      />
                      <div>
                        <h3 className="text-lg font-semibold line-clamp-2">
                          <Link href={`/blogs/${blog.urlSlug}`} className="hover:text-red-700 transition">
                            {blog.title}
                          </Link>
                        </h3>
                        <p className="text-gray-800 dark:text-gray-300 text-sm line-clamp-2">
                          {blog.shortDescription}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}

// ----------------------------------------------------------------------
// Server-Side Props (Data Fetching and TOC Generation)
// ----------------------------------------------------------------------

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  try {
    const blogResponse = await axios.get(
      `https://api.tablacuisine.com/api/website/activity/${params?.slug}?website=TABLACATERING`
    );

    if (!blogResponse.data?.['status']) {
      notFound();
    }

    const blog: BlogData = blogResponse.data.data;
    const toc: TocItem[] = blog.body.blocks
     
.filter(block => block.type === 'header' && block.data.text && block.data.level === 2)
      .map(block => ({
        id: block.id,
        text: block.data.text || '',
        level: block.data.level as number,
      }));
    // ----------------------------

    const blogListResponse = await axios.get(
      `https://api.tablacuisine.com/api/website/activity?pagination=true&type=BLOG&page=1&limit=6&website=TABLACATERING`
    );

    const blogList: BlogData[] = blogListResponse.data.data.filter(
      (res: BlogData) => res._id !== blog._id
    );

    return {
      props: { blog, blogList, toc }, // Pass the generated TOC array
    };
  } catch (error) {
    console.log(error);
    notFound();
  }
};