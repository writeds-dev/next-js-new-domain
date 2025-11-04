import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/shared/layout";
import { Metadata } from "next";

// Define the API URL outside the component
const BLOG_API_URL = "https://api.tablacuisine.com/api/website/activity?pagination=true&type=BLOG&page=1&limit=5000&website=TABLACATERING";

// Type definitions (kept clean)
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

// --- 1. METADATA EXPORT (Replaces <Head>) ---
export const metadata: Metadata = {
  title: "Catering Tips & Indian Cuisine Insights | Tabla Catering Blog",
  description: "Discover event planning tips, Indian catering trends, and food inspiration on the Tabla Catering blog. Stay informed and inspired for your next gathering.",
  alternates: {
    canonical: "https://www.tablacatering.com/blogs",
  },
  openGraph: {
    type: "website",
    title: "Tabla Catering Blogs | Tips & Insights on Catering Services",
    description: "Discover event planning tips, Indian catering trends, and food inspiration on the Tabla Catering blog. Stay informed and inspired for your next gathering.",
    // image: {url: image}, // Add actual image URL here
    url: "https://www.tablacatering.com/blogs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tabla Catering Blogs | Tips & Insights on Catering Services",
    description: "Discover event planning tips, Indian catering trends, and food inspiration on the Tabla Catering blog. Stay informed and inspired for your next gathering.",
    // image: image, // Add actual image URL here
  },
};

// --- 2. DATA FETCHING (Replaces getStaticProps) ---
async function getBlogs(): Promise<BlogPost[]> {
  try {
    // Use native fetch API in Server Component
    const response = await fetch(BLOG_API_URL, {
      // Revalidate every 6 hours (21600 seconds) - replaces revalidate in getStaticProps
      next: { revalidate: 21600 },
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      // Log the error but continue to return an empty array
      console.error(`API response status: ${response.status}`);
      return [];
    }

    const data = await response.json();
    return (data?.data as BlogPost[]) || [];

  } catch (error) {
    console.error("Error fetching data:", error);
    return []; // Return empty array on failure
  }
}

// --- 3. PAGE COMPONENT (The Server Component) ---
export default async function BlogPage() {
  // Fetch data directly inside the component
  const blogs = await getBlogs();

  // The JSON-LD script is rendered inside the component or via the metadata object (using script: [])
  // For simplicity and matching the original, we will include it here using a Client Component if needed,
  // but for now, we'll keep it as a Server Component rendering, which works.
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
      <section id="blog" className="blog-area mt-30 pb-16 pt-6">
        <div className="max-w-6xl mx-auto px-2">
          <div className="flex justify-start flex-wrap">
            {blogs.map(blog => (
              <div key={blog._id} className="group w-full max-lg:max-w-xl md:w-1/3 p-3">
                <div className="blog-list border border-gray-300 rounded-2xl">
                  <div className="flex items-center overflow-hidden image-outer">
                    <Link href={"/blogs/" + blog.urlSlug}>
                      <Image
                        // It's highly recommended to use fill/sizes or a fixed aspect ratio for modern image optimization
                        width={350}
                        height={230}
                        className="rounded-t-2xl w-full object-cover"
                        src={blog.images.imageUrl?.original}
                        alt={blog?.images?.altText || blog.title}
                      />
                    </Link>
                  </div>
                  <div className="p-4 transition-all duration-300 rounded-b-2xl dark:bg-[#1e1e1e] blog-content-card hover:text-black">
                    <h4 className="text-gray-900 dark:text-white font-medium mb-4 line-clamp-2">
                      <Link href={"/blogs/" + blog.urlSlug}
                        className="text-xl cursor-pointer leading-8 font-normal"
                      >
                        {blog?.title}
                      </Link>
                    </h4>
                    <p className="text-gray-500 dark:text-gray-300 leading-6 mb-2 line-clamp-3">
                      {blog?.shortDescription}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}