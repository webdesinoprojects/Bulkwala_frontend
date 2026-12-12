import { useEffect } from "react";
import { useCategoryStore } from "@/store/category.store";
import { optimizeImage } from "@/lib/image";

export default function CategoryNav({ selectedCategory, onSelect }) {
  const { categories, fetchCategories, loading } = useCategoryStore();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  if (loading)
    return <p className="text-center text-gray-500 py-3">Loading...</p>;

  return (
    <div
      className="
        flex 
        w-full
        max-w-[100vw]
        min-w-0
        items-center
        gap-4 
        md:gap-5 
        overflow-x-auto 
        px-3 
        py-3 
        md:px-6 md:py-3 
        bg-white 
        border-y border-gray-100
        md:border-b md:border-t-0 md:border-gray-200
        scrollbar-hide 
        md:sticky md:top-0 md:z-30
        snap-x snap-mandatory
      "
    >
      {categories.map((cat) => {
        const isSelected = selectedCategory?._id === cat._id;

        return (
          // A real link so search engines can crawl category pages; a plain
          // click still filters the home page in place.
          <a
            key={cat._id}
            href={cat.slug ? `/category/${cat.slug}` : undefined}
            className="
              flex flex-col items-center
              min-w-[70px]
              md:min-w-[80px]
              cursor-pointer
              transition-all
              duration-200
              active:scale-95
              snap-start
            "
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              onSelect(cat);
            }}
          >
            <div
              className={`
                w-[52px] h-[52px] 
                md:w-16 md:h-16 
                rounded-lg 
                overflow-hidden 
                flex items-center justify-center 
                border-2 
                bg-white
                shadow-sm
                transition-all duration-200 
                ${
                  isSelected
                    ? "border-blue-600 scale-105"
                    : "border-transparent hover:border-blue-300"
                }
              `}
            >
              <img
                width="64"
                height="64"
                src={optimizeImage(cat.img_url || cat.image, 160)}
                alt={cat.name}
                className="w-full h-full object-cover"
              />
            </div>

            <p
              className={`
                text-[11px] md:text-sm mt-1.5 md:mt-2 
                font-medium text-center leading-tight
                ${isSelected ? "text-blue-600" : "text-gray-700"}
                truncate max-w-[70px] md:max-w-[90px]
              `}
            >
              {cat.name}
            </p>
          </a>
        );
      })}
    </div>
  );
}
