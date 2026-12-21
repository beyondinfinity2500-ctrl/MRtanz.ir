import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { videos } from "@/data/videos";
import { playlists } from "@/data/playlists";
import { jokeCollections } from "@/data/joke-collections";
import { articles } from "@/data/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  // Only publish lastModified when the content model contains a real update date.
  // Build time is not a content update, so do not stamp every URL with today's date.
  const videoEntries: MetadataRoute.Sitemap = videos.map((video) => ({
    url: `${baseUrl}/videos/${video.slug}/`,
    ...(video.publishedAt ? { lastModified: new Date(video.publishedAt) } : {}),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const playlistEntries: MetadataRoute.Sitemap = playlists.map((playlist) => ({
    url: `${baseUrl}/playlists/${playlist.slug}/`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const jokeEntries: MetadataRoute.Sitemap = jokeCollections.map((collection) => ({
    url: `${baseUrl}/jokes/${collection.slug}/`,
    changeFrequency: "weekly",
    priority: 0.65,
  }));

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/articles/${article.slug}/`,
    ...(article.updatedAt ? { lastModified: new Date(article.updatedAt) } : {}),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [
    { url: baseUrl, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/videos/`, changeFrequency: "weekly", priority: 0.9 },
    ...videoEntries,
    { url: `${baseUrl}/playlists/`, changeFrequency: "weekly", priority: 0.8 },
    ...playlistEntries,
    { url: `${baseUrl}/jokes/`, changeFrequency: "weekly", priority: 0.8 },
    ...jokeEntries,
    { url: `${baseUrl}/articles/`, changeFrequency: "monthly", priority: 0.7 },
    ...articleEntries,
    { url: `${baseUrl}/about/`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/contact/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/advertise/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/mrtanz.html/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/digikala.html/`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/Tabligh.html/`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
