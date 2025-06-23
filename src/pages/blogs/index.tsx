import Image from "next/image";
import Layout from "@/components/shared/layout";
import { GetStaticProps } from "next";
import axios from "axios";
import Link from "next/link";
import Head from "next/head";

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

export default function Blog({ blogs }: { blogs: BlogPost[] }) {

  return (
    <>

<Head>
        {/* Primary Meta Tags */}
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="Discover event planning tips, Indian catering trends, and food inspiration on the Tabla Catering blog. Stay informed and inspired for your next gathering." />
        <meta name="author" content="Tabla Catering" />
        <title>Catering Tips & Indian Cuisine Insights | Tabla Catering Blog</title>
        <link rel="canonical" href="https://www.tablacatering.com/blogs" /> 

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Tabla Catering Blogs | Tips & Insights on Catering Services" />
        <meta property="og:description" content="Discover event planning tips, Indian catering trends, and food inspiration on the Tabla Catering blog. Stay informed and inspired for your next gathering." />
        {/* <meta property="og:image" content={image} />
        <meta property="og:url" content={url} /> */}

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tabla Catering Blogs | Tips & Insights on Catering Services" />
        <meta name="twitter:description" content="Discover event planning tips, Indian catering trends, and food inspiration on the Tabla Catering blog. Stay informed and inspired for your next gathering." />
        {/* <meta name="twitter:image" content={image} /> */}

 <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({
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
  }) }}
    />



      </Head>

      <Layout>
        <section id="blog" className="blog-area mt-30 pb-16 pt-6">
          <div className="max-w-6xl mx-auto px-2">
            <div className="flex justify-start  flex-wrap">

              {blogs.map(blog => (

                <div key={blog._id} className="group w-full max-lg:max-w-xl md:w-1/3 p-3">
                  <div className="blog-list border border-gray-300 rounded-2xl">

                    <div className="flex items-center overflow-hidden image-outer">
                      <Link href={"/blogs/" + blog.urlSlug}>
                        <Image
                          width={350}
                          height={230}
                          className="rounded-t-2xl w-full object-cover"
                          src={blog.images.imageUrl?.original}
                          alt={blog?.images?.altText}
                        />
                      </Link>

                    </div>
                    <div className="p-4 transition-all duration-300 rounded-b-2xl blog-content-card hover:text-black">
                      <h4 className="text-gray-900 dark:text-white font-medium mb-4 line-clamp-2">
                        <Link href={"/blogs/" + blog.urlSlug}
                          className="text-xl cursor-pointer leading-8 font-normal"
                        >
                          {blog?.title}
                        </Link>
                      </h4>
                      <p className="text-gray-500 dark:text-gray-500 leading-6 mb-2 line-clamp-3">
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
    </>
  );
} {/* <a
  href="javascript:;"
  className="cursor-pointer text-lg text-red-800 font-normal"
>
  Read more..
</a> */}



export const getStaticProps: GetStaticProps = async () => {
  try {
    const [blogResponse] = await Promise.all([
      axios.get(
        "https://api.tablacuisine.com/api/website/activity?pagination=true&type=BLOG&page=1&limit=5000&website=TABLACATERING"
      ),
    ]);

    return {
      props: {
        blogs: blogResponse.data?.data as BlogPost || [],
      },
      revalidate: 21600,
    };
  } catch (error) {
    console.error("Error fetching data:", error);
    return {
      props: { order: [], users: [] },
    };
  }
};
