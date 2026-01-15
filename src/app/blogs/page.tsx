import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/shared/layout";
import { Metadata } from "next";

const BLOG_API_URL = "https://api.tablacuisine.com/api/website/activity?pagination=true&type=BLOG&page=1&limit=5000&website=TABLACATERING";

type BlogPost = {
  isFav: boolean;
  _id: string;
  urlSlug: string;
  title: string;
  shortDescription: string;
  images: {
    imageUrl: {
      original: string
    }
    altText: string;
  };
  type: 'BLOG';
  createdAt: string;
  updatedAt: string;
};

export const metadata: Metadata = {
  title: "Catering Tips & Indian Cuisine Insights | Tabla Catering Blog",
  description: "Discover event planning tips, Indian catering trends, and food inspiration on the Tabla Catering blog.",
  alternates: {
    canonical: "https://www.tablacatering.com/blogs",
  },
  openGraph: {
    type: "website",
    title: "Tabla Catering Blogs | Tips & Insights on Catering Services",
    description: "Discover event planning tips, Indian catering trends, and food inspiration.",
    url: "https://www.tablacatering.com/blogs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tabla Catering Blogs | Tips & Insights on Catering Services",
    description: "Discover event planning tips, Indian catering trends, and food inspiration.",
  },
};

async function getBlogs(): Promise<BlogPost[]> {
  try {
    const response = await fetch(BLOG_API_URL, {
      next: { revalidate: 21600 },
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      console.error(`API response status: ${response.status}`);
      return [];
    }

    const data = await response.json();
    return (data?.data as BlogPost[]) || [];

  } catch (error) {
    console.error("Error fetching data:", error);
    return [];
  }
}

// Helper function for nice date formatting
const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

export default async function BlogPage() {
  const blogs = await getBlogs();
  
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Catering Tips & Indian Cuisine Insights | Tabla Catering Blog",
    "alternateName": "Tabla Catering",
    "url": "https://www.tablacatering.com/blogs",
    "logo": "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
    "sameAs": [
      "https://m.facebook.com/tablaindiancatering",
      "https://www.instagram.com/tablaindiancatering"
    ]
  };

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* --- Header Section --- */}
      <section className="relative bg-gray-50 dark:bg-gray-900 py-20 lg:py-30 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-thin text-gray-900 dark:text-white tracking-tight mb-4">
            Our Latest <span className="text-orange-600">Blogs</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
           Home/Blogs
          </p>
        </div>
      </section>

      {/* --- Blog Grid Section --- */}
      <section id="blog" className="py-12 bg-white dark:bg-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {blogs.map((blog) => (
              <article 
                key={blog._id} 
                className="group flex flex-col h-full bg-white dark:bg-[#1e1e1e] rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-800"
              >
                {/* Image Container */}
                <Link href={"/blogs/" + blog.urlSlug} className="relative block h-64 overflow-hidden">
                  <Image
                    src={blog.images.imageUrl?.original}
                    alt={blog?.images?.altText || blog.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    priority={false}
                  />
                  {/* Optional: Category Badge (Static for now, can be dynamic) */}
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-orange-600 shadow-sm">
                    Blog
                  </div>
                </Link>

                {/* Content Container */}
                <div className="flex-1 flex flex-col p-6">
                  {/* Date */}
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3 space-x-2">
                    <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    <span>{formatDate(blog.createdAt)}</span>
                  </div>

                  {/* Title */}
                  <Link href={"/blogs/" + blog.urlSlug} className="block group-hover:text-orange-600 transition-colors duration-200">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 leading-tight">
                      {blog.title}
                    </h2>
                  </Link>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-3 mb-4 flex-1">
                    {blog.shortDescription}
                  </p>

                  {/* Read More Link */}
                  <div className="pt-4 mt-auto border-t border-gray-100 dark:border-gray-700">
                    <Link 
                      href={"/blogs/" + blog.urlSlug}
                      className="inline-flex items-center text-sm font-semibold text-orange-600 hover:text-orange-700 transition-colors"
                    >
                      Read Article
                      <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {blogs.length === 0 && (
             <div className="text-center py-20">
                <p className="text-gray-500 text-lg">No blogs found at the moment.</p>
             </div>
          )}

        </div>
      </section>
    </Layout>
  );
}