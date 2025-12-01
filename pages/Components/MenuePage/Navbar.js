// Components/Navbar.jsx - Unified Mobile Navbar with Search
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaGlobe,
  FaList,
  FaSearch,
  FaTimes,
  FaMoon,
  FaSun,
  FaCheck,
  FaUtensils,
} from "react-icons/fa";
import { useSelector } from "react-redux";
import logoImage from "../../assets/Logo.png"
 
const Navbar = ({
  language,
  setLanguage,
  darkMode,
  setDarkMode,
  showSearch = true, // Show search button (for Menu page)
  showReviews = false, // Show reviews button (for Review page)
  onOpenReviews, // Callback to open reviews modal
  t,
}) => {
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const searchInputRef = useRef(null);

  // Get products from Redux for search
  const products = useSelector((state) => state.Product?.Product) || [];

  const languages = [
    { code: "en", name: "English"  },
    { code: "ar", name: "العربية" },
  ];

  const getCurrentLanguage = () => {
    return languages.find((lang) => lang.code === language) || languages[0];
  };

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkMode", newMode.toString());
  };

  // Search functionality
  const handleSearch = (query) => {
    setSearchQuery(query);

    if (query.trim() === "") {
      setSearchResults([]);
      return;
    }

    const filtered = products.filter((item) => {
      const searchLower = query.toLowerCase();
      const name = (item.name || "").toLowerCase();
      const nameAr = (item.namear || "").toLowerCase();
      const description = (item.description || "").toLowerCase();
      const descriptionAr = (item.descriptionar || "").toLowerCase();
      const category = (item.category?.name || "").toLowerCase();

      return (
        name.includes(searchLower) ||
        nameAr.includes(searchLower) ||
        description.includes(searchLower) ||
        descriptionAr.includes(searchLower) ||
        category.includes(searchLower)
      );
    });

    setSearchResults(filtered.slice(0, 10)); // Limit to 10 results
  };

  // Focus search input when modal opens
  useEffect(() => {
    if (showSearchModal && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [showSearchModal]);

  // Close modal on escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setShowSearchModal(false);
        setShowLanguageDropdown(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // Scroll to item when clicked
  const handleItemClick = (item) => {
    setShowSearchModal(false);
    setSearchQuery("");
    setSearchResults([]);

    // Scroll to the item's category section
    const section = document.getElementById(`section-${item.category?.name}`);
    if (section) {
      const yOffset = -120;
      const y =
        section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ========== NAVBAR ========== */}
      <nav className="sticky top-0 z-50 bg-gradient-to-r from-[#B54A3A] to-[#8B3A2E] shadow-lg">
        <div className="px-3 py-2.5">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/menuepage" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center border border-white/10">
 <Image src={logoImage} width={150} height={150} />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-base leading-none">
                  UR
                </span>
                <span className="text-white/50 text-[9px] leading-none">
                  Restaurant
                </span>
              </div>
            </Link>

            {/* Actions */}
            <div className="flex items-center gap-1.5">
              {/* Search Button - Only show on Menu page */}
              {showSearch && (
                <button
                  onClick={() => setShowSearchModal(true)}
                  className="w-9 h-9 rounded-full bg-white/15 active:bg-white/25 flex items-center justify-center border border-white/10"
                  aria-label="Search"
                >
                  <FaSearch className="text-white" size={14} />
                </button>
              )}

              {/* Reviews Button - Only show on Review page */}
              {showReviews && onOpenReviews && (
                <button
                  onClick={onOpenReviews}
                  className="w-9 h-9 rounded-full bg-white/15 active:bg-white/25 flex items-center justify-center border border-white/10"
                  aria-label="Reviews"
                >
                  <FaList className="text-white" size={14} />
                </button>
              )}

              {/* Menu/Review Link */}
              {showReviews ? (
                <Link
                  href="/menuepage"
                  className="h-9 px-3 rounded-full bg-white/15 active:bg-white/25 flex items-center justify-center border border-white/10"
                >
                  <span className="text-white text-xs font-medium">
                    {t?.("menu") || "Menu"}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/reviewpage"
                  className="w-9 h-9 rounded-full bg-white/15 active:bg-white/25 flex items-center justify-center border border-white/10"
                  aria-label="Reviews"
                >
                  <FaList className="text-white" size={14} />
                </Link>
              )}

              {/* Language Button */}
              <button
                onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                className="w-9 h-9 rounded-full bg-white/15 active:bg-white/25 flex items-center justify-center border border-white/10"
                aria-label="Language"
              >
                <FaGlobe className="text-white" size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Language Dropdown - Full Width Mobile Style */}
        {showLanguageDropdown && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 z-50 animate-slideDown">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setShowLanguageDropdown(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3.5 active:bg-gray-50 border-b border-gray-100 last:border-b-0 ${
                  language === lang.code ? "bg-[#B54A3A]/5" : ""
                }`}
              >
              
                <span
                  className={`font-medium flex-1 text-left ${
                    language === lang.code ? "text-[#B54A3A]" : "text-gray-700"
                  }`}
                >
                  {lang.name}
                </span>
                {language === lang.code && (
                  <div className="w-5 h-5 rounded-full bg-[#B54A3A] flex items-center justify-center">
                    <FaCheck className="text-white" size={10} />
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Close dropdown backdrop */}
      {showLanguageDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowLanguageDropdown(false)}
        />
      )}

      {/* ========== SEARCH MODAL ========== */}
      {showSearchModal && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 z-50 animate-fadeIn"
            onClick={() => {
              setShowSearchModal(false);
              setSearchQuery("");
              setSearchResults([]);
            }}
          />

          {/* Search Panel - Slides from top */}
          <div className="fixed top-0 left-0 right-0 z-50 animate-slideDown">
            <div className="bg-white shadow-2xl max-h-[85vh] flex flex-col">
              {/* Search Header */}
              <div className="bg-gradient-to-r from-[#B54A3A] to-[#8B3A2E] p-3">
                <div className="flex items-center gap-2">
                  {/* Search Input */}
                  <div className="flex-1 relative">
                    <FaSearch
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={14}
                    />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => handleSearch(e.target.value)}
                      placeholder={
                        language === "ar"
                          ? "ابحث عن الأطباق..."
                          : "Search dishes..."
                      }
                      className="w-full h-10 pl-9 pr-4 rounded-full bg-white text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
                      dir={language === "ar" ? "rtl" : "ltr"}
                    />
                  </div>

                  {/* Close Button */}
                  <button
                    onClick={() => {
                      setShowSearchModal(false);
                      setSearchQuery("");
                      setSearchResults([]);
                    }}
                    className="w-10 h-10 rounded-full bg-white/20 active:bg-white/30 flex items-center justify-center"
                  >
                    <FaTimes className="text-white" size={16} />
                  </button>
                </div>
              </div>

              {/* Search Results */}
              <div className="flex-1 overflow-y-auto">
                {searchQuery === "" ? (
                  // Empty State
                  <div className="p-8 text-center text-gray-400">
                    <FaSearch size={32} className="mx-auto mb-3 opacity-50" />
                    <p className="text-sm">
                      {language === "ar"
                        ? "ابحث عن أطباقك المفضلة"
                        : "Search for your favorite dishes"}
                    </p>
                  </div>
                ) : searchResults.length === 0 ? (
                  // No Results
                  <div className="p-8 text-center text-gray-400">
                    <div className="text-4xl mb-3">🔍</div>
                    <p className="text-sm">
                      {language === "ar" ? "لا توجد نتائج" : "No results found"}
                    </p>
                    <p className="text-xs mt-1">
                      {language === "ar"
                        ? "جرب كلمات بحث مختلفة"
                        : "Try different keywords"}
                    </p>
                  </div>
                ) : (
                  // Results List
                  <div className="divide-y divide-gray-100">
                    {searchResults.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleItemClick(item)}
                        className="w-full flex items-center gap-3 p-3 active:bg-gray-50 text-left"
                      >
                        {/* Item Image */}
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Item Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-800 text-sm truncate">
                            {language === "ar"
                              ? item.namear || item.name
                              : item.name}
                          </h4>
                          <p className="text-xs text-gray-500 truncate">
                            {language === "ar"
                              ? item.descriptionar || item.description
                              : item.description}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] text-[#B54A3A] font-medium bg-[#B54A3A]/10 px-2 py-0.5 rounded-full">
                              {item.category?.name}
                            </span>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="text-right flex-shrink-0">
                          <span className="font-bold text-[#B54A3A] text-sm">
                            {item.price}
                          </span>
                          <span className="text-[10px] text-gray-400 block">
                            IQD
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Results Count */}
              {searchQuery && searchResults.length > 0 && (
                <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
                  <p className="text-xs text-gray-500 text-center">
                    {language === "ar"
                      ? `تم العثور على ${searchResults.length} نتيجة`
                      : `Found ${searchResults.length} result${
                          searchResults.length > 1 ? "s" : ""
                        }`}
                  </p>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* ========== STYLES ========== */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out forwards;
        }

        .animate-slideDown {
          animation: slideDown 0.25s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default Navbar;
