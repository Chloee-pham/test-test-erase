let nextId = 1;

export type Post = {
  id: number;
  title: string;
  body: string;
  authorId: number;
  tags: string[];
  createdAt: string;
};

export function createPost({
  title,
  body,
  authorId,
  tags = [],
}: {
  title: string;
  body: string;
  authorId: number;
  tags?: string[];
}): Post {
  return {
    id: nextId++,
    title,
    body,
    authorId,
    tags: [...tags],
    createdAt: new Date().toISOString(),
  };
}

export function getPostsByAuthor(posts: Post[], authorId: number): Post[] {
  return posts.filter((p) => p.authorId === authorId);
}

export function countPostsByAuthor(posts: Post[], authorId: number): number {
  return posts.filter((p) => p.authorId === authorId).length;
}
