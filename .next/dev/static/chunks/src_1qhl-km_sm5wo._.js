(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/src/components/IdeaDetailsClient.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "IdeaDetailsClient",
    ()=>IdeaDetailsClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Avatar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StatusBadge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/StatusBadge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/IdeaHubContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/app/ideas/[id]/page.module.css [app-client] (css module)");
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
function IdeaDetailsClient(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(70);
    if ($[0] !== "43a45b382e3636861ab69ccfcb1a637fc1569075e88bab948d506731c62c9bf5") {
        for(let $i = 0; $i < 70; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "43a45b382e3636861ab69ccfcb1a637fc1569075e88bab948d506731c62c9bf5";
    }
    const { ideaId, initialIdea, initialComments } = t0;
    const { state, currentUser, isHydrated, getUserById, getCommentsForIdea, fetchIdeaDetails, toggleVote, addComment, deleteComment } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"])();
    const [commentText, setCommentText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [commentError, setCommentError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [authPrompt, setAuthPrompt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    let t2;
    if ($[1] !== fetchIdeaDetails || $[2] !== ideaId || $[3] !== initialIdea) {
        t1 = ({
            "IdeaDetailsClient[useEffect()]": ()=>{
                if (!initialIdea) {
                    fetchIdeaDetails(ideaId);
                }
            }
        })["IdeaDetailsClient[useEffect()]"];
        t2 = [
            ideaId,
            initialIdea,
            fetchIdeaDetails
        ];
        $[1] = fetchIdeaDetails;
        $[2] = ideaId;
        $[3] = initialIdea;
        $[4] = t1;
        $[5] = t2;
    } else {
        t1 = $[4];
        t2 = $[5];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    let comments;
    let handleCommentSubmit;
    let isAdmin;
    let isPublic;
    let t10;
    let t11;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[6] !== addComment || $[7] !== authPrompt || $[8] !== commentText || $[9] !== currentUser || $[10] !== getCommentsForIdea || $[11] !== getUserById || $[12] !== ideaId || $[13] !== initialComments || $[14] !== initialIdea || $[15] !== isHydrated || $[16] !== state.ideas || $[17] !== toggleVote) {
        t11 = Symbol.for("react.early_return_sentinel");
        bb0: {
            const idea = state.ideas.find({
                "IdeaDetailsClient[state.ideas.find()]": (i)=>i.id === ideaId
            }["IdeaDetailsClient[state.ideas.find()]"]) ?? initialIdea;
            let t12;
            if ($[31] !== getCommentsForIdea || $[32] !== ideaId) {
                t12 = getCommentsForIdea(ideaId);
                $[31] = getCommentsForIdea;
                $[32] = ideaId;
                $[33] = t12;
            } else {
                t12 = $[33];
            }
            const liveComments = t12;
            comments = liveComments.length > 0 ? liveComments : initialComments;
            if (!idea && !isHydrated) {
                let t13;
                if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
                    t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IdeaDetailSkeleton"], {}, void 0, false, {
                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                        lineNumber: 100,
                        columnNumber: 17
                    }, this);
                    $[34] = t13;
                } else {
                    t13 = $[34];
                }
                t11 = t13;
                break bb0;
            }
            if (!idea) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notFound"])();
            }
            const isAuthor = currentUser?.id === idea.authorId;
            isAdmin = currentUser?.role === "admin";
            isPublic = idea.status === "Approved";
            if (!isPublic && !isAuthor && !isAdmin) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notFound"])();
            }
            const author = idea.author ?? getUserById(idea.authorId);
            const hasVoted = currentUser ? idea.voterIds.includes(currentUser.id) : false;
            const handleVote = {
                "IdeaDetailsClient[handleVote]": ()=>{
                    if (!currentUser) {
                        setAuthPrompt(true);
                        return;
                    }
                    toggleVote(idea.id);
                }
            }["IdeaDetailsClient[handleVote]"];
            handleCommentSubmit = ({
                "IdeaDetailsClient[handleCommentSubmit]": async (e)=>{
                    e.preventDefault();
                    setCommentError("");
                    const res = await addComment(idea.id, commentText);
                    if (!res.ok) {
                        setCommentError(res.error ?? "Could not post comment.");
                        return;
                    }
                    setCommentText("");
                }
            })["IdeaDetailsClient[handleCommentSubmit]"];
            t8 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].page;
            let t13;
            let t14;
            if ($[35] === Symbol.for("react.memo_cache_sentinel")) {
                t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/explore",
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].backLink,
                    children: "← Back to Explore"
                }, void 0, false, {
                    fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                    lineNumber: 144,
                    columnNumber: 15
                }, this);
                t14 = {
                    display: "flex",
                    gap: 8,
                    flexWrap: "wrap"
                };
                $[35] = t13;
                $[36] = t14;
            } else {
                t13 = $[35];
                t14 = $[36];
            }
            const t15 = isAuthor && (idea.status === "Pending" || idea.status === "Rejected") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: `/propose?edit=${idea.id}`,
                className: "btn btn-secondary btn-sm",
                children: "Edit Proposal"
            }, void 0, false, {
                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                lineNumber: 156,
                columnNumber: 92
            }, this);
            const t16 = isPublic && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: `/workspace?ideaId=${idea.id}`,
                className: "btn btn-secondary btn-sm",
                children: "Open Workspace"
            }, void 0, false, {
                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                lineNumber: 157,
                columnNumber: 31
            }, this);
            if ($[37] !== t15 || $[38] !== t16) {
                t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": "Breadcrumb",
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].breadcrumb,
                    children: [
                        t13,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: t14,
                            children: [
                                t15,
                                t16
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                            lineNumber: 159,
                            columnNumber: 78
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                    lineNumber: 159,
                    columnNumber: 14
                }, this);
                $[37] = t15;
                $[38] = t16;
                $[39] = t9;
            } else {
                t9 = $[39];
            }
            t10 = !isPublic && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].statusNotice,
                role: "status",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].statusNoticeTop,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StatusBadge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatusBadge"], {
                                status: idea.status
                            }, void 0, false, {
                                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                lineNumber: 166,
                                columnNumber: 119
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "This proposal is not currently visible on the public feed."
                            }, void 0, false, {
                                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                lineNumber: 166,
                                columnNumber: 155
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                        lineNumber: 166,
                        columnNumber: 79
                    }, this),
                    idea.status === "Rejected" && idea.rejectionReason && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].rejectionNote,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "Reviewer note:"
                            }, void 0, false, {
                                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                lineNumber: 166,
                                columnNumber: 323
                            }, this),
                            " ",
                            idea.rejectionReason
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                        lineNumber: 166,
                        columnNumber: 287
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                lineNumber: 166,
                columnNumber: 26
            }, this);
            t5 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].article;
            const t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authorInfo,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                        name: author?.name ?? "Member",
                        src: author?.avatarUrl,
                        size: "md"
                    }, void 0, false, {
                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                        lineNumber: 168,
                        columnNumber: 54
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authorNameRow,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authorName,
                                        children: author?.name ?? "Unknown Member"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                        lineNumber: 168,
                                        columnNumber: 173
                                    }, this),
                                    author?.username && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authorHandle,
                                        children: [
                                            "@",
                                            author.username
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                        lineNumber: 168,
                                        columnNumber: 271
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                lineNumber: 168,
                                columnNumber: 135
                            }, this),
                            author?.bio && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authorBio,
                                children: author.bio
                            }, void 0, false, {
                                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                lineNumber: 168,
                                columnNumber: 357
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                        lineNumber: 168,
                        columnNumber: 130
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                lineNumber: 168,
                columnNumber: 19
            }, this);
            const t18 = isPublic && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: handleVote,
                "aria-pressed": hasVoted,
                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].voteBtn} ${hasVoted ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].voteBtnActive : ""}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        children: "▲"
                    }, void 0, false, {
                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                        lineNumber: 169,
                        columnNumber: 170
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: hasVoted ? "Voted" : "Upvote"
                    }, void 0, false, {
                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                        lineNumber: 169,
                        columnNumber: 203
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].voteCount,
                        children: idea.voterIds.length
                    }, void 0, false, {
                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                        lineNumber: 169,
                        columnNumber: 247
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                lineNumber: 169,
                columnNumber: 31
            }, this);
            let t19;
            if ($[40] !== t17 || $[41] !== t18) {
                t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authorBar,
                    children: [
                        t17,
                        t18
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                    lineNumber: 172,
                    columnNumber: 15
                }, this);
                $[40] = t17;
                $[41] = t18;
                $[42] = t19;
            } else {
                t19 = $[42];
            }
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].articleHeader,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].metaRow,
                        children: [
                            idea.isPinned && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].pinnedTag,
                                children: "Pinned"
                            }, void 0, false, {
                                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                lineNumber: 179,
                                columnNumber: 103
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].categoryTag,
                                children: idea.category
                            }, void 0, false, {
                                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                lineNumber: 179,
                                columnNumber: 152
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                dateTime: idea.publishedAt ?? idea.createdAt,
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].date,
                                children: idea.publishedAt ? `Published ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDate"])(idea.publishedAt)}` : `Submitted ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDate"])(idea.createdAt)}`
                            }, void 0, false, {
                                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                lineNumber: 179,
                                columnNumber: 211
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                        lineNumber: 179,
                        columnNumber: 53
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].title,
                        children: idea.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                        lineNumber: 179,
                        columnNumber: 408
                    }, this),
                    t19
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                lineNumber: 179,
                columnNumber: 12
            }, this);
            if ($[43] !== authPrompt || $[44] !== currentUser) {
                t7 = authPrompt && !currentUser && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authPrompt,
                    role: "status",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Sign in as a club member to vote on this proposal."
                        }, void 0, false, {
                            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                            lineNumber: 181,
                            columnNumber: 95
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].authPromptActions,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/login",
                                    className: "btn btn-primary btn-sm",
                                    children: "Log in"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                    lineNumber: 181,
                                    columnNumber: 200
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/signup",
                                    className: "btn btn-secondary btn-sm",
                                    children: "Sign up"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                    lineNumber: 181,
                                    columnNumber: 268
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                            lineNumber: 181,
                            columnNumber: 158
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                    lineNumber: 181,
                    columnNumber: 44
                }, this);
                $[43] = authPrompt;
                $[44] = currentUser;
                $[45] = t7;
            } else {
                t7 = $[45];
            }
            t3 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].body;
            t4 = idea.description.split(/\n+/).map(_IdeaDetailsClientAnonymous);
        }
        $[6] = addComment;
        $[7] = authPrompt;
        $[8] = commentText;
        $[9] = currentUser;
        $[10] = getCommentsForIdea;
        $[11] = getUserById;
        $[12] = ideaId;
        $[13] = initialComments;
        $[14] = initialIdea;
        $[15] = isHydrated;
        $[16] = state.ideas;
        $[17] = toggleVote;
        $[18] = comments;
        $[19] = handleCommentSubmit;
        $[20] = isAdmin;
        $[21] = isPublic;
        $[22] = t10;
        $[23] = t11;
        $[24] = t3;
        $[25] = t4;
        $[26] = t5;
        $[27] = t6;
        $[28] = t7;
        $[29] = t8;
        $[30] = t9;
    } else {
        comments = $[18];
        handleCommentSubmit = $[19];
        isAdmin = $[20];
        isPublic = $[21];
        t10 = $[22];
        t11 = $[23];
        t3 = $[24];
        t4 = $[25];
        t5 = $[26];
        t6 = $[27];
        t7 = $[28];
        t8 = $[29];
        t9 = $[30];
    }
    if (t11 !== Symbol.for("react.early_return_sentinel")) {
        return t11;
    }
    let t12;
    if ($[46] !== t3 || $[47] !== t4) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t3,
            children: t4
        }, void 0, false, {
            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
            lineNumber: 236,
            columnNumber: 11
        }, this);
        $[46] = t3;
        $[47] = t4;
        $[48] = t12;
    } else {
        t12 = $[48];
    }
    let t13;
    if ($[49] !== t12 || $[50] !== t5 || $[51] !== t6 || $[52] !== t7) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
            className: t5,
            children: [
                t6,
                t7,
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
            lineNumber: 245,
            columnNumber: 11
        }, this);
        $[49] = t12;
        $[50] = t5;
        $[51] = t6;
        $[52] = t7;
        $[53] = t13;
    } else {
        t13 = $[53];
    }
    let t14;
    if ($[54] !== commentError || $[55] !== commentText || $[56] !== comments || $[57] !== currentUser || $[58] !== deleteComment || $[59] !== getUserById || $[60] !== handleCommentSubmit || $[61] !== isAdmin || $[62] !== isPublic) {
        t14 = isPublic && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "discussion",
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].discussion,
            "aria-labelledby": "discussion-heading",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].discussionHeader,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "discussion-heading",
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].discussionTitle,
                            children: "Discussion"
                        }, void 0, false, {
                            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                            lineNumber: 256,
                            columnNumber: 156
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].commentCount,
                            children: [
                                comments.length,
                                " ",
                                comments.length === 1 ? "comment" : "comments"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                            lineNumber: 256,
                            columnNumber: 234
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                    lineNumber: 256,
                    columnNumber: 115
                }, this),
                currentUser ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleCommentSubmit,
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].commentForm,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            htmlFor: "comment-input",
                            className: "sr-only",
                            children: "Add a comment"
                        }, void 0, false, {
                            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                            lineNumber: 256,
                            columnNumber: 434
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                            id: "comment-input",
                            value: commentText,
                            onChange: {
                                "IdeaDetailsClient[<textarea>.onChange]": (e_0)=>setCommentText(e_0.target.value)
                            }["IdeaDetailsClient[<textarea>.onChange]"],
                            placeholder: "Share constructive feedback, questions, or offer to help...",
                            className: "field-textarea",
                            rows: 3
                        }, void 0, false, {
                            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                            lineNumber: 256,
                            columnNumber: 506
                        }, this),
                        commentError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "alert-error",
                            children: commentError
                        }, void 0, false, {
                            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                            lineNumber: 258,
                            columnNumber: 183
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].commentFormActions,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "submit",
                                className: "btn btn-primary btn-sm",
                                children: "Post Comment"
                            }, void 0, false, {
                                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                lineNumber: 258,
                                columnNumber: 272
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                            lineNumber: 258,
                            columnNumber: 229
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                    lineNumber: 256,
                    columnNumber: 366
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].visitorBox,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Sign in to participate in the discussion."
                        }, void 0, false, {
                            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                            lineNumber: 258,
                            columnNumber: 401
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].visitorActions,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/login",
                                    className: "btn btn-primary btn-sm",
                                    children: "Log in"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                    lineNumber: 258,
                                    columnNumber: 488
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/signup",
                                    className: "btn btn-secondary btn-sm",
                                    children: "Create account"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                    lineNumber: 258,
                                    columnNumber: 556
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                            lineNumber: 258,
                            columnNumber: 449
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                    lineNumber: 258,
                    columnNumber: 366
                }, this),
                comments.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].noComments,
                    children: "No comments yet. Start the conversation above."
                }, void 0, false, {
                    fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                    lineNumber: 258,
                    columnNumber: 673
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].commentList,
                    children: comments.map({
                        "IdeaDetailsClient[comments.map()]": (comment)=>{
                            const commentAuthor = comment.author ?? getUserById(comment.authorId);
                            const canDelete = isAdmin || currentUser?.id === comment.authorId;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].commentItem,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].commentMeta,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].commentAuthor,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                                                        name: commentAuthor?.name ?? "Member",
                                                        src: commentAuthor?.avatarUrl,
                                                        size: "sm"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                                        lineNumber: 262,
                                                        columnNumber: 146
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].commentAuthorName,
                                                        children: commentAuthor?.name ?? "Unknown"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                                        lineNumber: 262,
                                                        columnNumber: 236
                                                    }, this),
                                                    commentAuthor?.username && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].commentAuthorHandle,
                                                        children: [
                                                            "@",
                                                            commentAuthor.username
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                                        lineNumber: 262,
                                                        columnNumber: 348
                                                    }, this),
                                                    commentAuthor?.role === "admin" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].ownerBadge,
                                                        children: "Owner"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                                        lineNumber: 262,
                                                        columnNumber: 462
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                                        dateTime: comment.createdAt,
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].commentDate,
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatRelativeDate"])(comment.createdAt)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                                        lineNumber: 262,
                                                        columnNumber: 511
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                                lineNumber: 262,
                                                columnNumber: 108
                                            }, this),
                                            canDelete && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: {
                                                    "IdeaDetailsClient[comments.map() > <button>.onClick]": ()=>void deleteComment(comment.id)
                                                }["IdeaDetailsClient[comments.map() > <button>.onClick]"],
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].removeBtn,
                                                children: "Remove"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                                lineNumber: 262,
                                                columnNumber: 643
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                        lineNumber: 262,
                                        columnNumber: 72
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].commentContent,
                                        children: comment.content
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                        lineNumber: 264,
                                        columnNumber: 127
                                    }, this)
                                ]
                            }, comment.id, true, {
                                fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                                lineNumber: 262,
                                columnNumber: 20
                            }, this);
                        }
                    }["IdeaDetailsClient[comments.map()]"])
                }, void 0, false, {
                    fileName: "[project]/src/components/IdeaDetailsClient.tsx",
                    lineNumber: 258,
                    columnNumber: 759
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
            lineNumber: 256,
            columnNumber: 23
        }, this);
        $[54] = commentError;
        $[55] = commentText;
        $[56] = comments;
        $[57] = currentUser;
        $[58] = deleteComment;
        $[59] = getUserById;
        $[60] = handleCommentSubmit;
        $[61] = isAdmin;
        $[62] = isPublic;
        $[63] = t14;
    } else {
        t14 = $[63];
    }
    let t15;
    if ($[64] !== t10 || $[65] !== t13 || $[66] !== t14 || $[67] !== t8 || $[68] !== t9) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t8,
            children: [
                t9,
                t10,
                t13,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/IdeaDetailsClient.tsx",
            lineNumber: 282,
            columnNumber: 11
        }, this);
        $[64] = t10;
        $[65] = t13;
        $[66] = t14;
        $[67] = t8;
        $[68] = t9;
        $[69] = t15;
    } else {
        t15 = $[69];
    }
    return t15;
}
_s(IdeaDetailsClient, "hr98PC7jJi6VuNjLqqVlQJhtYlc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"]
    ];
});
_c = IdeaDetailsClient;
function _IdeaDetailsClientAnonymous(paragraph, idx) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$ideas$2f5b$id$5d2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].paragraph,
        children: paragraph
    }, idx, false, {
        fileName: "[project]/src/components/IdeaDetailsClient.tsx",
        lineNumber: 295,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "IdeaDetailsClient");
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
}),"[project]/src/components/StatusBadge.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "StatusBadge",
    ()=>StatusBadge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StatusBadge$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/components/StatusBadge.module.css [app-client] (css module)");
