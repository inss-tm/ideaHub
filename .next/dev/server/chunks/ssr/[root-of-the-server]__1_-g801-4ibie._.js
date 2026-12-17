module.exports=[(()=>{"use strict";return["[project]/src/components/Avatar.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Avatar",
    ()=>Avatar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/components/Avatar.module.css [app-ssr] (css module)");
;
;
;
function Avatar({ name, src, size = "md" }) {
    const sizeClass = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"][size];
    if (src) {
        return(// eslint-disable-next-line @next/next/no-img-element
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: src,
            alt: name,
            className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].avatar} ${sizeClass}`
        }, void 0, false, {
            fileName: "[project]/src/components/Avatar.tsx",
            lineNumber: 15,
            columnNumber: 7
        }, this));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].fallback} ${sizeClass}`,
        "aria-hidden": "true",
        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getInitials"])(name)
    }, void 0, false, {
        fileName: "[project]/src/components/Avatar.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/Footer.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Footer",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/IdeaHubContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/components/Footer.module.css [app-ssr] (css module)");
"use client";
;
;
;
;
function Footer() {
    const { resetDemoData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useIdeaHub"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].footer,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].inner,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].left,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].name,
                            children: "IdeaHub"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 14,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].separator,
                            "aria-hidden": "true",
                            children: "·"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 15,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].tagline,
                            children: "Club proposals, reviewed and shaped by members."
                        }, void 0, false, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 18,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Footer.tsx",
                    lineNumber: 13,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].right,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].link,
                            children: "Public Feed"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 23,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/propose",
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].link,
                            children: "Propose Idea"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 26,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: resetDemoData,
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].resetBtn,
                            title: "Restore initial sample proposals and accounts",
                            children: "Reset demo data"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 29,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Footer.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Footer.tsx",
            lineNumber: 12,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Footer.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/Header.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/IdeaHubContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Avatar.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/components/Header.module.css [app-ssr] (css module)");
