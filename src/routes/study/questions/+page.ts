import { parse_filters } from "#lib/query-params.ts";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ url }) => {
    return { filters: parse_filters(url.searchParams) }
};