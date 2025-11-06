export async function searchPackages(term) {
    const res = await fetch(`https://registry.npmjs.org/-/v1/search?text=${term}`);
    const data = await res.json();

    return data.objects.map(({package: {name, description, version, keywords}}) => ({
        name, version, description, keywords
    }));
};