"use client";
;
;
;
;
;
;
;
function Header() {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const { currentUser, state, logout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useIdeaHub"])();
    const [menuOpen, setMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const pendingCount = state.ideas.filter((i)=>i.status === "Pending").length;
    const closeMenu = ()=>setMenuOpen(false);
    const handleLogout = ()=>{
        logout();
        closeMenu();
        router.push("/");
    };
    const navLinks = [
        {
            href: "/",
            label: "Feed",
            show: true
        },
        {
            href: "/propose",
            label: "Propose",
            show: Boolean(currentUser)
        },
        {
            href: "/my-ideas",
            label: "My Ideas",
            show: Boolean(currentUser)
        },
        {
            href: "/profile",
            label: "Profile",
            show: Boolean(currentUser)
        },
        {
            href: "/admin",
            label: "Admin",
            show: currentUser?.role === "admin",
            badge: pendingCount > 0 ? pendingCount : undefined
        }
    ].filter((item)=>item.show);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].header,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].inner,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].brand,
                        onClick: closeMenu,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].brandMark,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Header.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].brandText,
                                children: "IdeaHub"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Header.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Header.tsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].desktopNav,
                        "aria-label": "Primary",
                        children: navLinks.map((item)=>{
                            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: item.href,
                                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].navLink} ${active ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].navLinkActive : ""}`,
                                children: [
                                    item.label,
                                    item.badge !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].badge,
                                        "aria-label": `${item.badge} pending`,
                                        children: item.badge
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.tsx",
                                        lineNumber: 59,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, item.href, true, {
                                fileName: "[project]/src/components/Header.tsx",
                                lineNumber: 52,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].desktopActions,
                        children: currentUser ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].userCluster,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/profile",
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].userPill,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Avatar"], {
                                            name: currentUser.name,
                                            src: currentUser.avatarUrl,
                                            size: "sm"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header.tsx",
                                            lineNumber: 72,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].userHandle,
                                            children: [
                                                "@",
                                                currentUser.username
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header.tsx",
                                            lineNumber: 73,
                                            columnNumber: 17
                                        }, this),
                                        currentUser.role === "admin" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].roleTag,
                                            children: "Owner"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header.tsx",
                                            lineNumber: 75,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 71,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: handleLogout,
                                    className: "btn btn-ghost btn-sm",
                                    children: "Sign out"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 78,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header.tsx",
                            lineNumber: 70,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].authLinks,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/login",
                                    className: "btn btn-ghost btn-sm",
                                    children: "Log in"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 88,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/signup",
                                    className: "btn btn-primary btn-sm",
                                    children: "Sign up"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 91,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header.tsx",
                            lineNumber: 87,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].menuButton,
                        "aria-expanded": menuOpen,
                        "aria-controls": "mobile-navigation",
                        "aria-label": menuOpen ? "Close navigation menu" : "Open navigation menu",
                        onClick: ()=>setMenuOpen((prev)=>!prev),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].menuIcon,
                            "aria-hidden": "true",
                            children: menuOpen ? "✕" : "☰"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Header.tsx",
                            lineNumber: 106,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header.tsx",
                        lineNumber: 98,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Header.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            menuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                id: "mobile-navigation",
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].mobileNav,
                "aria-label": "Mobile navigation",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].mobileList,
                        children: navLinks.map((item)=>{
                            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    onClick: closeMenu,
                                    className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].mobileLink} ${active ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].mobileLinkActive : ""}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: item.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header.tsx",
                                            lineNumber: 129,
                                            columnNumber: 21
                                        }, this),
                                        item.badge !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].badge,
                                            children: item.badge
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header.tsx",
                                            lineNumber: 131,
                                            columnNumber: 23
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 124,
                                    columnNumber: 19
                                }, this)
                            }, item.href, false, {
                                fileName: "[project]/src/components/Header.tsx",
                                lineNumber: 123,
                                columnNumber: 17
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header.tsx",
                        lineNumber: 118,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].mobileAuth,
                        children: currentUser ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].mobileUserRow,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].userPill,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Avatar"], {
                                            name: currentUser.name,
                                            src: currentUser.avatarUrl,
                                            size: "sm"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header.tsx",
                                            lineNumber: 143,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].userHandle,
                                            children: [
                                                "@",
                                                currentUser.username
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header.tsx",
                                            lineNumber: 144,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 142,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: handleLogout,
                                    className: "btn btn-secondary btn-sm",
                                    children: "Sign out"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 146,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header.tsx",
                            lineNumber: 141,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].mobileAuthButtons,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/login",
                                    onClick: closeMenu,
                                    className: "btn btn-secondary",
                                    children: "Log in"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 156,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/signup",
                                    onClick: closeMenu,
                                    className: "btn btn-primary",
                                    children: "Sign up"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 159,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header.tsx",
                            lineNumber: 155,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header.tsx",
                        lineNumber: 139,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Header.tsx",
                lineNumber: 113,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Header.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
}),"[project]/src/context/IdeaHubContext.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "IdeaHubProvider",
    ()=>IdeaHubProvider,
    "useIdeaHub",
    ()=>useIdeaHub
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/seed.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
const STORAGE_KEY = "ideahub_state_v1";
const IdeaHubContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(null);
function createId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
const listeners = new Set();
let memoryState = null;
function readStorageState() {
    if (memoryState) return memoryState;
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.users) && Array.isArray(parsed.ideas) && Array.isArray(parsed.comments)) {
                memoryState = parsed;
                return memoryState;
            }
        }
    } catch  {
    // Fallback to seed state
    }
    memoryState = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEED_STATE"];
    return memoryState;
}
function updateStore(updater) {
    const next = updater(readStorageState());
    memoryState = next;
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch  {
    // Ignore quota errors
    }
    listeners.forEach((listener)=>listener());
}
function subscribeStore(listener) {
    listeners.add(listener);
    return ()=>{
        listeners.delete(listener);
    };
}
function getServerSnapshot() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEED_STATE"];
}
const emptySubscribe = ()=>()=>{};
function IdeaHubProvider({ children }) {
    const state = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeStore, readStorageState, getServerSnapshot);
    const isHydrated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(emptySubscribe, ()=>true, ()=>false);
    const setState = (updater)=>{
        updateStore(updater);
    };
    const currentUser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!state.currentUserId) return null;
        return state.users.find((u)=>u.id === state.currentUserId) ?? null;
    }, [
        state.currentUserId,
        state.users
    ]);
    const getUserById = (id)=>state.users.find((u)=>u.id === id);
    const getCommentsForIdea = (ideaId)=>state.comments.filter((c)=>c.ideaId === ideaId).sort((a, b)=>new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    const login = (identifier, password)=>{
        const clean = identifier.trim().toLowerCase();
        const user = state.users.find((u)=>u.email.toLowerCase() === clean || u.username.toLowerCase() === clean);
        if (!user || user.password !== password) {
            return {
                ok: false,
                error: "Invalid email/username or password."
            };
        }
        setState((prev)=>({
                ...prev,
                currentUserId: user.id
            }));
        return {
            ok: true
        };
    };
    const loginAsDemo = (role)=>{
        const demoUser = state.users.find((u)=>u.role === role);
        if (demoUser) {
            setState((prev)=>({
                    ...prev,
                    currentUserId: demoUser.id
                }));
        }
    };
    const signup = (input)=>{
        const username = input.username.trim().toLowerCase().replace(/^@/, "");
        const email = input.email.trim().toLowerCase();
        const password = input.password;
        const name = (input.name ?? "").trim() || username;
        if (!username || username.length < 3) {
            return {
                ok: false,
                error: "Username must be at least 3 characters."
            };
        }
        if (!/^[a-z0-9_-]+$/.test(username)) {
            return {
                ok: false,
                error: "Username may only contain letters, numbers, hyphens, and underscores."
            };
        }
        if (!email || !email.includes("@")) {
            return {
                ok: false,
                error: "Please enter a valid email address."
            };
        }
        if (password.length < 6) {
            return {
                ok: false,
                error: "Password must be at least 6 characters."
            };
        }
        if (state.users.some((u)=>u.username.toLowerCase() === username)) {
            return {
                ok: false,
                error: "That username is already taken."
            };
        }
        if (state.users.some((u)=>u.email.toLowerCase() === email)) {
            return {
                ok: false,
                error: "An account with this email already exists."
            };
        }
        const newUser = {
            id: createId("user"),
            name,
            username,
            email,
            password,
            role: "member",
            bio: "",
            avatarUrl: "",
            createdAt: new Date().toISOString()
        };
        setState((prev)=>({
                ...prev,
                users: [
                    ...prev.users,
                    newUser
                ],
                currentUserId: newUser.id
            }));
        return {
            ok: true
        };
    };
    const logout = ()=>{
        setState((prev)=>({
                ...prev,
                currentUserId: null
            }));
    };
    const updateProfile = (input)=>{
        if (!currentUser) return {
            ok: false,
            error: "You must be signed in."
        };
        const username = input.username.trim().toLowerCase().replace(/^@/, "");
        const name = input.name.trim();
        if (!name) return {
            ok: false,
            error: "Display name cannot be empty."
        };
        if (!username || username.length < 3) {
            return {
                ok: false,
                error: "Username must be at least 3 characters."
            };
        }
        if (!/^[a-z0-9_-]+$/.test(username)) {
            return {
                ok: false,
                error: "Username may only contain letters, numbers, hyphens, and underscores."
            };
        }
        const conflict = state.users.find((u)=>u.id !== currentUser.id && u.username.toLowerCase() === username);
        if (conflict) return {
            ok: false,
            error: "That username is already taken."
        };
        setState((prev)=>({
                ...prev,
                users: prev.users.map((u)=>u.id === currentUser.id ? {
                        ...u,
                        name,
                        username,
                        bio: input.bio.trim(),
                        avatarUrl: input.avatarUrl.trim()
                    } : u)
            }));
        return {
            ok: true
        };
    };
    const proposeIdea = (input)=>{
        if (!currentUser) return {
            ok: false,
            error: "Please sign in to propose an idea."
        };
        const title = input.title.trim();
        const description = input.description.trim();
        if (title.length < 5) {
            return {
                ok: false,
                error: "Title should be at least 5 characters."
            };
        }
        if (description.length < 20) {
            return {
                ok: false,
                error: "Please provide a description of at least 20 characters."
            };
        }
        const newIdea = {
            id: createId("idea"),
            title,
            description,
            category: input.category,
            status: "Pending",
            isPinned: false,
            rejectionReason: null,
            authorId: currentUser.id,
            voterIds: [],
            createdAt: new Date().toISOString(),
            publishedAt: null
        };
        setState((prev)=>({
                ...prev,
                ideas: [
                    newIdea,
                    ...prev.ideas
                ]
            }));
        return {
            ok: true,
            ideaId: newIdea.id
        };
    };
    const editIdea = (id, input)=>{
        if (!currentUser) return {
            ok: false,
            error: "You must be signed in."
        };
        const target = state.ideas.find((i)=>i.id === id);
        if (!target) return {
            ok: false,
            error: "Idea not found."
        };
        if (target.authorId !== currentUser.id) {
            return {
                ok: false,
                error: "You can only edit your own ideas."
            };
        }
        const title = input.title.trim();
        const description = input.description.trim();
        if (title.length < 5) return {
            ok: false,
            error: "Title should be at least 5 characters."
        };
        if (description.length < 20) {
            return {
                ok: false,
                error: "Description should be at least 20 characters."
            };
        }
        setState((prev)=>({
                ...prev,
                ideas: prev.ideas.map((idea)=>{
                    if (idea.id !== id) return idea;
                    const wasRejected = idea.status === "Rejected";
                    return {
                        ...idea,
                        title,
                        description,
                        category: input.category,
                        status: wasRejected ? "Pending" : idea.status,
                        rejectionReason: wasRejected ? null : idea.rejectionReason
                    };
                })
            }));
        return {
            ok: true
        };
    };
    const withdrawIdea = (id)=>{
        if (!currentUser) return {
            ok: false,
            error: "You must be signed in."
        };
        const target = state.ideas.find((i)=>i.id === id);
        if (!target) return {
            ok: false,
            error: "Idea not found."
        };
        if (target.authorId !== currentUser.id) {
            return {
                ok: false,
                error: "You can only withdraw your own ideas."
            };
        }
        setState((prev)=>({
                ...prev,
                ideas: prev.ideas.filter((i)=>i.id !== id),
                comments: prev.comments.filter((c)=>c.ideaId !== id)
            }));
        return {
            ok: true
        };
    };
    const toggleVote = (ideaId)=>{
        if (!currentUser) return {
            ok: false,
            error: "Please sign in to vote on ideas."
        };
        const target = state.ideas.find((i)=>i.id === ideaId);
        if (!target || target.status !== "Approved") {
            return {
                ok: false,
                error: "Only approved ideas can receive votes."
            };
        }
        setState((prev)=>({
                ...prev,
                ideas: prev.ideas.map((idea)=>{
                    if (idea.id !== ideaId) return idea;
                    const hasVoted = idea.voterIds.includes(currentUser.id);
                    return {
                        ...idea,
                        voterIds: hasVoted ? idea.voterIds.filter((uid)=>uid !== currentUser.id) : [
                            ...idea.voterIds,
                            currentUser.id
                        ]
                    };
                })
            }));
        return {
            ok: true
        };
    };
    const addComment = (ideaId, content)=>{
        if (!currentUser) return {
            ok: false,
            error: "Please sign in to comment."
        };
        const target = state.ideas.find((i)=>i.id === ideaId);
        if (!target || target.status !== "Approved") {
            return {
                ok: false,
                error: "Comments are only open on approved ideas."
            };
        }
        const clean = content.trim();
        if (!clean) return {
            ok: false,
            error: "Comment cannot be empty."
        };
        const newComment = {
            id: createId("comment"),
            ideaId,
            authorId: currentUser.id,
            content: clean,
            createdAt: new Date().toISOString()
        };
        setState((prev)=>({
                ...prev,
                comments: [
                    ...prev.comments,
                    newComment
                ]
            }));
        return {
            ok: true
        };
    };
    const deleteComment = (commentId)=>{
        if (!currentUser) return {
            ok: false,
            error: "Unauthorized."
        };
        const target = state.comments.find((c)=>c.id === commentId);
        if (!target) return {
            ok: false,
            error: "Comment not found."
        };
        if (currentUser.role !== "admin" && target.authorId !== currentUser.id) {
            return {
                ok: false,
                error: "Only the admin or comment author can remove this comment."
            };
        }
        setState((prev)=>({
                ...prev,
                comments: prev.comments.filter((c)=>c.id !== commentId)
            }));
        return {
            ok: true
        };
    };
    const approveIdea = (id)=>{
        if (currentUser?.role !== "admin") return {
            ok: false,
            error: "Admin access required."
        };
        setState((prev)=>({
                ...prev,
                ideas: prev.ideas.map((idea)=>idea.id === id ? {
                        ...idea,
                        status: "Approved",
                        rejectionReason: null,
                        publishedAt: idea.publishedAt ?? new Date().toISOString()
                    } : idea)
            }));
        return {
            ok: true
        };
    };
    const rejectIdea = (id, reason)=>{
        if (currentUser?.role !== "admin") return {
            ok: false,
            error: "Admin access required."
        };
        const cleanReason = reason.trim();
        if (!cleanReason) {
            return {
                ok: false,
                error: "Please provide a brief rejection reason for the author."
            };
        }
        setState((prev)=>({
                ...prev,
                ideas: prev.ideas.map((idea)=>idea.id === id ? {
                        ...idea,
                        status: "Rejected",
                        isPinned: false,
                        rejectionReason: cleanReason
                    } : idea)
            }));
        return {
            ok: true
        };
    };
    const togglePinIdea = (id)=>{
        if (currentUser?.role !== "admin") return {
            ok: false,
            error: "Admin access required."
        };
        setState((prev)=>({
                ...prev,
                ideas: prev.ideas.map((idea)=>idea.id === id && idea.status === "Approved" ? {
                        ...idea,
                        isPinned: !idea.isPinned
                    } : idea)
            }));
        return {
            ok: true
        };
    };
    const unpublishIdea = (id)=>{
        if (currentUser?.role !== "admin") return {
            ok: false,
            error: "Admin access required."
        };
        setState((prev)=>({
                ...prev,
                ideas: prev.ideas.map((idea)=>idea.id === id ? {
                        ...idea,
                        status: "Archived",
                        isPinned: false
                    } : idea)
            }));
        return {
            ok: true
        };
    };
    const republishIdea = (id)=>{
        if (currentUser?.role !== "admin") return {
            ok: false,
            error: "Admin access required."
        };
        setState((prev)=>({
                ...prev,
                ideas: prev.ideas.map((idea)=>idea.id === id ? {
                        ...idea,
                        status: "Approved",
                        publishedAt: idea.publishedAt ?? new Date().toISOString()
                    } : idea)
            }));
        return {
            ok: true
        };
    };
    const resetDemoData = ()=>{
        setState(()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEED_STATE"]);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(IdeaHubContext.Provider, {
        value: {
            state,
            currentUser,
            isHydrated,
            getUserById,
            getCommentsForIdea,
            login,
            loginAsDemo,
            signup,
            logout,
            updateProfile,
            proposeIdea,
            editIdea,
            withdrawIdea,
            toggleVote,
            addComment,
            deleteComment,
            approveIdea,
            rejectIdea,
            togglePinIdea,
            unpublishIdea,
            republishIdea,
            resetDemoData
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/IdeaHubContext.tsx",
        lineNumber: 482,
        columnNumber: 5
    }, this);
}
function useIdeaHub() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(IdeaHubContext);
    if (!ctx) {
        throw new Error("useIdeaHub must be used within IdeaHubProvider");
    }
    return ctx;
}
}),"[project]/src/lib/format.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "formatDate",
    ()=>formatDate,
    "formatRelativeDate",
    ()=>formatRelativeDate,
    "getInitials",
    ()=>getInitials
]);
function formatDate(isoDate) {
    if (!isoDate) return "—";
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return "—";
    return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    }).format(date);
}
function formatRelativeDate(isoDate) {
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return "";
    const diffMs = Date.now() - date.getTime();
    const diffMinutes = Math.floor(diffMs / 60000);
    if (diffMinutes < 1) return "Just now";
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 7) return `${diffDays}d ago`;
    return formatDate(isoDate);
}
function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
}),"[project]/src/lib/seed.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SEED_STATE",
    ()=>SEED_STATE
]);
const SEED_STATE = {
    currentUserId: null,
    users: [
        {
            id: "user-admin",
            name: "Claire Moreau",
            username: "claire",
            email: "claire@ideahub.club",
            password: "password123",
            role: "admin",
            bio: "Club president & community steward. Reviewing proposals and keeping discussions constructive.",
            avatarUrl: "",
            createdAt: "2026-09-01T10:00:00.000Z"
        },
        {
            id: "user-marcus",
            name: "Marcus Vance",
            username: "marcus",
            email: "marcus@ideahub.club",
            password: "password123",
            role: "member",
            bio: "Full-stack builder interested in open-source club tooling and weekend hack nights.",
            avatarUrl: "",
            createdAt: "2026-09-12T14:30:00.000Z"
        },
        {
            id: "user-sara",
            name: "Sara Lin",
            username: "sara",
            email: "sara@ideahub.club",
            password: "password123",
            role: "member",
            bio: "Design systems enthusiast and event organizer for the club's monthly workshops.",
            avatarUrl: "",
            createdAt: "2026-10-03T09:15:00.000Z"
        }
    ],
    ideas: [
        {
            id: "idea-1",
            title: "Open-Source Club Portal & Member Directory",
            description: "Build a lightweight, searchable member directory and project showcase maintained by club members. New members often struggle to find who is working on what or where to jump in.\n\nA shared directory with skill tags, active projects, and office-hours availability would make onboarding effortless and encourage cross-team collaboration.",
            category: "Project",
            status: "Approved",
            isPinned: true,
            rejectionReason: null,
            authorId: "user-marcus",
            voterIds: [
                "user-admin",
                "user-marcus",
                "user-sara"
            ],
            createdAt: "2026-11-18T11:20:00.000Z",
            publishedAt: "2026-11-19T09:00:00.000Z"
        },
        {
            id: "idea-2",
            title: "Monthly Design Critique & Demo Night",
            description: "Host an informal 90-minute evening session on the last Thursday of every month where members can show works-in-progress—whether code, hardware, or visual design—and get structured, constructive feedback in small groups.",
            category: "Event",
            status: "Approved",
            isPinned: true,
            rejectionReason: null,
            authorId: "user-sara",
            voterIds: [
                "user-admin",
                "user-sara"
            ],
            createdAt: "2026-11-24T16:45:00.000Z",
            publishedAt: "2026-11-25T10:15:00.000Z"
        },
        {
            id: "idea-3",
            title: "Quiet Study Hours in the Club Room",
            description: "Designate Tuesday and Thursday mornings (09:00–12:00) as quiet focus hours in the main club space. During this window, tables remain open for deep work without loud calls or group meetings, while the side lounge stays available for collaboration.",
            category: "Improvement",
            status: "Approved",
            isPinned: false,
            rejectionReason: null,
            authorId: "user-sara",
            voterIds: [
                "user-marcus",
                "user-sara"
            ],
            createdAt: "2026-12-01T08:30:00.000Z",
            publishedAt: "2026-12-02T12:00:00.000Z"
        },
        {
            id: "idea-4",
            title: "Shared Hardware & Microcontroller Lending Library",
            description: "Create a simple checkout shelf stocked with Raspberry Pis, ESP32 boards, logic analyzers, and USB-C power meters that members can borrow for two-week sprints. A QR sticker on each kit would log checkouts.",
            category: "Project",
            status: "Approved",
            isPinned: false,
            rejectionReason: null,
            authorId: "user-marcus",
            voterIds: [
                "user-admin"
            ],
            createdAt: "2026-12-06T19:10:00.000Z",
            publishedAt: "2026-12-07T09:40:00.000Z"
        },
        {
            id: "idea-5",
            title: "Winter Accessibility & Keyboard Navigation Audit",
            description: "Organize a focused half-day sprint to audit our club's public web tools for keyboard navigation, screen-reader landmarks, and color contrast, then ship fixes together.",
            category: "Event",
            status: "Pending",
            isPinned: false,
            rejectionReason: null,
            authorId: "user-marcus",
            voterIds: [],
            createdAt: "2026-12-11T15:00:00.000Z",
            publishedAt: null
        },
        {
            id: "idea-6",
            title: "Replace Coffee Machine with Espresso Bar Subscription",
            description: "Switch our current drip brewer to a commercial espresso lease with weekly barista delivery.",
            category: "Improvement",
            status: "Rejected",
            isPinned: false,
            rejectionReason: "Monthly lease cost exceeds the club's refreshment budget for this semester. A simpler bean-to-cup upgrade proposal would be welcome.",
            authorId: "user-marcus",
            voterIds: [],
            createdAt: "2026-11-28T10:00:00.000Z",
            publishedAt: null
        },
        {
            id: "idea-7",
            title: "Autumn Merch Pre-Order Campaign",
            description: "Run a limited batch of heavyweight canvas tote bags and embroidered caps for the autumn semester.",
            category: "Project",
            status: "Archived",
            isPinned: false,
            rejectionReason: null,
            authorId: "user-sara",
            voterIds: [
                "user-sara",
                "user-marcus"
            ],
            createdAt: "2026-10-10T12:00:00.000Z",
            publishedAt: "2026-10-11T09:00:00.000Z"
        }
    ],
    comments: [
        {
            id: "comment-1",
            ideaId: "idea-1",
            authorId: "user-sara",
            content: "Strongly support this. Having a filter by availability or current project would save new members a lot of guesswork.",
            createdAt: "2026-11-19T14:20:00.000Z"
        },
        {
            id: "comment-2",
            ideaId: "idea-1",
            authorId: "user-admin",
            content: "Approved and pinned for visibility. If anyone wants to co-lead the initial data schema, reply here.",
            createdAt: "2026-11-19T16:05:00.000Z"
        },
        {
            id: "comment-3",
            ideaId: "idea-2",
            authorId: "user-marcus",
            content: "Count me in for the first session—I can bring an early prototype of the lending library tracker.",
            createdAt: "2026-11-26T09:30:00.000Z"
        },
        {
            id: "comment-4",
            ideaId: "idea-3",
            authorId: "user-admin",
            content: "We can test this schedule for three weeks starting next Tuesday and gather feedback.",
            createdAt: "2026-12-03T11:10:00.000Z"
        }
    ]
};
})]})(),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[project]/src/components/Avatar.module.css [app-ssr] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "avatar": "Avatar-module__N4qS4W__avatar",
  "fallback": "Avatar-module__N4qS4W__fallback",
  "lg": "Avatar-module__N4qS4W__lg",
  "md": "Avatar-module__N4qS4W__md",
  "sm": "Avatar-module__N4qS4W__sm",
});
}),"[project]/src/components/Footer.module.css [app-ssr] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "footer": "Footer-module__S6Hkya__footer",
  "inner": "Footer-module__S6Hkya__inner",
  "left": "Footer-module__S6Hkya__left",
  "link": "Footer-module__S6Hkya__link",
  "name": "Footer-module__S6Hkya__name",
  "resetBtn": "Footer-module__S6Hkya__resetBtn",
  "right": "Footer-module__S6Hkya__right",
});
}),"[project]/src/components/Header.module.css [app-ssr] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "authLinks": "Header-module__hBw1pG__authLinks",
  "badge": "Header-module__hBw1pG__badge",
  "brand": "Header-module__hBw1pG__brand",
  "brandMark": "Header-module__hBw1pG__brandMark",
  "desktopActions": "Header-module__hBw1pG__desktopActions",
  "desktopNav": "Header-module__hBw1pG__desktopNav",
  "header": "Header-module__hBw1pG__header",
  "inner": "Header-module__hBw1pG__inner",
  "menuButton": "Header-module__hBw1pG__menuButton",
  "menuIcon": "Header-module__hBw1pG__menuIcon",
  "mobileAuth": "Header-module__hBw1pG__mobileAuth",
  "mobileAuthButtons": "Header-module__hBw1pG__mobileAuthButtons",
  "mobileLink": "Header-module__hBw1pG__mobileLink",
  "mobileLinkActive": "Header-module__hBw1pG__mobileLinkActive",
  "mobileList": "Header-module__hBw1pG__mobileList",
  "mobileNav": "Header-module__hBw1pG__mobileNav",
  "mobileUserRow": "Header-module__hBw1pG__mobileUserRow",
  "navLink": "Header-module__hBw1pG__navLink",
  "navLinkActive": "Header-module__hBw1pG__navLinkActive",
  "roleTag": "Header-module__hBw1pG__roleTag",
  "userCluster": "Header-module__hBw1pG__userCluster",
  "userHandle": "Header-module__hBw1pG__userHandle",
  "userPill": "Header-module__hBw1pG__userPill",
});
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1_-g801-4ibie._.js.map