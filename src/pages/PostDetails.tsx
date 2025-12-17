import { useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ReactMarkdown from "react-markdown";
import { mockPosts, mockComments, Comment } from "@/data/mockData";
import useAuth from "@/hooks/useAuth";
import { ArrowLeft, Clock, Calendar, User, MessageCircle, Trash2, Send, Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const { toast } = useToast();
  
  const post = mockPosts.find((p) => p.id === Number(id));
  const [comments, setComments] = useState<Comment[]>(
    mockComments.filter((c) => c.postId === Number(id))
  );
  const [newComment, setNewComment] = useState("");

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return mockPosts
      .filter((p) => p.categoryId === post.categoryId && p.id !== post.id)
      .slice(0, 3);
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-2xl font-bold text-foreground mb-4">Post Not Found</h1>
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const handleAddComment = () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to comment.",
        variant: "destructive",
      });
      return;
    }

    if (!newComment.trim()) {
      toast({
        title: "Empty comment",
        description: "Please write something.",
        variant: "destructive",
      });
      return;
    }

    const comment: Comment = {
      id: Date.now(),
      postId: post.id,
      content: newComment,
      author: user.name || user.email,
      authorEmail: user.email,
      createdAt: new Date().toISOString(),
    };

    setComments([...comments, comment]);
    setNewComment("");
    toast({
      title: "Comment added",
      description: "Your comment has been posted.",
    });
  };

  const handleDeleteComment = (commentId: number) => {
    setComments(comments.filter((c) => c.id !== commentId));
    toast({
      title: "Comment deleted",
      description: "The comment has been removed.",
    });
  };

  return (
    <>
      <Helmet>
        <title>{post.title} - BlogPress</title>
        <meta name="description" content={post.excerpt || post.content.slice(0, 160)} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt || post.content.slice(0, 160)} />
        <meta property="og:type" content="article" />
        <meta name="author" content={post.author} />
      </Helmet>

      <div className="min-h-screen">
        <div className="container-blog py-8">
          {/* Back Button */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to articles
          </Link>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <article className="lg:col-span-3">
              <div className="card-blog p-8 md:p-12">
                {/* Header */}
                <header className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="badge-accent">{post.category}</span>
                    {post.readTime && (
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </span>
                    )}
                  </div>
                  
                  <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                    {post.title}
                  </h1>

                  <div className="flex items-center justify-between flex-wrap gap-4 pb-8 border-b border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                        <span className="font-medium text-foreground">
                          {post.author.split(" ").map((n) => n[0]).join("")}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{post.author}</p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.createdAt).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                    </div>

                    {isAdmin && (
                      <button
                        onClick={() => navigate(`/edit/${post.id}`)}
                        className="btn-secondary gap-2"
                      >
                        <Edit className="w-4 h-4" />
                        Edit Post
                      </button>
                    )}
                  </div>
                </header>

                {/* Content */}
                <div className="prose-blog">
                  <ReactMarkdown>{post.content}</ReactMarkdown>
                </div>

                {/* Comments Section */}
                <section className="mt-12 pt-8 border-t border-border">
                  <h2 className="font-heading text-xl font-semibold text-foreground flex items-center gap-2 mb-6">
                    <MessageCircle className="w-5 h-5" />
                    Comments ({comments.length})
                  </h2>

                  {/* Comment Form */}
                  <div className="mb-8">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder={user ? "Share your thoughts..." : "Sign in to comment"}
                      className="input-blog min-h-[120px] resize-none"
                      disabled={!user}
                    />
                    <div className="flex justify-end mt-3">
                      <button
                        onClick={handleAddComment}
                        disabled={!user || !newComment.trim()}
                        className="btn-primary gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="w-4 h-4" />
                        Post Comment
                      </button>
                    </div>
                  </div>

                  {/* Comments List */}
                  <div className="space-y-4">
                    {comments.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">
                        No comments yet. Be the first to share your thoughts!
                      </p>
                    ) : (
                      comments.map((comment) => (
                        <div key={comment.id} className="bg-secondary/50 rounded-lg p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <User className="w-4 h-4 text-primary" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-foreground">{comment.author}</p>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(comment.createdAt).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  })}
                                </p>
                              </div>
                            </div>
                            {user && (user.email === comment.authorEmail || isAdmin) && (
                              <button
                                onClick={() => handleDeleteComment(comment.id)}
                                className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                            {comment.content}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </section>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-6">
              {/* Author */}
              <div className="card-blog p-6">
                <h3 className="font-heading font-semibold text-foreground mb-4">About the Author</h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                    <span className="font-medium text-foreground">
                      {post.author.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                  <p className="font-medium text-foreground">{post.author}</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Writer and developer sharing insights on web development and design.
                </p>
              </div>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="card-blog p-6">
                  <h3 className="font-heading font-semibold text-foreground mb-4">Related Articles</h3>
                  <div className="space-y-4">
                    {relatedPosts.map((relPost) => (
                      <Link
                        key={relPost.id}
                        to={`/post/${relPost.id}`}
                        className="block group"
                      >
                        <h4 className="text-sm font-medium text-foreground group-hover:text-accent transition-colors line-clamp-2">
                          {relPost.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {relPost.readTime}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
