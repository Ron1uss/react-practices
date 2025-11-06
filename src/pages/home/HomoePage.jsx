import { useLoaderData, Link } from "react-router-dom";

export default function HomePage() {
    const {featuredPackages} = useLoaderData();
    const renderPackages = featuredPackages.map((p) => {
        return (
            <div className="flex flex-col justify-between gap-3 border border-gray-300 rounded shadow p-4" key={p.name}> 
                <div className="flex flex-col gap-1 border-gray-400"> 
                    <div className="font-bold text-center">{p.name}</div> 
                    <div className="text-sm text-gray-500">{p.description}</div>
                </div>
                <Link className="border rounded border-gray-900 text-center" to={`/packages/${p.name}`}>
                    Подробнее
                </Link>
            </div>
        );
    });

    return (
        <div className="container py-12 space-y-8">
            <div className="space-y-6 text-center"> 
                <h1 className="text-6xl font-bold">NPM Registry</h1> 
                <p className="mx-auto max-w-[600px] text-gray-500">Meneджер пакетов для Javascript</p>
            </div>
            <div className="mx-auto grid grid-cols-4 max-w-[900px] items-stretch gap-4"> 
                {renderPackages}
            </div>
        </div>
    );
}