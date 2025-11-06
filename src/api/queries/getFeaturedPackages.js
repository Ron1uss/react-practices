const FEATURED_PACKAGES = ['react', 'typescript', 'esbuild', 'vite'];

export async function getFeaturedPackages() {
    const requests = FEATURED_PACKAGES.map(async (name) => {
        const res = await fetch(`https://registry.npmjs.org/${name}`);
        return res.json();
    });

    return await Promise.all(requests);
}