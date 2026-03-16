export declare const mongoConfig: (() => {
    uri: string | undefined;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    uri: string | undefined;
}>;
export declare const pgConfig: (() => {
    host: string | undefined;
    port: number;
    username: string | undefined;
    password: string | undefined;
    database: string | undefined;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    host: string | undefined;
    port: number;
    username: string | undefined;
    password: string | undefined;
    database: string | undefined;
}>;
