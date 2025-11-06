export async function getPackage(name) {
    const res = await fetch(`https://registry.npmjs.org/${name}`);

    return await res.json();
}