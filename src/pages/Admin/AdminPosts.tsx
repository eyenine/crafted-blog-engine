import { useState } from "react";
import { Link } from "react-router-dom";
import { mockPosts, Post } from "@/data/mockData";
import { Edit, Trash2, Eye, Search, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminPosts() {
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [search, setSearch] = useState("");
  const { toast } = useToast();

  const filteredPosts = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.author.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      setPosts(posts.filter((p) => p.id !== id));
      toast({
        title: "Post deleted",
        description: "The post has been removed.",
      });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl font-semibold text-foreground">Posts</h2>
        <Link to="/create" className="btn-accent gap-2">
          <Plus className="w-4 h-4" />
          New Post
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-blog pl-12"
        />
      </div>

      {/* Posts Table */}
      <div className="card-blog overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left px-6 py-4 text-sm font-medium text-foreground">Title</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-foreground">Author</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-foreground">Category</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-foreground">Date</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.map((post) => (
                <tr key={post.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-foreground line-clamp-1">{post.title}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-muted-foreground">{post.author}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="badge-primary">{post.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-muted-foreground">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/post/${post.id}`}
                        className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link
                        to={`/edit/${post.id}`}
                        className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No posts found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
