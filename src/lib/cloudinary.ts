import { unstable_cache } from "next/cache";

const FOLDER_TO_CATEGORY: Record<
    string,
    "Team" | "Office" | "Events" | "Community"
> = {
    team: "Team",
    office: "Office",
    events: "Events",
    communities: "Community",
};

export interface GalleryItem {
    id: string;
    title: string;
    category: "Team" | "Office" | "Events" | "Community";
    imageUrl: string;
    width: number;
    height: number;
    span?: "wide" | "tall" | "normal";
}

function titleFromPublicId(publicId: string): string {
    const filename = (publicId.split("/").pop() ?? publicId).replace(
        /_[a-z0-9]{6}$/i,
        "",
    );
    return filename
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
}

function spanFromAspect(width: number, height: number): GalleryItem["span"] {
    const ratio = width / height;
    if (ratio > 1.5) return "wide";
    if (ratio < 0.75) return "tall";
    return "normal";
}

function categoryFromFolder(
    folder: string | undefined,
): GalleryItem["category"] | null {
    if (!folder) return null;
    const segments = folder.toLowerCase().split("/");
    for (const segment of segments) {
        if (FOLDER_TO_CATEGORY[segment]) return FOLDER_TO_CATEGORY[segment];
    }
    return null;
}

interface CloudinaryResource {
    public_id: string;
    secure_url: string;
    width: number;
    height: number;
    asset_folder?: string;
}

async function fetchGalleryItems(): Promise<GalleryItem[]> {
    if (
        !process.env.CLOUDINARY_API_KEY ||
        !process.env.CLOUDINARY_API_SECRET ||
        !process.env.CLOUDINARY_CLOUD_NAME
    ) {
        console.error(
            "[cloudinary] Missing env vars — did you restart `next dev` after adding them?",
        );
        return [];
    }

    const auth = Buffer.from(
        `${process.env.CLOUDINARY_API_KEY}:${process.env.CLOUDINARY_API_SECRET}`,
    ).toString("base64");

    const res = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/resources/search`,
        {
            method: "POST",
            headers: {
                Authorization: `Basic ${auth}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                expression: "folder:gallery/*",
                sort_by: [{ created_at: "desc" }],
                max_results: 500,
            }),
        },
    );

    if (!res.ok) {
        console.error(
            `[cloudinary] Search API returned ${res.status}:`,
            await res.text(),
        );
        return [];
    }

    const data = await res.json();
    console.log(
        `[cloudinary] API returned ${data.resources?.length ?? 0} resource(s)`,
    );

    const items = (data.resources ?? [])
        .map((r: CloudinaryResource) => {
            const category = categoryFromFolder(r.asset_folder);
            if (!category) {
                console.warn(
                    `[cloudinary] Skipped "${r.public_id}" — folder="${r.asset_folder}"`,
                );
                return null;
            }
            return {
                id: r.public_id,
                title: titleFromPublicId(r.public_id),
                category,
                imageUrl: r.secure_url.replace(
                    "/upload/",
                    "/upload/c_limit,w_1600,q_auto,f_auto/",
                ),
                width: r.width,
                height: r.height,
                span: spanFromAspect(r.width, r.height),
            } satisfies GalleryItem;
        })
        .filter(Boolean) as GalleryItem[];

    console.log(
        `[cloudinary] Mapped ${items.length}/${data.resources?.length ?? 0} resource(s)`,
    );
    return items;
}

export const getGalleryItems = unstable_cache(
    fetchGalleryItems,
    ["gallery-items"],
    {
        revalidate: 3600,
    },
);
