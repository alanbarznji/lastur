// Components/CategorySlider.jsx - Improved Design
import Image from "next/image";
import React, { useRef, useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function CategorySlider({
  categories,
  activeCategory,
  setActiveCategory,
  t,
  language,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const sliderRef = useRef(null);

  const visibleCount = 3;
  const minSwipeDistance = 50;

  // Get visible categories
  const getVisibleCategories = () => {
    if (!categories || categories.length === 0) return [];

    const visible = [];
    for (let i = 0; i < Math.min(visibleCount, categories.length); i++) {
      const index = (currentIndex + i) % categories.length;
      visible.push({ ...categories[index], originalIndex: index });
    }
    return visible;
  };

  // Navigate
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? categories.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % categories.length);
  };

  // Touch handlers
  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (language === "ar") {
      if (isLeftSwipe) handlePrev();
      if (isRightSwipe) handleNext();
    } else {
      if (isLeftSwipe) handleNext();
      if (isRightSwipe) handlePrev();
    }
  };

  // Auto-scroll to active category
  useEffect(() => {
    if (categories && categories.length > 0) {
      const activeIndex = categories.findIndex(
        (cat) => cat.name === activeCategory
      );
      if (activeIndex !== -1) {
        const visibleIndices = [];
        for (let i = 0; i < visibleCount; i++) {
          visibleIndices.push((currentIndex + i) % categories.length);
        }
        if (!visibleIndices.includes(activeIndex)) {
          setCurrentIndex(activeIndex);
        }
      }
    }
  }, [activeCategory, categories]);

  const visibleCategories = getVisibleCategories();

  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <div className="category-slider w-full py-3 bg-gradient-to-b from-white to-gray-50/50">
      <div
        ref={sliderRef}
        className="flex items-center justify-between px-3"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Previous Button */}
        <button
          onClick={handlePrev}
          className="flex-shrink-0 w-9 h-9 rounded-full bg-white border border-gray-200 hover:border-[#B54A3A] hover:bg-[#B54A3A] hover:text-white active:scale-95 transition-all duration-200 flex items-center justify-center shadow-sm"
          aria-label="Previous"
        >
          <FaChevronLeft
            size={12}
            className={`transition-transform ${
              language === "ar" ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Categories */}
        <div className="flex gap-3 items-center justify-center flex-1 mx-3 overflow-hidden">
          {visibleCategories
   
            .map((category, index) => {
              const isActive = activeCategory === category.name;

              return (
                <button
                  key={`${category.name}-${index}`}
                  onClick={() => {
                    setActiveCategory(category.name);
                    const section = document.getElementById(
                      `section-${category.name}`
                    );
                    if (section) {
                      const yOffset = -100;
                      const y =
                        section.getBoundingClientRect().top +
                        window.pageYOffset +
                        yOffset;
                      window.scrollTo({ top: y, behavior: "smooth" });
                    }
                  }}
                  className={`relative flex flex-col items-center p-2 rounded-2xl transition-all duration-300 flex-1 max-w-[100px] min-w-[80px] ${
                    isActive
                      ? "bg-gradient-to-br from-[#B54A3A] to-[#8B3A2E] shadow-lg shadow-[#B54A3A]/30 transform scale-105"
                      : "bg-white border border-gray-100 hover:border-[#B54A3A]/30 hover:shadow-md"
                  }`}
                >
                  {/* Icon Container */}
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? "bg-white/20 backdrop-blur-sm"
                        : "bg-[#B54A3A]/5"
                    }`}
                  >
                    <Image
                      src={`https://urcompany.cloud/uploads/Icons/${category.icon}.png`}
                      width={36}
                      height={36}
                      alt={category.name}
                      className={`object-contain transition-all duration-300 ${
                        isActive ? "brightness-0 invert" : ""
                      }`}
                    />
                  </div>

                  {/* Category Name */}
                  <span
                    className={`text-[11px] mt-1.5 font-semibold text-center truncate w-full px-1 transition-colors duration-300 ${
                      isActive ? "text-white" : "text-gray-700"
                    }`}
                  >
                    {language === "ar"
                      ? category.namear || category.name
                      : category.name}
                  </span>

                  {/* Active Indicator Dot */}
                  {isActive && (
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-sm" />
                  )}
                </button>
              );
            })}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          className="flex-shrink-0 w-9 h-9 rounded-full bg-white border border-gray-200 hover:border-[#B54A3A] hover:bg-[#B54A3A] hover:text-white active:scale-95 transition-all duration-200 flex items-center justify-center shadow-sm"
          aria-label="Next"
        >
          <FaChevronRight
            size={12}
            className={`transition-transform ${
              language === "ar" ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Progress Dots */}
      <div className="flex justify-center items-center gap-1.5 mt-3 px-4">
        {categories.map((cat, index) => {
          const isActive = cat.name === activeCategory;
          const isInView =
            index >= currentIndex && index < currentIndex + visibleCount;

          return (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                setActiveCategory(cat.name);
              }}
              className={`rounded-full transition-all duration-300 ${
                isActive
                  ? "w-6 h-2 bg-gradient-to-r from-[#B54A3A] to-[#8B3A2E]"
                  : isInView
                  ? "w-2 h-2 bg-[#B54A3A]/40"
                  : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to ${cat.name}`}
            />
          );
        })}
      </div>
    </div>
  );
}
