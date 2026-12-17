(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PublicFeedPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/IdeaCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/IdeaHubContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/app/page.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const CATEGORIES = [
    "All",
    "Project",
    "Event",
    "Improvement"
];
const PAGE_SIZE = 6;
function PublicFeedPage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(68);
    if ($[0] !== "88bf8fa1e1490b5652493f69221b906b0669a1dafee0390c78f119617a9329ba") {
        for(let $i = 0; $i < 68; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "88bf8fa1e1490b5652493f69221b906b0669a1dafee0390c78f119617a9329ba";
    }
    const { state, currentUser, apiError, fetchPublicFeed } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"])();
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [debouncedSearch, setDebouncedSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [category, setCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All");
    const [sortBy, setSortBy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("popular");
    const [pinnedFilter, setPinnedFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = [];
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const [feedItems, setFeedItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t0);
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            total: 0,
            page: 1,
            limit: PAGE_SIZE,
            totalPages: 1,
            hasNextPage: false,
            hasPrevPage: false
        };
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const [meta, setMeta] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    const [loadingFeed, setLoadingFeed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [authNotice, setAuthNotice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t2;
    let t3;
    if ($[3] !== search) {
        t2 = ({
            "PublicFeedPage[useEffect()]": ()=>{
                const timer = setTimeout({
                    "PublicFeedPage[useEffect() > setTimeout()]": ()=>{
                        setDebouncedSearch(search);
                        setPage(1);
                    }
                }["PublicFeedPage[useEffect() > setTimeout()]"], 250);
                return ()=>clearTimeout(timer);
            }
        })["PublicFeedPage[useEffect()]"];
        t3 = [
            search
        ];
        $[3] = search;
        $[4] = t2;
        $[5] = t3;
    } else {
        t2 = $[4];
        t3 = $[5];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t2, t3);
    let t4;
    if ($[6] !== category || $[7] !== debouncedSearch || $[8] !== fetchPublicFeed || $[9] !== page || $[10] !== pinnedFilter || $[11] !== sortBy) {
        t4 = ({
            "PublicFeedPage[useEffect()]": ()=>{
                let active = true;
                setLoadingFeed(true);
                fetchPublicFeed({
                    search: debouncedSearch,
                    category,
                    sort: sortBy,
                    pinned: pinnedFilter,
                    page,
                    limit: PAGE_SIZE
                }).then({
                    "PublicFeedPage[useEffect() > (anonymous)()]": (res)=>{
                        if (!active) {
                            return;
                        }
                        setFeedItems(res.items);
                        setMeta(res.meta);
                    }
                }["PublicFeedPage[useEffect() > (anonymous)()]"]).catch(_PublicFeedPageUseEffectAnonymous).finally({
                    "PublicFeedPage[useEffect() > (anonymous)()]": ()=>{
                        if (active) {
                            setLoadingFeed(false);
                        }
                    }
                }["PublicFeedPage[useEffect() > (anonymous)()]"]);
                return ()=>{
                    active = false;
                };
            }
        })["PublicFeedPage[useEffect()]"];
        $[6] = category;
        $[7] = debouncedSearch;
        $[8] = fetchPublicFeed;
        $[9] = page;
        $[10] = pinnedFilter;
        $[11] = sortBy;
        $[12] = t4;
    } else {
        t4 = $[12];
    }
    let t5;
    if ($[13] !== category || $[14] !== debouncedSearch || $[15] !== fetchPublicFeed || $[16] !== page || $[17] !== pinnedFilter || $[18] !== sortBy || $[19] !== state.ideas) {
        t5 = [
            debouncedSearch,
            category,
            sortBy,
            pinnedFilter,
            page,
            state.ideas,
            fetchPublicFeed
        ];
        $[13] = category;
        $[14] = debouncedSearch;
        $[15] = fetchPublicFeed;
        $[16] = page;
        $[17] = pinnedFilter;
        $[18] = sortBy;
        $[19] = state.ideas;
        $[20] = t5;
    } else {
        t5 = $[20];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t4, t5);
    let t6;
    if ($[21] !== apiError || $[22] !== authNotice || $[23] !== category || $[24] !== currentUser || $[25] !== feedItems || $[26] !== loadingFeed || $[27] !== meta || $[28] !== pinnedFilter || $[29] !== search || $[30] !== sortBy) {
        const pinnedIdeas = feedItems.filter(_PublicFeedPageFeedItemsFilter);
        const regularIdeas = feedItems.filter(_PublicFeedPageFeedItemsFilter2);
        let t7;
        if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
            t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].heroText,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        id: "feed-heading",
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].heading,
                        children: "Club Proposals"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 147,
                        columnNumber: 45
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].subheading,
                        children: "Browse approved projects, events, and club improvements. Vote on what we should build next."
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 147,
                        columnNumber: 113
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 147,
                columnNumber: 12
            }, this);
            $[32] = t7;
        } else {
            t7 = $[32];
        }
        let t8;
        if ($[33] !== currentUser) {
            t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].hero,
                "aria-labelledby": "feed-heading",
                children: [
                    t7,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].heroActions,
                        children: currentUser ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/propose",
                            className: "btn btn-primary",
                            children: "Propose an Idea"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 154,
                            columnNumber: 131
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/login",
                            className: "btn btn-primary",
                            children: "Sign in to Propose"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 154,
                            columnNumber: 206
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 154,
                        columnNumber: 80
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 154,
                columnNumber: 12
            }, this);
            $[33] = currentUser;
            $[34] = t8;
        } else {
            t8 = $[34];
        }
        let t9;
        if ($[35] !== apiError) {
            t9 = apiError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "alert-error",
                role: "alert",
                children: [
                    "Unable to reach the IdeaHub API (",
                    apiError,
                    "). Make sure the NestJS backend is running on port 4000."
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 162,
                columnNumber: 24
            }, this);
            $[35] = apiError;
            $[36] = t9;
        } else {
            t9 = $[36];
        }
        let t10;
        if ($[37] !== authNotice || $[38] !== currentUser) {
            t10 = authNotice && !currentUser && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authBanner,
                role: "status",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Sign in as a club member to vote on ideas or join discussions."
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 170,
                        columnNumber: 94
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authBannerActions,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/login",
                                className: "btn btn-primary btn-sm",
                                children: "Log in"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 170,
                                columnNumber: 211
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/signup",
                                className: "btn btn-secondary btn-sm",
                                children: "Sign up"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 170,
                                columnNumber: 279
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: {
                                    "PublicFeedPage[<button>.onClick]": ()=>setAuthNotice(false)
                                }["PublicFeedPage[<button>.onClick]"],
                                className: "btn btn-ghost btn-sm",
                                "aria-label": "Dismiss notice",
                                children: "✕"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 170,
                                columnNumber: 351
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 170,
                        columnNumber: 169
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 170,
                columnNumber: 43
            }, this);
            $[37] = authNotice;
            $[38] = currentUser;
            $[39] = t10;
        } else {
            t10 = $[39];
        }
        let t11;
        if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
            t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: "feed-search",
                className: "sr-only",
                children: "Search ideas"
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 181,
                columnNumber: 13
            }, this);
            $[40] = t11;
        } else {
            t11 = $[40];
        }
        let t12;
        if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
            t12 = ({
                "PublicFeedPage[<input>.onChange]": (e)=>setSearch(e.target.value)
            })["PublicFeedPage[<input>.onChange]"];
            $[41] = t12;
        } else {
            t12 = $[41];
        }
        let t13;
        if ($[42] !== search) {
            t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].searchWrap,
                children: [
                    t11,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: "feed-search",
                        type: "search",
                        value: search,
                        onChange: t12,
                        placeholder: "Search proposals, topics, or authors...",
                        className: "field-input"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 197,
                        columnNumber: 53
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 197,
                columnNumber: 13
            }, this);
            $[42] = search;
            $[43] = t13;
        } else {
            t13 = $[43];
        }
        let t14;
        if ($[44] !== category) {
            t14 = CATEGORIES.map({
                "PublicFeedPage[CATEGORIES.map()]": (cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": category === cat,
                        onClick: {
                            "PublicFeedPage[CATEGORIES.map() > <button>.onClick]": ()=>{
                                setCategory(cat);
                                setPage(1);
                            }
                        }["PublicFeedPage[CATEGORIES.map() > <button>.onClick]"],
                        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tabBtn} ${category === cat ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tabBtnActive : ""}`,
                        children: cat === "All" ? "All" : `${cat}s`
                    }, cat, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 206,
                        columnNumber: 52
                    }, this)
            }["PublicFeedPage[CATEGORIES.map()]"]);
            $[44] = category;
            $[45] = t14;
        } else {
            t14 = $[45];
        }
        let t15;
        if ($[46] !== t14) {
            t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].categoryTabs,
                role: "tablist",
                "aria-label": "Categories",
                children: t14
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 220,
                columnNumber: 13
            }, this);
            $[46] = t14;
            $[47] = t15;
        } else {
            t15 = $[47];
        }
        const t16 = pinnedFilter === "pinned";
        let t17;
        if ($[48] === Symbol.for("react.memo_cache_sentinel")) {
            t17 = ({
                "PublicFeedPage[<button>.onClick]": ()=>{
                    setPinnedFilter(_PublicFeedPageButtonOnClickSetPinnedFilter);
                    setPage(1);
                }
            })["PublicFeedPage[<button>.onClick]"];
            $[48] = t17;
        } else {
            t17 = $[48];
        }
        const t18 = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tabBtn} ${pinnedFilter === "pinned" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tabBtnActive : ""}`;
        let t19;
        if ($[49] !== t16 || $[50] !== t18) {
            t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-pressed": t16,
                onClick: t17,
                className: t18,
                children: "Featured only"
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 242,
                columnNumber: 13
            }, this);
            $[49] = t16;
            $[50] = t18;
            $[51] = t19;
        } else {
            t19 = $[51];
        }
        let t20;
        if ($[52] === Symbol.for("react.memo_cache_sentinel")) {
            t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: "feed-sort",
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sortLabel,
                children: "Sort by"
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 251,
                columnNumber: 13
            }, this);
            $[52] = t20;
        } else {
            t20 = $[52];
        }
        let t21;
        if ($[53] === Symbol.for("react.memo_cache_sentinel")) {
            t21 = ({
                "PublicFeedPage[<select>.onChange]": (e_0)=>{
                    setSortBy(e_0.target.value);
                    setPage(1);
                }
            })["PublicFeedPage[<select>.onChange]"];
            $[53] = t21;
        } else {
            t21 = $[53];
        }
        let t22;
        let t23;
        let t24;
        if ($[54] === Symbol.for("react.memo_cache_sentinel")) {
            t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                value: "popular",
                children: "Most Popular"
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 272,
                columnNumber: 13
            }, this);
            t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                value: "discussed",
                children: "Most Discussed"
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 273,
                columnNumber: 13
            }, this);
            t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                value: "recent",
                children: "Most Recent"
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 274,
                columnNumber: 13
            }, this);
            $[54] = t22;
            $[55] = t23;
            $[56] = t24;
        } else {
            t22 = $[54];
            t23 = $[55];
            t24 = $[56];
        }
        let t25;
        if ($[57] !== sortBy) {
            t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sortWrap,
                children: [
                    t20,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        id: "feed-sort",
                        value: sortBy,
                        onChange: t21,
                        className: `field-select ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sortSelect}`,
                        children: [
                            t22,
                            t23,
                            t24
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 285,
                        columnNumber: 51
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 285,
                columnNumber: 13
            }, this);
            $[57] = sortBy;
            $[58] = t25;
        } else {
            t25 = $[58];
        }
        let t26;
        if ($[59] !== t19 || $[60] !== t25) {
            t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sortCluster,
                children: [
                    t19,
                    t25
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 293,
                columnNumber: 13
            }, this);
            $[59] = t19;
            $[60] = t25;
            $[61] = t26;
        } else {
            t26 = $[61];
        }
        let t27;
        if ($[62] !== t15 || $[63] !== t26) {
            t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].filterRow,
                children: [
                    t15,
                    t26
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 302,
                columnNumber: 13
            }, this);
            $[62] = t15;
            $[63] = t26;
            $[64] = t27;
        } else {
            t27 = $[64];
        }
        let t28;
        if ($[65] !== t13 || $[66] !== t27) {
            t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].controls,
                "aria-label": "Filter and sort proposals",
                children: [
                    t13,
                    t27
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 311,
                columnNumber: 13
            }, this);
            $[65] = t13;
            $[66] = t27;
            $[67] = t28;
        } else {
            t28 = $[67];
        }
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].page,
            children: [
                t8,
                t9,
                t10,
                t28,
                loadingFeed && feedItems.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].emptyState,
                    "aria-busy": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Loading proposals..."
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 318,
                        columnNumber: 154
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 318,
                    columnNumber: 98
                }, this) : feedItems.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].emptyState,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "No matching proposals"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 318,
                            columnNumber: 258
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Try adjusting your search query or switching categories."
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 318,
                            columnNumber: 288
                        }, this),
                        (search || category !== "All" || pinnedFilter !== "all") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: {
                                "PublicFeedPage[<button>.onClick]": ()=>{
                                    setSearch("");
                                    setDebouncedSearch("");
                                    setCategory("All");
                                    setPinnedFilter("all");
                                    setPage(1);
                                }
                            }["PublicFeedPage[<button>.onClick]"],
                            className: "btn btn-secondary btn-sm",
                            children: "Clear filters"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 318,
                            columnNumber: 412
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 318,
                    columnNumber: 219
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].feedSections,
                            children: [
                                pinnedIdeas.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].feedGroup,
                                    "aria-labelledby": "pinned-heading",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            id: "pinned-heading",
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sectionTitle,
                                            children: "Featured & Pinned"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/page.tsx",
                                            lineNumber: 326,
                                            columnNumber: 258
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].list,
                                            children: pinnedIdeas.map({
                                                "PublicFeedPage[pinnedIdeas.map()]": (idea)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IdeaCard"], {
                                                        idea: idea,
                                                        onRequireAuth: {
                                                            "PublicFeedPage[pinnedIdeas.map() > <IdeaCard>.onRequireAuth]": ()=>setAuthNotice(true)
                                                        }["PublicFeedPage[pinnedIdeas.map() > <IdeaCard>.onRequireAuth]"]
                                                    }, idea.id, false, {
                                                        fileName: "[project]/src/app/page.tsx",
                                                        lineNumber: 327,
                                                        columnNumber: 62
                                                    }, this)
                                            }["PublicFeedPage[pinnedIdeas.map()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/page.tsx",
                                            lineNumber: 326,
                                            columnNumber: 340
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 326,
                                    columnNumber: 187
                                }, this),
                                regularIdeas.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].feedGroup,
                                    "aria-labelledby": "community-heading",
                                    children: [
                                        pinnedIdeas.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            id: "community-heading",
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sectionTitle,
                                            children: "All Approved Ideas"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/page.tsx",
                                            lineNumber: 330,
                                            columnNumber: 201
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].list,
                                            children: regularIdeas.map({
                                                "PublicFeedPage[regularIdeas.map()]": (idea_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IdeaCard"], {
                                                        idea: idea_0,
                                                        onRequireAuth: {
                                                            "PublicFeedPage[regularIdeas.map() > <IdeaCard>.onRequireAuth]": ()=>setAuthNotice(true)
                                                        }["PublicFeedPage[regularIdeas.map() > <IdeaCard>.onRequireAuth]"]
                                                    }, idea_0.id, false, {
                                                        fileName: "[project]/src/app/page.tsx",
                                                        lineNumber: 331,
                                                        columnNumber: 65
                                                    }, this)
                                            }["PublicFeedPage[regularIdeas.map()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/page.tsx",
                                            lineNumber: 330,
                                            columnNumber: 284
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 330,
                                    columnNumber: 100
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 326,
                            columnNumber: 123
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].pagination,
                            "aria-label": "Proposals pagination",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].pageInfo,
                                    children: [
                                        "Page ",
                                        meta.page,
                                        " of ",
                                        meta.totalPages,
                                        " · ",
                                        meta.total,
                                        " ",
                                        meta.total === 1 ? "proposal" : "proposals"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 334,
                                    columnNumber: 148
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].pageButtons,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            disabled: !meta.hasPrevPage,
                                            onClick: {
                                                "PublicFeedPage[<button>.onClick]": ()=>setPage(_PublicFeedPageButtonOnClickSetPage)
                                            }["PublicFeedPage[<button>.onClick]"],
                                            className: "btn btn-secondary btn-sm",
                                            children: "Previous"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/page.tsx",
                                            lineNumber: 334,
                                            columnNumber: 327
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            disabled: !meta.hasNextPage,
                                            onClick: {
                                                "PublicFeedPage[<button>.onClick]": ()=>setPage(_PublicFeedPageButtonOnClickSetPage2)
                                            }["PublicFeedPage[<button>.onClick]"],
                                            className: "btn btn-secondary btn-sm",
                                            children: "Next"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/page.tsx",
                                            lineNumber: 336,
                                            columnNumber: 106
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 334,
                                    columnNumber: 291
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 334,
                            columnNumber: 79
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 326,
                    columnNumber: 121
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 318,
            columnNumber: 10
        }, this);
        $[21] = apiError;
        $[22] = authNotice;
        $[23] = category;
        $[24] = currentUser;
        $[25] = feedItems;
        $[26] = loadingFeed;
        $[27] = meta;
        $[28] = pinnedFilter;
        $[29] = search;
        $[30] = sortBy;
        $[31] = t6;
    } else {
        t6 = $[31];
    }
    return t6;
}
_s(PublicFeedPage, "Rfbb4+nJsJL/oxhfZ1YZ6Vkz7Ng=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"]
    ];
});
_c = PublicFeedPage;
function _PublicFeedPageButtonOnClickSetPage2(p_0) {
    return p_0 + 1;
}
function _PublicFeedPageButtonOnClickSetPage(p) {
    return Math.max(1, p - 1);
}
function _PublicFeedPageButtonOnClickSetPinnedFilter(prev) {
    return prev === "all" ? "pinned" : "all";
}
function _PublicFeedPageFeedItemsFilter2(i_0) {
    return !i_0.isPinned;
}
function _PublicFeedPageFeedItemsFilter(i) {
    return i.isPinned;
}
function _PublicFeedPageUseEffectAnonymous() {}
var _c;
__turbopack_context__.k.register(_c, "PublicFeedPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/IdeaCard.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IdeaCard",
    ()=>IdeaCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/IdeaHubContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Avatar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/components/IdeaCard.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function IdeaCard(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(74);
    if ($[0] !== "3949729fd0a138664c67fbe532c4753940fc4977d4e368612d05a291bb1237c8") {
        for(let $i = 0; $i < 74; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "3949729fd0a138664c67fbe532c4753940fc4977d4e368612d05a291bb1237c8";
    }
    const { idea, onRequireAuth } = t0;
    const { currentUser, getUserById, getCommentsForIdea, toggleVote } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"])();
    let t1;
    if ($[1] !== getUserById || $[2] !== idea.authorId) {
        t1 = getUserById(idea.authorId);
        $[1] = getUserById;
        $[2] = idea.authorId;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const author = t1;
    let t2;
    if ($[4] !== getCommentsForIdea || $[5] !== idea.commentsCount || $[6] !== idea.id) {
        t2 = idea.commentsCount ?? getCommentsForIdea(idea.id).length;
        $[4] = getCommentsForIdea;
        $[5] = idea.commentsCount;
        $[6] = idea.id;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    const commentsCount = t2;
    let t3;
    if ($[8] !== currentUser || $[9] !== idea.voterIds) {
        t3 = currentUser ? idea.voterIds.includes(currentUser.id) : false;
        $[8] = currentUser;
        $[9] = idea.voterIds;
        $[10] = t3;
    } else {
        t3 = $[10];
    }
    const hasVoted = t3;
    let t4;
    if ($[11] !== currentUser || $[12] !== idea.id || $[13] !== onRequireAuth || $[14] !== toggleVote) {
        t4 = ({
            "IdeaCard[handleVote]": ()=>{
                if (!currentUser) {
                    onRequireAuth?.();
                    return;
                }
                toggleVote(idea.id);
            }
        })["IdeaCard[handleVote]"];
        $[11] = currentUser;
        $[12] = idea.id;
        $[13] = onRequireAuth;
        $[14] = toggleVote;
        $[15] = t4;
    } else {
        t4 = $[15];
    }
    const handleVote = t4;
    const t5 = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].card} ${idea.isPinned ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardPinned : ""}`;
    const t6 = `${hasVoted ? "Remove vote from" : "Vote for"} ${idea.title}. Current votes: ${idea.voterIds.length}`;
    const t7 = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].voteBtn} ${hasVoted ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].voteBtnActive : ""}`;
    let t8;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].voteArrow,
            "aria-hidden": "true",
            children: "▲"
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 88,
            columnNumber: 10
        }, this);
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    let t9;
    if ($[17] !== idea.voterIds.length) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].voteCount,
            children: idea.voterIds.length
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 95,
            columnNumber: 10
        }, this);
        $[17] = idea.voterIds.length;
        $[18] = t9;
    } else {
        t9 = $[18];
    }
    let t10;
    if ($[19] !== handleVote || $[20] !== hasVoted || $[21] !== t6 || $[22] !== t7 || $[23] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].voteColumn,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: handleVote,
                "aria-pressed": hasVoted,
                "aria-label": t6,
                className: t7,
                children: [
                    t8,
                    t9
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/IdeaCard.tsx",
                lineNumber: 103,
                columnNumber: 46
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 103,
            columnNumber: 11
        }, this);
        $[19] = handleVote;
        $[20] = hasVoted;
        $[21] = t6;
        $[22] = t7;
        $[23] = t9;
        $[24] = t10;
    } else {
        t10 = $[24];
    }
    let t11;
    if ($[25] !== idea.isPinned) {
        t11 = idea.isPinned && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].pinnedTag,
            children: "Pinned"
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 115,
            columnNumber: 28
        }, this);
        $[25] = idea.isPinned;
        $[26] = t11;
    } else {
        t11 = $[26];
    }
    let t12;
    if ($[27] !== idea.category) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].categoryTag,
            children: idea.category
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 123,
            columnNumber: 11
        }, this);
        $[27] = idea.category;
        $[28] = t12;
    } else {
        t12 = $[28];
    }
    const t13 = idea.publishedAt ?? idea.createdAt;
    const t14 = idea.publishedAt ?? idea.createdAt;
    let t15;
    if ($[29] !== t14) {
        t15 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDate"])(t14);
        $[29] = t14;
        $[30] = t15;
    } else {
        t15 = $[30];
    }
    let t16;
    if ($[31] !== t13 || $[32] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
            dateTime: t13,
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].date,
            children: t15
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 141,
            columnNumber: 11
        }, this);
        $[31] = t13;
        $[32] = t15;
        $[33] = t16;
    } else {
        t16 = $[33];
    }
    let t17;
    if ($[34] !== t11 || $[35] !== t12 || $[36] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].metaTop,
            children: [
                t11,
                t12,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 150,
            columnNumber: 11
        }, this);
        $[34] = t11;
        $[35] = t12;
        $[36] = t16;
        $[37] = t17;
    } else {
        t17 = $[37];
    }
    const t18 = `/ideas/${idea.id}`;
    let t19;
    if ($[38] !== idea.title || $[39] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].title,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: t18,
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].titleLink,
                children: idea.title
            }, void 0, false, {
                fileName: "[project]/src/components/IdeaCard.tsx",
                lineNumber: 161,
                columnNumber: 40
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 161,
            columnNumber: 11
        }, this);
        $[38] = idea.title;
        $[39] = t18;
        $[40] = t19;
    } else {
        t19 = $[40];
    }
    let t20;
    if ($[41] !== idea.description) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].excerpt,
            children: idea.description
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 170,
            columnNumber: 11
        }, this);
        $[41] = idea.description;
        $[42] = t20;
    } else {
        t20 = $[42];
    }
    const t21 = author?.name ?? "Member";
    const t22 = author?.avatarUrl;
    let t23;
    if ($[43] !== t21 || $[44] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
            name: t21,
            src: t22,
            size: "sm"
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 180,
            columnNumber: 11
        }, this);
        $[43] = t21;
        $[44] = t22;
        $[45] = t23;
    } else {
        t23 = $[45];
    }
    const t24 = author?.name ?? "Unknown";
    let t25;
    if ($[46] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authorName,
            children: t24
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 190,
            columnNumber: 11
        }, this);
        $[46] = t24;
        $[47] = t25;
    } else {
        t25 = $[47];
    }
    let t26;
    if ($[48] !== author) {
        t26 = author?.username && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authorHandle,
            children: [
                "@",
                author.username
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 198,
            columnNumber: 31
        }, this);
        $[48] = author;
        $[49] = t26;
    } else {
        t26 = $[49];
    }
    let t27;
    if ($[50] !== t23 || $[51] !== t25 || $[52] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].author,
            children: [
                t23,
                t25,
                t26
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 206,
            columnNumber: 11
        }, this);
        $[50] = t23;
        $[51] = t25;
        $[52] = t26;
        $[53] = t27;
    } else {
        t27 = $[53];
    }
    const t28 = `/ideas/${idea.id}#discussion`;
    let t29;
    if ($[54] !== commentsCount) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: commentsCount
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 217,
            columnNumber: 11
        }, this);
        $[54] = commentsCount;
        $[55] = t29;
    } else {
        t29 = $[55];
    }
    const t30 = commentsCount === 1 ? "comment" : "comments";
    let t31;
    if ($[56] !== t30) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: t30
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 226,
            columnNumber: 11
        }, this);
        $[56] = t30;
        $[57] = t31;
    } else {
        t31 = $[57];
    }
    let t32;
    if ($[58] !== t28 || $[59] !== t29 || $[60] !== t31) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t28,
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].commentsLink,
            children: [
                t29,
                t31
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 234,
            columnNumber: 11
        }, this);
        $[58] = t28;
        $[59] = t29;
        $[60] = t31;
        $[61] = t32;
    } else {
        t32 = $[61];
    }
    let t33;
    if ($[62] !== t27 || $[63] !== t32) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].footer,
            children: [
                t27,
                t32
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 244,
            columnNumber: 11
        }, this);
        $[62] = t27;
        $[63] = t32;
        $[64] = t33;
    } else {
        t33 = $[64];
    }
    let t34;
    if ($[65] !== t17 || $[66] !== t19 || $[67] !== t20 || $[68] !== t33) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].content,
            children: [
                t17,
                t19,
                t20,
                t33
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 253,
            columnNumber: 11
        }, this);
        $[65] = t17;
        $[66] = t19;
        $[67] = t20;
        $[68] = t33;
        $[69] = t34;
    } else {
        t34 = $[69];
    }
    let t35;
    if ($[70] !== t10 || $[71] !== t34 || $[72] !== t5) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
            className: t5,
            children: [
                t10,
                t34
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 264,
            columnNumber: 11
        }, this);
        $[70] = t10;
        $[71] = t34;
        $[72] = t5;
        $[73] = t35;
    } else {
        t35 = $[73];
    }
    return t35;
}
_s(IdeaCard, "/+rM79hOptH5+y17/5KiZ9mtXms=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"]
    ];
});
_c = IdeaCard;
var _c;
__turbopack_context__.k.register(_c, "IdeaCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/app/page.module.css [app-client] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "authBanner": "page-module___8aEwW__authBanner",
  "authBannerActions": "page-module___8aEwW__authBannerActions",
  "categoryTabs": "page-module___8aEwW__categoryTabs",
  "controls": "page-module___8aEwW__controls",
  "emptyState": "page-module___8aEwW__emptyState",
  "feedGroup": "page-module___8aEwW__feedGroup",
  "feedSections": "page-module___8aEwW__feedSections",
  "filterRow": "page-module___8aEwW__filterRow",
  "heading": "page-module___8aEwW__heading",
  "hero": "page-module___8aEwW__hero",
  "heroActions": "page-module___8aEwW__heroActions",
  "heroText": "page-module___8aEwW__heroText",
  "list": "page-module___8aEwW__list",
  "page": "page-module___8aEwW__page",
  "pageButtons": "page-module___8aEwW__pageButtons",
  "pageInfo": "page-module___8aEwW__pageInfo",
  "pagination": "page-module___8aEwW__pagination",
  "searchWrap": "page-module___8aEwW__searchWrap",
  "sectionTitle": "page-module___8aEwW__sectionTitle",
  "sortCluster": "page-module___8aEwW__sortCluster",
  "sortLabel": "page-module___8aEwW__sortLabel",
  "sortSelect": "page-module___8aEwW__sortSelect",
  "sortWrap": "page-module___8aEwW__sortWrap",
  "stats": "page-module___8aEwW__stats",
  "subheading": "page-module___8aEwW__subheading",
  "tabBtn": "page-module___8aEwW__tabBtn",
  "tabBtnActive": "page-module___8aEwW__tabBtnActive",
});
}),"[project]/src/components/IdeaCard.module.css [app-client] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "author": "IdeaCard-module__j2gIhW__author",
  "authorHandle": "IdeaCard-module__j2gIhW__authorHandle",
  "authorName": "IdeaCard-module__j2gIhW__authorName",
  "card": "IdeaCard-module__j2gIhW__card",
  "cardPinned": "IdeaCard-module__j2gIhW__cardPinned",
  "categoryTag": "IdeaCard-module__j2gIhW__categoryTag",
  "commentsLink": "IdeaCard-module__j2gIhW__commentsLink",
  "content": "IdeaCard-module__j2gIhW__content",
  "date": "IdeaCard-module__j2gIhW__date",
  "excerpt": "IdeaCard-module__j2gIhW__excerpt",
  "footer": "IdeaCard-module__j2gIhW__footer",
  "metaTop": "IdeaCard-module__j2gIhW__metaTop",
  "pinnedTag": "IdeaCard-module__j2gIhW__pinnedTag",
  "title": "IdeaCard-module__j2gIhW__title",
  "titleLink": "IdeaCard-module__j2gIhW__titleLink",
  "voteArrow": "IdeaCard-module__j2gIhW__voteArrow",
  "voteBtn": "IdeaCard-module__j2gIhW__voteBtn",
  "voteBtnActive": "IdeaCard-module__j2gIhW__voteBtnActive",
  "voteColumn": "IdeaCard-module__j2gIhW__voteColumn",
  "voteCount": "IdeaCard-module__j2gIhW__voteCount",
});
})]);

//# sourceMappingURL=src_0hcu8isd8vx-n._.js.map