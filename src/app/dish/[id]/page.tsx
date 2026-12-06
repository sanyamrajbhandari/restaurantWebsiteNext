import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Globe, Star, UtensilsCrossed } from "lucide-react";
import { getDishById, getDishesByCategory } from "@/lib/mealdb";
import { formatMoney } from "@/lib/format";
import { DishCard } from "@/components/DishCard";
import { AddToCartBox } from "@/components/AddToCartBox";

export default async function DishDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Read the dynamic [id] from the URL and fetch the dish from TheMealDB
  const { id } = await params;
  const dish = await getDishById(id);

  if (!dish) {
    notFound();
  }

  // Fetch up to 4 related dishes from the same category
  const sameCategory = await getDishesByCategory(dish.category);
  const related = sameCategory.filter((d) => d.id !== dish.id).slice(0, 4);

  return (
    <main className="page-wrap pb-14 pt-7">
      <Link
        href="/menu"
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-ember"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Menu
      </Link>

      {/* Dish photo and main details */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
        <div className="ember-card overflow-hidden p-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={dish.image}
            alt={dish.name}
            className="aspect-[1.28/1] w-full rounded-[10px] object-cover"
          />
        </div>

        <div className="ember-card p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f5f0e3] px-3 py-1 text-[11px] font-semibold text-forest">
              <UtensilsCrossed className="h-3 w-3" />
              {dish.category}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f5f0e3] px-3 py-1 text-[11px] text-[#6d675c]">
              <Globe className="h-3 w-3" />
              {dish.area} Kitchen
            </span>
          </div>

          <div className="mt-4 flex items-baseline justify-between gap-3">
            <h1 className="font-serif text-3xl font-bold">{dish.name}</h1>
            <span className="text-2xl font-bold text-ember">
              {formatMoney(dish.price)}
            </span>
          </div>

          <div className="mt-3 flex gap-5 text-xs text-[#6d675c]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-forest" />
              {dish.time} min prep
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-neutral-900">
              <Star className="h-4 w-4 fill-gold text-gold" />
              {dish.rating.toFixed(1)} rating
            </span>
          </div>

          {/* Interactive quantity stepper + Add to Cart + Save buttons */}
          <AddToCartBox dish={dish} />
        </div>
      </div>

      {/* --- INGREDIENTS & INSTRUCTIONS --- */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <section className="ember-card p-6">
          <h2 className="mb-4 font-serif text-xl font-bold">
            Key Ingredients ({dish.ingredients.length})
          </h2>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {dish.ingredients.map((item, i) => (
              <li
                key={i}
                className="flex items-center justify-between rounded-xl border border-line bg-cream/60 px-3 py-2 text-xs"
              >
                <span className="font-medium">{item.name}</span>
                <span className="text-[#8b8579]">{item.measure}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="ember-card p-6">
          <h2 className="mb-4 font-serif text-xl font-bold">
            Chef&apos;s Preparation
          </h2>
          <p className="whitespace-pre-line text-xs leading-relaxed text-[#575148]">
            {dish.instructions}
          </p>
        </section>
      </div>

      {/* Related dishes in the same category */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 font-serif text-2xl font-bold">
            More in {dish.category}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <DishCard key={item.id} dish={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
