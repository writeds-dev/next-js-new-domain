import Layout from "@/components/shared/layout";
import Link from "next/link";
import { IoCheckmarkDoneOutline } from "react-icons/io5";

export default function ThankYou() {
    return (
        <Layout>
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
                <div className="bg-white p-10 sm:p-12 rounded-3xl shadow-2xl text-center max-w-sm w-full transform transition duration-500 hover:scale-[1.02] border border-gray-100">
                    
                    
                    <div className="flex justify-center mb-6"> 
                        <div className="bg-green-50 text-green-600 p-6 rounded-full inline-block shadow-inner animate-pulse">
                            <IoCheckmarkDoneOutline className="text-5xl font-extrabold text-green-500" />
                        </div>
                    </div>
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
                        Success! 
                    </h1>
                    <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                        Your submission has been successfully processed. We'll be in touch with you shortly!
                    </p>
                    <Link 
                        href="/" 
                        className="inline-block w-full sm:w-auto px-8 py-3 text-lg font-semibold text-white bg-red-800 rounded-xl shadow-lg shadow-red-100 hover:bg-red-700 transition duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50"
                    >
                        Go Back Home
                    </Link>
                </div>
            </div>
        </Layout>
    );
}