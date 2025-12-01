// Components/MenuItemCard.jsx - Horizontal Layout with Detail Popup
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { LoveProductAction } from "@/Redux/Action/ProductAction";
import {
  FaStar,
  FaFire,
  FaTimes,
} from "react-icons/fa";
export default function MenuItemCard({
  item,
  currencySymbol,
  convertPrice,
  t,
  darkMode,
  language,
 
}) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const dispatch = useDispatch();
  // Prevent crash if item is undefined
  if (!item || typeof item !== "object") return null;
  const toggleFavorite = (e, id, count) => {
    e.stopPropagation(); // Prevent modal from opening
    setIsFavorite(!isFavorite);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 600);
    if (!isFavorite) {
      createFloatingHearts(id, count);
    }
  };
  const onbackgroundref=React.useRef(null);
  const createFloatingHearts = (id, count) => {
    const formData = new FormData();
    formData.append("countLike", count + 1);
    dispatch(LoveProductAction(id, formData));
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.style.cssText = `
          position: fixed;
          left: ${Math.random() * window.innerWidth}px;
          bottom: 0;
          font-size: ${16 + Math.random() * 16}px;
          animation: floatUp 1.5s ease-out forwards;
          z-index: 9999;
          pointer-events: none;
        `;
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1500);
      }, i * 80);
    }
  };

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);
  useEffect(() => {
    window.addEventListener("click", (e) => {
      console.log("clicked");
      if (showModal && onbackgroundref.current && onbackgroundref.current==(e.target)) {
        console.log(
          !onbackgroundref.current.contains(e.target),
          "clicked outside",
          showModal
        );
        closeModal();
      }
    }
    
  )


  } , []);
  return (
    <>
      {/* ========== HORIZONTAL CARD ========== */}
      <div
     
        className="menu-item-card group cursor-pointer"
        onClick={openModal}
      >
        <div className="relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
          <div className="flex flex-row h-32 sm:h-36">
            {/* Image Section - Left Side */}
            <div className="relative w-32 sm:w-36 flex-shrink-0 overflow-hidden">
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 z-10" />

              {/* Product Image */}
              <img
                src={item.imageUrl}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              {/* Badges */}
              <div className="absolute top-2 left-2 z-20 flex flex-col gap-1">
                {item.bestseller && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[9px] font-bold shadow-lg">
                    <FaStar size={8} />
                    {t("bestseller")}
                  </span>
                )}
                {item.new && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 text-white text-[9px] font-bold shadow-lg">
                    <FaFire size={8} />
                    {t("new")}
                  </span>
                )}
              </div>
            </div>
            {/* Content Section - Right Side */}
            <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
              {/* Top Row - Title & Favorite */}
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-gray-800 text-sm sm:text-base leading-tight truncate">
                    {language === "ar" ? item.namear || item.name : item.name}
                  </h3>
                  {/* Category */}
                  <span className="text-[10px] text-[#B54A3A] font-medium">
                    {t(`${item.category?.name || ""}`)}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 my-1">
                {language === "ar"
                  ? item.descriptionar || item.description
                  : item.description}
              </p>

              {/* Bottom Row - Price & Add Button */}
              <div className="flex items-center justify-between gap-2 mt-auto">
                {/* Price Tag */}
                <div className="bg-gradient-to-r from-[#B54A3A] to-[#8B3A2E] px-3 py-1 rounded-lg shadow-sm">
                  <span className="text-white font-bold text-sm">
                    {item.price}
                  </span>
                  <span className="text-white/80 text-[9px] ml-1">IQD</span>
                </div>

                {/* Add Button */}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========== DETAIL MODAL ========== */}
      {showModal && (
        <>
          {/* Backdrop */}
          <div
          ref={onbackgroundref}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-fadeIn"
            onClick={closeModal}
            
          />
          {/* Modal Content */}
          <div style={
            { maxHeight: '30vh' }
          } className="fixed inset-4     sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-[90%] sm:max-w-lg z-50 animate-slideUp">
            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl  flex flex-col">
              {/* Large Image Section */}
              <div className="relative h-64  flex-shrink-0 overflow-hidden">
                {/* Close Button */}
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 flex items-center justify-center transition-all"
                >
                  <FaTimes className="text-white" size={18} />
                </button>

                {/* Image */}
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Badges on Image */}
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  {item.bestseller && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold shadow-lg">
                      <FaStar size={12} />
                      {t("bestseller")}
                    </span>
                  )}
                  {item.new && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 text-white text-xs font-bold shadow-lg">
                      <FaFire size={12} />
                      {t("new")}
                    </span>
                  )}
                </div>

                {/* Category Badge */}
                <div className="absolute bottom-4 left-4 z-20">
                  <span className="px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-[#B54A3A] text-sm font-semibold shadow-sm">
                    {t(`${item.category?.name || ""}`)}
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-5 overflow-y-auto flex-1">
                {/* Title & Price Row */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h2 className="font-bold text-gray-800 text-xl sm:text-2xl leading-tight flex-1">
                    {language === "ar" ? item.namear || item.name : item.name}
                  </h2>

                  {/* Price Tag */}
                  <div className="flex-shrink-0 bg-gradient-to-r from-[#B54A3A] to-[#8B3A2E] px-4 py-2 rounded-xl shadow-md">
                    <span className="text-white font-bold text-lg">
                      {item.price}
                    </span>
                    <span className="text-white/80 text-xs ml-1">IQD</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gray-200 mb-4" />

                {/* Description */}
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-700 text-sm mb-2">
                    {t("description") || "Description"}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {language === "ar"
                      ? item.descriptionar || item.description
                      : item.description}
                  </p>
                </div>

                {/* Ingredients (if available) */}
                {item.ingredients && (
                  <div className="mb-4">
                    <h3 className="font-semibold text-gray-700 text-sm mb-2">
                      {t("ingredients") || "Ingredients"}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {language === "ar"
                        ? item.ingredientsar || item.ingredients
                        : item.ingredients}
                    </p>
                  </div>
                )}

                {/* Allergens Warning (if available) */}
                {item.allergens && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4">
                    <h3 className="font-semibold text-amber-700 text-sm mb-1">
                      ⚠️ {t("allergens") || "Allergens"}
                    </h3>
                    <p className="text-amber-600 text-xs">{item.allergens}</p>
                  </div>
                )}
              </div>

              {/* Bottom Action Bar */}
              <div className="p-4 border-t border-gray-100 bg-gray-50">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    // Add to order logic
                    closeModal();
                  }}
                  className="w-full py-3.5 bg-gradient-to-r from-[#B54A3A] to-[#8B3A2E] hover:from-[#9E3F32] hover:to-[#7A3228] text-white font-bold text-base rounded-xl shadow-lg shadow-[#B54A3A]/30 transition-all duration-200 active:scale-[0.98]"
                >
                  {t("addToOrder") || "Add to Order"} • {item.price} IQD
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ========== CSS ANIMATIONS ========== */}
      <style jsx global>{`
        @keyframes floatUp {
          0% {
            opacity: 1;
            transform: translateY(0) scale(1) rotate(0deg);
          }
          100% {
            opacity: 0;
            transform: translateY(-100vh) scale(0.5) rotate(45deg);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(100px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (min-width: 640px) {
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translate(-50%, -40%);
            }
            to {
              opacity: 1;
              transform: translate(-50%, -50%);
            }
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out forwards;
        }

        .animate-slideUp {
          animation: slideUp 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
}
