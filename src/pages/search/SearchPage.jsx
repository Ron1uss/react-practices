import { useLoaderData } from "react-router";
import PackageListItem from "../../components/PackageListItem";


export default function SearchPage() {
    const {searchResults} = useLoaderData();
    const renderedResults = searchResults.slice(0, 20).map((pack) => <PackageListItem pack={pack} key={pack.name}/>);

    return (
        <div>
            <h1 className="text-2xl font-bold my-6">Хочу плакать помагите</h1>
            <div className="space-y-4 mt-4">
                {renderedResults}
            </div>
        </div>
    );
}