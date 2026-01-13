import Link from "next/link";
import "@/app/globals.scss";
import Header from "@/components/shared/header";
import Footer from "@/components/shared/footer";

export default async function NotFound() {
  return (
    <>
      <Header/>
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-16 mt-20">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold text-red-800 mb-4">
            404
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
            Page Not Found
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Sorry, the page you are looking for does not exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-block tracking-[.1em] uppercase text-[14px] bg-red-800 hover:bg-red-900 px-8 py-3 text-white transition-colors duration-200"
              aria-label="Go back to homepage"
            >
              Go to Homepage
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

