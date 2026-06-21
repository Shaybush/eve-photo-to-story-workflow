"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const ComingSoon = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 px-6">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Image
          src="/images/logo.png"
          alt="Logo"
          width={120}
          height={80}
          className="object-contain mb-4"
        />
      </motion.div>

      {/* Title */}
      <motion.h1
        className="text-3xl sm:text-4xl font-bold text-primary dark:text-gray-100 mb-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        🚧 Coming Soon
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="text-gray-600 dark:text-gray-400 text-base sm:text-lg max-w-md mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        We’re working hard to bring this page to life.  
        Check back again soon!
      </motion.p>

      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <Link
          href="/"
          className="flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-full shadow-md hover:shadow-lg transition-all"
        >
          <ArrowLeft size={18} />
          Go Back Home
        </Link>
      </motion.div>
    </div>
  );
};
