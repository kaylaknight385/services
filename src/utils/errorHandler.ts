// Custom error class for API errors
export class ApiError extends Error {
    statusCode?: number;

    constructor(message: string, statusCode?: number) {
        super(message);
        this.name = 'ApiError';
        this.statusCode = statusCode;
    }
}

// Handle different types of errors
export function handleError(error: unknown): void {
    if (error instanceof ApiError) {
        console.error(`API Error (${error.statusCode}): ${error.message}`);
    } else if (error instanceof Error) {
        console.error(`Error: ${error.message}`);
    } else {
        console.error('An unknown error occurred');
    }
}
