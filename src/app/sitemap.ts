import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { videos } from "@/data/videos";
import { playlists } from "@/data/playlists";
import { jokeCollections } from "@/data/joke-collections";
import { articles } from "@/data/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const videoEntries: MetadataRoute.Sitemap = videos.filter((item) => Boolean(item.slug)).map((video) => ({
    url: `${baseUrl}/videos/${video.slug}/`,
    ...(video.publishedAt ? { lastModified: new Date(video.publishedAt) } : {}),
    changeFrequency: "weekly", priority: 0.7,
  }));
  const playlistEntries: MetadataRoute.Sitemap = playlists.filter((item) => Boolean(item.slug)).map((playlist) => ({
    url: `${baseUrl}/playlists/${playlist.slug}/`, changeFrequency: "weekly", priority: 0.6,
  }));
  const jokeEntries: MetadataRoute.Sitemap = jokeCollections.filter((item) => Boolean(item.slug)).map((collection) => ({
    url: `${baseUrl}/jokes/${collection.slug}/`, changeFrequency: "weekly", priority: 0.65,
  }));
  const articleEntries: MetadataRoute.Sitemap = articles.filter((item) => Boolean(item.slug)).map((article) => ({
    url: `${baseUrl}/articles/${article.slug}/`,
    ...(article.updatedAt ? { lastModified: new Date(article.updatedAt) } : {}),
    changeFrequency: "monthly", priority: article.featured ? 0.8 : 0.5,
  }));
  const staticEntries: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/videos/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/playlists/`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/jokes/`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/articles/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/about/`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${baseUrl}/contact/`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/advertise/`, changeFrequency: "yearly", priority: 0.3 },
  ];
  const entries = [...staticEntries, ...videoEntries, ...playlistEntries, ...jokeEntries, ...articleEntries];
  return Array.from(new Map(entries.map((entry) => [entry.url, entry])).values());
}
