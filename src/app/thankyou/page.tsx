'use client';

import Layout from "@/components/shared/layout";
import Link from "next/link";
import { IoCheckmarkDoneOutline, IoLogoWhatsapp } from "react-icons/io5";
import { HiOutlineMailOpen } from "react-icons/hi";
import { motion } from "framer-motion";

export default function ThankYou() {
    return (
        <Layout>
            <div className="flex items-center justify-center min-h-screen bg-slate-50 p-4 pt-10 lg:pt-30 pb-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="bg-white p-8 sm:p-12 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] text-center max-w-md w-full border border-gray-50"
                >

                    {/* Success Icon */}
                    <div className="flex justify-center mb-8">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 12,
                                delay: 0.2,
                            }}
                            className="relative"
                        >
                            {/* Ripple */}
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0.6 }}
                                animate={{ scale: 1.6, opacity: 0 }}
                                transition={{
                                    duration: 1.2,
                                    repeat: Infinity,
                                    ease: "easeOut",
                                }}
                                className="absolute inset-0 bg-green-200 rounded-full"
                            />

                            <div className="relative bg-green-50 text-green-600 p-6 rounded-full shadow-inner border border-green-100">
                                <IoCheckmarkDoneOutline className="text-6xl" />
                            </div>
                        </motion.div>
                    </div>

                    {/* Text Section */}
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-4xl font-black text-gray-900 mb-4 tracking-tight"
                    >
                        Success!
                    </motion.h1>

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: { staggerChildren: 0.15 },
                            },
                        }}
                        className="space-y-4 mb-10"
                    >
                        <motion.div
                            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                            className="flex items-start gap-3 text-left bg-blue-50 p-4 rounded-2xl border border-blue-100"
                        >
                            <HiOutlineMailOpen className="text-3xl text-blue-600 flex-shrink-0" />
                            <p className="text-gray-700 text-sm justify-center leading-relaxed">
                            Thank you for contacting Tabla Catering!.
                            </p>
                        </motion.div>

                        <motion.p
                            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                            className="text-gray-500 font-medium"
                        >
                            Our catering manager will get back to you within{" "}
                            <span className="text-gray-900 font-bold underline decoration-red-500">
                                24 hours
                            </span>.
                        </motion.p>
                    </motion.div>

                    {/* WhatsApp Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="space-y-4"
                    >
                        <p className="text-gray-600 font-semibold text-sm">
                            Need more information?
                        </p>

                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="https://wa.me/14077264020"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 w-full px-8 py-4 text-lg font-bold text-white bg-green-600 rounded-2xl shadow-lg shadow-green-100 hover:bg-green-700 transition-all"
                        >
                            <IoLogoWhatsapp className="text-2xl" />
                            Connect on WhatsApp
                        </motion.a>

                        <Link
                            href="/"
                            className="inline-block text-sm font-semibold text-gray-400 hover:text-red-800 transition-colors underline underline-offset-4"
                        >
                            Back to Home
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </Layout>
    );
}
