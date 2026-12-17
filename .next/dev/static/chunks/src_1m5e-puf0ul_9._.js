(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/src/components/AuthRequired.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/components/ProfileClient.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ProfileClient",
    ()=>ProfileClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthRequired$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/AuthRequired.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Avatar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/IdeaHubContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$profile$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/app/profile/page.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
function ProfileForm(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(63);
    if ($[0] !== "68f83e44b96a918725f669291815e86ffc482f66e5e46e06c9795dd46805b668") {
        for(let $i = 0; $i < 63; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "68f83e44b96a918725f669291815e86ffc482f66e5e46e06c9795dd46805b668";
    }
    const { user } = t0;
    const { updateProfile, uploadAvatar } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"])();
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(user.name);
    const [username, setUsername] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(user.username);
    const [bio, setBio] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(user.bio);
    const [avatarUrl, setAvatarUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(user.avatarUrl);
    const [uploadingAvatar, setUploadingAvatar] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    if ($[1] !== uploadAvatar) {
        t1 = ({
            "ProfileForm[handleFileChange]": async (e)=>{
                const file = e.target.files?.[0];
                if (!file) {
                    return;
                }
                if (file.size > 5242880) {
                    setError("Profile image must be smaller than 5 MB.");
                    return;
                }
                setError("");
                setSaved(false);
                setUploadingAvatar(true);
                const res = await uploadAvatar(file);
                setUploadingAvatar(false);
                if (res.ok && res.avatarUrl) {
                    setAvatarUrl(res.avatarUrl);
                    setSaved(true);
                    return;
                }
                if (res.error?.toLowerCase().includes("not configured")) {
                    if (file.size > 1048576) {
                        setError("Cloudinary is not configured; local fallback max size is 1 MB.");
                        return;
                    }
                    const reader = new FileReader();
                    reader.onload = ()=>{
                        if (typeof reader.result === "string") {
                            setAvatarUrl(reader.result);
                            setError("");
                        }
                    };
                    reader.readAsDataURL(file);
                    return;
                }
                setError(res.error ?? "Could not upload avatar to Cloudinary.");
            }
        })["ProfileForm[handleFileChange]"];
        $[1] = uploadAvatar;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const handleFileChange = t1;
    let t2;
    if ($[3] !== avatarUrl || $[4] !== bio || $[5] !== name || $[6] !== updateProfile || $[7] !== username) {
        t2 = ({
            "ProfileForm[handleSubmit]": async (e_0)=>{
                e_0.preventDefault();
                setError("");
                setSaved(false);
                const res_0 = await updateProfile({
                    name,
                    username,
                    bio,
                    avatarUrl
                });
                if (!res_0.ok) {
                    setError(res_0.error ?? "Could not update profile.");
                    return;
                }
                setSaved(true);
            }
        })["ProfileForm[handleSubmit]"];
        $[3] = avatarUrl;
        $[4] = bio;
        $[5] = name;
        $[6] = updateProfile;
        $[7] = username;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    const handleSubmit = t2;
    const t3 = name || user.name;
    let t4;
    if ($[9] !== avatarUrl || $[10] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
            name: t3,
            src: avatarUrl,
            size: "lg"
        }, void 0, false, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 112,
            columnNumber: 10
        }, this);
        $[9] = avatarUrl;
        $[10] = t3;
        $[11] = t4;
    } else {
        t4 = $[11];
    }
    const t5 = uploadingAvatar ? "Uploading..." : "Upload photo";
    let t6;
    if ($[12] !== handleFileChange || $[13] !== uploadingAvatar) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "file",
            accept: "image/png,image/jpeg,image/webp,image/gif",
            onChange: handleFileChange,
            disabled: uploadingAvatar,
            className: "sr-only"
        }, void 0, false, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 122,
            columnNumber: 10
        }, this);
        $[12] = handleFileChange;
        $[13] = uploadingAvatar;
        $[14] = t6;
    } else {
        t6 = $[14];
    }
    let t7;
    if ($[15] !== t5 || $[16] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "btn btn-secondary btn-sm",
            children: [
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 131,
            columnNumber: 10
        }, this);
        $[15] = t5;
        $[16] = t6;
        $[17] = t7;
    } else {
        t7 = $[17];
    }
    let t8;
    if ($[18] !== avatarUrl) {
        t8 = avatarUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: {
                "ProfileForm[<button>.onClick]": ()=>{
                    setAvatarUrl("");
                    setSaved(false);
                }
            }["ProfileForm[<button>.onClick]"],
            className: "btn btn-ghost btn-sm",
            children: "Remove"
        }, void 0, false, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 140,
            columnNumber: 23
        }, this);
        $[18] = avatarUrl;
        $[19] = t8;
    } else {
        t8 = $[19];
    }
    let t9;
    if ($[20] !== t7 || $[21] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$profile$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].avatarButtons,
            children: [
                t7,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 153,
            columnNumber: 10
        }, this);
        $[20] = t7;
        $[21] = t8;
        $[22] = t9;
    } else {
        t9 = $[22];
    }
    let t10;
    if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "field-hint",
            children: "Uploads to Cloudinary (max 5 MB, auto-cropped) or paste an image URL below."
        }, void 0, false, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 162,
            columnNumber: 11
        }, this);
        $[23] = t10;
    } else {
        t10 = $[23];
    }
    let t11;
    if ($[24] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$profile$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].avatarControls,
            children: [
                t9,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 169,
            columnNumber: 11
        }, this);
        $[24] = t9;
        $[25] = t11;
    } else {
        t11 = $[25];
    }
    let t12;
    if ($[26] !== t11 || $[27] !== t4) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$profile$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].avatarSection,
            children: [
                t4,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 177,
            columnNumber: 11
        }, this);
        $[26] = t11;
        $[27] = t4;
        $[28] = t12;
    } else {
        t12 = $[28];
    }
    let t13;
    if ($[29] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            htmlFor: "profile-avatar-url",
            className: "field-label",
            children: "Profile picture URL"
        }, void 0, false, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 186,
            columnNumber: 11
        }, this);
        $[29] = t13;
    } else {
        t13 = $[29];
    }
    let t14;
    if ($[30] !== avatarUrl) {
        t14 = avatarUrl.startsWith("data:") ? "" : avatarUrl;
        $[30] = avatarUrl;
        $[31] = t14;
    } else {
        t14 = $[31];
    }
    let t15;
    if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = ({
            "ProfileForm[<input>.onChange]": (e_1)=>{
                setAvatarUrl(e_1.target.value);
                setSaved(false);
            }
        })["ProfileForm[<input>.onChange]"];
        $[32] = t15;
    } else {
        t15 = $[32];
    }
    let t16;
    if ($[33] !== t14) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "field-group",
            children: [
                t13,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    id: "profile-avatar-url",
                    type: "url",
                    value: t14,
                    onChange: t15,
                    placeholder: "https://example.com/avatar.jpg",
                    className: "field-input"
                }, void 0, false, {
                    fileName: "[project]/src/components/ProfileClient.tsx",
                    lineNumber: 213,
                    columnNumber: 45
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 213,
            columnNumber: 11
        }, this);
        $[33] = t14;
        $[34] = t16;
    } else {
        t16 = $[34];
    }
    let t17;
    if ($[35] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            htmlFor: "profile-name",
            className: "field-label",
            children: "Full name"
        }, void 0, false, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 221,
            columnNumber: 11
        }, this);
        $[35] = t17;
    } else {
        t17 = $[35];
    }
    let t18;
    if ($[36] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = ({
            "ProfileForm[<input>.onChange]": (e_2)=>{
                setName(e_2.target.value);
                setSaved(false);
            }
        })["ProfileForm[<input>.onChange]"];
        $[36] = t18;
    } else {
        t18 = $[36];
    }
    let t19;
    if ($[37] !== name) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "field-group",
            children: [
                t17,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    id: "profile-name",
                    type: "text",
                    value: name,
                    onChange: t18,
                    className: "field-input",
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/components/ProfileClient.tsx",
                    lineNumber: 240,
                    columnNumber: 45
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 240,
            columnNumber: 11
        }, this);
        $[37] = name;
        $[38] = t19;
    } else {
        t19 = $[38];
    }
    let t20;
    if ($[39] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            htmlFor: "profile-username",
            className: "field-label",
            children: "Username"
        }, void 0, false, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 248,
            columnNumber: 11
        }, this);
        $[39] = t20;
    } else {
        t20 = $[39];
    }
    let t21;
    if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = ({
            "ProfileForm[<input>.onChange]": (e_3)=>{
                setUsername(e_3.target.value);
                setSaved(false);
            }
        })["ProfileForm[<input>.onChange]"];
        $[40] = t21;
    } else {
        t21 = $[40];
    }
    let t22;
    if ($[41] !== username) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "field-group",
            children: [
                t20,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    id: "profile-username",
                    type: "text",
                    value: username,
                    onChange: t21,
                    className: "field-input",
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/components/ProfileClient.tsx",
                    lineNumber: 267,
                    columnNumber: 45
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 267,
            columnNumber: 11
        }, this);
        $[41] = username;
        $[42] = t22;
    } else {
        t22 = $[42];
    }
    let t23;
    if ($[43] !== t19 || $[44] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$profile$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].twoCol,
            children: [
                t19,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 275,
            columnNumber: 11
        }, this);
        $[43] = t19;
        $[44] = t22;
        $[45] = t23;
    } else {
        t23 = $[45];
    }
    let t24;
    if ($[46] === Symbol.for("react.memo_cache_sentinel")) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            htmlFor: "profile-bio",
            className: "field-label",
            children: "Biography"
        }, void 0, false, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 284,
            columnNumber: 11
        }, this);
        $[46] = t24;
    } else {
        t24 = $[46];
    }
    let t25;
    if ($[47] === Symbol.for("react.memo_cache_sentinel")) {
        t25 = ({
            "ProfileForm[<textarea>.onChange]": (e_4)=>{
                setBio(e_4.target.value);
                setSaved(false);
            }
        })["ProfileForm[<textarea>.onChange]"];
        $[47] = t25;
    } else {
        t25 = $[47];
    }
    let t26;
    if ($[48] !== bio) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "field-group",
            children: [
                t24,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                    id: "profile-bio",
                    value: bio,
                    onChange: t25,
                    placeholder: "Tell club members about your interests or what you like to build...",
                    className: "field-textarea",
                    rows: 4
                }, void 0, false, {
                    fileName: "[project]/src/components/ProfileClient.tsx",
                    lineNumber: 303,
                    columnNumber: 45
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 303,
            columnNumber: 11
        }, this);
        $[48] = bio;
        $[49] = t26;
    } else {
        t26 = $[49];
    }
    let t27;
    if ($[50] !== error) {
        t27 = error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "alert-error",
            role: "alert",
            children: error
        }, void 0, false, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 311,
            columnNumber: 20
        }, this);
        $[50] = error;
        $[51] = t27;
    } else {
        t27 = $[51];
    }
    let t28;
    if ($[52] !== saved) {
        t28 = saved && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "alert-success",
            role: "status",
            children: "Profile updated successfully."
        }, void 0, false, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 319,
            columnNumber: 20
        }, this);
        $[52] = saved;
        $[53] = t28;
    } else {
        t28 = $[53];
    }
    let t29;
    if ($[54] === Symbol.for("react.memo_cache_sentinel")) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$profile$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].actions,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "submit",
                className: "btn btn-primary",
                children: "Save changes"
            }, void 0, false, {
                fileName: "[project]/src/components/ProfileClient.tsx",
                lineNumber: 327,
                columnNumber: 43
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 327,
            columnNumber: 11
        }, this);
        $[54] = t29;
    } else {
        t29 = $[54];
    }
    let t30;
    if ($[55] !== handleSubmit || $[56] !== t12 || $[57] !== t16 || $[58] !== t23 || $[59] !== t26 || $[60] !== t27 || $[61] !== t28) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$profile$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].card,
            children: [
                t12,
                t16,
                t23,
                t26,
                t27,
                t28,
                t29
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 334,
            columnNumber: 11
        }, this);
        $[55] = handleSubmit;
        $[56] = t12;
        $[57] = t16;
        $[58] = t23;
        $[59] = t26;
        $[60] = t27;
        $[61] = t28;
        $[62] = t30;
    } else {
        t30 = $[62];
    }
    return t30;
}
_s(ProfileForm, "cObYvOHGFNUVIQF3Hn9qLuRpw6U=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"]
    ];
});
_c = ProfileForm;
function ProfileClient(t0) {
    _s1();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "68f83e44b96a918725f669291815e86ffc482f66e5e46e06c9795dd46805b668") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "68f83e44b96a918725f669291815e86ffc482f66e5e46e06c9795dd46805b668";
    }
    const { initialUser } = t0;
    const { currentUser, isHydrated } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"])();
    const activeUser = currentUser ?? (isHydrated ? null : initialUser);
    if (!isHydrated && !initialUser) {
        let t1;
        if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
            t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DashboardSkeleton"], {}, void 0, false, {
                fileName: "[project]/src/components/ProfileClient.tsx",
                lineNumber: 367,
                columnNumber: 12
            }, this);
            $[1] = t1;
        } else {
            t1 = $[1];
        }
        return t1;
    }
    if (!activeUser) {
        let t1;
        if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
            t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthRequired$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthRequired"], {
                title: "Sign in to manage your profile",
                description: "Your club profile lets members know who proposed an idea."
            }, void 0, false, {
                fileName: "[project]/src/components/ProfileClient.tsx",
                lineNumber: 377,
                columnNumber: 12
            }, this);
            $[2] = t1;
        } else {
            t1 = $[2];
        }
        return t1;
    }
    let t1;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$profile$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].header,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    id: "profile-heading",
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$profile$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].title,
                    children: "Profile Settings"
                }, void 0, false, {
                    fileName: "[project]/src/components/ProfileClient.tsx",
                    lineNumber: 386,
                    columnNumber: 44
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$profile$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].subtitle,
                    children: "Manage your display name, username, biography, and profile picture."
                }, void 0, false, {
                    fileName: "[project]/src/components/ProfileClient.tsx",
                    lineNumber: 386,
                    columnNumber: 115
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 386,
            columnNumber: 10
        }, this);
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    let t2;
    if ($[4] !== activeUser) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$profile$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].page,
            "aria-labelledby": "profile-heading",
            children: [
                t1,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProfileForm, {
                    user: activeUser
                }, activeUser.id, false, {
                    fileName: "[project]/src/components/ProfileClient.tsx",
                    lineNumber: 393,
                    columnNumber: 81
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProfileClient.tsx",
            lineNumber: 393,
            columnNumber: 10
        }, this);
        $[4] = activeUser;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    return t2;
}
_s1(ProfileClient, "F2c5trAZdxs1w8C7UK6wwa8S7kg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$IdeaHubContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIdeaHub"]
    ];
});
_c1 = ProfileClient;
var _c, _c1;
__turbopack_context__.k.register(_c, "ProfileForm");
__turbopack_context__.k.register(_c1, "ProfileClient");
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
})]})(),"[project]/src/app/profile/page.module.css [app-client] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "actions": "page-module__VBdWPW__actions",
  "avatarButtons": "page-module__VBdWPW__avatarButtons",
  "avatarControls": "page-module__VBdWPW__avatarControls",
  "avatarSection": "page-module__VBdWPW__avatarSection",
  "card": "page-module__VBdWPW__card",
  "header": "page-module__VBdWPW__header",
  "loading": "page-module__VBdWPW__loading",
  "page": "page-module__VBdWPW__page",
  "subtitle": "page-module__VBdWPW__subtitle",
  "title": "page-module__VBdWPW__title",
  "twoCol": "page-module__VBdWPW__twoCol",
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

//# sourceMappingURL=src_1m5e-puf0ul_9._.js.map