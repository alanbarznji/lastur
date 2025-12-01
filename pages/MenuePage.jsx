import { useState, useEffect, useRef, use } from "react";
import CategorySlider from "./Components/CategorySlider";
import MenuItemCard from "./Components/MenuItemCard";
import { useTranslation } from "../src/data/useTranslation";
import { useCurrencyConverter } from "../src/data/useCurrencyConverter";
import { useDispatch, useSelector } from "react-redux";
import { GetProductAction } from "@/Redux/Action/ProductAction";
import { GetCategoryAction } from "@/Redux/Action/CategoryAction";
import Navbar from "./Components/MenuePage/Navbar";
import { FaArrowUp } from "react-icons/fa";

export default function MenuePage() {
  const [activeCategory, setActiveCategory] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("en");
  const [currency, setCurrency] = useState("USD");
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const sectionRefs = useRef({});
  const observerRef = useRef(null);
  const scrollTimeoutRef = useRef(null);
 
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(GetProductAction());
    dispatch(GetCategoryAction());
  }, []);
 
  const product = useSelector((state) => state.Product.Product);
  const Category = useSelector((state) => state.Category.Category);
  const { t } = useTranslation(language);
  const { convertPrice, getCurrencySymbol } = useCurrencyConverter(currency);
  const categories = [...Category];

  // Set initial active category
  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      setActiveCategory(categories[0].name);
    }
  }, [categories]);

  // ========== INTERSECTION OBSERVER ==========
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (isScrolling) return; // Don't update during programmatic scroll
        
        // Find the most visible section
        let mostVisibleEntry = null;
        let maxRatio = 0;
        
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            mostVisibleEntry = entry;
          }
        });
        
        if (mostVisibleEntry) {
          const categoryName = mostVisibleEntry.target.getAttribute('data-category');
          if (categoryName && categoryName !== activeCategory) {
            setActiveCategory(categoryName);
          }
        }
      },
      {
        root: null,
        rootMargin: '-100px 0px -50% 0px',
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5],
      }
    );

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [isScrolling]);

  // Observe sections
  useEffect(() => {
    if (observerRef.current && categories.length > 0) {
      observerRef.current.disconnect();
      
      Object.values(sectionRefs.current).forEach((ref) => {
        if (ref) {
          observerRef.current.observe(ref);
        }
      });
    }
  }, [categories, product]);

  const setSectionRef = (categoryName, element) => {
    if (element) {
      sectionRefs.current[categoryName] = element;
    }
  };
 
  // Handle category click with scroll lock
  const handleCategoryClick = (categoryName) => {
    setIsScrolling(true);
    setActiveCategory(categoryName);
    
    const section = document.getElementById(`section-${categoryName}`);
    if (section) {
      const yOffset = -100;
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    
    // Unlock after scroll completes
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 1000);
  };

  // ========== SCROLL & STORAGE ==========
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const storedDarkMode = localStorage.getItem("darkMode");
    if (storedDarkMode) {
      const isDarkMode = storedDarkMode === "true";
      setDarkMode(isDarkMode);
      document.body.classList.toggle("dark-mode", isDarkMode);
      document.body.classList.toggle("light-mode", !isDarkMode);
    }

    const storedLanguage = localStorage.getItem("language");
    if (storedLanguage) {
      setLanguage(storedLanguage);
    } else {
      setShowLanguageModal(true);
    }

    const storedCurrency = localStorage.getItem("currency");
    if (storedCurrency) setCurrency(storedCurrency);
  }, []);

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.setAttribute("dir", language === "ar" ? "rtl" : "ltr");
  }, [language]);

  return (
    <div id="top" className="min-h-screen bg-gray-50">
      {/* Navbar */}
 <Navbar 
  language={language}
  setLanguage={setLanguage}
  showSearch={true}
  showReviews={false}
  t={t}
/>

      
      {/* Fixed Category Slider */}
      <div 
        className={`bg-white shadow-md transition-all duration-300 ${
          scrollY > 25 
            ? "fixed top-0 left-0 right-0 z-50" 
            : "relative z-40"
        }`}
      >
        <CategorySlider
          categories={categories.length>0?categories.sort((a, b) => a.Priaroty - b.Priaroty):[]}
          activeCategory={activeCategory}
          setActiveCategory={handleCategoryClick}
          t={t}
          language={language}
        />
      </div>
      
      {/* Spacer when fixed */}
      {scrollY > 25 && <div className="h-20" />}

      {/* Menu Content */}
      <div className="px-3 pb-20">
        {categories.map((category, index) => {
          const categoryProducts = product.filter(e => e.categoryId === category.id);
          
          if (categoryProducts.length === 0) return null;
          
          return (
            <div
              key={category.id || index}
              id={`section-${category.name}`}
              data-category={category.name}
              ref={(el) => setSectionRef(category.name, el)}
              className="w-full mb-6 scroll-mt-28"
            >
              {/* Category Header */}
              <div className="flex items-center gap-2 my-4 px-2">
                <span className="flex-1 h-[2px] bg-gradient-to-r from-transparent to-red-500"></span>
                <h2 className="text-lg font-bold text-gray-800 whitespace-nowrap">
                  {language === 'ar' ? category.namear || category.name : category.name}
                </h2>
                <span className="flex-1 h-[2px] bg-gradient-to-l from-transparent to-red-500"></span>
              </div>

              {/* Products Grid - Single column on mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {categoryProducts.map((item) => (
                  <div key={item.id} className="w-full">
                    <MenuItemCard
                      item={item}
                      convertPrice={convertPrice}
                      getCurrencySymbol={getCurrencySymbol}
                      t={t}
                      language={language}
                      
         
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Back to Top Button - Mobile Friendly */}
      {scrollY > 300 && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-4 w-12 h-12 bg-red-500 text-white rounded-full shadow-xl hover:bg-red-600 active:bg-red-700 transition-all duration-300 flex items-center justify-center z-40"
          aria-label="Back to top"
        >
          <FaArrowUp size={18} />
        </button>
      )}
    </div>
  );
}