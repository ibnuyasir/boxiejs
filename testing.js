/*!
 * <NAME> Library Javascript v1.0
 * WEBSITE: https://<uri-planning>.org/
 *
 * Copyright Kurtz the Wolfy (developer) founder and other contributors
 * Released under the MIT license
 * https://<uri-planning>.org/MIT/licence
 *
 * Date: 2025-09
 */

 /**
 * globalThis.s_dom = "set_dom";
 * globalThis.a_l = "ajax_lib";
 */

/**==============VAR================= */

var library_modules, moduleCache, moduleLoader, fetchAPI, customDOMSymbol, currentNumber, objectDefinition, iterator, generatorSymbol, toStringSymbol, generatorNext,
    globalContext = (function () {
        return this;
    }
    )();

/**==============VAR================= */

(function () {

    "use strict"
    
    /**
    * development mode
    * 
    * This script may still have bugs, especially in the load balancing and performance areas
    * but if you want to edit it, please do so
    */

    fetchAPI = typeof fetch !== 'undefined' ? fetch.bind(globalContext) : null;
    customDOMSymbol = Symbol.for("custom_dom");

    library_modules = {
        __init: function (target, redeclarations, externalDef) {

            /**
             * helper array destructur
             * P=> {*} arrayTarget 
             * P=> {*} arrayRedeclarations
             */

            (function (arrayTarget, arrayRedeclarations) {
                return function (arrayTarget) {
                    if (Array.isArray(arrayTarget)) return arrayTarget
                }(arrayTarget) || function (arrayTarget, arrayRedeclarations) {
                    var element = null == arrayTarget ? null : "undefined" != typeof Symbol && arrayTarget[Symbol.iterator] || arrayTarget["@@iterator"];
                    if (null != element) {
                        var next, objDef, iter, util, resultArray = [],
                            complete = !0,
                            failed = !1;
                        try {
                            if (iter = (externalDef = element.call(arrayTarget)).next, 0 === moduleCache) {
                                if (Object(element) !== element) return;
                                complete = !1
                            }
                            else
                                for (; !(complete = (currentNumber = iter.call(element)).done) && (resultArray.push(next.value), resultArray.length !== moduleCache); complete = !0);
                        }
                        catch (arrayTarget) {
                            failed = !0, objDef = errorHandler
                        }
                        finally {
                            try {
                                if (!complete && null != element.return && (util = element.return(), Object(util) !== util)) return
                            }
                            finally {
                                if (failed) throw objDef
                            }
                        }
                        return resultArray
                    }
                }(arrayTarget, moduleCache) || function (arrayTarget, moduleCache) {
                    if (arrayTarget) {
                        if ("string" == typeof arrayTarget) return createArray(arrayTarget, moduleCache);
                        var element = {}.toString.call(arrayTarget).slice(8, -1);
                        return "Object" === element && arrayTarget.constructor && (element = arrayTarget.constructor.name), "Map" === element || "Set" === element ? Array.from(arrayTarget) : "Arguments" === element || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(element) ? createArray(arrayTarget, moduleCache) : void 0
                    }
                }(arrayTarget, moduleCache) || function () {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            })

            /**
             * helper: array create
             * P=> {*} arrayTarget 
             * P=> {*} arrayLength  
             */

            function createArray(arrayTarget, arrayLength) {
                (null == arrayLength || arrayLength > arrayTarget.length) && (arrayLength = arrayTarget.length);
                for (var index = 0, newArray = Array(arrayLength); index < arrayLength; index++) newArray[index] = arrayTarget[index];
                return newArray
            }

            /**
             * DOM property definition helper
             * 
             * can helps you add properties to objects in a custom way
             * 
             * It starts by saving the original Object.defineProperty function into a variable called @param {definePropertyFunction}
             * 
             */
            function defineProperty(targetObject, propertyName, propertyValue, isNonEnumerable) {
                var definePropertyFunction = Object.defineProperty;

                /**
                 * it tries to call definePropertyFunction with an empty object and an empty string
                 * if there's an error (some old JavaScript engines might not support Object.defineProperty)
                 * it disables it by setting definePropertyFunction = 0
                 */
                try {
                    definePropertyFunction({}, "", {})
                }
                catch (targetObject) {
                    definePropertyFunction = 0
                }

                /**Redef = defineProperty function itself inside the function. (Yeah, a bit confusing :v) */
                defineProperty = function (targetObject, propertyName, propertyValue, isNonEnumerable) {

                    /**
                     * if no propertyName is passed in, it’ll create special methods
                     * (next, throw, return) that wrap around a _invoke method
                     */
                    function createInvoker(propertyName, propertyValue) {
                        defineProperty(targetObject, propertyName, function (targetObject) {
                            return this._invoke(propertyName, propertyValue, targetObject)
                        })
                    }

                    /**
                     * if a propertyName is provided
                     * 
                     * > Object.defineProperty is available (definePropertyFunction is not 0), it uses it to define the property with some flags (like writable, configurable, etc.).
                     * > not available, it falls back to just setting @param {targetObject[propertyName] = propertyValue}
                     * > propertyName is not provided, it assumes you're trying to set up methods like next, throw, and return (again, seems like for generator-style behavior).
                     */
                    propertyName ? definePropertyFunction ? definePropertyFunction(targetObject, propertyName, {
                        value: propertyValue,
                        enumerable: !isNonEnumerable,
                        configurable: !isNonEnumerable,
                        writable: !isNonEnumerable
                    }) : targetObject[propertyName] = propertyValue : (createInvoker("next", 0), createInvoker("throw", 1), createInvoker("return", 2))
                };
                defineProperty(targetObject, propertyName, propertyValue, isNonEnumerable)
            }


            /**
             * 
             * Type checking helper
             * @param {*} typeTarget 
             * @returns 
             */
            function getType(typeTarget) {

                /**
                 * This is a helper function to check the type of a variable
                 * with a focus on handling symbols correctly
                 */
                return getType = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                    ? function (typeTarget) {
                        return typeof typeTarget;
                    }
                    : function (typeTarget) {
                        return typeTarget && "function" == typeof Symbol
                            && typeTarget.constructor === Symbol
                            && typeTarget !== Symbol.prototype
                            ? "symbol"
                            : typeof typeTarget;
                    },
                    getType(typeTarget);

                /**
                 * if yes ? it uses a simple function that just returns typeof typeTarget
                 * if not ? it uses a fallback to check more manually if the object is a symbol or not
                 * 
                 * The tricky part, it actually redefines itself after the first run, so after the first call, getType becomes that internal function it chose"
                 * So... basically: "On first run, it figures out the best way to detect types (especially "symbol"), then reuses that method for future calls"
                 */
            }



            /**===============INIT==================== */
            iterator = function () {
                if (!fetchAPI) throw new Error("Fetch not available for this env");

                /**
                 * "AJAX_LIB" validation array responses
                 */
                function validateArrayData(data) {
                    if (data === null || data === undefined) {
                        throw new Error("Invalid Json!");
                    }
                    return data;
                }


                /**
                 * ["AJAX_LIB"].AJAX({ ... })
                 * 
                 * Extending Array prototype to add AJAX functionality
                 */

                Array.prototype.AJAX = function (ajaxConfig) {
                    if ("AJAX_LIB" !== this[0]) throw new Error("Set ['AJAX_LIB'] for AJAX features");
                    if (!ajaxConfig || typeof ajaxConfig !== "object" || !ajaxConfig.url) throw new Error("[AJAX]: is empty, required { url, method, headers }");

                    /**
                     * for set defaults for HTTP method and headers, you can change to another like
                     * 
                     * POST | PUT | DELETE
                     */
                    const httpMethod = ajaxConfig.method || "GET";
                    const requestHeaders = ajaxConfig.headers || {};

                    /**
                     * Global storage for AJAX responses and event system
                     * this lets you access responses later and listen for completion events
                     */
                    if (!window.__ajaxResponses) window.__ajaxResponses = {};
                    if (!window.__ajaxEvents) window.__ajaxEvents = new EventTarget();

                    /**
                     * Helper function to safely get nested object properties using dot notation
                     * e.g., getProp(user, 'profile.name') returns user.profile.name
                     */
                    const getProp = (obj, path) => {
                        if (obj == null) return undefined;
                        if (typeof path !== "string") return undefined;
                        return path.split(".").reduce((acc, p) => (acc == null ? undefined : acc[p]), obj);
                    };


                    const resolveValueForRule = (data, rule) => { /**CORE @param {<string>|<function>|<object>}*/
                        /**
                         * rule types: 
                         * 
                         * > string (prop or special)
                         * > function
                         * > object { prop, html?, join?, map? }
                         */

                        if (rule === "key") {
                            return Array.isArray(data) ? Object.keys(data[0] || {}).join(", ") : Object.keys(data || {}).join(", ");
                        }
                        if (rule === "value") {
                            if (Array.isArray(data)) return data.map(v => JSON.stringify(v)).join("\n");
                            return Object.values(data || {}).join(", ");
                        }
                        if (typeof rule === "function") {
                            try { return rule(data); } catch (e) { console.error("target rule function error:", e); return ""; }
                        }

                        if (typeof rule === "object" && rule !== null) {
                            if (typeof rule.map === "function") {

                                /**it support custom mapping, property extraction, joining */
                                try { return rule.map(data); } catch (e) { console.error("target.map error:", e); return ""; }
                            }

                            const prop = rule.prop;
                            const joiner = rule.join ?? "\n";
                            if (prop) {
                                if (Array.isArray(data)) {
                                    return data.map(item => {
                                        const v = getProp(item, prop);
                                        return v == null ? "" : (typeof v === "object" ? JSON.stringify(v) : String(v));
                                    }).filter(Boolean).join(joiner);
                                } else {
                                    const v = getProp(data, prop);
                                    return v == null ? "" : (typeof v === "object" ? JSON.stringify(v) : String(v));
                                }
                            }
                            return JSON.stringify(data); /**Fallback */
                        }

                        
                        if (typeof rule === "string") {/**Proprty rule @param {<string>} - treat as property path */
                            if (Array.isArray(data)) {
                                return data.map(item => {
                                    const v = getProp(item, rule);
                                    return v == null ? "" : (typeof v === "object" ? JSON.stringify(v) : String(v));
                                }).filter(Boolean).join("\n");
                            } else {
                                const v = getProp(data, rule);
                                return v == null ? "" : (typeof v === "object" ? JSON.stringify(v) : String(v));
                            }
                        }
                        return JSON.stringify(data); /**default fallback - just stringify the data */
                    };


                    /**=======Main AJAX-Req=========== */
                    return (async () => {
                        try {
                            const response = await fetch(ajaxConfig.url, {
                                method: httpMethod,
                                headers: requestHeaders
                            });
                            if (!response.ok) {
                                const err = new Error("HTTP error " + response.status);
                                if (typeof ajaxConfig.onError === "function") ajaxConfig.onError(err);
                                throw err;
                            }

                            const text = await response.text();
                            let parsed; /**Parse to @param {<object>} - JSON first, fallback to plain text */
                            if (text === "") parsed = null;
                            else {
                                try { parsed = JSON.parse(text); }
                                catch (e) { parsed = text; }
                            }


                            /**
                             * Optional data validation - if validateArrayData function exists, use it
                             * Falls back to raw parsed data if validation fails
                             */
                            let validData;
                            if (typeof validateArrayData === "function") {
                                try {
                                    validData = validateArrayData(parsed);
                                } catch (e) {
                                    console.warn("validateArrayData failed, falling back to raw response:", e);
                                    if (typeof ajaxConfig.onError === "function") {
                                        try { ajaxConfig.onError(e); } catch (_) { }
                                    }
                                    /**
                                     * we tested but is not recomended, if you want, enable strict mode here if needed
                                     */
                                    validData = parsed;
                                }
                            } else {
                                validData = parsed;
                            }

                
                            /**
                             * Store response any or globally and dispatch event for other code to listen
                             */
                            const key = ajaxConfig.key || ajaxConfig.url;
                            window.__ajaxResponses[key] = validData;
                            window.__ajaxEvents.dispatchEvent(new CustomEvent(key, { detail: validData }));

                            
                            if (typeof ajaxConfig.onSuccess === "function") {
                                try { ajaxConfig.onSuccess(validData); } catch (e) { console.error("onSuccess error:", e); }
                            }

                            /**
                             * Based for DOM target rendering, auto-update DOM elements based on target configuration
                             */
                            if (ajaxConfig.target) {
                                if (typeof ajaxConfig.target === "string") {
                                    const el = document.querySelector(ajaxConfig.target);
                                    if (el) {
                                        if (ajaxConfig.render === "html") {
                                            el.innerHTML = (typeof validData === "string") ? validData : JSON.stringify(validData, null, 2);
                                        } else {
                                            el.textContent = (typeof validData === "string") ? validData : JSON.stringify(validData, null, 2);
                                        }
                                    }
                                }
                                
                                /**
                                 * Complex target @param {<object>} - object mapping selectors to transformation rules
                                 */
                                else if (typeof ajaxConfig.target === "object") {
                                    for (const [selector, rule] of Object.entries(ajaxConfig.target)) {
                                        const el = document.querySelector(selector);
                                        if (!el) continue;

                                        const isHtml = (typeof rule === "object" && rule !== null && !!rule.html); /**if rule specifies HTML rendering */

                                        /**
                                         * and here we go, transform data according to rule and update element
                                         */
                                        const out = resolveValueForRule(validData, rule);
                                        if (isHtml) el.innerHTML = out;
                                        else el.textContent = out;
                                    }
                                }
                            }
                            
                            return validData; /**the processed data for further chaining */
                        } catch (err) {
                            throw err; /**.catch() */
                        }
                    })();
                };

                /**
                 * ["set_dom"].DOM({ ... })
                 * ["set_dom"].DOM(function() { ... })
                 */

                (function () {
                    var customDOMSymbol = Symbol('customDOM');
                    var ENHANCEMENT_SYMBOL = Symbol('enhanced');
                    var RECURSION_SYMBOL = Symbol('recursion');

                    /**
                     * recursion guard
                     */
                    var globalRecursionDepth = 0;
                    var MAX_GLOBAL_DEPTH = 50;
                    var MAX_LOCAL_DEPTH = 10;
                    var MAX_LOOP_ITERATIONS = 1000;

                    function destructureArray(arr, count) {
                        if (!Array.isArray(arr)) return [];
                        return arr.slice(0, Math.min(count, arr.length));
                    }

                    function getType(obj) {
                        if (obj === null) return 'null';
                        if (obj === undefined) return 'undefined';
                        return Object.prototype.toString.call(obj).slice(8, -1).toLowerCase();
                    }
                    function createRecursionGuard(maxDepth = MAX_LOCAL_DEPTH) {
                        let depth = 0;
                        return {
                            enter: function () {
                                if (depth >= maxDepth || globalRecursionDepth >= MAX_GLOBAL_DEPTH) {
                                    console.warn(`Recursion limit exceeded. Local: ${depth}/${maxDepth}, Global: ${globalRecursionDepth}/${MAX_GLOBAL_DEPTH}`);
                                    return false;
                                }
                                depth++;
                                globalRecursionDepth++;
                                return true;
                            },
                            exit: function () {
                                if (depth > 0) depth--;
                                if (globalRecursionDepth > 0) globalRecursionDepth--;
                            },
                            getDepth: function () {
                                return depth;
                            }
                        };
                    }
                    function createLoopGuard(maxIterations = MAX_LOOP_ITERATIONS) {
                        let iterations = 0;
                        return {
                            canContinue: function () {
                                iterations++;
                                if (iterations > maxIterations) {
                                    console.warn(`Loop iteration limit exceeded: ${iterations}/${maxIterations}`);
                                    return false;
                                }
                                return true;
                            },
                            reset: function () {
                                iterations = 0;
                            },
                            getIterations: function () {
                                return iterations;
                            }
                        };
                    }

                    function setTreesElement() {
                        var elementConfig = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        var elementArray = [];
                        var recursionGuard = createRecursionGuard();

                        if (!recursionGuard.enter()) {
                            console.warn('setTreesElement: Recursion guard triggered');
                            return elementArray;
                        }

                        try {
                            if (Array.isArray(elementConfig)) {
                                if (elementConfig.length > 100) {
                                    console.warn('Array too large, truncating to 100 elements');
                                    elementConfig = elementConfig.slice(0, 100);
                                }

                                var loopGuard = createLoopGuard(elementConfig.length + 10);
                                for (let i = 0; i < elementConfig.length; i++) {
                                    if (!loopGuard.canContinue()) break;

                                    if (elementConfig[i] && typeof elementConfig[i] === 'object') {
                                        processElementConfig(elementConfig[i], elementArray, recursionGuard);
                                    }
                                }
                            } else if (elementConfig && typeof elementConfig === 'object') {
                                processElementConfig(elementConfig, elementArray, recursionGuard);
                            }
                        } catch (e) {
                            console.warn('setTreesElement error:', e);
                        } finally {
                            recursionGuard.exit();
                        }

                        return elementArray;
                    }

                    function processElementConfig(elementConfig, elementArray, recursionGuard) {
                        if (!recursionGuard.enter()) {
                            return;
                        }

                        try {
                            if (!elementConfig || typeof elementConfig !== 'object') {
                                return;
                            }

                            var configEntries = Object.entries(elementConfig);
                            if (configEntries.length > 50) {
                                console.warn('Too many config entries, truncating to 50');
                                configEntries = configEntries.slice(0, 50);
                            }

                            var loopGuard = createLoopGuard(configEntries.length + 10);

                            for (var entryIndex = 0; entryIndex < configEntries.length; entryIndex++) {
                                if (!loopGuard.canContinue()) break;

                                var configPair = destructureArray(configEntries[entryIndex], 2);
                                var tagName = configPair[0];
                                var tagAttributes = configPair[1];

                                if (typeof tagName !== 'string' || !tagName.trim() || tagName.length > 100) {
                                    console.warn('Invalid tag name:', tagName);
                                    continue;
                                }

                                
                                var dangerousTags = ['script', 'iframe', 'object', 'embed']; /**filter for dangerous tag */
                                if (dangerousTags.includes(tagName.toLowerCase())) {
                                    console.warn('Potentially dangerous tag blocked:', tagName);
                                    continue;
                                }

                                try {
                                    var domElement = document.createElement(tagName);

                                    if (!domElement[RECURSION_SYMBOL]) {
                                        domElement[RECURSION_SYMBOL] = new Set(); /**point for element tracking*/
                                    }
                                    if (tagAttributes && typeof tagAttributes === 'object') {
                                        processElementAttributes(domElement, tagAttributes, recursionGuard);
                                    }

                                    elementArray.push(domElement);
                                } catch (e) {
                                    console.warn('Failed to create element:', tagName, e);
                                }
                            }
                        } catch (e) {
                            console.warn('processElementConfig error:', e);
                        } finally {
                            recursionGuard.exit();
                        }
                    }

                    function processElementAttributes(domElement, tagAttributes, recursionGuard) {
                        if (!recursionGuard.enter()) {
                            return;
                        }

                        try {
                            var attributeEntries = Object.entries(tagAttributes);
                            if (attributeEntries.length > 100) {
                                console.warn('Too many attributes, truncating to 100');
                                attributeEntries = attributeEntries.slice(0, 100);
                            }

                            var loopGuard = createLoopGuard(attributeEntries.length + 10);

                            for (var attributeIndex = 0; attributeIndex < attributeEntries.length; attributeIndex++) {
                                if (!loopGuard.canContinue()) break;

                                var attributePair = destructureArray(attributeEntries[attributeIndex], 2);
                                var attributeName = attributePair[0];
                                var attributeValue = attributePair[1];

                                if (typeof attributeName !== 'string' || attributeName.length > 200) {
                                    continue;
                                }
                                var dangerousAttrs = ['onload', 'onerror', 'onclick', 'onmouseover', 'onfocus'];
                                if (dangerousAttrs.some(attr => attributeName.toLowerCase().includes(attr))) {
                                    console.warn('Dangerous attribute blocked:', attributeName);
                                    continue;
                                }

                                try {
                                    if (attributeName in domElement && !attributeName.includes("-")) {
                                        domElement[attributeName] = attributeValue;
                                    } else {
                                        domElement.setAttribute(attributeName, String(attributeValue).substring(0, 1000));
                                    }
                                } catch (e) {
                                    console.warn('Failed to set attribute:', attributeName, e);
                                }
                            }
                        } catch (e) {
                            console.warn('processElementAttributes error:', e);
                        } finally {
                            recursionGuard.exit();
                        }
                    }

                    /**
                     * up Guard DOM prototype extension
                     */
                    if (!Array.prototype[customDOMSymbol]) {
                        Array.prototype[customDOMSymbol] = function (domCallback) {
                            if (this[0] !== "set_dom") {
                                throw new Error("Set ['set_dom'] for DOM features");
                            }
                            if (typeof document === "undefined") {
                                throw new Error("DOM can be used in browser only");
                            }

                            function enhanceElement(domElement, recursionGuard = createRecursionGuard()) {
                                
                                /**Guard for recursion */
                                if (!recursionGuard.enter()) {
                                    console.warn('enhanceElement: Recursion limit reached');
                                    return domElement;
                                }

                                try {
                                    /**
                                     * any validation ??
                                     * 
                                     * > input validation
                                     * > init tracking set
                                     * > check if it's been enhanced to prevent circular enhancement
                                     * > mark as enhanced
                                     * > add custom methods with enhanced error handling
                                     */
                                    if (!domElement || !(domElement instanceof HTMLElement)) {
                                        return null;
                                    }
 
                                    if (domElement[ENHANCEMENT_SYMBOL]) {
                                        return domElement;
                                    }

                                    
                                    Object.defineProperty(domElement, ENHANCEMENT_SYMBOL, {
                                        value: true,
                                        writable: false,
                                        enumerable: false,
                                        configurable: false
                                    });

                                    
                                    if (!domElement[RECURSION_SYMBOL]) {
                                        domElement[RECURSION_SYMBOL] = new Set();
                                    }

                                    
                                    domElement.d_value = function (newValue) {
                                        try {
                                            if (newValue === undefined) {
                                                return this.value || this.innerText || this.innerHTML;
                                            }
                                            if ("value" in this) {
                                                this.value = String(newValue).substring(0, 10000);
                                            } else {
                                                this.innerHTML = String(newValue).substring(0, 10000);
                                            }
                                            return this;
                                        } catch (e) {
                                            console.warn('d_value error:', e);
                                            return this;
                                        }
                                    };

                                    domElement.d_text = function (textContent) {
                                        try {
                                            if (textContent === undefined) {
                                                return this.innerText;
                                            }
                                            this.innerText = String(textContent).substring(0, 10000);
                                            return this;
                                        } catch (e) {
                                            console.warn('d_text error:', e);
                                            return this;
                                        }
                                    };

                                    domElement.d_html = function (htmlContent) {
                                        try {
                                            if (htmlContent === undefined) {
                                                return this.innerHTML;
                                            }

                                            var sanitized = String(htmlContent) /**@param {<string>} - basic sanitaze */
                                                .substring(0, 10000)
                                                .replace(/<script[^>]*>.*?<\/script>/gi, '')
                                                .replace(/javascript:/gi, '');
                                            this.innerHTML = sanitized;
                                            return this;
                                        } catch (e) {
                                            console.warn('d_html error:', e);
                                            return this;
                                        }
                                    };

                                    domElement.d_shadow = function (options = { mode: "open" }) {
                                        try {
                                            if (!this.shadowRoot && this.tagName.toLowerCase() !== 'script') {
                                                this.attachShadow(options);
                                            }
                                            return this.shadowRoot;
                                        } catch (e) {
                                            console.warn('d_shadow error:', e);
                                            return null;
                                        }
                                    };

                                    domElement.d_attr = function (name, value) {
                                        try {
                                            if (typeof name === "string" && value === undefined) {
                                                return this.getAttribute(name);
                                            }
                                            if (typeof name === "string" && value !== undefined) {
                                                if (name.length > 200) return this;
                                                var stringValue = String(value).substring(0, 1000);
                                                this.setAttribute(name, stringValue);
                                                return this;
                                            }
                                            if (typeof name === "object" && name !== null) {
                                                var entries = Object.entries(name);
                                                if (entries.length > 50) {
                                                    console.warn('Too many attributes, limiting to 50');
                                                    entries = entries.slice(0, 50);
                                                }

                                                var loopGuard = createLoopGuard(entries.length + 5);
                                                for (let [attrName, attrValue] of entries) {
                                                    if (!loopGuard.canContinue()) break;
                                                    if (typeof attrName === 'string' && attrName.length <= 200) {
                                                        this.setAttribute(attrName, String(attrValue).substring(0, 1000));
                                                    }
                                                }
                                                return this;
                                            }
                                            return this;
                                        } catch (e) {
                                            console.warn('d_attr error:', e);
                                            return this;
                                        }
                                    };

                                    domElement.d_append = function (appendContent) {
                                        try {
                                            var currentElement = this;

                                            if (typeof appendContent === "string") {
                                                var sanitized = appendContent
                                                    .substring(0, 10000)
                                                    .replace(/<script[^>]*>.*?<\/script>/gi, '');
                                                this.insertAdjacentHTML("beforeend", sanitized);
                                            } else if (appendContent instanceof HTMLElement) {
                                                if (this.contains(appendContent) || appendContent.contains(this)) {
                                                    console.warn('Circular DOM reference prevented');
                                                    return this;
                                                }
                                                this.appendChild(appendContent);
                                            } else if (Array.isArray(appendContent)) {
                                                if (appendContent.length > 100) {
                                                    console.warn('Too many elements to append, limiting to 100');
                                                    appendContent = appendContent.slice(0, 100);
                                                }

                                                var loopGuard = createLoopGuard(appendContent.length + 5);
                                                for (let i = 0; i < appendContent.length; i++) {
                                                    if (!loopGuard.canContinue()) break;

                                                    let item = appendContent[i];
                                                    if (item instanceof HTMLElement) {
                                                        if (!this.contains(item) && !item.contains(this)) {
                                                            currentElement.appendChild(item);
                                                        }
                                                    }
                                                }
                                            }
                                            return this;
                                        } catch (e) {
                                            console.warn('d_append error:', e);
                                            return this;
                                        }
                                    };

                                    domElement.d_create = function (createElement) {
                                        var currentElement = this;
                                        var elementAttributes = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                        var createdElements = [];
                                        var localRecursionGuard = createRecursionGuard(5); /**Guard */

                                        if (!localRecursionGuard.enter()) {
                                            console.warn('d_create: Recursion limit reached');
                                            return this;
                                        }

                                        try {

                                            /**
                                             * if this element is in the create process to prevent circularity.
                                             */
                                            var createId = JSON.stringify(createElement).substring(0, 100);
                                            if (this[RECURSION_SYMBOL].has(createId)) {
                                                console.warn('Circular create operation prevented');
                                                return this;
                                            }
                                            this[RECURSION_SYMBOL].add(createId);

                                            function handleSpecialElement(tag, attrs) {
                                                if (!attrs || typeof attrs !== 'object') return null;

                                                var allowScript = currentElement.hasAttribute &&
                                                    currentElement.hasAttribute("data-allow-script");

                                                if (tag.toLowerCase() === "script" && allowScript) {
                                                    var script = document.createElement("script");
                                                    var entries = Object.entries(attrs);
                                                    if (entries.length > 20) entries = entries.slice(0, 20);

                                                    var loopGuard = createLoopGuard(entries.length + 5);
                                                    for (let [name, value] of entries) {
                                                        if (!loopGuard.canContinue()) break;

                                                        if (name === "innerText") {
                                                            script.text = String(value).substring(0, 5000);
                                                        } else if (typeof name === 'string' && name.length <= 100) {
                                                            script.setAttribute(name, String(value).substring(0, 1000));
                                                        }
                                                    }
                                                    currentElement.appendChild(script);
                                                    return enhanceElement(script, localRecursionGuard);
                                                }

                                                if (tag.toLowerCase() === "link" && attrs.rel === "stylesheet") {
                                                    var link = document.createElement("link");
                                                    var entries = Object.entries(attrs);
                                                    if (entries.length > 10) entries = entries.slice(0, 10);

                                                    var loopGuard = createLoopGuard(entries.length + 5);
                                                    for (let [name, value] of entries) {
                                                        if (!loopGuard.canContinue()) break;
                                                        if (typeof name === 'string' && name.length <= 100) {
                                                            link.setAttribute(name, String(value).substring(0, 1000));
                                                        }
                                                    }
                                                    currentElement.appendChild(link);
                                                    return enhanceElement(link, localRecursionGuard);
                                                }
                                                return null;
                                            }

                                            
                                            if (typeof createElement === "string") { /** String case */
                                                if (createElement.length > 100) {
                                                    console.warn('Tag name too long, truncating');
                                                    createElement = createElement.substring(0, 100);
                                                }

                                                var newElement = document.createElement(createElement);
                                                var attrEntries = Object.entries(elementAttributes);
                                                if (attrEntries.length > 50) {
                                                    attrEntries = attrEntries.slice(0, 50);
                                                }

                                                var loopGuard = createLoopGuard(attrEntries.length + 10);
                                                for (let [attrName, attrValue] of attrEntries) {
                                                    if (!loopGuard.canContinue()) break;

                                                    if (attrName === "_set" && Array.isArray(attrValue)) {
                                                        if (attrValue.length > 50) {
                                                            attrValue = attrValue.slice(0, 50);
                                                        }
                                                        var setLoopGuard = createLoopGuard(attrValue.length + 5);
                                                        for (let child of attrValue) {
                                                            if (!setLoopGuard.canContinue()) break;
                                                            if (child instanceof HTMLElement && !newElement.contains(child)) {
                                                                newElement.appendChild(child);
                                                            }
                                                        }
                                                    } else if (attrName === "innerText") {
                                                        newElement.innerText = String(attrValue).substring(0, 10000);
                                                    } else if (attrName === "innerHTML") {
                                                        var sanitized = String(attrValue)
                                                            .substring(0, 10000)
                                                            .replace(/<script[^>]*>.*?<\/script>/gi, '');
                                                        newElement.innerHTML = sanitized;
                                                    } else if (typeof attrName === 'string' && attrName.length <= 200) {
                                                        if (attrName in newElement && !attrName.includes("-")) {
                                                            newElement[attrName] = attrValue;
                                                        } else {
                                                            newElement.setAttribute(attrName, String(attrValue).substring(0, 1000));
                                                        }
                                                    }
                                                }

                                                var special = handleSpecialElement(createElement, elementAttributes);
                                                if (special) {
                                                    this[RECURSION_SYMBOL].delete(createId);
                                                    return special;
                                                }

                                                currentElement.appendChild(newElement);
                                                var enhanced = enhanceElement(newElement, localRecursionGuard);
                                                this[RECURSION_SYMBOL].delete(createId);
                                                return enhanced;
                                            }


                                            if (getType(createElement) === "object" && !Array.isArray(createElement)) { /**Object case */
                                                var objEntries = Object.entries(createElement);
                                                if (objEntries.length > 20) {
                                                    objEntries = objEntries.slice(0, 20);
                                                }

                                                var loopGuard = createLoopGuard(objEntries.length + 10);
                                                for (let [elementTag, elementConfig] of objEntries) {
                                                    if (!loopGuard.canContinue()) break;

                                                    if (typeof elementConfig !== "object" || !elementConfig) continue;
                                                    if (typeof elementTag !== 'string' || elementTag.length > 100) continue;

                                                    var elementInstance = document.createElement(elementTag);
                                                    let useShadow = false;

                                                    var configEntries = Object.entries(elementConfig);
                                                    if (configEntries.length > 50) {
                                                        configEntries = configEntries.slice(0, 50);
                                                    }

                                                    var configLoopGuard = createLoopGuard(configEntries.length + 10);
                                                    for (let [configName, configValue] of configEntries) {
                                                        if (!configLoopGuard.canContinue()) break;

                                                        if (configName === "_set" && Array.isArray(configValue)) {
                                                            if (configValue.length > 30) {
                                                                configValue = configValue.slice(0, 30);
                                                            }
                                                            var setLoopGuard = createLoopGuard(configValue.length + 5);
                                                            for (let child of configValue) {
                                                                if (!setLoopGuard.canContinue()) break;
                                                                if (child instanceof HTMLElement && !elementInstance.contains(child)) {
                                                                    elementInstance.appendChild(child);
                                                                }
                                                            }
                                                        } else if (configName === "shadow" && configValue === true) {
                                                            useShadow = true;
                                                        } else if (configName === "innerText") {
                                                            elementInstance.innerText = String(configValue).substring(0, 10000);
                                                        } else if (configName === "innerHTML") {
                                                            var sanitized = String(configValue)
                                                                .substring(0, 10000)
                                                                .replace(/<script[^>]*>.*?<\/script>/gi, '');
                                                            elementInstance.innerHTML = sanitized;
                                                        } else if (typeof configName === 'string' && configName.length <= 200) {
                                                            if (configName in elementInstance && !configName.includes("-")) {
                                                                elementInstance[configName] = configValue;
                                                            } else {
                                                                elementInstance.setAttribute(configName, String(configValue).substring(0, 1000));
                                                            }
                                                        }
                                                    }

                                                    if (useShadow && elementTag.toLowerCase() !== 'script') {
                                                        try {
                                                            elementInstance.attachShadow({ mode: "open" });
                                                        } catch (e) {
                                                            console.warn('Shadow DOM creation failed:', e);
                                                        }
                                                    }

                                                    var special = handleSpecialElement(elementTag, elementConfig);
                                                    if (special) {
                                                        createdElements.push(special);
                                                    } else {
                                                        currentElement.appendChild(elementInstance);
                                                        let enhanced = enhanceElement(elementInstance, localRecursionGuard);
                                                        if (useShadow && elementInstance.shadowRoot) {
                                                            enhanced.d_shadowRoot = elementInstance.shadowRoot;
                                                        }
                                                        createdElements.push(enhanced);
                                                    }
                                                }
                                                this[RECURSION_SYMBOL].delete(createId);
                                                return createdElements.length === 1 ? createdElements[0] : createdElements;
                                            }

                                            /**
                                             * we have limited the maximum number for element creation, we will create a feature to set the limit
                                             */
                                            if (Array.isArray(createElement)) {
                                                if (createElement.length > 50) {
                                                    console.error('Too many elements to create, limiting to 50');
                                                    createElement = createElement.slice(0, 50);
                                                }

                                                var loopGuard = createLoopGuard(createElement.length + 10);
                                                for (let i = 0; i < createElement.length; i++) {
                                                    if (!loopGuard.canContinue()) break;

                                                    let item = createElement[i];
                                                    if (item) {
                                                        let els = currentElement.d_create(item);
                                                        if (Array.isArray(els)) {
                                                            createdElements.push(...els.slice(0, 20)); /**limited result */
                                                        } else if (els) {
                                                            createdElements.push(els);
                                                        }
                                                    }
                                                }
                                                this[RECURSION_SYMBOL].delete(createId);
                                                return createdElements;
                                            }

                                            this[RECURSION_SYMBOL].delete(createId);
                                            return this;
                                        } catch (e) {
                                            this[RECURSION_SYMBOL].delete(createId);
                                            console.warn('d_create error:', e);
                                            return this;
                                        } finally {
                                            localRecursionGuard.exit();
                                        }
                                    };

                                    domElement.css = function (styleConfig = {}) {
                                        try {
                                            var styleEntries = Object.entries(styleConfig);
                                            if (styleEntries.length > 100) {
                                                styleEntries = styleEntries.slice(0, 100);
                                            }

                                            var loopGuard = createLoopGuard(styleEntries.length + 10);
                                            for (var styleIndex = 0; styleIndex < styleEntries.length; styleIndex++) {
                                                if (!loopGuard.canContinue()) break;

                                                var stylePair = destructureArray(styleEntries[styleIndex], 2);
                                                var styleName = stylePair[0];
                                                var styleValue = stylePair[1];

                                                if (typeof styleName === 'string' && styleName.length <= 100) {
                                                    this.style[styleName] = String(styleValue).substring(0, 1000);
                                                }
                                            }
                                            return this;
                                        } catch (e) {
                                            console.warn('css error:', e);
                                            return this;
                                        }
                                    };

                                    return domElement;
                                } catch (e) {
                                    console.warn('enhanceElement error:', e);
                                    return domElement;
                                } finally {
                                    recursionGuard.exit();
                                }
                            }

                            var querySelector = function (selector) {
                                try {
                                    if (typeof selector !== 'string' || selector.length > 1000) {
                                        return null;
                                    }

                                    var elements = document.querySelectorAll(selector);
                                    if (elements.length === 0) {
                                        return null;
                                    }

                                    if (elements.length > 1000) {
                                        console.warn('Too many elements selected, limiting to 1000');
                                        elements = Array.from(elements).slice(0, 1000);
                                    }

                                    var recursionGuard = createRecursionGuard();

                                    if (elements.length === 1) {
                                        return enhanceElement(elements[0], recursionGuard);
                                    } else {
                                        var loopGuard = createLoopGuard(elements.length + 10);
                                        return Array.from(elements).map(function (domElement, index) {
                                            if (!loopGuard.canContinue()) return null;
                                            return enhanceElement(domElement, recursionGuard);
                                        }).filter(Boolean);
                                    }
                                } catch (e) {
                                    console.warn('querySelector error:', e);
                                    return null;
                                }
                            };

                            querySelector.setTree = setTreesElement;

                            if (typeof domCallback === "function") {
                                try {
                                    domCallback(querySelector);
                                } catch (e) {
                                    console.warn('domCallback error:', e);
                                }
                            }
                            return this;
                        };


                        /**
                         * Define DOM property getter with error handling
                         */
                        Object.defineProperty(Array.prototype, "DOM", {
                            get: function () {
                                return this[customDOMSymbol];
                            },
                            configurable: true
                        });
                    }
                })();

                return {}
            };

            /** the module exports setup */
            "object" === getType(library_modules) && "object" === getType(library_modules.exports) ? library_modules.exports = iterator() : void 0 === (objectDefinition = "function" == typeof (currentNumber = iterator) ? currentNumber.call(moduleCache, moduleLoader, redeclarations, library_modules) : currentNumber) || (library_modules.exports = objectDefinition)

        }
    };

    
    moduleCache = {}; /**Module cache */


    /**
     * Load all module
     * @param {*} moduleNumber 
     * @returns 
     */
    function moduleLoader(moduleNumber) {
        var cachedModule = moduleCache[moduleNumber];
        if (void 0 !== cachedModule) return cachedModule.exports;
        var moduleInstance = moduleCache[moduleNumber] = {
            id: moduleNumber,
            loaded: !1,
            exports: {}
        };
        return library_modules[moduleNumber].call(moduleInstance.exports, moduleInstance, moduleInstance.exports, moduleLoader), moduleInstance.loaded = !0, moduleInstance.exports
    }

    moduleLoader.nmd = function (moduleExports) { /**Module metadata helper */
        moduleExports.paths = [];
        moduleExports.children || (moduleExports.children = []);
        return moduleExports;
    };

    moduleLoader("__init"); /**and finally, initialize the library */
})();
