import { MetadataRoute } from "next";
import { SITE_CONFIG, SOLUTIONS } from "@/src/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = SITE_CONFIG.baseUrl;
    const lastModified = new Date();

    const staticPages: MetadataRoute.Sitemap = [
        { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1 },
        { url: `${baseUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
        { url: `${baseUrl}/solutions`, lastModified, changeFrequency: "monthly", priority: 0.9 },
        { url: `${baseUrl}/gallery`, lastModified, changeFrequency: "monthly", priority: 0.6 },
        { url: `${baseUrl}/contact`, lastModified, changeFrequency: "monthly", priority: 0.9 },
        { url: `${baseUrl}/careers`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    ];

    const solutionPages: MetadataRoute.Sitemap = SOLUTIONS.map((s) => ({
        url: `${baseUrl}/solutions/${s.slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
    }));

    return [...staticPages, ...solutionPages];
}
