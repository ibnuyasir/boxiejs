(function () {
    function t(t) {
        return function (t) {
            if (Array.isArray(t)) return a(t)
        }(t) || function (t) {
            if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
        }(t) || i(t) || function () {
            throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }()
    }

    function e(t, e) {
        var r = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
        if (!r) {
            if (Array.isArray(t) || (r = i(t)) || e && t && "number" == typeof t.length) {
                r && (t = r);
                var n = 0,
                    o = function () { };
                return {
                    s: o,
                    n: function () {
                        return n >= t.length ?
                            {
                                done: !0
                            } :
                            {
                                done: !1,
                                value: t[n++]
                            }
                    },
                    e: function (t) {
                        throw t
                    },
                    f: o
                }
            }
            throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }
        var a, c = !0,
            l = !1;
        return {
            s: function () {
                r = r.call(t)
            },
            n: function () {
                var t = r.next();
                return c = t.done, t
            },
            e: function (t) {
                l = !0, a = t
            },
            f: function () {
                try {
                    c || null == r.return || r.return()
                }
                finally {
                    if (l) throw a
                }
            }
        }
    }

    function r() {
        var t, e, o = "function" == typeof Symbol ? Symbol :
            {},
            i = o.iterator || "@@iterator",
            a = o.toStringTag || "@@toStringTag";

        function c(r, o, i, a) {
            var c = o && o.prototype instanceof s ? o : s,
                u = Object.create(c.prototype);
            return n(u, "_invoke", function (r, n, o) {
                var i, a, c, s = 0,
                    u = o || [],
                    f = !1,
                    h = {
                        p: 0,
                        n: 0,
                        v: t,
                        a: y,
                        f: y.bind(t, 4),
                        d: function (e, r) {
                            return i = e, a = 0, c = t, h.n = r, l
                        }
                    };

                function y(r, n) {
                    for (a = r, c = n, e = 0; !f && s && !o && e < u.length; e++) {
                        var o, i = u[e],
                            y = h.p,
                            d = i[2];
                        r > 3 ? (o = d === n) && (c = i[(a = i[4]) ? 5 : (a = 3, 3)], i[4] = i[5] = t) : i[0] <= y && ((o = r < 2 && y < i[1]) ? (a = 0, h.v = n, h.n = i[1]) : y < d && (o = r < 3 || i[0] > n || n > d) && (i[4] = r, i[5] = n, h.n = d, a = 0))
                    }
                    if (o || r > 1) return l;
                    throw f = !0, n
                }
                return function (o, u, d) {
                    if (s > 1) throw TypeError("Generator is already running");
                    for (f && 1 === u && y(u, d), a = u, c = d;
                        (e = a < 2 ? t : c) || !f;) {
                        i || (a ? a < 3 ? (a > 1 && (h.n = -1), y(a, c)) : h.n = c : h.v = c);
                        try {
                            if (s = 2, i) {
                                if (a || (o = "next"), e = i[o]) {
                                    if (!(e = e.call(i, c))) throw TypeError("iterator result is not an object");
                                    if (!e.done) return e;
                                    c = e.value, a < 2 && (a = 0)
                                }
                                else 1 === a && (e = i.return) && e.call(i), a < 2 && (c = TypeError("The iterator does not provide a '" + o + "' method"), a = 1);
                                i = t
                            }
                            else if ((e = (f = h.n < 0) ? c : r.call(n, h)) !== l) break
                        }
                        catch (e) {
                            i = t, a = 1, c = e
                        }
                        finally {
                            s = 1
                        }
                    }
                    return {
                        value: e,
                        done: f
                    }
                }
            }(r, i, a), !0), u
        }
        var l = {};

        function s() { }

        function u() { }

        function f() { }
        e = Object.getPrototypeOf;
        var h = [][i] ? e(e([][i]())) : (n(e = {}, i, function () {
            return this
        }), e),
            y = f.prototype = s.prototype = Object.create(h);

        function d(t) {
            return Object.setPrototypeOf ? Object.setPrototypeOf(t, f) : (t.__proto__ = f, n(t, a, "GeneratorFunction")), t.prototype = Object.create(y), t
        }
        return u.prototype = f, n(y, "constructor", f), n(f, "constructor", u), u.displayName = "GeneratorFunction", n(f, a, "GeneratorFunction"), n(y), n(y, a, "Generator"), n(y, i, function () {
            return this
        }), n(y, "toString", function () {
            return "[object Generator]"
        }), (r = function () {
            return {
                w: c,
                m: d
            }
        })()
    }

    function n(t, e, r, o) {
        var i = Object.defineProperty;
        try {
            i(
                {}, "",
                {})
        }
        catch (t) {
            i = 0
        }
        n = function (t, e, r, o) {
            function a(e, r) {
                n(t, e, function (t) {
                    return this._invoke(e, r, t)
                })
            }
            e ? i ? i(t, e,
                {
                    value: r,
                    enumerable: !o,
                    configurable: !o,
                    writable: !o
                }) : t[e] = r : (a("next", 0), a("throw", 1), a("return", 2))
        }, n(t, e, r, o)
    }

    function o(t, e) {
        return function (t) {
            if (Array.isArray(t)) return t
        }(t) || function (t, e) {
            var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
            if (null != r) {
                var n, o, i, a, c = [],
                    l = !0,
                    s = !1;
                try {
                    if (i = (r = r.call(t)).next, 0 === e) {
                        if (Object(r) !== r) return;
                        l = !1
                    }
                    else
                        for (; !(l = (n = i.call(r)).done) && (c.push(n.value), c.length !== e); l = !0);
                }
                catch (t) {
                    s = !0, o = t
                }
                finally {
                    try {
                        if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                    }
                    finally {
                        if (s) throw o
                    }
                }
                return c
            }
        }(t, e) || i(t, e) || function () {
            throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }()
    }

    function i(t, e) {
        if (t) {
            if ("string" == typeof t) return a(t, e);
            var r = {}.toString.call(t).slice(8, -1);
            return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? a(t, e) : void 0
        }
    }

    function a(t, e) {
        (null == e || e > t.length) && (e = t.length);
        for (var r = 0, n = Array(e); r < e; r++) n[r] = t[r];
        return n
    }

    function c(t, e, r, n, o, i, a) {
        try {
            var c = t[i](a),
                l = c.value
        }
        catch (t) {
            return void r(t)
        }
        c.done ? e(l) : Promise.resolve(l).then(n, o)
    }

    function l(t) {
        return l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (t) {
            return typeof t
        } : function (t) {
            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }, l(t)
    }
    var s, u, f, h, y, d, g = function () {
        return this
    }();
    ! function () {
        "use strict";

        function n(t) {
            var e = u[t];
            if (void 0 !== e) return e.exports;
            var r = u[t] = {
                id: t,
                loaded: !1,
                exports:
                    {}
            };
            return s[t].call(r.exports, r, r.exports, n), r.loaded = !0, r.exports
        }
        f = "undefined" != typeof fetch ? fetch.bind(g) : null, Symbol.for("custom_dom"), s = {
            __init: function (i, a, g) {
                function p(t) {
                    return p = "function" == typeof Symbol && "symbol" == l(Symbol.iterator) ? function (t) {
                        return l(t)
                    } : function (t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : l(t)
                    }, p(t)
                }
                i = n.nmd(i), d = function () {
                    if (!f) throw new Error("Fetch not available for this env");

                    function n(t) {
                        if (!Array.isArray(t)) throw new Error("Invalid Json!");
                        return t
                    }
                    return Array.prototype.AJAX = function (t) {
                        if ("ajax_lib" !== this[0]) throw new Error("Set ['ajax_lib'] for AJAX features");
                        if (!t || "object" !== l(t) || !t.url) throw new Error("[AJAX]: is empty, required { url, method, headers }");
                        var e = t.method || "GET",
                            i = t.headers ||
                                {};
                        window.__ajaxResponses || (window.__ajaxResponses = {}), window.__ajaxEvents || (window.__ajaxEvents = new EventTarget);
                        var a, s = function (t, e) {
                            if (null != t && "string" == typeof e) return e.split(".").reduce(function (t, e) {
                                return null == t ? void 0 : t[e]
                            }, t)
                        },
                            u = function (t, e) {
                                if ("key" === e) return Array.isArray(t) ? Object.keys(t[0] ||
                                    {}).join(", ") : Object.keys(t ||
                                        {}).join(", ");
                                if ("value" === e) return Array.isArray(t) ? t.map(function (t) {
                                    return JSON.stringify(t)
                                }).join("\n") : Object.values(t ||
                                    {}).join(", ");
                                if ("function" == typeof e) try {
                                    return e(t)
                                }
                                    catch (t) {
                                        return console.error("target rule function error:", t), ""
                                    }
                                if ("object" === l(e) && null !== e) {
                                    var r;
                                    if ("function" == typeof e.map) try {
                                        return e.map(t)
                                    }
                                        catch (t) {
                                            return console.error("target.map error:", t), ""
                                        }
                                    var n = e.prop,
                                        o = null !== (r = e.join) && void 0 !== r ? r : "\n";
                                    if (n) {
                                        if (Array.isArray(t)) return t.map(function (t) {
                                            var e = s(t, n);
                                            return null == e ? "" : "object" === l(e) ? JSON.stringify(e) : String(e)
                                        }).filter(Boolean).join(o);
                                        var i = s(t, n);
                                        return null == i ? "" : "object" === l(i) ? JSON.stringify(i) : String(i)
                                    }
                                    return JSON.stringify(t)
                                }
                                if ("string" == typeof e) {
                                    if (Array.isArray(t)) return t.map(function (t) {
                                        var r = s(t, e);
                                        return null == r ? "" : "object" === l(r) ? JSON.stringify(r) : String(r)
                                    }).filter(Boolean).join("\n");
                                    var a = s(t, e);
                                    return null == a ? "" : "object" === l(a) ? JSON.stringify(a) : String(a)
                                }
                                return JSON.stringify(t)
                            };
                        return (a = r().m(function a() {
                            var c, s, f, h, y, d, g, p, b, v, m, w, S, j, A, T;
                            return r().w(function (r) {
                                for (; ;) switch (r.p = r.n) {
                                    case 0:
                                        return r.p = 0, r.n = 1, fetch(t.url,
                                            {
                                                method: e,
                                                headers: i
                                            });
                                    case 1:
                                        if ((c = r.v).ok) {
                                            r.n = 2;
                                            break
                                        }
                                        throw s = new Error("HTTP error " + c.status), "function" == typeof t.onError && t.onError(s), s;
                                    case 2:
                                        return r.n = 3, c.text();
                                    case 3:
                                        if ("" === (f = r.v)) h = null;
                                        else try {
                                            h = JSON.parse(f)
                                        }
                                        catch (t) {
                                            h = f
                                        }
                                        r.p = 4, y = n(h), r.n = 7;
                                        break;
                                    case 5:
                                        if (r.p = 5, T = r.v, console.warn("validateArrayData failed, falling back to raw response:", T), "function" == typeof t.onError) try {
                                            t.onError(T)
                                        }
                                            catch (t) { }
                                        if (!t.strictValidation) {
                                            r.n = 6;
                                            break
                                        }
                                        throw T;
                                    case 6:
                                        y = h;
                                    case 7:
                                        r.n = 9;
                                        break;
                                    case 8:
                                        y = h;
                                    case 9:
                                        if (d = t.key || t.url, window.__ajaxResponses[d] = y, window.__ajaxEvents.dispatchEvent(new CustomEvent(d,
                                            {
                                                detail: y
                                            })), "function" == typeof t.onSuccess) try {
                                                t.onSuccess(y)
                                            }
                                            catch (t) {
                                                console.error("onSuccess error:", t)
                                            }
                                        if (!t.target) {
                                            r.n = 14;
                                            break
                                        }
                                        if ("string" != typeof t.target) {
                                            r.n = 10;
                                            break
                                        } (g = document.querySelector(t.target)) && ("html" === t.render ? g.innerHTML = "string" == typeof y ? y : JSON.stringify(y, null, 2) : g.textContent = "string" == typeof y ? y : JSON.stringify(y, null, 2)), r.n = 14;
                                        break;
                                    case 10:
                                        if ("object" !== l(t.target)) {
                                            r.n = 14;
                                            break
                                        }
                                        p = 0, b = Object.entries(t.target);
                                    case 11:
                                        if (!(p < b.length)) {
                                            r.n = 14;
                                            break
                                        }
                                        if (v = o(b[p], 2), m = v[0], w = v[1], S = document.querySelector(m)) {
                                            r.n = 12;
                                            break
                                        }
                                        return r.a(3, 13);
                                    case 12:
                                        j = "object" === l(w) && null !== w && !!w.html, A = u(y, w), j ? S.innerHTML = A : S.textContent = A;
                                    case 13:
                                        p++, r.n = 11;
                                        break;
                                    case 14:
                                        return r.a(2, y);
                                    case 15:
                                        throw r.p = 15, r.v;
                                    case 16:
                                        return r.a(2)
                                }
                            }, a, null, [
                                [4, 5],
                                [0, 15]
                            ])
                        }), function () {
                            var t = this,
                                e = arguments;
                            return new Promise(function (r, n) {
                                var o = a.apply(t, e);

                                function i(t) {
                                    c(o, r, n, i, l, "next", t)
                                }

                                function l(t) {
                                    c(o, r, n, i, l, "throw", t)
                                }
                                i(void 0)
                            })
                        })()
                    },
                        function () {
                            var r = Symbol("customDOM"),
                                n = Symbol("enhanced"),
                                i = Symbol("recursion"),
                                a = 0;

                            function c(t, e) {
                                return Array.isArray(t) ? t.slice(0, Math.min(e, t.length)) : []
                            }

                            function s() {
                                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10,
                                    e = 0;
                                return {
                                    enter: function () {
                                        return e >= t || a >= 50 ? (console.warn("Recursion limit exceeded. Local: ".concat(e, "/").concat(t, ", Global: ").concat(a, "/").concat(50)), !1) : (e++, a++, !0)
                                    },
                                    exit: function () {
                                        e > 0 && e--, a > 0 && a--
                                    },
                                    getDepth: function () {
                                        return e
                                    }
                                }
                            }

                            function u() {
                                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e3,
                                    e = 0;
                                return {
                                    canContinue: function () {
                                        return !(++e > t && (console.warn("Loop iteration limit exceeded: ".concat(e, "/").concat(t)), 1))
                                    },
                                    reset: function () {
                                        e = 0
                                    },
                                    getIterations: function () {
                                        return e
                                    }
                                }
                            }

                            function f() {
                                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] :
                                    {},
                                    e = [],
                                    r = s();
                                if (!r.enter()) return console.warn("setTreesElement: Recursion guard triggered"), e;
                                try {
                                    if (Array.isArray(t)) {
                                        t.length > 100 && (console.warn("Array too large, truncating to 100 elements"), t = t.slice(0, 100));
                                        for (var n = u(t.length + 10), o = 0; o < t.length && n.canContinue(); o++) t[o] && "object" === l(t[o]) && h(t[o], e, r)
                                    }
                                    else t && "object" === l(t) && h(t, e, r)
                                }
                                catch (t) {
                                    console.warn("setTreesElement error:", t)
                                }
                                finally {
                                    r.exit()
                                }
                                return e
                            }

                            function h(t, e, r) {
                                if (r.enter()) try {
                                    if (!t || "object" !== l(t)) return;
                                    var n = Object.entries(t);
                                    n.length > 50 && (console.warn("Too many config entries, truncating to 50"), n = n.slice(0, 50));
                                    for (var o = u(n.length + 10), a = 0; a < n.length && o.canContinue(); a++) {
                                        var s = c(n[a], 2),
                                            f = s[0],
                                            h = s[1];
                                        if ("string" != typeof f || !f.trim() || f.length > 100) console.warn("Invalid tag name:", f);
                                        else if (["script", "iframe", "object", "embed"].includes(f.toLowerCase())) console.warn("Potentially dangerous tag blocked:", f);
                                        else try {
                                            var d = document.createElement(f);
                                            d[i] || (d[i] = new Set), h && "object" === l(h) && y(d, h, r), e.push(d)
                                        }
                                        catch (t) {
                                            console.warn("Failed to create element:", f, t)
                                        }
                                    }
                                }
                                    catch (t) {
                                        console.warn("processElementConfig error:", t)
                                    }
                                    finally {
                                    r.exit()
                                }
                            }

                            function y(t, e, r) {
                                if (r.enter()) try {
                                    var n = Object.entries(e);
                                    n.length > 100 && (console.warn("Too many attributes, truncating to 100"), n = n.slice(0, 100));
                                    for (var o = u(n.length + 10), i = 0; i < n.length && o.canContinue(); i++) {
                                        var a = c(n[i], 2),
                                            l = a[0],
                                            s = a[1];
                                        if (!("string" != typeof l || l.length > 200))
                                            if (["onload", "onerror", "onclick", "onmouseover", "onfocus"].some(function (t) {
                                                return l.toLowerCase().includes(t)
                                            })) console.warn("Dangerous attribute blocked:", l);
                                            else try {
                                                l in t && !l.includes("-") ? t[l] = s : t.setAttribute(l, String(s).substring(0, 1e3))
                                            }
                                            catch (t) {
                                                console.warn("Failed to set attribute:", l, t)
                                            }
                                    }
                                }
                                    catch (t) {
                                        console.warn("processElementAttributes error:", t)
                                    }
                                    finally {
                                    r.exit()
                                }
                            }
                            Array.prototype[r] || (Array.prototype[r] = function (r) {
                                if ("set_dom" !== this[0]) throw new Error("Set ['set_dom'] for DOM features");
                                if ("undefined" == typeof document) throw new Error("DOM can be used in browser only");

                                function a(r) {
                                    var f = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : s();
                                    if (!f.enter()) return console.warn("enhanceElement: Recursion limit reached"), r;
                                    try {
                                        return r && r instanceof HTMLElement ? (r[n] || (Object.defineProperty(r, n,
                                            {
                                                value: !0,
                                                writable: !1,
                                                enumerable: !1,
                                                configurable: !1
                                            }), r[i] || (r[i] = new Set), r.d_value = function (t) {
                                                try {
                                                    return void 0 === t ? this.value || this.innerText || this.innerHTML : ("value" in this ? this.value = String(t).substring(0, 1e4) : this.innerHTML = String(t).substring(0, 1e4), this)
                                                }
                                                catch (t) {
                                                    return console.warn("d_value error:", t), this
                                                }
                                            }, r.d_text = function (t) {
                                                try {
                                                    return void 0 === t ? this.innerText : (this.innerText = String(t).substring(0, 1e4), this)
                                                }
                                                catch (t) {
                                                    return console.warn("d_text error:", t), this
                                                }
                                            }, r.d_html = function (t) {
                                                try {
                                                    if (void 0 === t) return this.innerHTML;
                                                    var e = String(t).substring(0, 1e4).replace(/<script[^>]*>.*?<\/script>/gi, "").replace(/javascript:/gi, "");
                                                    return this.innerHTML = e, this
                                                }
                                                catch (t) {
                                                    return console.warn("d_html error:", t), this
                                                }
                                            }, r.d_shadow = function () {
                                                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] :
                                                    {
                                                        mode: "open"
                                                    };
                                                try {
                                                    return this.shadowRoot || "script" === this.tagName.toLowerCase() || this.attachShadow(t), this.shadowRoot
                                                }
                                                catch (t) {
                                                    return console.warn("d_shadow error:", t), null
                                                }
                                            }, r.d_attr = function (t, r) {
                                                try {
                                                    if ("string" == typeof t && void 0 === r) return this.getAttribute(t);
                                                    if ("string" == typeof t && void 0 !== r) {
                                                        if (t.length > 200) return this;
                                                        var n = String(r).substring(0, 1e3);
                                                        return this.setAttribute(t, n), this
                                                    }
                                                    if ("object" === l(t) && null !== t) {
                                                        var i = Object.entries(t);
                                                        i.length > 50 && (console.warn("Too many attributes, limiting to 50"), i = i.slice(0, 50));
                                                        var a, c = u(i.length + 5),
                                                            s = e(i);
                                                        try {
                                                            for (s.s(); !(a = s.n()).done;) {
                                                                var f = o(a.value, 2),
                                                                    h = f[0],
                                                                    y = f[1];
                                                                if (!c.canContinue()) break;
                                                                "string" == typeof h && h.length <= 200 && this.setAttribute(h, String(y).substring(0, 1e3))
                                                            }
                                                        }
                                                        catch (t) {
                                                            s.e(t)
                                                        }
                                                        finally {
                                                            s.f()
                                                        }
                                                        return this
                                                    }
                                                    return this
                                                }
                                                catch (t) {
                                                    return console.warn("d_attr error:", t), this
                                                }
                                            }, r.d_append = function (t) {
                                                try {
                                                    if ("string" == typeof t) {
                                                        var e = t.substring(0, 1e4).replace(/<script[^>]*>.*?<\/script>/gi, "");
                                                        this.insertAdjacentHTML("beforeend", e)
                                                    }
                                                    else if (t instanceof HTMLElement) {
                                                        if (this.contains(t) || t.contains(this)) return console.warn("Circular DOM reference prevented"), this;
                                                        this.appendChild(t)
                                                    }
                                                    else if (Array.isArray(t)) {
                                                        t.length > 100 && (console.warn("Too many elements to append, limiting to 100"), t = t.slice(0, 100));
                                                        for (var r = u(t.length + 5), n = 0; n < t.length && r.canContinue(); n++) {
                                                            var o = t[n];
                                                            o instanceof HTMLElement && (this.contains(o) || o.contains(this) || this.appendChild(o))
                                                        }
                                                    }
                                                    return this
                                                }
                                                catch (t) {
                                                    return console.warn("d_append error:", t), this
                                                }
                                            }, r.d_create = function (r) {
                                                var n, c = this,
                                                    f = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] :
                                                        {},
                                                    h = [],
                                                    y = s(5);
                                                if (!y.enter()) return console.warn("d_create: Recursion limit reached"), this;
                                                try {
                                                    var d = function (t, r) {
                                                        if (!r || "object" !== l(r)) return null;
                                                        var n = c.hasAttribute && c.hasAttribute("data-allow-script");
                                                        if ("script" === t.toLowerCase() && n) {
                                                            var i = document.createElement("script");
                                                            (b = Object.entries(r)).length > 20 && (b = b.slice(0, 20));
                                                            var s, f = u(b.length + 5),
                                                                h = e(b);
                                                            try {
                                                                for (h.s(); !(s = h.n()).done;) {
                                                                    var d = o(s.value, 2),
                                                                        g = d[0],
                                                                        p = d[1];
                                                                    if (!f.canContinue()) break;
                                                                    "innerText" === g ? i.text = String(p).substring(0, 5e3) : "string" == typeof g && g.length <= 100 && i.setAttribute(g, String(p).substring(0, 1e3))
                                                                }
                                                            }
                                                            catch (t) {
                                                                h.e(t)
                                                            }
                                                            finally {
                                                                h.f()
                                                            }
                                                            return c.appendChild(i), a(i, y)
                                                        }
                                                        if ("link" === t.toLowerCase() && "stylesheet" === r.rel) {
                                                            var b, v = document.createElement("link");
                                                            (b = Object.entries(r)).length > 10 && (b = b.slice(0, 10)), f = u(b.length + 5);
                                                            var m, w = e(b);
                                                            try {
                                                                for (w.s(); !(m = w.n()).done;) {
                                                                    var S = o(m.value, 2),
                                                                        j = S[0],
                                                                        A = S[1];
                                                                    if (!f.canContinue()) break;
                                                                    "string" == typeof j && j.length <= 100 && v.setAttribute(j, String(A).substring(0, 1e3))
                                                                }
                                                            }
                                                            catch (t) {
                                                                w.e(t)
                                                            }
                                                            finally {
                                                                w.f()
                                                            }
                                                            return c.appendChild(v), a(v, y)
                                                        }
                                                        return null
                                                    },
                                                        g = JSON.stringify(r).substring(0, 100);
                                                    if (this[i].has(g)) return console.warn("Circular create operation prevented"), this;
                                                    if (this[i].add(g), "string" == typeof r) {
                                                        r.length > 100 && (console.warn("Tag name too long, truncating"), r = r.substring(0, 100));
                                                        var p = document.createElement(r),
                                                            b = Object.entries(f);
                                                        b.length > 50 && (b = b.slice(0, 50));
                                                        var v, m = u(b.length + 10),
                                                            w = e(b);
                                                        try {
                                                            for (w.s(); !(v = w.n()).done;) {
                                                                var S = o(v.value, 2),
                                                                    j = S[0],
                                                                    A = S[1];
                                                                if (!m.canContinue()) break;
                                                                if ("_set" === j && Array.isArray(A)) {
                                                                    A.length > 50 && (A = A.slice(0, 50));
                                                                    var T, O = u(A.length + 5),
                                                                        _ = e(A);
                                                                    try {
                                                                        for (_.s(); !(T = _.n()).done;) {
                                                                            var x = T.value;
                                                                            if (!O.canContinue()) break;
                                                                            x instanceof HTMLElement && !p.contains(x) && p.appendChild(x)
                                                                        }
                                                                    }
                                                                    catch (t) {
                                                                        _.e(t)
                                                                    }
                                                                    finally {
                                                                        _.f()
                                                                    }
                                                                }
                                                                else if ("innerText" === j) p.innerText = String(A).substring(0, 1e4);
                                                                else if ("innerHTML" === j) {
                                                                    var E = String(A).substring(0, 1e4).replace(/<script[^>]*>.*?<\/script>/gi, "");
                                                                    p.innerHTML = E
                                                                }
                                                                else "string" == typeof j && j.length <= 200 && (j in p && !j.includes("-") ? p[j] = A : p.setAttribute(j, String(A).substring(0, 1e3)))
                                                            }
                                                        }
                                                        catch (t) {
                                                            w.e(t)
                                                        }
                                                        finally {
                                                            w.f()
                                                        }
                                                        if (G = d(r, f)) return this[i].delete(g), G;
                                                        c.appendChild(p);
                                                        var C = a(p, y);
                                                        return this[i].delete(g), C
                                                    }
                                                    if ("object" === (null === (n = r) ? "null" : void 0 === n ? "undefined" : Object.prototype.toString.call(n).slice(8, -1).toLowerCase()) && !Array.isArray(r)) {
                                                        var k = Object.entries(r);
                                                        k.length > 20 && (k = k.slice(0, 20)), m = u(k.length + 10);
                                                        var L, M = e(k);
                                                        try {
                                                            for (M.s(); !(L = M.n()).done;) {
                                                                var H = o(L.value, 2),
                                                                    J = H[0],
                                                                    N = H[1];
                                                                if (!m.canContinue()) break;
                                                                if ("object" === l(N) && N && !("string" != typeof J || J.length > 100)) {
                                                                    var R = document.createElement(J),
                                                                        I = !1,
                                                                        P = Object.entries(N);
                                                                    P.length > 50 && (P = P.slice(0, 50));
                                                                    var D, G, F = u(P.length + 10),
                                                                        q = e(P);
                                                                    try {
                                                                        for (q.s(); !(D = q.n()).done;) {
                                                                            var B = o(D.value, 2),
                                                                                X = B[0],
                                                                                U = B[1];
                                                                            if (!F.canContinue()) break;
                                                                            if ("_set" === X && Array.isArray(U)) {
                                                                                U.length > 30 && (U = U.slice(0, 30)), O = u(U.length + 5);
                                                                                var V, $ = e(U);
                                                                                try {
                                                                                    for ($.s(); !(V = $.n()).done;) {
                                                                                        var z = V.value;
                                                                                        if (!O.canContinue()) break;
                                                                                        z instanceof HTMLElement && !R.contains(z) && R.appendChild(z)
                                                                                    }
                                                                                }
                                                                                catch (t) {
                                                                                    $.e(t)
                                                                                }
                                                                                finally {
                                                                                    $.f()
                                                                                }
                                                                            }
                                                                            else "shadow" === X && !0 === U ? I = !0 : "innerText" === X ? R.innerText = String(U).substring(0, 1e4) : "innerHTML" === X ? (E = String(U).substring(0, 1e4).replace(/<script[^>]*>.*?<\/script>/gi, ""), R.innerHTML = E) : "string" == typeof X && X.length <= 200 && (X in R && !X.includes("-") ? R[X] = U : R.setAttribute(X, String(U).substring(0, 1e3)))
                                                                        }
                                                                    }
                                                                    catch (t) {
                                                                        q.e(t)
                                                                    }
                                                                    finally {
                                                                        q.f()
                                                                    }
                                                                    if (I && "script" !== J.toLowerCase()) try {
                                                                        R.attachShadow(
                                                                            {
                                                                                mode: "open"
                                                                            })
                                                                    }
                                                                        catch (t) {
                                                                            console.warn("Shadow DOM creation failed:", t)
                                                                        }
                                                                    if (G = d(J, N)) h.push(G);
                                                                    else {
                                                                        c.appendChild(R);
                                                                        var K = a(R, y);
                                                                        I && R.shadowRoot && (K.d_shadowRoot = R.shadowRoot), h.push(K)
                                                                    }
                                                                }
                                                            }
                                                        }
                                                        catch (t) {
                                                            M.e(t)
                                                        }
                                                        finally {
                                                            M.f()
                                                        }
                                                        return this[i].delete(g), 1 === h.length ? h[0] : h
                                                    }
                                                    if (Array.isArray(r)) {
                                                        r.length > 50 && (console.warn("Too many elements to create, limiting to 50"), r = r.slice(0, 50)), m = u(r.length + 10);
                                                        for (var Q = 0; Q < r.length && m.canContinue(); Q++) {
                                                            var W = r[Q];
                                                            if (W) {
                                                                var Y = c.d_create(W);
                                                                Array.isArray(Y) ? h.push.apply(h, t(Y.slice(0, 20))) : Y && h.push(Y)
                                                            }
                                                        }
                                                        return this[i].delete(g), h
                                                    }
                                                    return this[i].delete(g), this
                                                }
                                                catch (t) {
                                                    return this[i].delete(g), console.warn("d_create error:", t), this
                                                }
                                                finally {
                                                    y.exit()
                                                }
                                            }, r.css = function () {
                                                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] :
                                                    {};
                                                try {
                                                    var e = Object.entries(t);
                                                    e.length > 100 && (e = e.slice(0, 100));
                                                    for (var r = u(e.length + 10), n = 0; n < e.length && r.canContinue(); n++) {
                                                        var o = c(e[n], 2),
                                                            i = o[0],
                                                            a = o[1];
                                                        "string" == typeof i && i.length <= 100 && (this.style[i] = String(a).substring(0, 1e3))
                                                    }
                                                    return this
                                                }
                                                catch (t) {
                                                    return console.warn("css error:", t), this
                                                }
                                            }), r) : null
                                    }
                                    catch (t) {
                                        return console.warn("enhanceElement error:", t), r
                                    }
                                    finally {
                                        f.exit()
                                    }
                                }
                                var h = function (t) {
                                    try {
                                        if ("string" != typeof t || t.length > 1e3) return null;
                                        var e = document.querySelectorAll(t);
                                        if (0 === e.length) return null;
                                        e.length > 1e3 && (console.warn("Too many elements selected, limiting to 1000"), e = Array.from(e).slice(0, 1e3));
                                        var r = s();
                                        if (1 === e.length) return a(e[0], r);
                                        var n = u(e.length + 10);
                                        return Array.from(e).map(function (t, e) {
                                            return n.canContinue() ? a(t, r) : null
                                        }).filter(Boolean)
                                    }
                                    catch (t) {
                                        return console.warn("querySelector error:", t), null
                                    }
                                };
                                if (h.setTree = f, "function" == typeof r) try {
                                    r(h)
                                }
                                    catch (t) {
                                        console.warn("domCallback error:", t)
                                    }
                                return this
                            }, Object.defineProperty(Array.prototype, "DOM",
                                {
                                    get: function () {
                                        return this[r]
                                    },
                                    configurable: !0
                                }))
                        }(),
                        {}
                }, "object" === p(s) && "object" === p(s.exports) ? s.exports = d() : void 0 === (y = "function" == typeof (h = d) ? h.call(u, n, a, s) : h) || (s.exports = y)
            }
        }, u = {}, n.nmd = function (t) {
            return t.paths = [], t.children || (t.children = []), t
        }, n("__init")
    }()
})();