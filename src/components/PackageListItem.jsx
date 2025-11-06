import {Link} from "react-router-dom";

export default function PackageListItem({pack}) {
    const renderedKeywords = pack.keywords?.slice(0, 5).map((keyword) => (
        <div className="border py-0.5 px-1 text-xs bg-slate-200 rounded" key={keyword + Math.random()}> 
            {keyword}
        </div>
    ));

    return (
        <div className="border border-gray-300 p-4 rounded flex justify-between items-center">
            <div className="flex flex-col gap-2">
                <Link className="text-xl font-bold" to={`/packages/${pack.name}`}> 
                    {pack.name}
                </Link>
                <p className="text-sm text-gray-500">{pack.description}</p>
                <div className="flex gap-1">
                    {renderedKeywords}
                </div>
            </div>
            <div className="mr-6">
                <Link className="py-2 px-3 rounded bg-black text-white text-lg" to={`/packages/${pack.name}`}> 
                    Подробнее
                </Link>
            </div>
        </div>
    );
}