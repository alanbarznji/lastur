import React from 'react'
const CategoryPart = (cat) => {
  const categories = [
    { name: "all", namear: "الكل" },
    { name: "burgers", namear: "برجر" },
    { name: "sandwiches", namear: "ساندويتشات" },
    { name: "pizzas", namear: "بيتزا" },
    { name: "salads", namear: "سلطات" },
    { name: "desserts", namear: "حلويات" },
    { name: "drinks", namear: "مشروبات" },
    { name: "sides", namear: "مقبلات" },
    { name: "mains", namear: "الأطباق الرئيسية" }
  ]
  return (
    <div className="w-full overflow-x-scroll">
      <div className="w-max flex gap-4  py-2">
        {categories.map((category, index) => (
          <button
            key={index}
            style={{
              background:
                "linear-gradient(135deg, var(--primary), var(--primary-light))",
            }}
            className="min-w-max px-4 py-2  rounded-full hover:bg-gray-300 transition-colors"
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryPart
