// Enhanced CategorySlider Component with improved styling
import React from 'react';

export default function CategorySlider({ categories, activeCategory, setActiveCategory, t,language }) {
  // Category icons mapping
  console.log(language,"language");
  const categoryIcons = {
    all: "fa-th-large",
    burgers: "fa-hamburger",
    sandwiches: "fa-bread-slice",
    pizzas: "fa-pizza-slice",
    salads: "fa-leaf",
    desserts: "fa-ice-cream",
    drinks: "fa-glass-martini",
    sides: "fa-french-fries",
    mains: "fa-utensils"
  };
 
  return (
    <div className="category-slider-container">
      <div className="category-slider-wrapper">
        <div className="d-flex overflow-auto py-2 hide-scrollbar">
          {categories
            ?.sort((e,b) => e.Priaroty-b.Priaroty)
            ?.map((category, index) => {
              return (
                <div key={index} className="category-item">
                  <button
                    className={`category-btn-new ${
                      activeCategory === category.name ? "active" : ""
                    }`}
                    onClick={() => {
                      setActiveCategory(category.name);
                    }}
                    aria-label={`Filter by ${
                      t(`${category.name}`) || category
                    }`}
                  >
                    <div className="category-btn-content">
                      <div className="category-icon-wrapper text-white">
                        {category.name === "all" ? (
                          <i
                            className={`fas ${categoryIcons["all"]} fa-6x bg-white text-dark rounded-circle p-5`}
                          ></i>
                        ) : (
                          <img
                            src={`https://urcompany.cloud/uploads/Icons/${category.icon}.png`}
                            className=" w-100 h-100"
                            alt={category.name}
                            style={{
                              color: "white",
                              backgroundColor: "white",
                            }}
                          />
                        )}
                      </div>
                      <span className="category-name">{`${
                        language == "ar" ? category.namear : category.name
                      }`}</span>
                    </div>
                  </button>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}