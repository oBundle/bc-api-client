// Generated from https://docs.bigcommerce.com/openapi/admin-management-geography.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v2/countries": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Countries
         * @description Get a list of all countries available. A country or territory, identifiable by an ISO 3166 country code.
         */
        get: operations["countries_getCountries"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/countries/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Country
         * @description Returns a single *Country*.  Gets a country. A country or territory, identifiable by an ISO 3166 country code.
         */
        get: operations["countries_getCountry"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/countries/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Count of Countries
         * @description Returns a count of all countries.
         */
        get: operations["countries_getCountriesCount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/countries/{country_id}/states": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Countryʼs States
         * @description Returns a list of *States* belonging to a *Country*.
         *     A state or province, identifiable by an ISO 3166 subdivision code.
         */
        get: operations["states_getCountryStates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/countries/{country_id}/states/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Countryʼs State
         * @description Returns a *State*.
         *     A state or province, identifiable by an ISO 3166 subdivision code.
         */
        get: operations["states_getCountryState"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/countries/states/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Count of States
         * @description Returns a count of all states.
         */
        get: operations["states_getStatesCount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/countries/states": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List States
         * @description Returns the states and provinces of every country, sorted by `id` in ascending order.
         *
         *     Results are paginated, with 50 states per page by default and a maximum of 250. Use `page` and `limit` to retrieve the rest, and [Get Count of States](/developer/api-reference/rest/admin/management/geography/states/get-states-count) to get the total. Because United States states have the lowest IDs, the first page of default results contains only United States states. To get the states of a single country, use [List Countryʼs States](/developer/api-reference/rest/admin/management/geography/states/get-country-states).
         */
        get: operations["states_getStates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/countries/{country_id}/states/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Count of Country’s States
         * @description Returns a count of a countryʼs states.
         */
        get: operations["states_getCountryStatesCount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /**
         * countriesStates_Full
         * @description Refers to the `states` object return in `GET` countries requests.
         */
        countriesStates_Full: {
            url?: string;
            resource?: string;
        };
        /** country_Full */
        country_Full: {
            /** @description Country name. */
            country?: string;
            /** @description 2-letter country code. */
            country_iso2?: string;
            /** @description 3-letter country code. */
            country_iso3?: string;
            /** @description Id of the country. */
            id?: number;
            states?: components["schemas"]["countriesStates_Full"];
        };
        /** count_Full */
        count_Full: {
            count?: number;
        };
        /**
         * countriesState_Full
         * @description Refers to the state returned in `GET` states requests.
         */
        countriesState_Full: {
            /** @description Numeric ID of the state/province. */
            id?: number;
            /** @description Name of the state/province. */
            state?: string;
            /** @description Abbreviation for the state/province. */
            state_abbreviation?: string;
            /** @description Numeric ID of the state’s/province’s associated country. */
            country_id?: number;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    countries_getCountries: {
        parameters: {
            query?: {
                /** @description Page number to return. */
                page?: number;
                /** @description Number of results to return per page. A `limit` above 250 returns a `413` error. */
                limit?: number;
                /** @description Filter countries by country name. */
                country?: string;
                /** @description Filter countries by two-letter ISO 3166-1 alpha-2 code. */
                country_iso2?: string;
                /** @description Filter countries by three-letter ISO 3166-1 alpha-3 code. */
                country_iso3?: string;
            };
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A list of countries. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["country_Full"][];
                };
            };
        };
    };
    countries_getCountry: {
        parameters: {
            query?: never;
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path: {
                /** @description The ID of the country. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested country. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["country_Full"];
                };
            };
        };
    };
    countries_getCountriesCount: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A count of the matching records. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["count_Full"];
                };
            };
        };
    };
    states_getCountryStates: {
        parameters: {
            query?: {
                /** @description Name of the state/province. */
                state?: string;
                /** @description Abbreviation for the state/province. */
                state_abbreviation?: string;
                /** @description Page number to return. */
                page?: number;
                /** @description Number of results to return per page. A `limit` above 250 returns a `413` error. */
                limit?: number;
            };
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path: {
                /** @description Id of the country */
                country_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A list of states. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["countriesState_Full"][];
                };
            };
        };
    };
    states_getCountryState: {
        parameters: {
            query?: never;
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path: {
                /** @description Id of the country */
                country_id: number;
                /** @description Id of the states */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested state. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["countriesState_Full"];
                };
            };
        };
    };
    states_getStatesCount: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A count of the matching records. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["count_Full"];
                };
            };
        };
    };
    states_getStates: {
        parameters: {
            query?: {
                /** @description Number of results to return per page. A `limit` above 250 returns a `413` error. */
                limit?: number;
                /** @description Page number to return. */
                page?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A list of states. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["countriesState_Full"][];
                };
            };
        };
    };
    states_getCountryStatesCount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the country. */
                country_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A count of the matching records. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["count_Full"];
                };
            };
        };
    };
}
