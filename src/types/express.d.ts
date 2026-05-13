declare global {
    namespace Express {
        interface User {
            id: number;
            email: string;
            password: string;
        }
    }
}

export {};