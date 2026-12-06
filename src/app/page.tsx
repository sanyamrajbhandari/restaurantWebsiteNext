import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Flame,
  Heart,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import { getCategories, getFeaturedDishes } from "@/lib/mealdb";
import { formatMoney } from "@/lib/format";
import { DishCard } from "@/components/DishCard";

export default async function HomePage() {
  // Fetch categories and featured dishes in parallel on the server
  const [categories, featuredDishes] = await Promise.all([
    getCategories(),
    getFeaturedDishes(),
  ]);
  const spotlight = featuredDishes[0];

  return (
    <main className="pb-6">
      {/* --- HERO --- */}
      <section className="page-wrap pt-7">
        <div className="rounded-[22px] border border-line bg-forest px-6 py-10 text-white sm:px-10 lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10 lg:p-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium text-gold">
              <Flame className="h-3.5 w-3.5" />
              Wood-Fired Kitchen · Seasonal Menu
            </div>

            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight sm:text-5xl">
              Crafted over flame,{" "}
              <span className="text-gold">served with warmth.</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#c9d6d0]">
              Explore freshly prepared plates pulled live from TheMealDB—browse
              by category, save your favorites, and build your order.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/menu"
                className="btn-ember inline-flex items-center gap-2 px-7 py-3.5 text-xs"
              >
                Explore Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/favorites"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-xs font-semibold hover:bg-white/15"
              >
                <Heart className="h-3.5 w-3.5 text-gold" />
                View Favorites
              </Link>
            </div>
          </div>

          {/* Featured spotlight dish card */}
          {spotlight && (
            <Link
              href={`/dish/${spotlight.id}`}
              className="group mt-8 block overflow-hidden rounded-[18px] bg-cream p-3 text-neutral-900 shadow-xl transition hover:-translate-y-1 lg:mt-0"
            >
              <div className="relative aspect-[1.35/1] overflow-hidden rounded-[12px] bg-sand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={spotlight.image}
                  alt={spotlight.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-forest px-3 py-1 text-[10px] font-semibold text-white">
                  Chef&apos;s Spotlight
                </span>
              </div>

              <div className="px-1.5 pb-1 pt-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-serif text-lg font-bold group-hover:text-ember">
                    {spotlight.name}
                  </h2>
                  <span className="text-base font-bold text-ember">
                    {formatMoney(spotlight.price)}
                  </span>
                </div>

                <div className="mt-1.5 flex items-center justify-between text-xs text-[#6d675c]">
                  <span className="inline-flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {spotlight.time} min
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-neutral-800">
                      <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                      {spotlight.rating.toFixed(1)}
                    </span>
                  </span>
                  <span className="font-semibold text-forest">View Dish →</span>
                </div>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* --- CATEGORIES --- */}
      <section className="page-wrap pt-12">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ember">
              Browse by Craving
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold">
              Menu Categories
            </h2>
          </div>
          <Link
            href="/menu"
            className="text-xs font-semibold text-forest hover:text-ember"
          >
            All Categories →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/menu?category=${encodeURIComponent(cat.name)}`}
              className="ember-card group flex items-center gap-3 p-3 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cat.thumb}
                alt={cat.name}
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-full bg-cream object-contain p-1"
              />
              <div className="min-w-0">
                <p className="truncate font-serif text-sm font-bold group-hover:text-ember">
                  {cat.name}
                </p>
                <p className="text-[10.5px] text-[#8b8579]">Explore dishes</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* --- SIGNATURE DISHES --- */}
      <section className="page-wrap pt-14">
        <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ember">
              From the Kitchen
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold">
              Signature Dishes
            </h2>
          </div>

          <Link
            href="/menu"
            className="btn-forest inline-flex items-center gap-1.5 px-5 py-2.5 text-xs"
          >
            <UtensilsCrossed className="h-3.5 w-3.5" />
            Full Menu
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDishes.slice(0, 8).map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </section>
    </main>
  );
}
