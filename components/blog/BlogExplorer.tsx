
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";

import {
  blogCategories,
  type BlogPost,
} from "@/data/blogs";

type BlogExplorerProps = {
  posts: BlogPost[];
};

export default function BlogExplorer({
  posts,
}: BlogExplorerProps) {
  const [category, setCategory] =
    useState("All Articles");

  const [search, setSearch] = useState("");

  const [sort, setSort] = useState("latest");

  const [visibleCount, setVisibleCount] = useState(6);

  const filteredBlogs = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = posts.filter((post) => {
      const matchesCategory =
        category === "All Articles" ||
        post.category === category;

      const matchesSearch = [
        post.title,
        post.subtitle,
        post.description,
        post.category,
        ...post.tags,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);

      return matchesCategory && matchesSearch;
    });

    return [...result].sort((a, b) => {
      if (sort === "oldest") {
        return b.id - a.id;
      }

      if (sort === "alphabetical") {
        return a.title.localeCompare(b.title);
      }

      return a.id - b.id;
    });
  }, [posts, category, search, sort]);

  const resetFilters = () => {
    setCategory("All Articles");
    setSearch("");
    setSort("latest");
    setVisibleCount(6);
  };

  return (
    <section
      id="articles"
      className="mx-auto max-w-7xl scroll-mt-28 px-6 py-24 lg:px-12"
    >
      {/* SECTION HEADING */}

      <div className="mb-12">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-0.5 w-12 bg-orange-500" />

          <span className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
            The Comedy Journal
          </span>
        </div>

        <h2 className="text-5xl font-black tracking-tight sm:text-7xl">
          Explore{" "}
          <span className="bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
            Articles.
          </span>
        </h2>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-400">
          Stories, satire, observations and everything
          that makes everyday life a little funnier.
        </p>
      </div>

      {/* SEARCH AND SORT */}

      <div className="mb-8 flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500" />

          <input
            type="search"
            value={search}
            aria-label="Search blog articles"
            placeholder="Search comedy articles..."
            onChange={(event) => {
              setSearch(event.target.value);
              setVisibleCount(6);
            }}
            className="w-full rounded-2xl border border-white/10 bg-white/5 py-4 pl-14 pr-12 text-white outline-none transition placeholder:text-neutral-500 focus:border-orange-500"
          />

          {search && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setSearch("");
                setVisibleCount(6);
              }}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className="relative md:w-64">
          <SlidersHorizontal className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-orange-400" />

          <select
            value={sort}
            aria-label="Sort articles"
            onChange={(event) => {
              setSort(event.target.value);
              setVisibleCount(6);
            }}
            className="w-full rounded-2xl border border-white/10 bg-neutral-900 py-4 pl-14 pr-5 text-sm font-semibold text-white outline-none focus:border-orange-500"
          >
            <option value="latest">Latest Articles</option>
            <option value="oldest">Oldest Articles</option>
            <option value="alphabetical">Alphabetical</option>
          </select>
        </div>
      </div>

      {/* CATEGORY FILTERS */}

      <div className="mb-10 flex flex-wrap gap-3">
        {blogCategories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => {
              setCategory(item);
              setVisibleCount(6);
            }}
            className={`rounded-full border px-5 py-3 text-sm font-bold transition ${
              category === item
                ? "border-orange-500 bg-gradient-to-r from-red-600 to-orange-500 text-white"
                : "border-white/10 bg-white/[0.03] text-neutral-400 hover:border-orange-500/50 hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* RESULTS COUNT */}

      <div className="mb-8 flex items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm text-neutral-500">
          Showing{" "}
          <span className="font-bold text-orange-400">
            {Math.min(visibleCount, filteredBlogs.length)}
          </span>{" "}
          of {filteredBlogs.length} articles
        </p>

        {(search ||
          category !== "All Articles" ||
          sort !== "latest") && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-bold text-orange-400 hover:text-orange-300"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* ARTICLE GRID */}

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filteredBlogs
          .slice(0, visibleCount)
          .map((blog) => (
            <article
              key={blog.id}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 transition duration-500 hover:-translate-y-2 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/5"
            >
              {/* ARTWORK */}

              <Link
                href={`/blog/${blog.slug}`}
                aria-label={`Read ${blog.title}`}
                className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br ${blog.gradient}`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_65%)]" />

                <div className="absolute h-36 w-36 rounded-full border border-white/10" />

                <div className="absolute h-48 w-48 rounded-full border border-orange-500/10" />

                <span
                  aria-hidden="true"
                  className="relative text-8xl transition duration-700 group-hover:scale-110 group-hover:rotate-6"
                >
                  {blog.emoji}
                </span>

                <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/60 px-4 py-2 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
                  {blog.category}
                </span>

                <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/40 transition group-hover:bg-orange-500">
                  <ArrowUpRight className="h-6 w-6" />
                </div>
              </Link>

              {/* ARTICLE DETAILS */}

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-neutral-500">
                  <span className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-orange-400" />
                    {blog.publishedAt}
                  </span>

                  <span className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4 text-orange-400" />
                    {blog.readingTime}
                  </span>
                </div>

                <Link href={`/blog/${blog.slug}`}>
                  <h3 className="text-2xl font-black leading-tight transition group-hover:text-orange-400">
                    {blog.title}
                  </h3>
                </Link>

                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-neutral-400">
                  {blog.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 pt-8">
                  <span className="flex items-center gap-2 text-xs text-neutral-500">
                    <BookOpen className="h-4 w-4" />
                    Comedy Journal
                  </span>

                  <Link
                    href={`/blog/${blog.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 transition hover:text-orange-300"
                  >
                    Read Article
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
      </div>

      {/* EMPTY STATE */}

      {filteredBlogs.length === 0 && (
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.025] px-6 py-20 text-center">
          <SearchX className="mx-auto mb-6 h-16 w-16 text-orange-500" />

          <h3 className="text-3xl font-black">
            No Articles Found
          </h3>

          <p className="mt-4 text-neutral-400">
            Try another keyword or comedy category.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="mt-8 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold text-white"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* LOAD MORE */}

      {visibleCount < filteredBlogs.length && (
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((previous) => previous + 3)
            }
            className="group inline-flex items-center gap-3 rounded-full border border-orange-500/40 bg-orange-500/5 px-9 py-4 font-bold text-orange-400 transition hover:bg-orange-500 hover:text-black"
          >
            Load More Articles

            <ArrowDown className="h-5 w-5 transition group-hover:translate-y-1" />
          </button>
        </div>
      )}
    </section>
  );
}
