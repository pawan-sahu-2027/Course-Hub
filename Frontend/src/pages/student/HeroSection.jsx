import React from "react";
import { Button } from "@/components/ui/button";

function HeroSection() {
  return (
    <div className="relative bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-gray-800 dark:to-gray-900 py-16 px-4 text-center overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-white text-4xl font-bold mb-4">
          Find the Best Course for You
        </h1>

        <p className="text-gray-200 dark:text-gray-400 mb-8">
          Discover, learn, and upskill with our wide range of courses.
        </p>

        {/* Search Bar */}
        <form className="flex items-center bg-white dark:bg-gray-800 rounded-full shadow-lg overflow-hidden max-w-xl mx-auto mb-6">
          <input
            type="text"
            placeholder="Search courses..."
            className="flex-grow border-none focus-visible:ring-0 px-6 py-3 text-gray-900 dark:text-gray-100 bg-transparent dark:placeholder-gray-500"
          />

          <Button className="bg-blue-600 text-white px-6 py-3 rounded-none rounded-r-full hover:bg-blue-700">
            Search
          </Button>
        </form>

        {/* Explore Button */}
        <Button className="bg-white dark:bg-gray-800 text-blue-600 px-6 py-3 rounded-full shadow hover:bg-gray-100 dark:hover:bg-gray-700">
          Explore
        </Button>
      </div>
    </div>
  );
}

export default HeroSection;
