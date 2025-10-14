import Layout from "@/components/shared/layout";
import Link from "next/link";
import { IoCheckmarkDoneOutline } from "react-icons/io5";

export default function ThankYou() {
    return (
        <Layout>
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-md">
                      <div className="flex justify-center mb-4">
                                  <div className="bg-green-100 text-green-600 p-5 rounded-full">
                                    <IoCheckmarkDoneOutline className="text-4xl" />
                                  </div>
                                </div>
                                
                    <h1 className="text-3xl font-bold text-black mb-4">Thank You!</h1>
                    <p className="text-gray-700 mb-6">
                        Your submission has been received. We appreciate your time and will get back to you soon.
                    </p>
                    <Link href="/" className="inline-block px-6 py-3 text-white bg-red-800 rounded-lg shadow hover:bg-red-900 transition">
                        Back to Home
                    </Link>
                </div>
            </div>
         </Layout>
    );
}
