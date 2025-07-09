import Link from "next/link";


export default function GetFree() {
      return (
    <>
<section className="get-free bg-red-800 p-4 rounded-xl flex items-center gap-4 justify-between text-white max-w-5xl mx-auto">
       <div>
         <h2 className="text-3xl mb-3">Plan your wedding event today! </h2>
        <p className="text-md">If you are searching for Indian catering near me, or looking  <br /> for live food stations, you&apos;re in the right place.</p>
        </div>
        <div className="d-block flex-fill">
         <Link
                      href="/"
                      rel="noopener noreferrer"
                      className="bg-white rounded py-3 px-6 text-red-900 inline-block text-center"
                      aria-label=""
                    >
                      Get a free tasting for your next convention!
                    </Link>
                    </div>
</section>
    </>
      )
}