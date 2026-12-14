import { describe, expect, it } from "vitest";
import { createPost, getPostsByAuthor, countPostsByAuthor } from "../src/posts";

describe("createPost", () => {
  it("returns a well formed post", () => {
    const post = createPost({
      title: "Hello World",
      body: "My first post",
      authorId: 1,
      tags: ["intro", "js"],
    });

    expect(post).toMatchObject({
      title: "Hello World",
      body: "My first post",
      authorId: 1,
    });
    expect(post.id).toBeDefined();
    expect(post.createdAt).toBeDefined();
    expect(post.tags).toContain("intro");
    expect(post.tags).toHaveLength(2);
  });

  it("defaults tags to empty array", () => {
    const post = createPost({ title: "No tags", body: "body", authorId: 1 });
    expect(post.tags).toHaveLength(0);
  });
});

describe("getPostsByAuthor", () => {
  const posts = [
    createPost({ title: "Post 1", body: "body", authorId: 1 }),
    createPost({ title: "Post 2", body: "body", authorId: 2 }),
    createPost({ title: "Post 3", body: "body", authorId: 1 }),
  ];

  it("returns posts by the given author", () => {
    const result = getPostsByAuthor(posts, 1);
    expect(result).toHaveLength(2);
    expect(result).toContainEqual(expect.objectContaining({ title: "Post 1" }));
    expect(result).toContainEqual(expect.objectContaining({ title: "Post 3" }));
  });

  it("returns empty array when author has no posts", () => {
    const result = getPostsByAuthor(posts, 99);
    expect(result).toHaveLength(0);
  });
});

describe("countPostsByAuthor", () => {
  const posts = [
    createPost({ title: "Post 1", body: "body", authorId: 1 }),
    createPost({ title: "Post 2", body: "body", authorId: 2 }),
    createPost({ title: "Post 3", body: "body", authorId: 1 }),
  ];

  it("returns correct count", () => {
    expect(countPostsByAuthor(posts, 1)).toBe(2);
    expect(countPostsByAuthor(posts, 2)).toBe(1);
  });

  it("returns 0 when author has no posts", () => {
    expect(countPostsByAuthor(posts, 99)).toBe(0);
  });

  it("count is greater than 0 for existing author", () => {
    expect(countPostsByAuthor(posts, 1)).toBeGreaterThan(0);
  });
});
