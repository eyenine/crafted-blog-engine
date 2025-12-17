export interface Post {
  id: number;
  title: string;
  content: string;
  excerpt?: string;
  author: string;
  authorAvatar?: string;
  category: string;
  categoryId: number;
  createdAt: string;
  updatedAt?: string;
  readTime?: string;
  featured?: boolean;
}

export interface Comment {
  id: number;
  postId: number;
  content: string;
  author: string;
  authorEmail: string;
  createdAt: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  createdAt: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  postCount: number;
}

// Mock data for demo
export const mockPosts: Post[] = [
  {
    id: 1,
    title: "The Art of Modern Web Development",
    content: `# The Art of Modern Web Development

Web development has evolved dramatically over the past decade. What once required complex server-side rendering and jQuery plugins can now be achieved with elegant, declarative code.

## The Rise of Component-Based Architecture

React revolutionized how we think about UI development. Instead of manipulating the DOM directly, we describe **what** the UI should look like, and React handles the **how**.

\`\`\`javascript
const Greeting = ({ name }) => {
  return <h1>Hello, {name}!</h1>;
};
\`\`\`

## Key Principles

1. **Separation of Concerns**: Keep your components focused and reusable
2. **State Management**: Choose the right tool for your complexity level
3. **Performance**: Optimize only when necessary, measure first

> "Premature optimization is the root of all evil" - Donald Knuth

## Conclusion

The best code is code that's easy to understand, maintain, and extend. Focus on clarity over cleverness.`,
    excerpt: "Exploring the evolution of web development and the principles that guide modern frontend architecture.",
    author: "Sarah Chen",
    category: "Technology",
    categoryId: 2,
    createdAt: "2024-01-15T10:30:00Z",
    readTime: "5 min read",
    featured: true,
  },
  {
    id: 2,
    title: "Building Scalable APIs with Spring Boot",
    content: `# Building Scalable APIs with Spring Boot

Spring Boot has become the go-to framework for building robust Java applications. Let's explore best practices for creating scalable REST APIs.

## Project Structure

A well-organized project structure is crucial for maintainability:

- \`controller/\` - REST endpoints
- \`service/\` - Business logic
- \`repository/\` - Data access
- \`model/\` - Domain entities

## Best Practices

### 1. Use DTOs for API Responses

Never expose your domain entities directly. Use Data Transfer Objects to control what data is sent to clients.

### 2. Implement Proper Error Handling

Create a global exception handler to provide consistent error responses.

### 3. Document Your APIs

Use OpenAPI/Swagger to generate interactive documentation.`,
    excerpt: "Best practices for creating robust and scalable REST APIs using Spring Boot framework.",
    author: "Michael Torres",
    category: "Backend",
    categoryId: 3,
    createdAt: "2024-01-12T14:20:00Z",
    readTime: "7 min read",
  },
  {
    id: 3,
    title: "Design Systems: From Chaos to Consistency",
    content: `# Design Systems: From Chaos to Consistency

A design system is more than just a component library. It's a shared language between designers and developers.

## Why Design Systems Matter

- **Consistency**: Every button, form, and layout follows the same rules
- **Efficiency**: Build faster by reusing proven components
- **Scalability**: Maintain quality as your team grows

## Core Components

1. **Design Tokens**: Colors, typography, spacing
2. **Components**: Buttons, inputs, cards
3. **Patterns**: Common UI patterns and layouts
4. **Documentation**: Usage guidelines and examples`,
    excerpt: "How to create and maintain a design system that scales with your organization.",
    author: "Emma Wilson",
    category: "Design",
    categoryId: 4,
    createdAt: "2024-01-10T09:15:00Z",
    readTime: "4 min read",
  },
  {
    id: 4,
    title: "The Future of AI in Software Development",
    content: `# The Future of AI in Software Development

Artificial Intelligence is transforming how we write, test, and maintain software. But what does this mean for developers?

## Current Applications

- **Code Completion**: GitHub Copilot and similar tools
- **Code Review**: Automated bug detection
- **Testing**: AI-generated test cases

## What Remains Human

While AI excels at pattern matching and code generation, several aspects of software development remain uniquely human:

- Understanding user needs
- Architectural decisions
- Creative problem-solving
- Ethical considerations`,
    excerpt: "Exploring how AI is changing software development and what it means for the future of coding.",
    author: "David Kim",
    category: "Technology",
    categoryId: 2,
    createdAt: "2024-01-08T16:45:00Z",
    readTime: "6 min read",
    featured: true,
  },
  {
    id: 5,
    title: "Mastering CSS Grid Layout",
    content: `# Mastering CSS Grid Layout

CSS Grid is the most powerful layout system in CSS. Let's explore how to use it effectively.

## Basic Concepts

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
\`\`\`

## Common Patterns

### Holy Grail Layout

The classic header-sidebar-content-sidebar-footer layout is trivial with Grid.

### Card Grids

Responsive card layouts that adapt to screen size automatically.`,
    excerpt: "A comprehensive guide to CSS Grid for creating complex, responsive layouts.",
    author: "Lisa Park",
    category: "CSS",
    categoryId: 5,
    createdAt: "2024-01-05T11:00:00Z",
    readTime: "8 min read",
  },
  {
    id: 6,
    title: "Introduction to TypeScript",
    content: `# Introduction to TypeScript

TypeScript adds static typing to JavaScript, catching errors before runtime and improving developer experience.

## Why TypeScript?

- **Type Safety**: Catch errors at compile time
- **Better IDE Support**: Autocomplete and refactoring
- **Self-Documenting Code**: Types serve as documentation

## Getting Started

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
}

function greet(user: User): string {
  return \`Hello, \${user.name}!\`;
}
\`\`\``,
    excerpt: "Learn the basics of TypeScript and how it improves your JavaScript development workflow.",
    author: "Sarah Chen",
    category: "Technology",
    categoryId: 2,
    createdAt: "2024-01-03T08:30:00Z",
    readTime: "5 min read",
  },
];

