export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface RequestOptions {
    body?: string;
    headers?: Record<string, string>;
    throwOnError?: boolean;
}

export class ApiError extends Error {
    constructor(
        public status: number,
        public statusText: string,
        public body?: any
    ) {
        super(`${status} ${statusText}`);
    }
}

async function baseRequest<TResponse = unknown>(
    method: HttpMethod,
    url: string,
    options: RequestOptions = {}
): Promise<TResponse> {
    const { body, headers = {}, throwOnError = true } = options;
    // const isServer = typeof window === "undefined";

    let reqOptions: RequestInit = {
        method,
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            ...headers,
        }
    };
    if (body)
        reqOptions.body = body;

    let res: Response | null = null;

    try {
        res = await fetch(url, reqOptions);

        if ((res.ok) && (res.status === 204 || !res.headers.get("content-type"))) {
            return {} as TResponse;
        }

        const data = await res.json();
        if (!res.ok) throw new ApiError(res.status, res.statusText, data);

        return data as TResponse;
    }
    catch (error) {
        if (error instanceof TypeError) {
            error = new ApiError(0, "Network error");
        }
        if (throwOnError) throw error;
        return null as unknown as TResponse;
    }
}

export const request = {
    get: <TResponse>(url: string, options?: RequestOptions) =>
        baseRequest<TResponse>('GET', url, options),
    post: <TResponse>(url: string, options?: RequestOptions) =>
        baseRequest<TResponse>('POST', url, options),
    put: <TResponse>(url: string, options?: RequestOptions) =>
        baseRequest<TResponse>('PUT', url, options),
    patch: <TResponse>(url: string, options?: RequestOptions) =>
        baseRequest<TResponse>('PATCH', url, options),
    delete: <TResponse>(url: string, options?: RequestOptions) =>
        baseRequest<TResponse>('DELETE', url, options),
};