;
;
;
function StatusBadge(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "0f0ba34c451c40b626d2437839501dea2792ced16fce6bc857f214991d056908") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "0f0ba34c451c40b626d2437839501dea2792ced16fce6bc857f214991d056908";
    }
    const { status } = t0;
    const variant = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StatusBadge$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"][status.toLowerCase()];
    const t1 = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StatusBadge$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].badge} ${variant}`;
    let t2;
    if ($[1] !== status || $[2] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t1,
            children: status
        }, void 0, false, {
            fileName: "[project]/src/components/StatusBadge.tsx",
            lineNumber: 19,
            columnNumber: 10
        }, this);
        $[1] = status;
        $[2] = t1;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    return t2;
}
_c = StatusBadge;
var _c;
__turbopack_context__.k.register(_c, "StatusBadge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/src/app/ideas/[id]/page.module.css [app-client] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "article": "page-module__cF6ZlW__article",
  "articleHeader": "page-module__cF6ZlW__articleHeader",
  "authPrompt": "page-module__cF6ZlW__authPrompt",
  "authPromptActions": "page-module__cF6ZlW__authPromptActions",
  "authorBar": "page-module__cF6ZlW__authorBar",
  "authorBio": "page-module__cF6ZlW__authorBio",
  "authorHandle": "page-module__cF6ZlW__authorHandle",
  "authorInfo": "page-module__cF6ZlW__authorInfo",
  "authorName": "page-module__cF6ZlW__authorName",
  "authorNameRow": "page-module__cF6ZlW__authorNameRow",
  "backLink": "page-module__cF6ZlW__backLink",
  "body": "page-module__cF6ZlW__body",
  "breadcrumb": "page-module__cF6ZlW__breadcrumb",
  "categoryTag": "page-module__cF6ZlW__categoryTag",
  "commentAuthor": "page-module__cF6ZlW__commentAuthor",
  "commentAuthorHandle": "page-module__cF6ZlW__commentAuthorHandle",
  "commentAuthorName": "page-module__cF6ZlW__commentAuthorName",
  "commentContent": "page-module__cF6ZlW__commentContent",
  "commentCount": "page-module__cF6ZlW__commentCount",
  "commentDate": "page-module__cF6ZlW__commentDate",
  "commentForm": "page-module__cF6ZlW__commentForm",
  "commentFormActions": "page-module__cF6ZlW__commentFormActions",
  "commentItem": "page-module__cF6ZlW__commentItem",
  "commentList": "page-module__cF6ZlW__commentList",
  "commentMeta": "page-module__cF6ZlW__commentMeta",
  "date": "page-module__cF6ZlW__date",
  "discussion": "page-module__cF6ZlW__discussion",
  "discussionHeader": "page-module__cF6ZlW__discussionHeader",
  "discussionTitle": "page-module__cF6ZlW__discussionTitle",
  "loading": "page-module__cF6ZlW__loading",
  "metaRow": "page-module__cF6ZlW__metaRow",
  "noComments": "page-module__cF6ZlW__noComments",
  "ownerBadge": "page-module__cF6ZlW__ownerBadge",
  "page": "page-module__cF6ZlW__page",
  "paragraph": "page-module__cF6ZlW__paragraph",
  "pinnedTag": "page-module__cF6ZlW__pinnedTag",
  "rejectionNote": "page-module__cF6ZlW__rejectionNote",
  "removeBtn": "page-module__cF6ZlW__removeBtn",
  "statusNotice": "page-module__cF6ZlW__statusNotice",
  "statusNoticeTop": "page-module__cF6ZlW__statusNoticeTop",
  "title": "page-module__cF6ZlW__title",
  "visitorActions": "page-module__cF6ZlW__visitorActions",
  "visitorBox": "page-module__cF6ZlW__visitorBox",
  "voteBtn": "page-module__cF6ZlW__voteBtn",
  "voteBtnActive": "page-module__cF6ZlW__voteBtnActive",
  "voteCount": "page-module__cF6ZlW__voteCount",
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
}),"[project]/src/components/StatusBadge.module.css [app-client] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "approved": "StatusBadge-module__3Ns8vG__approved",
  "archived": "StatusBadge-module__3Ns8vG__archived",
  "badge": "StatusBadge-module__3Ns8vG__badge",
  "pending": "StatusBadge-module__3Ns8vG__pending",
  "rejected": "StatusBadge-module__3Ns8vG__rejected",
});
})]);

//# sourceMappingURL=src_1qhl-km_sm5wo._.js.map