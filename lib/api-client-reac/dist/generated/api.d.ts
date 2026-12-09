import type { QueryKey, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { Account, ApiErrorResponse, CreditPackage, CreditTransaction, HealthStatus, ListAccountTransactionsParams, ListSkinsParams, LookupStatus, Skin } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * Returns server health status
 * @summary Health check
 */
export declare const healthCheck: (options?: Parameters<typeof customFetch>[1]) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListSkinsUrl: (params?: ListSkinsParams) => string;
/**
 * @summary List featured skin catalog entries
 */
export declare const listSkins: (params?: ListSkinsParams, options?: Parameters<typeof customFetch>[1]) => Promise<Skin[]>;
export declare const getListSkinsQueryKey: (params?: ListSkinsParams) => readonly ["/api/skins", ...ListSkinsParams[]];
export declare const getListSkinsQueryOptions: <TData = Awaited<ReturnType<typeof listSkins>>, TError = ErrorType<unknown>>(params?: ListSkinsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSkins>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listSkins>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListSkinsQueryResult = NonNullable<Awaited<ReturnType<typeof listSkins>>>;
export type ListSkinsQueryError = ErrorType<unknown>;
/**
 * @summary List featured skin catalog entries
 */
export declare function useListSkins<TData = Awaited<ReturnType<typeof listSkins>>, TError = ErrorType<unknown>>(params?: ListSkinsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSkins>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListCreditPackagesUrl: () => string;
/**
 * @summary List public credit packages
 */
export declare const listCreditPackages: (options?: Parameters<typeof customFetch>[1]) => Promise<CreditPackage[]>;
export declare const getListCreditPackagesQueryKey: () => readonly ["/api/credit-packages"];
export declare const getListCreditPackagesQueryOptions: <TData = Awaited<ReturnType<typeof listCreditPackages>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listCreditPackages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listCreditPackages>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListCreditPackagesQueryResult = NonNullable<Awaited<ReturnType<typeof listCreditPackages>>>;
export type ListCreditPackagesQueryError = ErrorType<unknown>;
/**
 * @summary List public credit packages
 */
export declare function useListCreditPackages<TData = Awaited<ReturnType<typeof listCreditPackages>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listCreditPackages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetLookupStatusUrl: () => string;
/**
 * @summary Check whether the original game-account lookup provider is configured
 */
export declare const getLookupStatus: (options?: Parameters<typeof customFetch>[1]) => Promise<LookupStatus>;
export declare const getGetLookupStatusQueryKey: () => readonly ["/api/lookup-status"];
export declare const getGetLookupStatusQueryOptions: <TData = Awaited<ReturnType<typeof getLookupStatus>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getLookupStatus>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getLookupStatus>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetLookupStatusQueryResult = NonNullable<Awaited<ReturnType<typeof getLookupStatus>>>;
export type GetLookupStatusQueryError = ErrorType<unknown>;
/**
 * @summary Check whether the original game-account lookup provider is configured
 */
export declare function useGetLookupStatus<TData = Awaited<ReturnType<typeof getLookupStatus>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getLookupStatus>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetCurrentAccountUrl: () => string;
/**
 * Requires an authenticated Clerk session. Creates a zero-credit account on first access.
 * @summary Get the signed-in user's credit wallet
 */
export declare const getCurrentAccount: (options?: Parameters<typeof customFetch>[1]) => Promise<Account>;
export declare const getGetCurrentAccountQueryKey: () => readonly ["/api/account/me"];
export declare const getGetCurrentAccountQueryOptions: <TData = Awaited<ReturnType<typeof getCurrentAccount>>, TError = ErrorType<ApiErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCurrentAccount>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getCurrentAccount>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetCurrentAccountQueryResult = NonNullable<Awaited<ReturnType<typeof getCurrentAccount>>>;
export type GetCurrentAccountQueryError = ErrorType<ApiErrorResponse>;
/**
 * @summary Get the signed-in user's credit wallet
 */
export declare function useGetCurrentAccount<TData = Awaited<ReturnType<typeof getCurrentAccount>>, TError = ErrorType<ApiErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCurrentAccount>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListAccountTransactionsUrl: (params?: ListAccountTransactionsParams) => string;
/**
 * Returns the most recent credit transactions for the authenticated user.
 * @summary List the signed-in user's credit ledger
 */
export declare const listAccountTransactions: (params?: ListAccountTransactionsParams, options?: Parameters<typeof customFetch>[1]) => Promise<CreditTransaction[]>;
export declare const getListAccountTransactionsQueryKey: (params?: ListAccountTransactionsParams) => readonly ["/api/account/transactions", ...ListAccountTransactionsParams[]];
export declare const getListAccountTransactionsQueryOptions: <TData = Awaited<ReturnType<typeof listAccountTransactions>>, TError = ErrorType<ApiErrorResponse>>(params?: ListAccountTransactionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAccountTransactions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listAccountTransactions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListAccountTransactionsQueryResult = NonNullable<Awaited<ReturnType<typeof listAccountTransactions>>>;
export type ListAccountTransactionsQueryError = ErrorType<ApiErrorResponse>;
/**
 * @summary List the signed-in user's credit ledger
 */
export declare function useListAccountTransactions<TData = Awaited<ReturnType<typeof listAccountTransactions>>, TError = ErrorType<ApiErrorResponse>>(params?: ListAccountTransactionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAccountTransactions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map