import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ReactMarkdown from "react-markdown";
import { mockCategories } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";
import { Eye, Code, ArrowLeft, Send } from "lucide-react";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState(1);
  const [preview, setPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      toast({
        title: "Missing fields",
        description: "Please fill in the title and content.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: "Post created!",
      description: "Your article has been published successfully.",
    });
    navigate("/");
    setLoading(false);
  };

  return (
    <>
      <Helmet>
        <title>Create Post - BlogPress</title>
        <meta name="description" content="Write and publish a new blog post on BlogPress." />
      </Helmet>

      <div className="min-h-screen">
        <div className="container-blog py-8">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Go back
          </button>

          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h1 className="font-heading text-3xl font-bold text-foreground">Create New Post</h1>
              <div className="flex items-center gap-2 bg-secondary rounded-lg p-1">
                <button
                  onClick={() => setPreview(false)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                    !preview ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <Code className="w-4 h-4" />
                  Write
                </button>
                <button
                  onClick={() => setPreview(true)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                    preview ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  Preview
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="card-blog p-8">
                {!preview ? (
                  <div className="space-y-6">
                    {/* Title */}
                    <div>
                      <label htmlFor="title" className="block text-sm font-medium text-foreground mb-2">
                        Title
                      </label>
                      <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter an engaging title..."
                        className="input-blog text-xl font-heading"
                        required
                      />
                    </div>

                    {/* Category */}
                    <div>
                      <label htmlFor="category" className="block text-sm font-medium text-foreground mb-2">
                        Category
                      </label>
                      <select
                        id="category"
                        value={categoryId}
                        onChange={(e) => setCategoryId(Number(e.target.value))}
                        className="input-blog"
                      >
                        {mockCategories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Content */}
                    <div>
                      <label htmlFor="content" className="block text-sm font-medium text-foreground mb-2">
                        Content (Markdown supported)
                      </label>
                      <textarea
                        id="content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="# Start writing your post...&#10;&#10;Use **bold**, *italic*, `code`, and more!"
                        className="input-blog min-h-[400px] font-mono text-sm resize-none"
                        required
                      />
                      <p className="text-xs text-muted-foreground mt-2">
                        Supports Markdown: **bold**, *italic*, `code`, # headings, - lists, [links](url), and more.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                      {title || "Untitled Post"}
                    </h2>
                    <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
                      <span className="badge-accent">
                        {mockCategories.find((c) => c.id === categoryId)?.name}
                      </span>
                      <span className="text-sm text-muted-foreground">Draft Preview</span>
                    </div>
                    <div className="prose-blog">
                      <ReactMarkdown>{content || "*No content yet...*"}</ReactMarkdown>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex justify-end mt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-accent gap-2"
                >
                  {loading ? (
                    <span className="animate-pulse">Publishing...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Publish Post
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
