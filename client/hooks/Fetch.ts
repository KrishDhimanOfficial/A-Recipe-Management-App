interface InfoProps {
    signal?: AbortSignal
    withCredentials?: boolean
}

class Fetch {
    constructor(
        private baseURL: string = 'http://localhost:8000/api',
        private token: string = ''
    ) { }

    private async request(
        method: string,
        endURL: string,
        data?: object | FormData,
        headers?: object,
        config: InfoProps = {}
    ) {

        const finalHeaders: HeadersInit = {
            ...(data instanceof FormData ? {} : { "Content-Type": "application/json" }),
            ...(this.token ? { Authorization: `Bearer ${this.token}` } : {}),
            "Accept": "application/json",
            ...(headers || {})
        }

        const res = await fetch(`${this.baseURL}${endURL}`, {
            method,
            headers: finalHeaders,
            body: data instanceof FormData ? data : JSON.stringify(data),
            credentials: config.withCredentials ? "include" : "same-origin",
            signal: config.signal
        })
        
        return await res.json()
    }

    post(url: string, data: object, headers?: object, config?: InfoProps) {
        return this.request('POST', url, data, headers, config)
    }

    get(url: string, headers?: object, config?: InfoProps) {
        return this.request('GET', url, undefined, headers, config)
    }

    put(url: string, data: object, headers?: object, config?: InfoProps) {
        return this.request('PUT', url, data, headers, config)
    }

    patch(url: string, data?: object, headers?: object, config?: InfoProps) {
        return this.request('PATCH', url, data, headers, config)
    }

    delete(url: string, headers?: object, config?: InfoProps) {
        return this.request('DELETE', url, undefined, headers, config)
    }
}

// eslint-disable-next-line import/no-anonymous-default-export
export default new Fetch()