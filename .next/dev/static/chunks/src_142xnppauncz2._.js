(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/src/app/notifications/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>NotificationsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthRequired$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/AuthRequired.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/IdeaHubContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/app/notifications/page.module.css [app-client] (css module)");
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
function NotificationsPage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(42);
    if ($[0] !== "82e7a80d08e9c003555fe63ebf4856a24b6c469d2a52f0f597ad7d2b8417f214") {
        for(let $i = 0; $i < 42; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "82e7a80d08e9c003555fe63ebf4856a24b6c469d2a52f0f597ad7d2b8417f214";
    }
    const { currentUser, isHydrated, wsConnected, notifications, markNotificationRead, markAllNotificationsRead } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"])();
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    let t0;
    if ($[1] !== notifications) {
        t0 = notifications.filter(_NotificationsPageNotificationsFilter);
        $[1] = notifications;
        $[2] = t0;
    } else {
        t0 = $[2];
    }
    const unreadCount = t0.length;
    let t1;
    bb0: {
        if (filter === "unread") {
            let t2;
            if ($[3] !== notifications) {
                t2 = notifications.filter(_NotificationsPageNotificationsFilter2);
                $[3] = notifications;
                $[4] = t2;
            } else {
                t2 = $[4];
            }
            t1 = t2;
            break bb0;
        }
        t1 = notifications;
    }
    const visibleNotifications = t1;
    if (!isHydrated) {
        let t2;
        if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
            t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DashboardSkeleton"], {}, void 0, false, {
                fileName: "[project]/src/app/notifications/page.tsx",
                lineNumber: 57,
                columnNumber: 12
            }, this);
            $[5] = t2;
        } else {
            t2 = $[5];
        }
        return t2;
    }
    if (!currentUser) {
        let t2;
        if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
            t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthRequired$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthRequired"], {
                title: "Sign in to view notifications",
                description: "Receive live WebSocket updates when your proposals are reviewed or discussed."
            }, void 0, false, {
                fileName: "[project]/src/app/notifications/page.tsx",
                lineNumber: 67,
                columnNumber: 12
            }, this);
            $[6] = t2;
        } else {
            t2 = $[6];
        }
        return t2;
    }
    let t2;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].title,
            children: "Notifications"
        }, void 0, false, {
            fileName: "[project]/src/app/notifications/page.tsx",
            lineNumber: 76,
            columnNumber: 10
        }, this);
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    const t3 = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].livePill} ${wsConnected ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].liveOnline : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].liveOffline}`;
    let t4;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].liveDot,
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/app/notifications/page.tsx",
            lineNumber: 84,
            columnNumber: 10
        }, this);
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const t5 = wsConnected ? "Live WebSocket" : "Connecting...";
    let t6;
    if ($[9] !== t3 || $[10] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].titleRow,
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: t3,
                    role: "status",
                    children: [
                        t4,
                        t5
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/notifications/page.tsx",
                    lineNumber: 92,
                    columnNumber: 47
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/notifications/page.tsx",
            lineNumber: 92,
            columnNumber: 10
        }, this);
        $[9] = t3;
        $[10] = t5;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].subtitle,
            children: "Real-time updates on proposal approvals, votes, and discussions."
        }, void 0, false, {
            fileName: "[project]/src/app/notifications/page.tsx",
            lineNumber: 101,
            columnNumber: 10
        }, this);
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    let t8;
    if ($[13] !== t6) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t6,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/notifications/page.tsx",
            lineNumber: 108,
            columnNumber: 10
        }, this);
        $[13] = t6;
        $[14] = t8;
    } else {
        t8 = $[14];
    }
    let t9;
    if ($[15] !== markAllNotificationsRead || $[16] !== unreadCount) {
        t9 = unreadCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: {
                "NotificationsPage[<button>.onClick]": ()=>void markAllNotificationsRead()
            }["NotificationsPage[<button>.onClick]"],
            className: "btn btn-secondary btn-sm",
            children: [
                "Mark all read (",
                unreadCount,
                ")"
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/notifications/page.tsx",
            lineNumber: 116,
            columnNumber: 29
        }, this);
        $[15] = markAllNotificationsRead;
        $[16] = unreadCount;
        $[17] = t9;
    } else {
        t9 = $[17];
    }
    let t10;
    if ($[18] !== t8 || $[19] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].header,
            children: [
                t8,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/notifications/page.tsx",
            lineNumber: 127,
            columnNumber: 11
        }, this);
        $[18] = t8;
        $[19] = t9;
        $[20] = t10;
    } else {
        t10 = $[20];
    }
    const t11 = filter === "all";
    let t12;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = ({
            "NotificationsPage[<button>.onClick]": ()=>setFilter("all")
        })["NotificationsPage[<button>.onClick]"];
        $[21] = t12;
    } else {
        t12 = $[21];
    }
    const t13 = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].filterBtn} ${filter === "all" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].filterBtnActive : ""}`;
    let t14;
    if ($[22] !== notifications.length || $[23] !== t11 || $[24] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            role: "tab",
            "aria-selected": t11,
            onClick: t12,
            className: t13,
            children: [
                "All (",
                notifications.length,
                ")"
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/notifications/page.tsx",
            lineNumber: 147,
            columnNumber: 11
        }, this);
        $[22] = notifications.length;
        $[23] = t11;
        $[24] = t13;
        $[25] = t14;
    } else {
        t14 = $[25];
    }
    const t15 = filter === "unread";
    let t16;
    if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = ({
            "NotificationsPage[<button>.onClick]": ()=>setFilter("unread")
        })["NotificationsPage[<button>.onClick]"];
        $[26] = t16;
    } else {
        t16 = $[26];
    }
    const t17 = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].filterBtn} ${filter === "unread" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].filterBtnActive : ""}`;
    let t18;
    if ($[27] !== t15 || $[28] !== t17 || $[29] !== unreadCount) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            role: "tab",
            "aria-selected": t15,
            onClick: t16,
            className: t17,
            children: [
                "Unread (",
                unreadCount,
                ")"
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/notifications/page.tsx",
            lineNumber: 168,
            columnNumber: 11
        }, this);
        $[27] = t15;
        $[28] = t17;
        $[29] = unreadCount;
        $[30] = t18;
    } else {
        t18 = $[30];
    }
    let t19;
    if ($[31] !== t14 || $[32] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].filters,
            role: "tablist",
            "aria-label": "Notification filter",
            children: [
                t14,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/notifications/page.tsx",
            lineNumber: 178,
            columnNumber: 11
        }, this);
        $[31] = t14;
        $[32] = t18;
        $[33] = t19;
    } else {
        t19 = $[33];
    }
    let t20;
    if ($[34] !== filter || $[35] !== markNotificationRead || $[36] !== visibleNotifications) {
        t20 = visibleNotifications.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].empty,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "All caught up"
                }, void 0, false, {
                    fileName: "[project]/src/app/notifications/page.tsx",
                    lineNumber: 187,
                    columnNumber: 81
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: filter === "unread" ? "You have no unread notifications." : "New activity on your proposals will appear here in real time."
                }, void 0, false, {
                    fileName: "[project]/src/app/notifications/page.tsx",
                    lineNumber: 187,
                    columnNumber: 103
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/notifications/page.tsx",
            lineNumber: 187,
            columnNumber: 47
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].list,
            "aria-live": "polite",
            children: visibleNotifications.map({
                "NotificationsPage[visibleNotifications.map()]": (item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].item} ${!item.isRead ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].itemUnread : ""}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].itemBody,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].itemTop,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].itemTitle,
                                                children: item.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/notifications/page.tsx",
                                                lineNumber: 188,
                                                columnNumber: 219
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                                dateTime: item.createdAt,
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].itemDate,
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatRelativeDate"])(item.createdAt)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/notifications/page.tsx",
                                                lineNumber: 188,
                                                columnNumber: 277
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/notifications/page.tsx",
                                        lineNumber: 188,
                                        columnNumber: 187
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].itemMessage,
                                        children: item.message
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/notifications/page.tsx",
                                        lineNumber: 188,
                                        columnNumber: 386
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/notifications/page.tsx",
                                lineNumber: 188,
                                columnNumber: 154
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].itemActions,
                                children: [
                                    item.ideaId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: `/ideas/${item.ideaId}`,
                                        onClick: {
                                            "NotificationsPage[visibleNotifications.map() > <Link>.onClick]": ()=>{
                                                if (!item.isRead) {
                                                    markNotificationRead(item.id);
                                                }
                                            }
                                        }["NotificationsPage[visibleNotifications.map() > <Link>.onClick]"],
                                        className: "btn btn-secondary btn-sm",
                                        children: "View Idea"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/notifications/page.tsx",
                                        lineNumber: 188,
                                        columnNumber: 496
                                    }, this),
                                    !item.isRead && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: {
                                            "NotificationsPage[visibleNotifications.map() > <button>.onClick]": ()=>void markNotificationRead(item.id)
                                        }["NotificationsPage[visibleNotifications.map() > <button>.onClick]"],
                                        className: "btn btn-ghost btn-sm",
                                        children: "Mark read"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/notifications/page.tsx",
                                        lineNumber: 194,
                                        columnNumber: 153
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/notifications/page.tsx",
                                lineNumber: 188,
                                columnNumber: 444
                            }, this)
                        ]
                    }, item.id, true, {
                        fileName: "[project]/src/app/notifications/page.tsx",
                        lineNumber: 188,
                        columnNumber: 66
                    }, this)
            }["NotificationsPage[visibleNotifications.map()]"])
        }, void 0, false, {
            fileName: "[project]/src/app/notifications/page.tsx",
            lineNumber: 187,
            columnNumber: 248
        }, this);
        $[34] = filter;
        $[35] = markNotificationRead;
        $[36] = visibleNotifications;
        $[37] = t20;
    } else {
        t20 = $[37];
    }
    let t21;
    if ($[38] !== t10 || $[39] !== t19 || $[40] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$notifications$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].page,
            children: [
                t10,
                t19,
                t20
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/notifications/page.tsx",
            lineNumber: 207,
            columnNumber: 11
        }, this);
        $[38] = t10;
        $[39] = t19;
        $[40] = t20;
        $[41] = t21;
    } else {
        t21 = $[41];
    }
    return t21;
}
_s(NotificationsPage, "9gAvCXq4XulraWomZVUgHRE/IE8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"]
    ];
});
_c = NotificationsPage;
function _NotificationsPageNotificationsFilter2(n_0) {
    return !n_0.isRead;
}
function _NotificationsPageNotificationsFilter(n) {
    return !n.isRead;
}
var _c;
__turbopack_context__.k.register(_c, "NotificationsPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/AuthRequired.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AuthRequired",
    ()=>AuthRequired
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthRequired$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/components/AuthRequired.module.css [app-client] (css module)");
;
;
;
;
function AuthRequired(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "a8480d554dbdfe2eae0ee405838120e7617dc0fb16b431934efcb5a5999b2c45") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "a8480d554dbdfe2eae0ee405838120e7617dc0fb16b431934efcb5a5999b2c45";
    }
    const { title: t1, description: t2 } = t0;
    const title = t1 === undefined ? "Member sign-in required" : t1;
    const description = t2 === undefined ? "Please log in or create an account to access this page." : t2;
    let t3;
    if ($[1] !== title) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            id: "auth-required-title",
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthRequired$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].title,
            children: title
        }, void 0, false, {
            fileName: "[project]/src/components/AuthRequired.tsx",
            lineNumber: 24,
            columnNumber: 10
        }, this);
        $[1] = title;
        $[2] = t3;
    } else {
        t3 = $[2];
    }
    let t4;
    if ($[3] !== description) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthRequired$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].description,
            children: description
        }, void 0, false, {
            fileName: "[project]/src/components/AuthRequired.tsx",
            lineNumber: 32,
            columnNumber: 10
        }, this);
        $[3] = description;
        $[4] = t4;
    } else {
        t4 = $[4];
    }
    let t5;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthRequired$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].actions,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/login",
                    className: "btn btn-primary",
                    children: "Log in"
                }, void 0, false, {
                    fileName: "[project]/src/components/AuthRequired.tsx",
                    lineNumber: 40,
                    columnNumber: 42
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/signup",
                    className: "btn btn-secondary",
                    children: "Sign up"
                }, void 0, false, {
                    fileName: "[project]/src/components/AuthRequired.tsx",
                    lineNumber: 40,
                    columnNumber: 103
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/AuthRequired.tsx",
            lineNumber: 40,
            columnNumber: 10
        }, this);
        $[5] = t5;
    } else {
        t5 = $[5];
    }
    let t6;
    if ($[6] !== t3 || $[7] !== t4) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthRequired$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].box,
            "aria-labelledby": "auth-required-title",
            children: [
                t3,
                t4,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/AuthRequired.tsx",
            lineNumber: 47,
            columnNumber: 10
        }, this);
        $[6] = t3;
        $[7] = t4;
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    return t6;
}
_c = AuthRequired;
var _c;
__turbopack_context__.k.register(_c, "AuthRequired");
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
})]})(),"[project]/src/app/notifications/page.module.css [app-client] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "empty": "page-module__jzSWhG__empty",
  "filterBtn": "page-module__jzSWhG__filterBtn",
  "filterBtnActive": "page-module__jzSWhG__filterBtnActive",
  "filters": "page-module__jzSWhG__filters",
  "header": "page-module__jzSWhG__header",
  "item": "page-module__jzSWhG__item",
  "itemActions": "page-module__jzSWhG__itemActions",
  "itemBody": "page-module__jzSWhG__itemBody",
  "itemDate": "page-module__jzSWhG__itemDate",
  "itemMessage": "page-module__jzSWhG__itemMessage",
  "itemTitle": "page-module__jzSWhG__itemTitle",
  "itemTop": "page-module__jzSWhG__itemTop",
  "itemUnread": "page-module__jzSWhG__itemUnread",
  "list": "page-module__jzSWhG__list",
  "liveDot": "page-module__jzSWhG__liveDot",
  "liveOffline": "page-module__jzSWhG__liveOffline",
  "liveOnline": "page-module__jzSWhG__liveOnline",
  "livePill": "page-module__jzSWhG__livePill",
  "page": "page-module__jzSWhG__page",
  "subtitle": "page-module__jzSWhG__subtitle",
  "title": "page-module__jzSWhG__title",
  "titleRow": "page-module__jzSWhG__titleRow",
});
}),"[project]/src/components/AuthRequired.module.css [app-client] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "actions": "AuthRequired-module__kPyX6a__actions",
  "box": "AuthRequired-module__kPyX6a__box",
  "description": "AuthRequired-module__kPyX6a__description",
  "title": "AuthRequired-module__kPyX6a__title",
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

//# sourceMappingURL=src_142xnppauncz2._.js.map