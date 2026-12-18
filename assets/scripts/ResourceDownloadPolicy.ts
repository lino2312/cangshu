// @ts-nocheck
import * as __m0 from 'cc';
let __exp_configureResourceDownloads, __exp_RESOURCE_DOWNLOAD_CONCURRENCY, __exp_RESOURCE_DOWNLOAD_REQUESTS_PER_FRAME, __exp_RESOURCE_LOAD_ATTEMPTS, __exp_RESOURCE_RETRY_DELAY_MS, __exp_RESOURCE_LOAD_TIMEOUT_MS;
export {
    __exp_configureResourceDownloads as configureResourceDownloads, __exp_RESOURCE_DOWNLOAD_CONCURRENCY as RESOURCE_DOWNLOAD_CONCURRENCY, __exp_RESOURCE_DOWNLOAD_REQUESTS_PER_FRAME as RESOURCE_DOWNLOAD_REQUESTS_PER_FRAME, __exp_RESOURCE_LOAD_ATTEMPTS as RESOURCE_LOAD_ATTEMPTS, __exp_RESOURCE_RETRY_DELAY_MS as RESOURCE_RETRY_DELAY_MS, __exp_RESOURCE_LOAD_TIMEOUT_MS as RESOURCE_LOAD_TIMEOUT_MS
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "configureResourceDownloads":
            __exp_configureResourceDownloads = v;
            break;
        case "RESOURCE_DOWNLOAD_CONCURRENCY":
            __exp_RESOURCE_DOWNLOAD_CONCURRENCY = v;
            break;
        case "RESOURCE_DOWNLOAD_REQUESTS_PER_FRAME":
            __exp_RESOURCE_DOWNLOAD_REQUESTS_PER_FRAME = v;
            break;
        case "RESOURCE_LOAD_ATTEMPTS":
            __exp_RESOURCE_LOAD_ATTEMPTS = v;
            break;
        case "RESOURCE_RETRY_DELAY_MS":
            __exp_RESOURCE_RETRY_DELAY_MS = v;
            break;
        case "RESOURCE_LOAD_TIMEOUT_MS":
            __exp_RESOURCE_LOAD_TIMEOUT_MS = v;
            break;
    }
    return v;
}
var t, n;
__export("configureResourceDownloads", function() {
    null != __m0.assetManager && __m0.assetManager.downloader && (__m0.assetManager.downloader.maxConcurrency = x, __m0.assetManager.downloader.maxRequestsPerFrame = i)
}), void 0;
var x = __export("RESOURCE_DOWNLOAD_CONCURRENCY", 100),
    i = __export("RESOURCE_DOWNLOAD_REQUESTS_PER_FRAME", 100);
__export("RESOURCE_LOAD_ATTEMPTS", 4), __export("RESOURCE_RETRY_DELAY_MS", 1e3), __export("RESOURCE_LOAD_TIMEOUT_MS", 15e3), void 0
