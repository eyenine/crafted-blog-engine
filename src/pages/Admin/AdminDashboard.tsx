import { Link, Routes, Route, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { LayoutDashboard, FileText, Users, Tags, Settings } from "lucide-react";
import AdminPosts from "./AdminPosts";
import AdminUsers from "./AdminUsers";
import AdminCategories from "./AdminCategories";

export default function AdminDashboard() {
  const location = useLocation();

  const navItems = [
    { path: "/admin", icon: LayoutDashboard, label: "Overview", exact: true },
    { path: "/admin/posts", icon: FileText, label: "Posts" },
    { path: "/admin/users", icon: Users, label: "Users" },
    { path: "/admin/categories", icon: Tags, label: "Categories" },
  ];

  const isActive = (path: string, exact?: boolean) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - BlogPress</title>
        <meta name="description" content="Manage your blog posts, users, and categories." />
      </Helmet>

      <div className="min-h-screen">
        <div className="container-blog py-8">
          <h1 className="font-heading text-3xl font-bold text-foreground mb-8">Admin Dashboard</h1>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <nav className="card-blog p-4 space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive(item.path, item.exact)
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                ))}
              </nav>
            </aside>

            {/* Content */}
            <main className="lg:col-span-4">
              <Routes>
                <Route path="/" element={<AdminOverview />} />
                <Route path="posts" element={<AdminPosts />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="categories" element={<AdminCategories />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </>
  );
}

function AdminOverview() {
  const stats = [
    { label: "Total Posts", value: "6", change: "+2 this week" },
    { label: "Total Users", value: "5", change: "+1 this week" },
    { label: "Categories", value: "5", change: "No change" },
    { label: "Comments", value: "3", change: "+3 this week" },
  ];

  return (
    <div>
      <h2 className="font-heading text-xl font-semibold text-foreground mb-6">Overview</h2>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card-blog p-6">
            <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
            <p className="font-heading text-3xl font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-2">{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          <Link to="/create" className="card-blog p-6 hover:border-accent transition-colors group">
            <FileText className="w-8 h-8 text-accent mb-3" />
            <h4 className="font-medium text-foreground group-hover:text-accent transition-colors">New Post</h4>
            <p className="text-sm text-muted-foreground mt-1">Create a new blog post</p>
          </Link>
          <Link to="/admin/users" className="card-blog p-6 hover:border-accent transition-colors group">
            <Users className="w-8 h-8 text-accent mb-3" />
            <h4 className="font-medium text-foreground group-hover:text-accent transition-colors">Manage Users</h4>
            <p className="text-sm text-muted-foreground mt-1">View and edit user accounts</p>
          </Link>
          <Link to="/admin/categories" className="card-blog p-6 hover:border-accent transition-colors group">
            <Tags className="w-8 h-8 text-accent mb-3" />
            <h4 className="font-medium text-foreground group-hover:text-accent transition-colors">Categories</h4>
            <p className="text-sm text-muted-foreground mt-1">Organize your content</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