export const mockComments: Comment[] = [
  {
    id: 1,
    postId: 1,
    content: "Great article! The section on component architecture really helped clarify some concepts for me.",
    author: "John Doe",
    authorEmail: "john@example.com",
    createdAt: "2024-01-16T09:00:00Z",
  },
  {
    id: 2,
    postId: 1,
    content: "I'd love to see a follow-up on state management patterns!",
    author: "Jane Smith",
    authorEmail: "jane@example.com",
    createdAt: "2024-01-16T14:30:00Z",
  },
  {
    id: 3,
    postId: 2,
    content: "This is exactly what I needed for my current project. Thank you!",
    author: "Bob Wilson",
    authorEmail: "bob@example.com",
    createdAt: "2024-01-13T10:15:00Z",
  },
];

export const mockUsers: User[] = [
  { id: 1, email: "sarah@example.com", name: "Sarah Chen", role: "admin", createdAt: "2023-06-15T10:00:00Z" },
  { id: 2, email: "michael@example.com", name: "Michael Torres", role: "author", createdAt: "2023-07-20T14:00:00Z" },
  { id: 3, email: "emma@example.com", name: "Emma Wilson", role: "author", createdAt: "2023-08-10T09:00:00Z" },
  { id: 4, email: "david@example.com", name: "David Kim", role: "author", createdAt: "2023-09-05T16:00:00Z" },
  { id: 5, email: "lisa@example.com", name: "Lisa Park", role: "user", createdAt: "2023-10-01T11:00:00Z" },
];

export const mockCategories: Category[] = [
  { id: 1, name: "General", slug: "general", postCount: 0 },
  { id: 2, name: "Technology", slug: "technology", postCount: 3 },
  { id: 3, name: "Backend", slug: "backend", postCount: 1 },
  { id: 4, name: "Design", slug: "design", postCount: 1 },
  { id: 5, name: "CSS", slug: "css", postCount: 1 },
];
