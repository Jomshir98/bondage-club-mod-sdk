/** Package version, provided by rollup */
declare const VERSION: string;

declare interface Window {
	bcModSdk: import('./api').ModSDKGlobalAPI;
}
