import postsData from '../data/posts.json';
import type { Post, Category, SiteInfo } from './types';

export function getAllPosts(): Post[] {
  return postsData.posts;
}

export function getPostBySlug(slug: string): Post | undefined {
  return postsData.posts.find((p) => p.slug === slug);
}

export function getFeaturedPosts(): Post[] {
  return postsData.posts.filter((post) => post.featured);
}

export function getLatestPosts(count: number): Post[] {
  return postsData.posts
    .filter((post) => !post.featured)
    .slice(0, count);
}

export function getCategories(): Category[] {
  return postsData.categories;
}

export function getSiteInfo(): SiteInfo {
  return postsData.siteInfo;
}


