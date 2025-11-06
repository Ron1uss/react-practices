import { searchPackages } from "../../api/queries/searchPackages";

export async function searchLoader({request}) {
    const {searchParams} = new URL(request.url);
    const term = searchParams.get("term");
    if (!term) {
        throw new Error('Her nowскового запроса...');
    }
    const results = await searchPackages(term);

    return { searchResults: results };
}