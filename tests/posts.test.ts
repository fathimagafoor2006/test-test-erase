import { describe, expect, it } from "vitest";
import {
  createPost,
  getPostsByAuthor,
  countPostsByAuthor,
} from "../src/posts";

describe("post related functions", () => {
  it("should create a post", () => {
    const post = createPost({
      title: "My first post",
      body: "Hello world",
      authorId: 1,
    });

    expect(post).toMatchObject({
      title: "My first post",
      body: "Hello world",
      authorId: 1,
      tags: [],
    });

    expect(post.id).toBeDefined();
    expect(post.createdAt).toBeDefined();
  });

  it("should create a post with tags", () => {
    const post = createPost({
      title: "TypeScript",
      body: "Learning TypeScript",
      authorId: 2,
      tags: ["typescript", "coding"],
    });

    expect(post.tags).toContain("typescript");
    expect(post.tags).toHaveLength(2);
  });

  it("should get posts by author", () => {
    const posts = [
      createPost({ title: "Post 1", body: "Hello", authorId: 1 }),
      createPost({ title: "Post 2", body: "World", authorId: 2 }),
      createPost({ title: "Post 3", body: "Test", authorId: 1 }),
    ];

    const result = getPostsByAuthor(posts, 1);

    expect(result).toHaveLength(2);
    expect(result).toContainEqual(posts[0]);
    expect(result).toContainEqual(posts[2]);
  });

  it("should count posts by author", () => {
    const posts = [
      createPost({ title: "Post 1", body: "Hello", authorId: 1 }),
      createPost({ title: "Post 2", body: "World", authorId: 2 }),
      createPost({ title: "Post 3", body: "Test", authorId: 1 }),
    ];

    expect(countPostsByAuthor(posts, 1)).toBe(2);
    expect(countPostsByAuthor(posts, 2)).toBe(1);
    expect(countPostsByAuthor(posts, 3)).toBe(0);
  });
});
