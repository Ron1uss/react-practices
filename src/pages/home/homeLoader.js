import { getFeaturedPackages } from "../../api/queries/getFeaturedPackages";

export async function homeLoader() {
    const featuredPackages = await getFeaturedPackages();
    return { featuredPackages };
}