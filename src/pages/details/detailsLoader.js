import { getPackage } from "../../api/queries/getPackage";

export async function detailsLoader({ params }) {
    const { name } = params;
    if (!name) {
        throw new Error('Укажите название пакета')
    }
    const details = await getPackage(name);
    return { details };
}