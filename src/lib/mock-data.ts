export const mockUser = {
  id: "user_1",
  name: "John Doe",
  email: "demo@devstash.com",
  isPro: false,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const mockItemTypes = [
  {
    id: "type_snippet",
    name: "Snippets",
    icon: "code",
    isSystem: true,
    count: 24,
  },
  {
    id: "type_prompt",
    name: "Prompts",
    icon: "sparkles",
    isSystem: true,
    count: 18,
  },
  {
    id: "type_command",
    name: "Commands",
    icon: "terminal",
    isSystem: true,
    count: 15,
  },
  {
    id: "type_note",
    name: "Notes",
    icon: "file-text",
    isSystem: true,
    count: 12,
  },
  { id: "type_file", name: "Files", icon: "file", isSystem: true, count: 5 },
  { id: "type_image", name: "Images", icon: "image", isSystem: true, count: 3 },
  { id: "type_url", name: "Links", icon: "link", isSystem: true, count: 6 },
];

export const mockCollections = [
  {
    id: "col_1",
    name: "React Patterns",
    description: "Common React patterns and hooks",
    itemCount: 12,
    isFavorite: true,
  },
  {
    id: "col_2",
    name: "Python Snippets",
    description: "Useful Python code snippets",
    itemCount: 8,
    isFavorite: false,
  },
  {
    id: "col_3",
    name: "Context Files",
    description: "AI context files for projects",
    itemCount: 5,
    isFavorite: true,
  },
  {
    id: "col_4",
    name: "Interview Prep",
    description: "Technical interview preparation",
    itemCount: 24,
    isFavorite: false,
  },
  {
    id: "col_5",
    name: "Git Commands",
    description: "Frequently used git commands",
    itemCount: 15,
    isFavorite: true,
  },
  {
    id: "col_6",
    name: "AI Prompts",
    description: "Curated AI prompts for coding",
    itemCount: 18,
    isFavorite: false,
  },
  {
    id: "col_7",
    name: "Python Snippets",
    description: "Useful Python code snippets",
    itemCount: 8,
    isFavorite: false,
  },
  {
    id: "col_8",
    name: "Interview Prep",
    description: "Technical interview preparation",
    itemCount: 24,
    isFavorite: false,
  },
  {
    id: "col_9",
    name: "AI Prompts",
    description: "Curated AI prompts for coding",
    itemCount: 18,
    isFavorite: false,
  },
];

export const mockItems = [
  {
    id: "item_1",
    title: "useAuth Hook",
    description: "Custom authentication hook for React applications",
    contentType: "text",
    content: `import { useState, useEffect } from 'react'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check auth state
    setLoading(false)
  }, [])

  return { user, loading }
}`,
    typeId: "type_snippet",
    typeName: "Snippets",
    language: "typescript",
    collectionId: "col_1",
    collectionName: "React Patterns",
    isFavorite: false,
    isPinned: true,
    tags: ["react", "auth", "hooks"],
    createdAt: "2026-01-16",
  },
  {
    id: "item_2",
    title: "API Error Handling Pattern",
    description: "Fetch wrapper with exponential backoff logic",
    contentType: "text",
    content: `async function fetchWithRetry(url, options = {}, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, options)
      if (!res.ok) throw new Error(res.statusText)
      return await res.json()
    } catch (err) {
      if (i === retries - 1) throw err
      await new Promise(r => setTimeout(r, 2 ** i * 1000))
    }
  }
}`,
    typeId: "type_snippet",
    typeName: "Snippets",
    language: "javascript",
    collectionId: "col_1",
    collectionName: "React Patterns",
    isFavorite: false,
    isPinned: true,
    tags: ["fetch", "error-handling", "retry"],
    createdAt: "2026-01-12",
  },
  {
    id: "item_3",
    title: "Git Undo Last Commit",
    description: "Undo last commit while keeping changes staged",
    contentType: "text",
    content: "git reset --soft HEAD~1",
    typeId: "type_command",
    typeName: "Commands",
    language: "bash",
    collectionId: "col_5",
    collectionName: "Git Commands",
    isFavorite: true,
    isPinned: false,
    tags: ["git", "undo"],
    createdAt: "2026-01-10",
  },
  {
    id: "item_4",
    title: "Code Review Prompt",
    description: "Prompt for thorough AI code reviews",
    contentType: "text",
    content:
      "Review the following code for: 1) Security vulnerabilities 2) Performance issues 3) Code quality 4) Edge cases. Be specific and provide examples.",
    typeId: "type_prompt",
    typeName: "Prompts",
    language: null,
    collectionId: "col_6",
    collectionName: "AI Prompts",
    isFavorite: true,
    isPinned: false,
    tags: ["code-review", "ai", "quality"],
    createdAt: "2026-01-08",
  },
  {
    id: "item_5",
    title: "Python List Comprehension",
    description: "Common list comprehension patterns",
    contentType: "text",
    content: `# Filter and transform
evens_squared = [x**2 for x in range(10) if x % 2 == 0]

# Nested comprehension
matrix = [[1,2,3],[4,5,6],[7,8,9]]
flat = [num for row in matrix for num in row]`,
    typeId: "type_snippet",
    typeName: "Snippets",
    language: "python",
    collectionId: "col_2",
    collectionName: "Python Snippets",
    isFavorite: false,
    isPinned: false,
    tags: ["python", "list", "comprehension"],
    createdAt: "2026-01-05",
  },
  {
    id: "item_6",
    title: "Next.js App Router Notes",
    description: "Key notes on Next.js 15 App Router patterns",
    contentType: "text",
    content:
      "- Server components by default\n- Use 'use client' only when needed\n- layouts.tsx for shared UI\n- loading.tsx for suspense boundaries\n- error.tsx for error boundaries",
    typeId: "type_note",
    typeName: "Notes",
    language: null,
    collectionId: null,
    collectionName: null,
    isFavorite: false,
    isPinned: false,
    tags: ["nextjs", "app-router"],
    createdAt: "2026-01-03",
  },
];

export const mockFavoriteCollections = mockCollections.filter(
  (c) => c.isFavorite,
);
export const mockAllCollections = mockCollections.filter((c) => !c.isFavorite);
export const mockPinnedItems = mockItems.filter((i) => i.isPinned);
export const mockRecentItems = [...mockItems].sort(
  (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
);
