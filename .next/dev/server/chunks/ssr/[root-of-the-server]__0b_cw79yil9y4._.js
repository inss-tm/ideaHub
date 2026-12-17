module.exports=[(()=>{"use strict";return["[project]/src/app/explore/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ExplorePage,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ExploreFeedClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ExploreFeedClient.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Skeleton.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/server-api.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/app/explore/page.module.css [app-rsc] (css module)");
;
;
;
;
;
;
const metadata = {
    title: "Explore Ideas — IdeaHub",
    description: "Discover approved club projects, events, and improvements. Filter by category, sort by votes or discussion, and upvote proposals."
};
async function ExploreFeedLoader({ searchParams }) {
    const sp = await searchParams;
    const rawCategory = sp.category;
    const initialCategory = rawCategory === "Project" || rawCategory === "Event" || rawCategory === "Improvement" ? rawCategory : "All";
    const initialSort = sp.sort === "discussed" || sp.sort === "recent" ? sp.sort : "popular";
    const initialPinned = sp.pinned === "pinned" ? "pinned" : "all";
    const initialSearch = sp.search ?? "";
    const initialData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$server$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchCachedPublicFeed"])({
        page: 1,
        limit: 6,
        category: initialCategory === "All" ? "ALL" : initialCategory.toUpperCase(),
        sort: initialSort,
        pinned: initialPinned,
        search: initialSearch || undefined
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ExploreFeedClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ExploreFeedClient"], {
        initialItems: initialData?.items ?? [],
        initialMeta: initialData?.meta ?? {
            total: 0,
            page: 1,
            limit: 6,
            totalPages: 1,
            hasNextPage: false,
            hasPrevPage: false
        },
        initialCategory: initialCategory,
        initialSort: initialSort,
        initialPinned: initialPinned,
        initialSearch: initialSearch
    }, void 0, false, {
        fileName: "[project]/src/app/explore/page.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
function ExplorePage({ searchParams }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].page,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Suspense"], {
            fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FeedSkeleton"], {
                count: 6
            }, void 0, false, {
                fileName: "[project]/src/app/explore/page.tsx",
                lineNumber: 67,
                columnNumber: 27
            }, this),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ExploreFeedLoader, {
                searchParams: searchParams
            }, void 0, false, {
                fileName: "[project]/src/app/explore/page.tsx",
                lineNumber: 68,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/explore/page.tsx",
            lineNumber: 67,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/explore/page.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
}),"[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/app/favicon.ico (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 48,
    height: 48
};
}),"[project]/src/components/ExploreFeedClient.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExploreFeedClient",
    ()=>ExploreFeedClient
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const ExploreFeedClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ExploreFeedClient() from the server but ExploreFeedClient is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ExploreFeedClient.tsx", "ExploreFeedClient");
}),"[project]/src/components/ExploreFeedClient.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ExploreFeedClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/ExploreFeedClient.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ExploreFeedClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
})]})(),"[externals]/next/dist/server/app-render/module-loading/track-module-loading.external.js [external] (next/dist/server/app-render/module-loading/track-module-loading.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/module-loading/track-module-loading.external.js", () => require("next/dist/server/app-render/module-loading/track-module-loading.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/src/app/explore/page.module.css [app-rsc] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "authBanner": "page-module__vG53gG__authBanner",
  "authBannerActions": "page-module__vG53gG__authBannerActions",
  "controls": "page-module__vG53gG__controls",
  "emptyState": "page-module__vG53gG__emptyState",
  "emptyText": "page-module__vG53gG__emptyText",
  "emptyTitle": "page-module__vG53gG__emptyTitle",
  "endNote": "page-module__vG53gG__endNote",
  "feedSections": "page-module__vG53gG__feedSections",
  "filterRow": "page-module__vG53gG__filterRow",
  "heading": "page-module__vG53gG__heading",
  "hero": "page-module__vG53gG__hero",
  "heroActions": "page-module__vG53gG__heroActions",
  "list": "page-module__vG53gG__list",
  "loadMoreWrap": "page-module__vG53gG__loadMoreWrap",
  "page": "page-module__vG53gG__page",
  "rightControls": "page-module__vG53gG__rightControls",
  "searchInput": "page-module__vG53gG__searchInput",
  "searchWrap": "page-module__vG53gG__searchWrap",
  "section": "page-module__vG53gG__section",
  "sectionLabel": "page-module__vG53gG__sectionLabel",
  "semanticBtn": "page-module__vG53gG__semanticBtn",
  "sortSelect": "page-module__vG53gG__sortSelect",
  "subheading": "page-module__vG53gG__subheading",
  "tabBtn": "page-module__vG53gG__tabBtn",
  "tabBtnActive": "page-module__vG53gG__tabBtnActive",
  "tabs": "page-module__vG53gG__tabs",
});
}),"[project]/src/app/explore/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/explore/page.tsx [app-rsc] (ecmascript)"));
}),"[project]/src/app/favicon.ico (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/favicon.117ezoe8m31dk.ico" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0b_cw79yil9y4._.js.map