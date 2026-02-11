"use client";

import { useState } from "react";

interface MenuItem {
  name: string;
  price: number;
  popular?: boolean;
}

interface MenuCategory {
  name: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    name: "Appetizers",
    items: [
      { name: "Fresh Summer Rolls", price: 6 },
      { name: "Grilled Pork Summer Rolls", price: 6 },
      { name: "Coconut Rice Pudding", price: 5 },
      { name: "Small Wonton Soup", price: 8.75 },
      { name: "Grilled Pork Side", price: 8 },
      { name: "Tofu Summer Roll", price: 5.75 },
      { name: "White Rice", price: 3 },
      { name: "Beef Broth", price: 6.5 },
      { name: "Fried Tofu", price: 1.5 },
      { name: "Fried Eggrolls", price: 4.25 },
    ],
  },
  {
    name: "Pho Noodle Soup",
    items: [
      { name: "Rare Beef", price: 13, popular: true },
      { name: "Combo Beef Meatball Tripe", price: 14.5, popular: true },
      { name: "Mixed Vegetable", price: 13.25 },
      { name: "Meatball", price: 13.25 },
      { name: "Chicken", price: 13.25 },
      { name: "Tofu", price: 13.25 },
      { name: "Seafood", price: 14.25 },
      { name: "Brisket", price: 13.5 },
      { name: "Grilled Pork", price: 13.5 },
      { name: "Noodles & Broth", price: 9 },
    ],
  },
  {
    name: "Noodle Salad Vermicelli",
    items: [
      { name: "Grilled Pork", price: 13, popular: true },
      { name: "Grilled Shrimp", price: 13.5 },
      { name: "Beef", price: 13.25 },
      { name: "Tofu", price: 12 },
      { name: "Pork Shrimp Eggroll", price: 14.25 },
    ],
  },
  {
    name: "Steamed Rice",
    items: [
      { name: "Tofu & Vegetables", price: 14 },
      { name: "Grilled Pork", price: 12.5 },
      { name: "Beef Stir Fry", price: 14 },
      { name: "Chicken Stir Fry", price: 14 },
      { name: "Broken Rice Combo", price: 14 },
      { name: "Grilled Pork w/ 2 Eggs", price: 13 },
    ],
  },
  {
    name: "Fried Rice",
    items: [
      { name: "Pork", price: 14 },
      { name: "Pork & Seafood", price: 14 },
      { name: "Chicken", price: 14 },
      { name: "Beef", price: 14 },
      { name: "Tofu", price: 14 },
      { name: "Seafood", price: 14 },
    ],
  },
  {
    name: "Lo Mein",
    items: [
      { name: "Grilled Pork", price: 14 },
      { name: "Combo", price: 14 },
      { name: "Beef", price: 14 },
      { name: "Chicken", price: 14 },
      { name: "Tofu", price: 14 },
    ],
  },
  {
    name: "Regional Soups",
    items: [
      { name: "Bun Bo Hue", price: 14 },
      { name: "Tapioca Noodle", price: 14 },
      { name: "Pork Broth Egg Noodles", price: 14 },
      { name: "Pork Broth Rice Noodles", price: 14 },
      { name: "Wonton Noodle", price: 14 },
      { name: "Chicken Noodle", price: 13 },
    ],
  },
  {
    name: "Banh Mi Sandwiches",
    items: [
      { name: "Grilled Pork", price: 6 },
      { name: "Beef", price: 6 },
      { name: "Cold Cut Combo", price: 6, popular: true },
      { name: "Chicken", price: 6 },
      { name: "Tofu", price: 6 },
      { name: "Grilled Pork w/ Egg", price: 7 },
    ],
  },
  {
    name: "Drinks & Boba",
    items: [
      { name: "Thai Iced Tea Boba", price: 5.75, popular: true },
      { name: "Vietnamese Iced Coffee", price: 5.25 },
      { name: "Boba Smoothie", price: 6.25 },
      { name: "Lemonade", price: 5 },
      { name: "Sprite", price: 3 },
      { name: "Coke", price: 3 },
    ],
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="menu" className="section-padding" style={{ backgroundColor: "var(--surface)" }}>
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <p className="font-body text-sm uppercase tracking-widest text-[var(--accent)] mb-2 text-center">
          Our Menu
        </p>
        <h2 className="font-heading text-4xl sm:text-5xl text-[var(--text-primary)] text-center mb-4">
          From Steaming Pho to Crispy Banh Mi
        </h2>
        <p className="font-body text-base text-[var(--text-secondary)] text-center mb-12 max-w-2xl mx-auto">
          Every dish made fresh to order with authentic Vietnamese recipes
        </p>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto gap-2 pb-4 mb-8 scrollbar-hide -mx-6 px-6 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center">
          {menuData.map((category, index) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(index)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-body font-medium transition-all duration-300 flex-shrink-0 ${
                activeCategory === index
                  ? "shadow-lg scale-105"
                  : "hover:scale-105"
              }`}
              style={{
                backgroundColor:
                  activeCategory === index
                    ? "var(--primary)"
                    : "var(--background)",
                color:
                  activeCategory === index
                    ? "var(--text-on-primary)"
                    : "var(--text-primary)",
              }}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menuData[activeCategory].items.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between p-4 rounded-lg transition-all duration-200 hover:shadow-md group"
              style={{ backgroundColor: "var(--background)" }}
            >
              <div className="flex items-center gap-3">
                <span className="font-body text-base font-medium text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors">
                  {item.name}
                </span>
                {item.popular && (
                  <span
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-body font-medium"
                    style={{
                      backgroundColor: "rgba(212, 168, 83, 0.15)",
                      color: "var(--accent)",
                    }}
                  >
                    Popular
                  </span>
                )}
              </div>
              <span
                className="font-body font-medium text-base flex-shrink-0 ml-4"
                style={{ color: "var(--primary)" }}
              >
                ${item.price.toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        {/* Category indicator */}
        <div className="flex justify-center gap-1.5 mt-8">
          {menuData.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(index)}
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{
                backgroundColor:
                  activeCategory === index
                    ? "var(--primary)"
                    : "var(--text-secondary)",
                opacity: activeCategory === index ? 1 : 0.3,
                transform: activeCategory === index ? "scale(1.5)" : "scale(1)",
              }}
              aria-label={`Go to ${menuData[index].name} category`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}