import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import PostCard from "@/components/PostCard";
import Pagination from "@/components/Pagination";
import { mockPosts, mockCategories } from "@/data/mockData";
import { Search, TrendingUp } from "lucide-react";

export default function Home() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const pageSize = 4;

  const filteredPosts = useMemo(() => {
    let posts = [...mockPosts];
    
    if (search) {
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(search.toLowerCase()) ||
          p.content.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    if (selectedCategory) {
      posts = posts.filter((p) => p.categoryId === selectedCategory);
    }
    
    return posts;
  }, [search, selectedCategory]);

  const featuredPosts = mockPosts.filter((p) => p.featured);
  const paginatedPosts = filteredPosts.slice(page * pageSize, (page + 1) * pageSize);
  const totalPages = Math.ceil(filteredPosts.length / pageSize);

  return (
    <>
      <Helmet>
        <title>BlogPress - Modern Blogging Platform</title>
        <meta name="description" content="Discover insightful articles on technology, design, and development. Join our community of writers and readers." />
        <meta property="og:title" content="BlogPress - Modern Blogging Platform" />
        <meta property="og:description" content="Discover insightful articles on technology, design, and development." />
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="container-blog py-12 md:py-20">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in">
              Stories that inspire,
              <br />
              <span className="text-accent">ideas that matter.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Explore thoughtful articles on web development, design, and technology from our community of writers.
            </p>
            
            {/* Search */}
            <div className="relative max-w-md animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(0);
                }}
                className="input-blog pl-12"
              />
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && !search && !selectedCategory && (
          <section className="container-blog pb-12">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-accent" />
              <h2 className="font-heading text-xl font-semibold text-foreground">Featured</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredPosts.slice(0, 2).map((post) => (
                <PostCard key={post.id} post={post} featured />
              ))}
            </div>
          </section>
        )}

        {/* Main Content */}
        <section className="container-blog pb-16">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Posts Grid */}
            <div className="lg:col-span-3">
              <h2 className="font-heading text-xl font-semibold text-foreground mb-6">
                {search ? `Search results for "${search}"` : selectedCategory ? "Filtered Posts" : "Latest Articles"}
              </h2>
              
              {paginatedPosts.length === 0 ? (
                <div className="card-blog p-12 text-center">
                  <p className="text-muted-foreground">No posts found. Try adjusting your search or filter.</p>
                </div>
              ) : (
                <>
                  <div className="grid md:grid-cols-2 gap-6">
                    {paginatedPosts.map((post) => (
                      <PostCard key={post.id} post={post} />
                    ))}
                  </div>
                  <Pagination page={page} totalPages={totalPages} onChange={setPage} />
                </>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-6">
              {/* Categories */}
              <div className="card-blog p-6">
                <h3 className="font-heading font-semibold text-foreground mb-4">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setSelectedCategory(null);
                      setPage(0);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      !selectedCategory
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    All Posts
                  </button>
                  {mockCategories.filter(c => c.postCount > 0).map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setPage(0);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between ${
                        selectedCategory === cat.id
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                      }`}
                    >
                      {cat.name}
                      <span className={`text-xs ${selectedCategory === cat.id ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                        {cat.postCount}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* About */}
              <div className="card-blog p-6">
                <h3 className="font-heading font-semibold text-foreground mb-4">About</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  BlogPress is a modern blogging platform built with React and Tailwind CSS. Share your stories with the world.
                </p>
              </div>

              {/* Newsletter */}
              <div className="card-blog p-6 bg-primary text-primary-foreground">
                <h3 className="font-heading font-semibold mb-2">Stay Updated</h3>
                <p className="text-sm text-primary-foreground/80 mb-4">
                  Get the latest articles delivered to your inbox.
                </p>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
                />
                <button className="w-full mt-3 px-4 py-2 bg-accent text-accent-foreground rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors">
                  Subscribe
                </button>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </>
  );
}
