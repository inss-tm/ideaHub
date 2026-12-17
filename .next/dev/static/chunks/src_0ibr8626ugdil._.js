(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/workspace/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>WorkspacePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/socket.io-client/build/esm/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/IdeaHubContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/app/workspace/page.module.css [app-client] (css module)");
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
;
;
function WorkspaceContent() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(97);
    if ($[0] !== "abcefbfc92c264898262604416fda2f1ff9507d79ce593bbf598f6f272641be5") {
        for(let $i = 0; $i < 97; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "abcefbfc92c264898262604416fda2f1ff9507d79ce593bbf598f6f272641be5";
    }
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    let t0;
    if ($[1] !== searchParams) {
        t0 = searchParams.get("ideaId") || "club-lounge";
        $[1] = searchParams;
        $[2] = t0;
    } else {
        t0 = $[2];
    }
    const initialRoom = t0;
    const { state, currentUser, isHydrated } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"])();
    const [roomId, setRoomId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialRoom);
    const [connected, setConnected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = [];
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const [presence, setPresence] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    const [notes, setNotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    let t2;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = [];
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    const [tasks, setTasks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t2);
    const [lastSynced, setLastSynced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [newTaskText, setNewTaskText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const socketRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t3;
    if ($[5] !== state.ideas) {
        t3 = state.ideas.filter(_WorkspaceContentStateIdeasFilter);
        $[5] = state.ideas;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    const approvedIdeas = t3;
    const activeUsername = currentUser?.username ?? "Guest";
    let t4;
    let t5;
    if ($[7] !== activeUsername || $[8] !== roomId) {
        t4 = ({
            "WorkspaceContent[useEffect()]": ()=>{
                const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStoredToken"])();
                const socketOrigin = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_BASE_URL"].replace(/\/api\/?$/, "");
                const socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["io"])(`${socketOrigin}/realtime`, {
                    auth: token ? {
                        token
                    } : undefined,
                    withCredentials: true,
                    transports: [
                        "websocket",
                        "polling"
                    ]
                });
                socketRef.current = socket;
                socket.on("connect", {
                    "WorkspaceContent[useEffect() > socket.on()]": ()=>{
                        setConnected(true);
                        socket.emit("workspace:join", {
                            ideaId: roomId,
                            username: activeUsername
                        });
                    }
                }["WorkspaceContent[useEffect() > socket.on()]"]);
                socket.on("disconnect", {
                    "WorkspaceContent[useEffect() > socket.on()]": ()=>{
                        setConnected(false);
                    }
                }["WorkspaceContent[useEffect() > socket.on()]"]);
                socket.on("workspace:presence", {
                    "WorkspaceContent[useEffect() > socket.on()]": (users)=>{
                        setPresence(users);
                    }
                }["WorkspaceContent[useEffect() > socket.on()]"]);
                socket.on("workspace:state", {
                    "WorkspaceContent[useEffect() > socket.on()]": (next)=>{
                        setNotes(next.notes ?? "");
                        setTasks(Array.isArray(next.tasks) ? next.tasks : []);
                        setLastSynced({
                            at: next.updatedAt,
                            by: next.updatedBy
                        });
                    }
                }["WorkspaceContent[useEffect() > socket.on()]"]);
                return ()=>{
                    socket.emit("workspace:leave", {
                        ideaId: roomId
                    });
                    socket.disconnect();
                    socketRef.current = null;
                };
            }
        })["WorkspaceContent[useEffect()]"];
        t5 = [
            roomId,
            activeUsername
        ];
        $[7] = activeUsername;
        $[8] = roomId;
        $[9] = t4;
        $[10] = t5;
    } else {
        t4 = $[9];
        t5 = $[10];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t4, t5);
    let t10;
    let t11;
    let t12;
    let t13;
    let t14;
    let t15;
    let t16;
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[11] !== activeUsername || $[12] !== approvedIdeas || $[13] !== connected || $[14] !== isHydrated || $[15] !== lastSynced || $[16] !== newTaskText || $[17] !== notes || $[18] !== presence || $[19] !== roomId || $[20] !== tasks) {
        t16 = Symbol.for("react.early_return_sentinel");
        bb0: {
            const emitUpdate = {
                "WorkspaceContent[emitUpdate]": (nextNotes, nextTasks)=>{
                    const now = new Date().toISOString();
                    setLastSynced({
                        at: now,
                        by: activeUsername
                    });
                    socketRef.current?.emit("workspace:update", {
                        ideaId: roomId,
                        notes: nextNotes,
                        tasks: nextTasks,
                        username: activeUsername
                    });
                }
            }["WorkspaceContent[emitUpdate]"];
            const handleNotesChange = {
                "WorkspaceContent[handleNotesChange]": (value)=>{
                    setNotes(value);
                    emitUpdate(value, tasks);
                }
            }["WorkspaceContent[handleNotesChange]"];
            const handleAddTask = {
                "WorkspaceContent[handleAddTask]": (e)=>{
                    e.preventDefault();
                    const clean = newTaskText.trim();
                    if (!clean) {
                        return;
                    }
                    const nextTasks_0 = [
                        ...tasks,
                        {
                            id: `task-${crypto.randomUUID()}`,
                            text: clean,
                            done: false,
                            author: activeUsername
                        }
                    ];
                    setTasks(nextTasks_0);
                    setNewTaskText("");
                    emitUpdate(notes, nextTasks_0);
                }
            }["WorkspaceContent[handleAddTask]"];
            const handleToggleTask = {
                "WorkspaceContent[handleToggleTask]": (taskId)=>{
                    const nextTasks_1 = tasks.map({
                        "WorkspaceContent[handleToggleTask > tasks.map()]": (t)=>t.id === taskId ? {
                                ...t,
                                done: !t.done
                            } : t
                    }["WorkspaceContent[handleToggleTask > tasks.map()]"]);
                    setTasks(nextTasks_1);
                    emitUpdate(notes, nextTasks_1);
                }
            }["WorkspaceContent[handleToggleTask]"];
            const handleRemoveTask = {
                "WorkspaceContent[handleRemoveTask]": (taskId_0)=>{
                    const nextTasks_2 = tasks.filter({
                        "WorkspaceContent[handleRemoveTask > tasks.filter()]": (t_0)=>t_0.id !== taskId_0
                    }["WorkspaceContent[handleRemoveTask > tasks.filter()]"]);
                    setTasks(nextTasks_2);
                    emitUpdate(notes, nextTasks_2);
                }
            }["WorkspaceContent[handleRemoveTask]"];
            if (!isHydrated) {
                let t17;
                if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
                    t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DashboardSkeleton"], {}, void 0, false, {
                        fileName: "[project]/src/app/workspace/page.tsx",
                        lineNumber: 224,
                        columnNumber: 17
                    }, this);
                    $[32] = t17;
                } else {
                    t17 = $[32];
                }
                t16 = t17;
                break bb0;
            }
            t13 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].page;
            let t17;
            if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
                t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].title,
                    children: "Collaborative Workspace"
                }, void 0, false, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 235,
                    columnNumber: 15
                }, this);
                $[33] = t17;
            } else {
                t17 = $[33];
            }
            const t18 = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].statusPill} ${connected ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].statusOnline : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].statusOffline}`;
            let t19;
            if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
                t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].statusDot,
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 243,
                    columnNumber: 15
                }, this);
                $[34] = t19;
            } else {
                t19 = $[34];
            }
            const t20 = connected ? "Connected" : "Connecting...";
            let t21;
            if ($[35] !== t18 || $[36] !== t20) {
                t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].titleRow,
                    children: [
                        t17,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: t18,
                            role: "status",
                            children: [
                                t19,
                                t20
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/workspace/page.tsx",
                            lineNumber: 251,
                            columnNumber: 53
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 251,
                    columnNumber: 15
                }, this);
                $[35] = t18;
                $[36] = t20;
                $[37] = t21;
            } else {
                t21 = $[37];
            }
            let t22;
            if ($[38] === Symbol.for("react.memo_cache_sentinel")) {
                t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].subtitle,
                    children: "Real-time shared notes and action items synced across active club members."
                }, void 0, false, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 260,
                    columnNumber: 15
                }, this);
                $[38] = t22;
            } else {
                t22 = $[38];
            }
            let t23;
            if ($[39] !== t21) {
                t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        t21,
                        t22
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 267,
                    columnNumber: 15
                }, this);
                $[39] = t21;
                $[40] = t23;
            } else {
                t23 = $[40];
            }
            let t24;
            if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
                t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    htmlFor: "workspace-room",
                    className: "sr-only",
                    children: "Select workspace room"
                }, void 0, false, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 275,
                    columnNumber: 15
                }, this);
                $[41] = t24;
            } else {
                t24 = $[41];
            }
            let t25;
            if ($[42] === Symbol.for("react.memo_cache_sentinel")) {
                t25 = ({
                    "WorkspaceContent[<select>.onChange]": (e_0)=>setRoomId(e_0.target.value)
                })["WorkspaceContent[<select>.onChange]"];
                $[42] = t25;
            } else {
                t25 = $[42];
            }
            let t26;
            if ($[43] === Symbol.for("react.memo_cache_sentinel")) {
                t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                    value: "club-lounge",
                    children: "General Club Lounge"
                }, void 0, false, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 291,
                    columnNumber: 15
                }, this);
                $[43] = t26;
            } else {
                t26 = $[43];
            }
            let t27;
            if ($[44] !== approvedIdeas) {
                t27 = approvedIdeas.map(_WorkspaceContentApprovedIdeasMap);
                $[44] = approvedIdeas;
                $[45] = t27;
            } else {
                t27 = $[45];
            }
            let t28;
            if ($[46] !== roomId || $[47] !== t27) {
                t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    id: "workspace-room",
                    value: roomId,
                    onChange: t25,
                    className: "field-select",
                    children: [
                        t26,
                        t27
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 306,
                    columnNumber: 15
                }, this);
                $[46] = roomId;
                $[47] = t27;
                $[48] = t28;
            } else {
                t28 = $[48];
            }
            let t29;
            if ($[49] !== roomId) {
                t29 = roomId !== "club-lounge" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: `/ideas/${roomId}`,
                    className: "btn btn-secondary btn-sm",
                    children: "View Idea"
                }, void 0, false, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 315,
                    columnNumber: 43
                }, this);
                $[49] = roomId;
                $[50] = t29;
            } else {
                t29 = $[50];
            }
            let t30;
            if ($[51] !== t28 || $[52] !== t29) {
                t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].roomControl,
                    children: [
                        t24,
                        t28,
                        t29
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 323,
                    columnNumber: 15
                }, this);
                $[51] = t28;
                $[52] = t29;
                $[53] = t30;
            } else {
                t30 = $[53];
            }
            if ($[54] !== t23 || $[55] !== t30) {
                t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].header,
                    children: [
                        t23,
                        t30
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 331,
                    columnNumber: 15
                }, this);
                $[54] = t23;
                $[55] = t30;
                $[56] = t14;
            } else {
                t14 = $[56];
            }
            let t31;
            if ($[57] !== presence.length) {
                t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].presenceLabel,
                    children: [
                        "Active now (",
                        presence.length,
                        ")"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 340,
                    columnNumber: 15
                }, this);
                $[57] = presence.length;
                $[58] = t31;
            } else {
                t31 = $[58];
            }
            let t32;
            if ($[59] !== presence) {
                t32 = presence.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].presenceEmpty,
                    children: "Waiting for peers..."
                }, void 0, false, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 348,
                    columnNumber: 39
                }, this) : presence.map(_WorkspaceContentPresenceMap);
                $[59] = presence;
                $[60] = t32;
            } else {
                t32 = $[60];
            }
            let t33;
            if ($[61] !== t32) {
                t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].presenceList,
                    children: t32
                }, void 0, false, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 356,
                    columnNumber: 15
                }, this);
                $[61] = t32;
                $[62] = t33;
            } else {
                t33 = $[62];
            }
            let t34;
            if ($[63] !== lastSynced) {
                t34 = lastSynced && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].syncMeta,
                    children: [
                        "Last edit by @",
                        lastSynced.by,
                        " · ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatRelativeDate"])(lastSynced.at)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 364,
                    columnNumber: 29
                }, this);
                $[63] = lastSynced;
                $[64] = t34;
            } else {
                t34 = $[64];
            }
            if ($[65] !== t31 || $[66] !== t33 || $[67] !== t34) {
                t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].presenceBar,
                    "aria-label": "Active collaborators",
                    children: [
                        t31,
                        t33,
                        t34
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 371,
                    columnNumber: 15
                }, this);
                $[65] = t31;
                $[66] = t33;
                $[67] = t34;
                $[68] = t15;
            } else {
                t15 = $[68];
            }
            t11 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].grid;
            let t35;
            let t36;
            if ($[69] === Symbol.for("react.memo_cache_sentinel")) {
                t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].panelHeader,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "notes-heading",
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].panelTitle,
                            children: "Shared Scratchpad"
                        }, void 0, false, {
                            fileName: "[project]/src/app/workspace/page.tsx",
                            lineNumber: 383,
                            columnNumber: 51
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].panelHint,
                            children: "Auto-synced live"
                        }, void 0, false, {
                            fileName: "[project]/src/app/workspace/page.tsx",
                            lineNumber: 383,
                            columnNumber: 126
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 383,
                    columnNumber: 15
                }, this);
                t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    htmlFor: "workspace-notes",
                    className: "sr-only",
                    children: "Shared notes"
                }, void 0, false, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 384,
                    columnNumber: 15
                }, this);
                $[69] = t35;
                $[70] = t36;
            } else {
                t35 = $[69];
                t36 = $[70];
            }
            t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].panel,
                "aria-labelledby": "notes-heading",
                children: [
                    t35,
                    t36,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                        id: "workspace-notes",
                        value: notes,
                        onChange: {
                            "WorkspaceContent[<textarea>.onChange]": (e_1)=>handleNotesChange(e_1.target.value)
                        }["WorkspaceContent[<textarea>.onChange]"],
                        placeholder: "Outline architecture, event logistics, roles, or meeting notes...",
                        className: `field-textarea ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].notesArea}`,
                        rows: 12
                    }, void 0, false, {
                        fileName: "[project]/src/app/workspace/page.tsx",
                        lineNumber: 391,
                        columnNumber: 89
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/workspace/page.tsx",
                lineNumber: 391,
                columnNumber: 13
            }, this);
            t6 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].panel;
            t7 = "tasks-heading";
            let t37;
            if ($[71] === Symbol.for("react.memo_cache_sentinel")) {
                t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    id: "tasks-heading",
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].panelTitle,
                    children: "Action Items"
                }, void 0, false, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 398,
                    columnNumber: 15
                }, this);
                $[71] = t37;
            } else {
                t37 = $[71];
            }
            let t38;
            if ($[72] !== tasks) {
                t38 = tasks.filter(_WorkspaceContentTasksFilter);
                $[72] = tasks;
                $[73] = t38;
            } else {
                t38 = $[73];
            }
            if ($[74] !== t38.length || $[75] !== tasks.length) {
                t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].panelHeader,
                    children: [
                        t37,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].panelHint,
                            children: [
                                t38.length,
                                "/",
                                tasks.length,
                                " done"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/workspace/page.tsx",
                            lineNumber: 412,
                            columnNumber: 55
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 412,
                    columnNumber: 14
                }, this);
                $[74] = t38.length;
                $[75] = tasks.length;
                $[76] = t8;
            } else {
                t8 = $[76];
            }
            let t39;
            if ($[77] === Symbol.for("react.memo_cache_sentinel")) {
                t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    htmlFor: "new-task-input",
                    className: "sr-only",
                    children: "New action item"
                }, void 0, false, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 421,
                    columnNumber: 15
                }, this);
                $[77] = t39;
            } else {
                t39 = $[77];
            }
            let t40;
            if ($[78] === Symbol.for("react.memo_cache_sentinel")) {
                t40 = ({
                    "WorkspaceContent[<input>.onChange]": (e_2)=>setNewTaskText(e_2.target.value)
                })["WorkspaceContent[<input>.onChange]"];
                $[78] = t40;
            } else {
                t40 = $[78];
            }
            let t41;
            if ($[79] !== newTaskText) {
                t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    id: "new-task-input",
                    type: "text",
                    value: newTaskText,
                    onChange: t40,
                    placeholder: "Add a shared task...",
                    className: "field-input"
                }, void 0, false, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 437,
                    columnNumber: 15
                }, this);
                $[79] = newTaskText;
                $[80] = t41;
            } else {
                t41 = $[80];
            }
            let t42;
            if ($[81] === Symbol.for("react.memo_cache_sentinel")) {
                t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "submit",
                    className: "btn btn-primary btn-sm",
                    children: "Add"
                }, void 0, false, {
                    fileName: "[project]/src/app/workspace/page.tsx",
                    lineNumber: 445,
                    columnNumber: 15
                }, this);
                $[81] = t42;
            } else {
                t42 = $[81];
            }
            t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: handleAddTask,
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].taskForm,
                children: [
                    t39,
                    t41,
                    t42
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/workspace/page.tsx",
                lineNumber: 450,
                columnNumber: 12
            }, this);
            t10 = tasks.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].emptyTasks,
                children: "No action items yet. Add one above to coordinate with collaborators."
            }, void 0, false, {
                fileName: "[project]/src/app/workspace/page.tsx",
                lineNumber: 451,
                columnNumber: 34
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].taskList,
                "aria-live": "polite",
                children: tasks.map({
                    "WorkspaceContent[tasks.map()]": (task)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].taskItem,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].taskLabel,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "checkbox",
                                            checked: task.done,
                                            onChange: {
                                                "WorkspaceContent[tasks.map() > <input>.onChange]": ()=>handleToggleTask(task.id)
                                            }["WorkspaceContent[tasks.map() > <input>.onChange]"],
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].checkbox
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/workspace/page.tsx",
                                            lineNumber: 452,
                                            columnNumber: 134
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].taskText} ${task.done ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].taskTextDone : ""}`,
                                            children: task.text
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/workspace/page.tsx",
                                            lineNumber: 454,
                                            columnNumber: 100
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/workspace/page.tsx",
                                    lineNumber: 452,
                                    columnNumber: 98
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].taskMeta,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].taskAuthor,
                                            children: [
                                                "@",
                                                task.author
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/workspace/page.tsx",
                                            lineNumber: 454,
                                            columnNumber: 238
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: {
                                                "WorkspaceContent[tasks.map() > <button>.onClick]": ()=>handleRemoveTask(task.id)
                                            }["WorkspaceContent[tasks.map() > <button>.onClick]"],
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].removeTaskBtn,
                                            "aria-label": `Remove task ${task.text}`,
                                            children: "×"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/workspace/page.tsx",
                                            lineNumber: 454,
                                            columnNumber: 295
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/workspace/page.tsx",
                                    lineNumber: 454,
                                    columnNumber: 205
                                }, this)
                            ]
                        }, task.id, true, {
                            fileName: "[project]/src/app/workspace/page.tsx",
                            lineNumber: 452,
                            columnNumber: 52
                        }, this)
                }["WorkspaceContent[tasks.map()]"])
            }, void 0, false, {
                fileName: "[project]/src/app/workspace/page.tsx",
                lineNumber: 451,
                columnNumber: 142
            }, this);
        }
        $[11] = activeUsername;
        $[12] = approvedIdeas;
        $[13] = connected;
        $[14] = isHydrated;
        $[15] = lastSynced;
        $[16] = newTaskText;
        $[17] = notes;
        $[18] = presence;
        $[19] = roomId;
        $[20] = tasks;
        $[21] = t10;
        $[22] = t11;
        $[23] = t12;
        $[24] = t13;
        $[25] = t14;
        $[26] = t15;
        $[27] = t16;
        $[28] = t6;
        $[29] = t7;
        $[30] = t8;
        $[31] = t9;
    } else {
        t10 = $[21];
        t11 = $[22];
        t12 = $[23];
        t13 = $[24];
        t14 = $[25];
        t15 = $[26];
        t16 = $[27];
        t6 = $[28];
        t7 = $[29];
        t8 = $[30];
        t9 = $[31];
    }
    if (t16 !== Symbol.for("react.early_return_sentinel")) {
        return t16;
    }
    let t17;
    if ($[82] !== t10 || $[83] !== t6 || $[84] !== t7 || $[85] !== t8 || $[86] !== t9) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: t6,
            "aria-labelledby": t7,
            children: [
                t8,
                t9,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/workspace/page.tsx",
            lineNumber: 498,
            columnNumber: 11
        }, this);
        $[82] = t10;
        $[83] = t6;
        $[84] = t7;
        $[85] = t8;
        $[86] = t9;
        $[87] = t17;
    } else {
        t17 = $[87];
    }
    let t18;
    if ($[88] !== t11 || $[89] !== t12 || $[90] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t11,
            children: [
                t12,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/workspace/page.tsx",
            lineNumber: 510,
            columnNumber: 11
        }, this);
        $[88] = t11;
        $[89] = t12;
        $[90] = t17;
        $[91] = t18;
    } else {
        t18 = $[91];
    }
    let t19;
    if ($[92] !== t13 || $[93] !== t14 || $[94] !== t15 || $[95] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t13,
            children: [
                t14,
                t15,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/workspace/page.tsx",
            lineNumber: 520,
            columnNumber: 11
        }, this);
        $[92] = t13;
        $[93] = t14;
        $[94] = t15;
        $[95] = t18;
        $[96] = t19;
    } else {
        t19 = $[96];
    }
    return t19;
}
_s(WorkspaceContent, "rxTEZENI5j01VzmtMmvQUiASpdY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"]
    ];
});
_c = WorkspaceContent;
function _WorkspaceContentTasksFilter(t_1) {
    return t_1.done;
}
function _WorkspaceContentPresenceMap(user) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].presenceChip,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$workspace$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].presenceDot,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/app/workspace/page.tsx",
                lineNumber: 535,
                columnNumber: 68
            }, this),
            "@",
            user.username
        ]
    }, user.socketId, true, {
        fileName: "[project]/src/app/workspace/page.tsx",
        lineNumber: 535,
        columnNumber: 10
    }, this);
}
function _WorkspaceContentApprovedIdeasMap(idea) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
        value: idea.id,
        children: idea.title
    }, idea.id, false, {
        fileName: "[project]/src/app/workspace/page.tsx",
        lineNumber: 538,
        columnNumber: 10
    }, this);
}
function _WorkspaceContentStateIdeasFilter(i) {
    return i.status === "Approved";
}
function WorkspacePage() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "abcefbfc92c264898262604416fda2f1ff9507d79ce593bbf598f6f272641be5") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "abcefbfc92c264898262604416fda2f1ff9507d79ce593bbf598f6f272641be5";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
            fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DashboardSkeleton"], {}, void 0, false, {
                fileName: "[project]/src/app/workspace/page.tsx",
                lineNumber: 553,
                columnNumber: 30
            }, this),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WorkspaceContent, {}, void 0, false, {
                fileName: "[project]/src/app/workspace/page.tsx",
                lineNumber: 553,
                columnNumber: 53
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/workspace/page.tsx",
            lineNumber: 553,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c1 = WorkspacePage;
var _c, _c1;
__turbopack_context__.k.register(_c, "WorkspaceContent");
__turbopack_context__.k.register(_c1, "WorkspacePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Skeleton.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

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
}),"[project]/src/app/workspace/page.module.css [app-client] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "checkbox": "page-module__497wvq__checkbox",
  "emptyTasks": "page-module__497wvq__emptyTasks",
  "grid": "page-module__497wvq__grid",
  "header": "page-module__497wvq__header",
  "notesArea": "page-module__497wvq__notesArea",
  "page": "page-module__497wvq__page",
  "panel": "page-module__497wvq__panel",
  "panelHeader": "page-module__497wvq__panelHeader",
  "panelHint": "page-module__497wvq__panelHint",
  "panelTitle": "page-module__497wvq__panelTitle",
  "presenceBar": "page-module__497wvq__presenceBar",
  "presenceChip": "page-module__497wvq__presenceChip",
  "presenceDot": "page-module__497wvq__presenceDot",
  "presenceEmpty": "page-module__497wvq__presenceEmpty",
  "presenceLabel": "page-module__497wvq__presenceLabel",
  "presenceList": "page-module__497wvq__presenceList",
  "removeTaskBtn": "page-module__497wvq__removeTaskBtn",
  "roomControl": "page-module__497wvq__roomControl",
  "statusDot": "page-module__497wvq__statusDot",
  "statusOffline": "page-module__497wvq__statusOffline",
  "statusOnline": "page-module__497wvq__statusOnline",
  "statusPill": "page-module__497wvq__statusPill",
  "subtitle": "page-module__497wvq__subtitle",
  "syncMeta": "page-module__497wvq__syncMeta",
  "taskAuthor": "page-module__497wvq__taskAuthor",
  "taskForm": "page-module__497wvq__taskForm",
  "taskItem": "page-module__497wvq__taskItem",
  "taskLabel": "page-module__497wvq__taskLabel",
  "taskList": "page-module__497wvq__taskList",
  "taskMeta": "page-module__497wvq__taskMeta",
  "taskText": "page-module__497wvq__taskText",
  "taskTextDone": "page-module__497wvq__taskTextDone",
  "title": "page-module__497wvq__title",
  "titleRow": "page-module__497wvq__titleRow",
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

//# sourceMappingURL=src_0ibr8626ugdil._.js.map