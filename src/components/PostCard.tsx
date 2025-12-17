import { Link } from "react-router-dom";
import { Post } from "@/data/mockData";
import { Clock, ArrowRight } from "lucide-react";

interface PostCardProps {
  post: Post;
  featured?: boolean;
}

export default function PostCard({ post, featured }: PostCardProps) {
  if (featured) {
    return (
      <article className="card-blog overflow-hidden group">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="badge-accent">{post.category}</span>
            {post.readTime && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {post.readTime}
              </span>
            )}
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
            <Link to={`/post/${post.id}`}>{post.title}</Link>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">{post.excerpt}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <span className="text-sm font-medium text-foreground">
                  {post.author.split(" ").map(n => n[0]).join("")}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{post.author}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(post.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
            <Link
              to={`/post/${post.id}`}
              className="flex items-center gap-2 text-sm font-medium text-accent hover:gap-3 transition-all"
            >
              Read More <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card-blog overflow-hidden group h-full flex flex-col">
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-3">
          <span className="badge-primary text-xs">{post.category}</span>
          {post.readTime && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              {post.readTime}
            </span>
          )}
        </div>
        <h3 className="font-heading text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors line-clamp-2">
          <Link to={`/post/${post.id}`}>{post.title}</Link>
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">
          {post.excerpt || post.content?.slice(0, 150)}...
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center">
              <span className="text-xs font-medium text-foreground">
                {post.author.split(" ").map(n => n[0]).join("")}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">{post.author}</span>
          </div>
          <span className="text-xs text-muted-foreground">
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>
      </div>
    </article>
  );
}
