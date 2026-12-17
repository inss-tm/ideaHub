(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/src/components/ExploreFeedClient.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExploreFeedClient",
    ()=>ExploreFeedClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/IdeaCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/IdeaHubContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cache.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/app/explore/page.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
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
function ExploreFeedClient({ initialItems, initialMeta, initialCategory, initialSort, initialPinned, initialSearch }) {
    _s();
    const { state, currentUser, apiError, fetchPublicFeed } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"])();
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialSearch);
    const [debouncedSearch, setDebouncedSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialSearch);
    const [category, setCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialCategory);
    const [sortBy, setSortBy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialSort);
    const [pinnedFilter, setPinnedFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialPinned);
    const [feedItems, setFeedItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialItems);
    const [meta, setMeta] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialMeta);
    const [loadingFeed, setLoadingFeed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loadingMore, setLoadingMore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [authNotice, setAuthNotice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [semanticMode, setSemanticMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [recommended, setRecommended] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const sentinelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isFirstRender = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExploreFeedClient.useEffect": ()=>{
            const timer = setTimeout({
                "ExploreFeedClient.useEffect.timer": ()=>{
                    setDebouncedSearch(search);
                }
            }["ExploreFeedClient.useEffect.timer"], 250);
            return ({
                "ExploreFeedClient.useEffect": ()=>clearTimeout(timer)
            })["ExploreFeedClient.useEffect"];
        }
    }["ExploreFeedClient.useEffect"], [
        search
    ]);
    const loadFirstPage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ExploreFeedClient.useCallback[loadFirstPage]": async ()=>{
            setLoadingFeed(true);
            try {
                if (semanticMode && debouncedSearch.trim().length >= 2) {
                    const items = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["semanticSearchIdeas"])(debouncedSearch.trim(), 12);
                    const filtered = category === "All" ? items : items.filter({
                        "ExploreFeedClient.useCallback[loadFirstPage]": (i)=>i.category === category
                    }["ExploreFeedClient.useCallback[loadFirstPage]"]);
                    setFeedItems(filtered);
                    setMeta({
                        total: filtered.length,
                        page: 1,
                        limit: filtered.length || PAGE_SIZE,
                        totalPages: 1,
                        hasNextPage: false,
                        hasPrevPage: false
                    });
                    return;
                }
                const res = await fetchPublicFeed({
                    search: debouncedSearch,
                    category,
                    sort: sortBy,
                    pinned: pinnedFilter,
                    page: 1,
                    limit: PAGE_SIZE
                });
                setFeedItems(res.items);
                setMeta(res.meta);
            } catch  {
            // Handled by context apiError
            } finally{
                setLoadingFeed(false);
            }
        }
    }["ExploreFeedClient.useCallback[loadFirstPage]"], [
        debouncedSearch,
        category,
        sortBy,
        pinnedFilter,
        semanticMode,
        fetchPublicFeed
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExploreFeedClient.useEffect": ()=>{
            if (!currentUser) return;
            let cancelled = false;
            void (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchRecommendedIdeas"])(3).then({
                "ExploreFeedClient.useEffect": (items_0)=>{
                    if (!cancelled) setRecommended(items_0);
                }
            }["ExploreFeedClient.useEffect"]).catch({
                "ExploreFeedClient.useEffect": ()=>{
                    if (!cancelled) setRecommended([]);
                }
            }["ExploreFeedClient.useEffect"]);
            return ({
                "ExploreFeedClient.useEffect": ()=>{
                    cancelled = true;
                }
            })["ExploreFeedClient.useEffect"];
        }
    }["ExploreFeedClient.useEffect"], [
        currentUser
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExploreFeedClient.useEffect": ()=>{
            if (isFirstRender.current) {
                isFirstRender.current = false;
                if (initialItems.length > 0) {
                    const params = new URLSearchParams({
                        category: initialCategory === "All" ? "ALL" : initialCategory.toUpperCase(),
                        sort: initialSort,
                        pinned: initialPinned,
                        page: "1",
                        limit: String(PAGE_SIZE)
                    });
                    if (initialSearch.trim()) params.set("search", initialSearch.trim());
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setCached"])(`ideas:feed:${params.toString()}`, {
                        items: initialItems,
                        meta: initialMeta
                    }, 30_000);
                    return;
                }
            }
            void loadFirstPage();
        }
    }["ExploreFeedClient.useEffect"], [
        loadFirstPage,
        initialItems,
        initialMeta,
        initialCategory,
        initialSort,
        initialPinned,
        initialSearch
    ]);
    // Sync optimistic votes & real-time updates from IdeaHubContext into feedItems
    const syncedItems = feedItems.map((item)=>{
        const live = state.ideas.find((i_0)=>i_0.id === item.id);
        return live ?? item;
    });
    const loadMore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ExploreFeedClient.useCallback[loadMore]": async ()=>{
            if (loadingMore || loadingFeed || !meta.hasNextPage) return;
            setLoadingMore(true);
            try {
                const nextPage = meta.page + 1;
                const res_0 = await fetchPublicFeed({
                    search: debouncedSearch,
                    category,
                    sort: sortBy,
                    pinned: pinnedFilter,
                    page: nextPage,
                    limit: PAGE_SIZE
                });
                setFeedItems({
                    "ExploreFeedClient.useCallback[loadMore]": (prev)=>{
                        const seen = new Set(prev.map({
                            "ExploreFeedClient.useCallback[loadMore]": (i_1)=>i_1.id
                        }["ExploreFeedClient.useCallback[loadMore]"]));
                        const appended = res_0.items.filter({
                            "ExploreFeedClient.useCallback[loadMore].appended": (i_2)=>!seen.has(i_2.id)
                        }["ExploreFeedClient.useCallback[loadMore].appended"]);
                        return [
                            ...prev,
                            ...appended
                        ];
                    }
                }["ExploreFeedClient.useCallback[loadMore]"]);
                setMeta(res_0.meta);
            } catch  {
            // Handled by context
            } finally{
                setLoadingMore(false);
            }
        }
    }["ExploreFeedClient.useCallback[loadMore]"], [
        loadingMore,
        loadingFeed,
        meta.hasNextPage,
        meta.page,
        fetchPublicFeed,
        debouncedSearch,
        category,
        sortBy,
        pinnedFilter
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExploreFeedClient.useEffect": ()=>{
            const node = sentinelRef.current;
            if (!node || !meta.hasNextPage) return;
            const observer = new IntersectionObserver({
                "ExploreFeedClient.useEffect": (entries)=>{
                    if (entries[0]?.isIntersecting) {
                        void loadMore();
                    }
                }
            }["ExploreFeedClient.useEffect"], {
                rootMargin: "200px"
            });
            observer.observe(node);
            return ({
                "ExploreFeedClient.useEffect": ()=>observer.disconnect()
            })["ExploreFeedClient.useEffect"];
        }
    }["ExploreFeedClient.useEffect"], [
        meta.hasNextPage,
        loadMore
    ]);
    const pinnedIdeas = syncedItems.filter((i_3)=>i_3.isPinned);
    const regularIdeas = syncedItems.filter((i_4)=>!i_4.isPinned);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].hero,
                "aria-labelledby": "explore-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                id: "explore-heading",
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].heading,
                                children: "Explore Ideas"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 174,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].subheading,
                                children: "Browse owner-approved proposals. Upvote what matters and join fresh discussions."
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 177,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                        lineNumber: 173,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].heroActions,
                        children: currentUser ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/propose",
                            className: "btn btn-primary",
                            children: "Propose an Idea"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ExploreFeedClient.tsx",
                            lineNumber: 182,
                            columnNumber: 26
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/login",
                            className: "btn btn-primary",
                            children: "Sign in to Propose"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ExploreFeedClient.tsx",
                            lineNumber: 184,
                            columnNumber: 23
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                        lineNumber: 181,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                lineNumber: 172,
                columnNumber: 7
            }, this),
            apiError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "alert-error",
                role: "alert",
                children: [
                    "Unable to reach the IdeaHub API (",
                    apiError,
                    "). Make sure the NestJS backend is running on port 4000."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                lineNumber: 190,
                columnNumber: 20
            }, this),
            authNotice && !currentUser && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authBanner,
                role: "status",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Sign in as a club member to vote on ideas or join discussions."
                    }, void 0, false, {
                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                        lineNumber: 195,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authBannerActions,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/login",
                                className: "btn btn-primary btn-sm",
                                children: "Log in"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 197,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setAuthNotice(false),
                                className: "btn btn-ghost btn-sm",
                                children: "Dismiss"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 200,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                        lineNumber: 196,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                lineNumber: 194,
                columnNumber: 38
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].controls,
                "aria-label": "Filter and sort proposals",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].searchWrap,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: "explore-search",
                                className: "sr-only",
                                children: "Search proposals"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 208,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: "explore-search",
                                type: "search",
                                value: search,
                                onChange: (e)=>setSearch(e.target.value),
                                placeholder: semanticMode ? "Describe what you're looking for (AI semantic search)..." : "Search approved ideas...",
                                className: `field-input ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].searchInput}`
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 211,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setSemanticMode((prev_0)=>!prev_0),
                                "aria-pressed": semanticMode,
                                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tabBtn} ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].semanticBtn} ${semanticMode ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tabBtnActive : ""}`,
                                title: "Search by meaning using AI embeddings",
                                children: "✨ Semantic Search"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 212,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                        lineNumber: 207,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].filterRow,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tabs,
                                role: "group",
                                "aria-label": "Filter by category",
                                children: CATEGORIES.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setCategory(cat),
                                        "aria-pressed": category === cat,
                                        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tabBtn} ${category === cat ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tabBtnActive : ""}`,
                                        children: cat
                                    }, cat, false, {
                                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                        lineNumber: 219,
                                        columnNumber: 36
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 218,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].rightControls,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setPinnedFilter((prev_1)=>prev_1 === "all" ? "pinned" : "all"),
                                        "aria-pressed": pinnedFilter === "pinned",
                                        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tabBtn} ${pinnedFilter === "pinned" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tabBtnActive : ""}`,
                                        children: "Pinned only"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                        lineNumber: 225,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "explore-sort",
                                        className: "sr-only",
                                        children: "Sort proposals"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                        lineNumber: 229,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        id: "explore-sort",
                                        value: sortBy,
                                        onChange: (e_0)=>setSortBy(e_0.target.value),
                                        className: `field-select ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sortSelect}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "popular",
                                                children: "Most Voted"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                                lineNumber: 233,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "discussed",
                                                children: "Most Discussed"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                                lineNumber: 234,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "recent",
                                                children: "Newest"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                                lineNumber: 235,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                        lineNumber: 232,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 224,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                lineNumber: 206,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sr-only",
                "aria-live": "polite",
                children: [
                    "Showing ",
                    syncedItems.length,
                    " of ",
                    meta.total,
                    " proposals"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                lineNumber: 241,
                columnNumber: 7
            }, this),
            loadingFeed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FeedSkeleton"], {
                count: 4
            }, void 0, false, {
                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                lineNumber: 245,
                columnNumber: 22
            }, this) : syncedItems.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].emptyState,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].emptyTitle,
                        children: "No matching proposals"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                        lineNumber: 246,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].emptyText,
                        children: "Try clearing your search or switching category filters."
                    }, void 0, false, {
                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                        lineNumber: 247,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                lineNumber: 245,
                columnNumber: 78
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].feedSections,
                children: [
                    currentUser && !debouncedSearch.trim() && category === "All" && recommended.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
                        "aria-label": "Recommended for you",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sectionLabel,
                                children: "✨ Recommended for You"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 252,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].list,
                                children: recommended.map((idea)=>{
                                    const live_0 = state.ideas.find((i_5)=>i_5.id === idea.id);
                                    const merged = live_0 ? {
                                        ...live_0,
                                        relevance: idea.relevance
                                    } : idea;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IdeaCard"], {
                                        idea: merged,
                                        onRequireAuth: ()=>setAuthNotice(true)
                                    }, `rec-${idea.id}`, false, {
                                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                        lineNumber: 260,
                                        columnNumber: 20
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 253,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                        lineNumber: 251,
                        columnNumber: 102
                    }, this),
                    pinnedIdeas.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
                        "aria-label": "Pinned proposals",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sectionLabel,
                                children: "Pinned"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 266,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].list,
                                children: pinnedIdeas.map((idea_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IdeaCard"], {
                                        idea: idea_0,
                                        onRequireAuth: ()=>setAuthNotice(true)
                                    }, idea_0.id, false, {
                                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                        lineNumber: 268,
                                        columnNumber: 44
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 267,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                        lineNumber: 265,
                        columnNumber: 38
                    }, this),
                    regularIdeas.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
                        "aria-label": "All approved proposals",
                        children: [
                            pinnedIdeas.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sectionLabel,
                                children: "All Approved"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 273,
                                columnNumber: 42
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].list,
                                children: regularIdeas.map((idea_1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IdeaCard"], {
                                        idea: idea_1,
                                        onRequireAuth: ()=>setAuthNotice(true)
                                    }, idea_1.id, false, {
                                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                        lineNumber: 275,
                                        columnNumber: 45
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                                lineNumber: 274,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                        lineNumber: 272,
                        columnNumber: 39
                    }, this),
                    loadingMore && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FeedSkeleton"], {
                        count: 2
                    }, void 0, false, {
                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                        lineNumber: 279,
                        columnNumber: 27
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: sentinelRef,
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].loadMoreWrap,
                        children: meta.hasNextPage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>void loadMore(),
                            disabled: loadingMore,
                            className: "btn btn-secondary btn-sm",
                            children: loadingMore ? "Loading more..." : `Load more (${syncedItems.length} of ${meta.total})`
                        }, void 0, false, {
                            fileName: "[project]/src/components/ExploreFeedClient.tsx",
                            lineNumber: 282,
                            columnNumber: 33
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$explore$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].endNote,
                            children: [
                                "You've reached the end · ",
                                meta.total,
                                " ",
                                meta.total === 1 ? "proposal" : "proposals"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ExploreFeedClient.tsx",
                            lineNumber: 284,
                            columnNumber: 27
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ExploreFeedClient.tsx",
                        lineNumber: 281,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ExploreFeedClient.tsx",
                lineNumber: 250,
                columnNumber: 18
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ExploreFeedClient.tsx",
        lineNumber: 171,
        columnNumber: 10
    }, this);
}
_s(ExploreFeedClient, "qTamuuAZSZL1uwvojmlCz+3V/ys=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"]
    ];
});
_c = ExploreFeedClient;
var _c;
__turbopack_context__.k.register(_c, "ExploreFeedClient");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/IdeaCard.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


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
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(82);
    if ($[0] !== "16d8b0a3b5cfa0fc9d7000eaff52c59fa383bf217505626a258ea0bf53166cdf") {
        for(let $i = 0; $i < 82; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "16d8b0a3b5cfa0fc9d7000eaff52c59fa383bf217505626a258ea0bf53166cdf";
    }
    const { idea, onRequireAuth } = t0;
    const { currentUser, getUserById, getCommentsForIdea, toggleVote } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"])();
    let t1;
    if ($[1] !== getUserById || $[2] !== idea.author || $[3] !== idea.authorId) {
        t1 = getUserById(idea.authorId) ?? idea.author;
        $[1] = getUserById;
        $[2] = idea.author;
        $[3] = idea.authorId;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    const author = t1;
    let t2;
    if ($[5] !== getCommentsForIdea || $[6] !== idea.commentsCount || $[7] !== idea.id) {
        t2 = idea.commentsCount ?? getCommentsForIdea(idea.id).length;
        $[5] = getCommentsForIdea;
        $[6] = idea.commentsCount;
        $[7] = idea.id;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    const commentsCount = t2;
    let t3;
    if ($[9] !== currentUser || $[10] !== idea.voterIds) {
        t3 = currentUser ? idea.voterIds.includes(currentUser.id) : false;
        $[9] = currentUser;
        $[10] = idea.voterIds;
        $[11] = t3;
    } else {
        t3 = $[11];
    }
    const hasVoted = t3;
    const matchScore = idea.similarity ?? idea.relevance;
    let t4;
    if ($[12] !== currentUser || $[13] !== idea.id || $[14] !== onRequireAuth || $[15] !== toggleVote) {
        t4 = ({
            "IdeaCard[handleVote]": ()=>{
                if (!currentUser) {
                    onRequireAuth?.();
                    return;
                }
                toggleVote(idea.id);
            }
        })["IdeaCard[handleVote]"];
        $[12] = currentUser;
        $[13] = idea.id;
        $[14] = onRequireAuth;
        $[15] = toggleVote;
        $[16] = t4;
    } else {
        t4 = $[16];
    }
    const handleVote = t4;
    const t5 = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].card} ${idea.isPinned ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardPinned : ""}`;
    const t6 = `${hasVoted ? "Remove vote from" : "Vote for"} ${idea.title}. Current votes: ${idea.voterIds.length}`;
    const t7 = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].voteBtn} ${hasVoted ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].voteBtnActive : ""}`;
    let t8;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].voteArrow,
            "aria-hidden": "true",
            children: "▲"
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 90,
            columnNumber: 10
        }, this);
        $[17] = t8;
    } else {
        t8 = $[17];
    }
    let t9;
    if ($[18] !== idea.voterIds.length) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].voteCount,
            children: idea.voterIds.length
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 97,
            columnNumber: 10
        }, this);
        $[18] = idea.voterIds.length;
        $[19] = t9;
    } else {
        t9 = $[19];
    }
    let t10;
    if ($[20] !== handleVote || $[21] !== hasVoted || $[22] !== t6 || $[23] !== t7 || $[24] !== t9) {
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
                lineNumber: 105,
                columnNumber: 46
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 105,
            columnNumber: 11
        }, this);
        $[20] = handleVote;
        $[21] = hasVoted;
        $[22] = t6;
        $[23] = t7;
        $[24] = t9;
        $[25] = t10;
    } else {
        t10 = $[25];
    }
    let t11;
    if ($[26] !== idea.isPinned) {
        t11 = idea.isPinned && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].pinnedTag,
            children: "Pinned"
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 117,
            columnNumber: 28
        }, this);
        $[26] = idea.isPinned;
        $[27] = t11;
    } else {
        t11 = $[27];
    }
    let t12;
    if ($[28] !== idea.category) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].categoryTag,
            children: idea.category
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 125,
            columnNumber: 11
        }, this);
        $[28] = idea.category;
        $[29] = t12;
    } else {
        t12 = $[29];
    }
    let t13;
    if ($[30] !== idea.similarity || $[31] !== matchScore) {
        t13 = matchScore !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].aiMatchTag,
            children: [
                matchScore,
                "% ",
                idea.similarity !== undefined ? "match" : "for you"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 133,
            columnNumber: 39
        }, this);
        $[30] = idea.similarity;
        $[31] = matchScore;
        $[32] = t13;
    } else {
        t13 = $[32];
    }
    const t14 = idea.publishedAt ?? idea.createdAt;
    const t15 = idea.publishedAt ?? idea.createdAt;
    let t16;
    if ($[33] !== t15) {
        t16 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDate"])(t15);
        $[33] = t15;
        $[34] = t16;
    } else {
        t16 = $[34];
    }
    let t17;
    if ($[35] !== t14 || $[36] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
            dateTime: t14,
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].date,
            children: t16
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 152,
            columnNumber: 11
        }, this);
        $[35] = t14;
        $[36] = t16;
        $[37] = t17;
    } else {
        t17 = $[37];
    }
    let t18;
    if ($[38] !== t11 || $[39] !== t12 || $[40] !== t13 || $[41] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].metaTop,
            children: [
                t11,
                t12,
                t13,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 161,
            columnNumber: 11
        }, this);
        $[38] = t11;
        $[39] = t12;
        $[40] = t13;
        $[41] = t17;
        $[42] = t18;
    } else {
        t18 = $[42];
    }
    const t19 = `/ideas/${idea.id}`;
    let t20;
    if ($[43] !== idea.title || $[44] !== t19) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].title,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: t19,
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].titleLink,
                children: idea.title
            }, void 0, false, {
                fileName: "[project]/src/components/IdeaCard.tsx",
                lineNumber: 173,
                columnNumber: 40
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 173,
            columnNumber: 11
        }, this);
        $[43] = idea.title;
        $[44] = t19;
        $[45] = t20;
    } else {
        t20 = $[45];
    }
    let t21;
    if ($[46] !== idea.description) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].excerpt,
            children: idea.description
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 182,
            columnNumber: 11
        }, this);
        $[46] = idea.description;
        $[47] = t21;
    } else {
        t21 = $[47];
    }
    let t22;
    if ($[48] !== idea.tags) {
        t22 = idea.tags && idea.tags.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tagsRow,
            "aria-label": "Idea tags",
            children: idea.tags.slice(0, 4).map(_IdeaCardAnonymous)
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 190,
            columnNumber: 48
        }, this);
        $[48] = idea.tags;
        $[49] = t22;
    } else {
        t22 = $[49];
    }
    const t23 = author?.name ?? "Member";
    const t24 = author?.avatarUrl;
    let t25;
    if ($[50] !== t23 || $[51] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
            name: t23,
            src: t24,
            size: "sm"
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 200,
            columnNumber: 11
        }, this);
        $[50] = t23;
        $[51] = t24;
        $[52] = t25;
    } else {
        t25 = $[52];
    }
    const t26 = author?.name ?? "Unknown";
    let t27;
    if ($[53] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authorName,
            children: t26
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 210,
            columnNumber: 11
        }, this);
        $[53] = t26;
        $[54] = t27;
    } else {
        t27 = $[54];
    }
    let t28;
    if ($[55] !== author) {
        t28 = author?.username && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authorHandle,
            children: [
                "@",
                author.username
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 218,
            columnNumber: 31
        }, this);
        $[55] = author;
        $[56] = t28;
    } else {
        t28 = $[56];
    }
    let t29;
    if ($[57] !== t25 || $[58] !== t27 || $[59] !== t28) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].author,
            children: [
                t25,
                t27,
                t28
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 226,
            columnNumber: 11
        }, this);
        $[57] = t25;
        $[58] = t27;
        $[59] = t28;
        $[60] = t29;
    } else {
        t29 = $[60];
    }
    const t30 = `/ideas/${idea.id}#discussion`;
    let t31;
    if ($[61] !== commentsCount) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: commentsCount
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 237,
            columnNumber: 11
        }, this);
        $[61] = commentsCount;
        $[62] = t31;
    } else {
        t31 = $[62];
    }
    const t32 = commentsCount === 1 ? "comment" : "comments";
    let t33;
    if ($[63] !== t32) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: t32
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 246,
            columnNumber: 11
        }, this);
        $[63] = t32;
        $[64] = t33;
    } else {
        t33 = $[64];
    }
    let t34;
    if ($[65] !== t30 || $[66] !== t31 || $[67] !== t33) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t30,
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].commentsLink,
            children: [
                t31,
                t33
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 254,
            columnNumber: 11
        }, this);
        $[65] = t30;
        $[66] = t31;
        $[67] = t33;
        $[68] = t34;
    } else {
        t34 = $[68];
    }
    let t35;
    if ($[69] !== t29 || $[70] !== t34) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].footer,
            children: [
                t29,
                t34
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 264,
            columnNumber: 11
        }, this);
        $[69] = t29;
        $[70] = t34;
        $[71] = t35;
    } else {
        t35 = $[71];
    }
    let t36;
    if ($[72] !== t18 || $[73] !== t20 || $[74] !== t21 || $[75] !== t22 || $[76] !== t35) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].content,
            children: [
                t18,
                t20,
                t21,
                t22,
                t35
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 273,
            columnNumber: 11
        }, this);
        $[72] = t18;
        $[73] = t20;
        $[74] = t21;
        $[75] = t22;
        $[76] = t35;
        $[77] = t36;
    } else {
        t36 = $[77];
    }
    let t37;
    if ($[78] !== t10 || $[79] !== t36 || $[80] !== t5) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
            className: t5,
            children: [
                t10,
                t36
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaCard.tsx",
            lineNumber: 285,
            columnNumber: 11
        }, this);
        $[78] = t10;
        $[79] = t36;
        $[80] = t5;
        $[81] = t37;
    } else {
        t37 = $[81];
    }
    return t37;
}
_s(IdeaCard, "/+rM79hOptH5+y17/5KiZ9mtXms=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"]
    ];
});
_c = IdeaCard;
function _IdeaCardAnonymous(tag) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$IdeaCard$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tagPill,
        children: [
            "#",
            tag
        ]
    }, tag, true, {
        fileName: "[project]/src/components/IdeaCard.tsx",
        lineNumber: 296,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "IdeaCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Skeleton.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DashboardSkeleton",
    ()=>DashboardSkeleton,
    "FeedSkeleton",
    ()=>FeedSkeleton,
    "IdeaDetailSkeleton",
    ()=>IdeaDetailSkeleton,
    "SkeletonBox",
    ()=>SkeletonBox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/components/Skeleton.module.css [app-client] (css module)");
;
;
;
function SkeletonBox(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "155baf8d35ebb0e32484f8462ffbb37b01d4f4bb89b4aa88400657e8009ad33d") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "155baf8d35ebb0e32484f8462ffbb37b01d4f4bb89b4aa88400657e8009ad33d";
    }
    const { width: t1, height: t2, radius: t3 } = t0;
    const width = t1 === undefined ? "100%" : t1;
    const height = t2 === undefined ? 16 : t2;
    const radius = t3 === undefined ? 6 : t3;
    let t4;
    if ($[1] !== height || $[2] !== radius || $[3] !== width) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].box,
            style: {
                width,
                height,
                borderRadius: radius
            },
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/Skeleton.tsx",
            lineNumber: 21,
            columnNumber: 10
        }, this);
        $[1] = height;
        $[2] = radius;
        $[3] = width;
        $[4] = t4;
    } else {
        t4 = $[4];
    }
    return t4;
}
_c = SkeletonBox;
function FeedSkeleton(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(3);
    if ($[0] !== "155baf8d35ebb0e32484f8462ffbb37b01d4f4bb89b4aa88400657e8009ad33d") {
        for(let $i = 0; $i < 3; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "155baf8d35ebb0e32484f8462ffbb37b01d4f4bb89b4aa88400657e8009ad33d";
    }
    const { count: t1 } = t0;
    const count = t1 === undefined ? 4 : t1;
    let t2;
    if ($[1] !== count) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stack,
            "aria-busy": "true",
            "aria-label": "Loading proposals",
            children: Array.from({
                length: count
            }).map(_FeedSkeletonAnonymous)
        }, void 0, false, {
            fileName: "[project]/src/components/Skeleton.tsx",
            lineNumber: 49,
            columnNumber: 10
        }, this);
        $[1] = count;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    return t2;
}
_c1 = FeedSkeleton;
function _FeedSkeletonAnonymous(_, idx) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].card,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                width: 48,
                height: 58,
                radius: 8
            }, void 0, false, {
                fileName: "[project]/src/components/Skeleton.tsx",
                lineNumber: 60,
                columnNumber: 49
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardBody,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].row,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                                width: 72,
                                height: 20,
                                radius: 999
                            }, void 0, false, {
                                fileName: "[project]/src/components/Skeleton.tsx",
                                lineNumber: 60,
                                columnNumber: 159
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                                width: 90,
                                height: 14
                            }, void 0, false, {
                                fileName: "[project]/src/components/Skeleton.tsx",
                                lineNumber: 60,
                                columnNumber: 210
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Skeleton.tsx",
                        lineNumber: 60,
                        columnNumber: 131
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                        width: "70%",
                        height: 22
                    }, void 0, false, {
                        fileName: "[project]/src/components/Skeleton.tsx",
                        lineNumber: 60,
                        columnNumber: 254
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                        width: "95%",
                        height: 15
                    }, void 0, false, {
                        fileName: "[project]/src/components/Skeleton.tsx",
                        lineNumber: 60,
                        columnNumber: 293
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                        width: "60%",
                        height: 15
                    }, void 0, false, {
                        fileName: "[project]/src/components/Skeleton.tsx",
                        lineNumber: 60,
                        columnNumber: 332
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Skeleton.tsx",
                lineNumber: 60,
                columnNumber: 98
            }, this)
        ]
    }, idx, true, {
        fileName: "[project]/src/components/Skeleton.tsx",
        lineNumber: 60,
        columnNumber: 10
    }, this);
}
function IdeaDetailSkeleton() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(3);
    if ($[0] !== "155baf8d35ebb0e32484f8462ffbb37b01d4f4bb89b4aa88400657e8009ad33d") {
        for(let $i = 0; $i < 3; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "155baf8d35ebb0e32484f8462ffbb37b01d4f4bb89b4aa88400657e8009ad33d";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
            width: 140,
            height: 16
        }, void 0, false, {
            fileName: "[project]/src/components/Skeleton.tsx",
            lineNumber: 72,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].detailWrap,
            "aria-busy": "true",
            "aria-label": "Loading proposal",
            children: [
                t0,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].detailCard,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].row,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                                    width: 80,
                                    height: 22,
                                    radius: 999
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Skeleton.tsx",
                                    lineNumber: 79,
                                    columnNumber: 159
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                                    width: 110,
                                    height: 16
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Skeleton.tsx",
                                    lineNumber: 79,
                                    columnNumber: 210
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Skeleton.tsx",
                            lineNumber: 79,
                            columnNumber: 131
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                            width: "85%",
                            height: 32
                        }, void 0, false, {
                            fileName: "[project]/src/components/Skeleton.tsx",
                            lineNumber: 79,
                            columnNumber: 255
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                            width: "100%",
                            height: 16
                        }, void 0, false, {
                            fileName: "[project]/src/components/Skeleton.tsx",
                            lineNumber: 79,
                            columnNumber: 294
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                            width: "92%",
                            height: 16
                        }, void 0, false, {
                            fileName: "[project]/src/components/Skeleton.tsx",
                            lineNumber: 79,
                            columnNumber: 334
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                            width: "76%",
                            height: 16
                        }, void 0, false, {
                            fileName: "[project]/src/components/Skeleton.tsx",
                            lineNumber: 79,
                            columnNumber: 373
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Skeleton.tsx",
                    lineNumber: 79,
                    columnNumber: 96
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Skeleton.tsx",
            lineNumber: 79,
            columnNumber: 10
        }, this);
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    return t1;
}
_c2 = IdeaDetailSkeleton;
function DashboardSkeleton() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "155baf8d35ebb0e32484f8462ffbb37b01d4f4bb89b4aa88400657e8009ad33d") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "155baf8d35ebb0e32484f8462ffbb37b01d4f4bb89b4aa88400657e8009ad33d";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stack,
            "aria-busy": "true",
            "aria-label": "Loading dashboard",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].statsRow,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                            height: 76,
                            radius: 12
                        }, void 0, false, {
                            fileName: "[project]/src/components/Skeleton.tsx",
                            lineNumber: 96,
                            columnNumber: 121
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                            height: 76,
                            radius: 12
                        }, void 0, false, {
                            fileName: "[project]/src/components/Skeleton.tsx",
                            lineNumber: 96,
                            columnNumber: 160
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                            height: 76,
                            radius: 12
                        }, void 0, false, {
                            fileName: "[project]/src/components/Skeleton.tsx",
                            lineNumber: 96,
                            columnNumber: 199
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBox, {
                            height: 76,
                            radius: 12
                        }, void 0, false, {
                            fileName: "[project]/src/components/Skeleton.tsx",
                            lineNumber: 96,
                            columnNumber: 238
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Skeleton.tsx",
                    lineNumber: 96,
                    columnNumber: 88
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FeedSkeleton, {
                    count: 3
                }, void 0, false, {
                    fileName: "[project]/src/components/Skeleton.tsx",
                    lineNumber: 96,
                    columnNumber: 283
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Skeleton.tsx",
            lineNumber: 96,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c3 = DashboardSkeleton;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "SkeletonBox");
__turbopack_context__.k.register(_c1, "FeedSkeleton");
__turbopack_context__.k.register(_c2, "IdeaDetailSkeleton");
__turbopack_context__.k.register(_c3, "DashboardSkeleton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/src/app/explore/page.module.css [app-client] (css module)",((__turbopack_context__) => {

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
}),"[project]/src/components/IdeaCard.module.css [app-client] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "aiMatchTag": "IdeaCard-module__j2gIhW__aiMatchTag",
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
  "tagPill": "IdeaCard-module__j2gIhW__tagPill",
  "tagsRow": "IdeaCard-module__j2gIhW__tagsRow",
  "title": "IdeaCard-module__j2gIhW__title",
  "titleLink": "IdeaCard-module__j2gIhW__titleLink",
  "voteArrow": "IdeaCard-module__j2gIhW__voteArrow",
  "voteBtn": "IdeaCard-module__j2gIhW__voteBtn",
  "voteBtnActive": "IdeaCard-module__j2gIhW__voteBtnActive",
  "voteColumn": "IdeaCard-module__j2gIhW__voteColumn",
  "voteCount": "IdeaCard-module__j2gIhW__voteCount",
});
}),"[project]/src/components/Skeleton.module.css [app-client] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "box": "Skeleton-module__iLQKgG__box",
  "card": "Skeleton-module__iLQKgG__card",
  "cardBody": "Skeleton-module__iLQKgG__cardBody",
  "detailCard": "Skeleton-module__iLQKgG__detailCard",
  "detailWrap": "Skeleton-module__iLQKgG__detailWrap",
  "row": "Skeleton-module__iLQKgG__row",
  "shimmer": "Skeleton-module__iLQKgG__shimmer",
  "stack": "Skeleton-module__iLQKgG__stack",
  "statsRow": "Skeleton-module__iLQKgG__statsRow",
});
})]);

//# sourceMappingURL=src_1_jc3lprsyfl4._.js.map