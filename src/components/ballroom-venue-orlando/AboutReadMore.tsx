"use client";
import React, { useState } from "react";
const AboutReadMore = () => {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <h2 className="text-gray-500 dark:text-gray-300 text-base font-normal leading-relaxed lg:text-start text-center">
        Modern Alternative to Traditional Banquet Halls in Orlando
      </h2>
      {expanded && (
        <p className="text-gray-500 dark:text-gray-300 text-base font-normal leading-relaxed lg:text-start text-center">
          Unlike traditional places, Tabla combines ballroom beauty attraction
          with full service functions. As one of the most reliable wedding
          places in the center of Florida, our location is fully adaptable for
          every occasion. From seating and lighting to stage layouts and
          catering, all details are designed to meet the needs of your event.
        </p>
      )}
      <button
        type="button"
        onClick={() => setExpanded((s) => !s)}
        className="font-medium cursor-pointer text-red-800 hover:text-red-900"
      >
        {expanded ? "Show less" : "Read more..."}
      </button>
    </>
  );
};

export default AboutReadMore;