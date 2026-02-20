(function () {
	'use strict';

	const DashboardModel = Backbone.Model.extend({
		url: "/api/corn",
		defaults: {
			fullname: sessionStorage.getItem("fullname"),
			totalCorns: 0,
			timeLeft: 0,
		},
		parse: function (response) {
			return {
				totalCorns: response.totalCorns,
				timeLeft: response.timeLeft,
			};
		},
	});

	/** A special constant with type `never` */
	function $constructor(name, initializer, params) {
	    function init(inst, def) {
	        if (!inst._zod) {
	            Object.defineProperty(inst, "_zod", {
	                value: {
	                    def,
	                    constr: _,
	                    traits: new Set(),
	                },
	                enumerable: false,
	            });
	        }
	        if (inst._zod.traits.has(name)) {
	            return;
	        }
	        inst._zod.traits.add(name);
	        initializer(inst, def);
	        // support prototype modifications
	        const proto = _.prototype;
	        const keys = Object.keys(proto);
	        for (let i = 0; i < keys.length; i++) {
	            const k = keys[i];
	            if (!(k in inst)) {
	                inst[k] = proto[k].bind(inst);
	            }
	        }
	    }
	    // doesn't work if Parent has a constructor with arguments
	    const Parent = params?.Parent ?? Object;
	    class Definition extends Parent {
	    }
	    Object.defineProperty(Definition, "name", { value: name });
	    function _(def) {
	        var _a;
	        const inst = params?.Parent ? new Definition() : this;
	        init(inst, def);
	        (_a = inst._zod).deferred ?? (_a.deferred = []);
	        for (const fn of inst._zod.deferred) {
	            fn();
	        }
	        return inst;
	    }
	    Object.defineProperty(_, "init", { value: init });
	    Object.defineProperty(_, Symbol.hasInstance, {
	        value: (inst) => {
	            if (params?.Parent && inst instanceof params.Parent)
	                return true;
	            return inst?._zod?.traits?.has(name);
	        },
	    });
	    Object.defineProperty(_, "name", { value: name });
	    return _;
	}
	class $ZodAsyncError extends Error {
	    constructor() {
	        super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
	    }
	}
	class $ZodEncodeError extends Error {
	    constructor(name) {
	        super(`Encountered unidirectional transform during encode: ${name}`);
	        this.name = "ZodEncodeError";
	    }
	}
	const globalConfig = {};
	function config(newConfig) {
	    return globalConfig;
	}

	// functions
	function getEnumValues(entries) {
	    const numericValues = Object.values(entries).filter((v) => typeof v === "number");
	    const values = Object.entries(entries)
	        .filter(([k, _]) => numericValues.indexOf(+k) === -1)
	        .map(([_, v]) => v);
	    return values;
	}
	function jsonStringifyReplacer(_, value) {
	    if (typeof value === "bigint")
	        return value.toString();
	    return value;
	}
	function cached(getter) {
	    return {
	        get value() {
	            {
	                const value = getter();
	                Object.defineProperty(this, "value", { value });
	                return value;
	            }
	        },
	    };
	}
	function nullish(input) {
	    return input === null || input === undefined;
	}
	function cleanRegex(source) {
	    const start = source.startsWith("^") ? 1 : 0;
	    const end = source.endsWith("$") ? source.length - 1 : source.length;
	    return source.slice(start, end);
	}
	const EVALUATING = Symbol("evaluating");
	function defineLazy(object, key, getter) {
	    let value = undefined;
	    Object.defineProperty(object, key, {
	        get() {
	            if (value === EVALUATING) {
	                // Circular reference detected, return undefined to break the cycle
	                return undefined;
	            }
	            if (value === undefined) {
	                value = EVALUATING;
	                value = getter();
	            }
	            return value;
	        },
	        set(v) {
	            Object.defineProperty(object, key, {
	                value: v,
	                // configurable: true,
	            });
	            // object[key] = v;
	        },
	        configurable: true,
	    });
	}
	function assignProp(target, prop, value) {
	    Object.defineProperty(target, prop, {
	        value,
	        writable: true,
	        enumerable: true,
	        configurable: true,
	    });
	}
	function mergeDefs(...defs) {
	    const mergedDescriptors = {};
	    for (const def of defs) {
	        const descriptors = Object.getOwnPropertyDescriptors(def);
	        Object.assign(mergedDescriptors, descriptors);
	    }
	    return Object.defineProperties({}, mergedDescriptors);
	}
	function esc(str) {
	    return JSON.stringify(str);
	}
	function slugify(input) {
	    return input
	        .toLowerCase()
	        .trim()
	        .replace(/[^\w\s-]/g, "")
	        .replace(/[\s_-]+/g, "-")
	        .replace(/^-+|-+$/g, "");
	}
	const captureStackTrace = ("captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => { });
	function isObject$1(data) {
	    return typeof data === "object" && data !== null && !Array.isArray(data);
	}
	const allowsEval = cached(() => {
	    // @ts-ignore
	    if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
	        return false;
	    }
	    try {
	        const F = Function;
	        new F("");
	        return true;
	    }
	    catch (_) {
	        return false;
	    }
	});
	function isPlainObject(o) {
	    if (isObject$1(o) === false)
	        return false;
	    // modified constructor
	    const ctor = o.constructor;
	    if (ctor === undefined)
	        return true;
	    if (typeof ctor !== "function")
	        return true;
	    // modified prototype
	    const prot = ctor.prototype;
	    if (isObject$1(prot) === false)
	        return false;
	    // ctor doesn't have static `isPrototypeOf`
	    if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
	        return false;
	    }
	    return true;
	}
	function shallowClone(o) {
	    if (isPlainObject(o))
	        return { ...o };
	    if (Array.isArray(o))
	        return [...o];
	    return o;
	}
	const propertyKeyTypes = new Set(["string", "number", "symbol"]);
	function escapeRegex(str) {
	    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	}
	// zod-specific utils
	function clone$1(inst, def, params) {
	    const cl = new inst._zod.constr(def ?? inst._zod.def);
	    if (!def || params?.parent)
	        cl._zod.parent = inst;
	    return cl;
	}
	function normalizeParams(_params) {
	    const params = _params;
	    if (!params)
	        return {};
	    if (typeof params === "string")
	        return { error: () => params };
	    if (params?.message !== undefined) {
	        if (params?.error !== undefined)
	            throw new Error("Cannot specify both `message` and `error` params");
	        params.error = params.message;
	    }
	    delete params.message;
	    if (typeof params.error === "string")
	        return { ...params, error: () => params.error };
	    return params;
	}
	function optionalKeys(shape) {
	    return Object.keys(shape).filter((k) => {
	        return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
	    });
	}
	function pick$1(schema, mask) {
	    const currDef = schema._zod.def;
	    const checks = currDef.checks;
	    const hasChecks = checks && checks.length > 0;
	    if (hasChecks) {
	        throw new Error(".pick() cannot be used on object schemas containing refinements");
	    }
	    const def = mergeDefs(schema._zod.def, {
	        get shape() {
	            const newShape = {};
	            for (const key in mask) {
	                if (!(key in currDef.shape)) {
	                    throw new Error(`Unrecognized key: "${key}"`);
	                }
	                if (!mask[key])
	                    continue;
	                newShape[key] = currDef.shape[key];
	            }
	            assignProp(this, "shape", newShape); // self-caching
	            return newShape;
	        },
	        checks: [],
	    });
	    return clone$1(schema, def);
	}
	function omit$1(schema, mask) {
	    const currDef = schema._zod.def;
	    const checks = currDef.checks;
	    const hasChecks = checks && checks.length > 0;
	    if (hasChecks) {
	        throw new Error(".omit() cannot be used on object schemas containing refinements");
	    }
	    const def = mergeDefs(schema._zod.def, {
	        get shape() {
	            const newShape = { ...schema._zod.def.shape };
	            for (const key in mask) {
	                if (!(key in currDef.shape)) {
	                    throw new Error(`Unrecognized key: "${key}"`);
	                }
	                if (!mask[key])
	                    continue;
	                delete newShape[key];
	            }
	            assignProp(this, "shape", newShape); // self-caching
	            return newShape;
	        },
	        checks: [],
	    });
	    return clone$1(schema, def);
	}
	function extend$1(schema, shape) {
	    if (!isPlainObject(shape)) {
	        throw new Error("Invalid input to extend: expected a plain object");
	    }
	    const checks = schema._zod.def.checks;
	    const hasChecks = checks && checks.length > 0;
	    if (hasChecks) {
	        // Only throw if new shape overlaps with existing shape
	        // Use getOwnPropertyDescriptor to check key existence without accessing values
	        const existingShape = schema._zod.def.shape;
	        for (const key in shape) {
	            if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
	                throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	            }
	        }
	    }
	    const def = mergeDefs(schema._zod.def, {
	        get shape() {
	            const _shape = { ...schema._zod.def.shape, ...shape };
	            assignProp(this, "shape", _shape); // self-caching
	            return _shape;
	        },
	    });
	    return clone$1(schema, def);
	}
	function safeExtend(schema, shape) {
	    if (!isPlainObject(shape)) {
	        throw new Error("Invalid input to safeExtend: expected a plain object");
	    }
	    const def = mergeDefs(schema._zod.def, {
	        get shape() {
	            const _shape = { ...schema._zod.def.shape, ...shape };
	            assignProp(this, "shape", _shape); // self-caching
	            return _shape;
	        },
	    });
	    return clone$1(schema, def);
	}
	function merge(a, b) {
	    const def = mergeDefs(a._zod.def, {
	        get shape() {
	            const _shape = { ...a._zod.def.shape, ...b._zod.def.shape };
	            assignProp(this, "shape", _shape); // self-caching
	            return _shape;
	        },
	        get catchall() {
	            return b._zod.def.catchall;
	        },
	        checks: [], // delete existing checks
	    });
	    return clone$1(a, def);
	}
	function partial$1(Class, schema, mask) {
	    const currDef = schema._zod.def;
	    const checks = currDef.checks;
	    const hasChecks = checks && checks.length > 0;
	    if (hasChecks) {
	        throw new Error(".partial() cannot be used on object schemas containing refinements");
	    }
	    const def = mergeDefs(schema._zod.def, {
	        get shape() {
	            const oldShape = schema._zod.def.shape;
	            const shape = { ...oldShape };
	            if (mask) {
	                for (const key in mask) {
	                    if (!(key in oldShape)) {
	                        throw new Error(`Unrecognized key: "${key}"`);
	                    }
	                    if (!mask[key])
	                        continue;
	                    // if (oldShape[key]!._zod.optin === "optional") continue;
	                    shape[key] = Class
	                        ? new Class({
	                            type: "optional",
	                            innerType: oldShape[key],
	                        })
	                        : oldShape[key];
	                }
	            }
	            else {
	                for (const key in oldShape) {
	                    // if (oldShape[key]!._zod.optin === "optional") continue;
	                    shape[key] = Class
	                        ? new Class({
	                            type: "optional",
	                            innerType: oldShape[key],
	                        })
	                        : oldShape[key];
	                }
	            }
	            assignProp(this, "shape", shape); // self-caching
	            return shape;
	        },
	        checks: [],
	    });
	    return clone$1(schema, def);
	}
	function required(Class, schema, mask) {
	    const def = mergeDefs(schema._zod.def, {
	        get shape() {
	            const oldShape = schema._zod.def.shape;
	            const shape = { ...oldShape };
	            if (mask) {
	                for (const key in mask) {
	                    if (!(key in shape)) {
	                        throw new Error(`Unrecognized key: "${key}"`);
	                    }
	                    if (!mask[key])
	                        continue;
	                    // overwrite with non-optional
	                    shape[key] = new Class({
	                        type: "nonoptional",
	                        innerType: oldShape[key],
	                    });
	                }
	            }
	            else {
	                for (const key in oldShape) {
	                    // overwrite with non-optional
	                    shape[key] = new Class({
	                        type: "nonoptional",
	                        innerType: oldShape[key],
	                    });
	                }
	            }
	            assignProp(this, "shape", shape); // self-caching
	            return shape;
	        },
	    });
	    return clone$1(schema, def);
	}
	// invalid_type | too_big | too_small | invalid_format | not_multiple_of | unrecognized_keys | invalid_union | invalid_key | invalid_element | invalid_value | custom
	function aborted(x, startIndex = 0) {
	    if (x.aborted === true)
	        return true;
	    for (let i = startIndex; i < x.issues.length; i++) {
	        if (x.issues[i]?.continue !== true) {
	            return true;
	        }
	    }
	    return false;
	}
	function prefixIssues(path, issues) {
	    return issues.map((iss) => {
	        var _a;
	        (_a = iss).path ?? (_a.path = []);
	        iss.path.unshift(path);
	        return iss;
	    });
	}
	function unwrapMessage(message) {
	    return typeof message === "string" ? message : message?.message;
	}
	function finalizeIssue(iss, ctx, config) {
	    const full = { ...iss, path: iss.path ?? [] };
	    // for backwards compatibility
	    if (!iss.message) {
	        const message = unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ??
	            unwrapMessage(ctx?.error?.(iss)) ??
	            unwrapMessage(config.customError?.(iss)) ??
	            unwrapMessage(config.localeError?.(iss)) ??
	            "Invalid input";
	        full.message = message;
	    }
	    // delete (full as any).def;
	    delete full.inst;
	    delete full.continue;
	    if (!ctx?.reportInput) {
	        delete full.input;
	    }
	    return full;
	}
	function getLengthableOrigin(input) {
	    if (Array.isArray(input))
	        return "array";
	    if (typeof input === "string")
	        return "string";
	    return "unknown";
	}
	function issue(...args) {
	    const [iss, input, inst] = args;
	    if (typeof iss === "string") {
	        return {
	            message: iss,
	            code: "custom",
	            input,
	            inst,
	        };
	    }
	    return { ...iss };
	}

	const initializer$1 = (inst, def) => {
	    inst.name = "$ZodError";
	    Object.defineProperty(inst, "_zod", {
	        value: inst._zod,
	        enumerable: false,
	    });
	    Object.defineProperty(inst, "issues", {
	        value: def,
	        enumerable: false,
	    });
	    inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
	    Object.defineProperty(inst, "toString", {
	        value: () => inst.message,
	        enumerable: false,
	    });
	};
	const $ZodError = $constructor("$ZodError", initializer$1);
	const $ZodRealError = $constructor("$ZodError", initializer$1, { Parent: Error });
	function flattenError(error, mapper = (issue) => issue.message) {
	    const fieldErrors = {};
	    const formErrors = [];
	    for (const sub of error.issues) {
	        if (sub.path.length > 0) {
	            fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
	            fieldErrors[sub.path[0]].push(mapper(sub));
	        }
	        else {
	            formErrors.push(mapper(sub));
	        }
	    }
	    return { formErrors, fieldErrors };
	}
	function formatError(error, mapper = (issue) => issue.message) {
	    const fieldErrors = { _errors: [] };
	    const processError = (error) => {
	        for (const issue of error.issues) {
	            if (issue.code === "invalid_union" && issue.errors.length) {
	                issue.errors.map((issues) => processError({ issues }));
	            }
	            else if (issue.code === "invalid_key") {
	                processError({ issues: issue.issues });
	            }
	            else if (issue.code === "invalid_element") {
	                processError({ issues: issue.issues });
	            }
	            else if (issue.path.length === 0) {
	                fieldErrors._errors.push(mapper(issue));
	            }
	            else {
	                let curr = fieldErrors;
	                let i = 0;
	                while (i < issue.path.length) {
	                    const el = issue.path[i];
	                    const terminal = i === issue.path.length - 1;
	                    if (!terminal) {
	                        curr[el] = curr[el] || { _errors: [] };
	                    }
	                    else {
	                        curr[el] = curr[el] || { _errors: [] };
	                        curr[el]._errors.push(mapper(issue));
	                    }
	                    curr = curr[el];
	                    i++;
	                }
	            }
	        }
	    };
	    processError(error);
	    return fieldErrors;
	}

	const _parse = (_Err) => (schema, value, _ctx, _params) => {
	    const ctx = _ctx ? Object.assign(_ctx, { async: false }) : { async: false };
	    const result = schema._zod.run({ value, issues: [] }, ctx);
	    if (result instanceof Promise) {
	        throw new $ZodAsyncError();
	    }
	    if (result.issues.length) {
	        const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
	        captureStackTrace(e, _params?.callee);
	        throw e;
	    }
	    return result.value;
	};
	const _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
	    const ctx = _ctx ? Object.assign(_ctx, { async: true }) : { async: true };
	    let result = schema._zod.run({ value, issues: [] }, ctx);
	    if (result instanceof Promise)
	        result = await result;
	    if (result.issues.length) {
	        const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
	        captureStackTrace(e, params?.callee);
	        throw e;
	    }
	    return result.value;
	};
	const _safeParse = (_Err) => (schema, value, _ctx) => {
	    const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
	    const result = schema._zod.run({ value, issues: [] }, ctx);
	    if (result instanceof Promise) {
	        throw new $ZodAsyncError();
	    }
	    return result.issues.length
	        ? {
	            success: false,
	            error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config()))),
	        }
	        : { success: true, data: result.value };
	};
	const safeParse$1 = /* @__PURE__*/ _safeParse($ZodRealError);
	const _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
	    const ctx = _ctx ? Object.assign(_ctx, { async: true }) : { async: true };
	    let result = schema._zod.run({ value, issues: [] }, ctx);
	    if (result instanceof Promise)
	        result = await result;
	    return result.issues.length
	        ? {
	            success: false,
	            error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config()))),
	        }
	        : { success: true, data: result.value };
	};
	const safeParseAsync$1 = /* @__PURE__*/ _safeParseAsync($ZodRealError);
	const _encode = (_Err) => (schema, value, _ctx) => {
	    const ctx = _ctx ? Object.assign(_ctx, { direction: "backward" }) : { direction: "backward" };
	    return _parse(_Err)(schema, value, ctx);
	};
	const _decode = (_Err) => (schema, value, _ctx) => {
	    return _parse(_Err)(schema, value, _ctx);
	};
	const _encodeAsync = (_Err) => async (schema, value, _ctx) => {
	    const ctx = _ctx ? Object.assign(_ctx, { direction: "backward" }) : { direction: "backward" };
	    return _parseAsync(_Err)(schema, value, ctx);
	};
	const _decodeAsync = (_Err) => async (schema, value, _ctx) => {
	    return _parseAsync(_Err)(schema, value, _ctx);
	};
	const _safeEncode = (_Err) => (schema, value, _ctx) => {
	    const ctx = _ctx ? Object.assign(_ctx, { direction: "backward" }) : { direction: "backward" };
	    return _safeParse(_Err)(schema, value, ctx);
	};
	const _safeDecode = (_Err) => (schema, value, _ctx) => {
	    return _safeParse(_Err)(schema, value, _ctx);
	};
	const _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
	    const ctx = _ctx ? Object.assign(_ctx, { direction: "backward" }) : { direction: "backward" };
	    return _safeParseAsync(_Err)(schema, value, ctx);
	};
	const _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
	    return _safeParseAsync(_Err)(schema, value, _ctx);
	};

	const cuid = /^[cC][^\s-]{8,}$/;
	const cuid2 = /^[0-9a-z]+$/;
	const ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
	const xid = /^[0-9a-vA-V]{20}$/;
	const ksuid = /^[A-Za-z0-9]{27}$/;
	const nanoid = /^[a-zA-Z0-9_-]{21}$/;
	/** ISO 8601-1 duration regex. Does not support the 8601-2 extensions like negative durations or fractional/negative components. */
	const duration$1 = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
	/** A regex for any UUID-like identifier: 8-4-4-4-12 hex pattern */
	const guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
	/** Returns a regex for validating an RFC 9562/4122 UUID.
	 *
	 * @param version Optionally specify a version 1-8. If no version is specified, all versions are supported. */
	const uuid = (version) => {
	    if (!version)
	        return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
	    return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
	};
	/** Practical email validation */
	const email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
	// from https://thekevinscott.com/emojis-in-javascript/#writing-a-regular-expression
	const _emoji$1 = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
	function emoji() {
	    return new RegExp(_emoji$1, "u");
	}
	const ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
	const ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
	const cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
	const cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
	// https://stackoverflow.com/questions/7860392/determine-if-string-is-in-base64-using-javascript
	const base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
	const base64url = /^[A-Za-z0-9_-]*$/;
	// https://blog.stevenlevithan.com/archives/validate-phone-number#r4-3 (regex sans spaces)
	// E.164: leading digit must be 1-9; total digits (excluding '+') between 7-15
	const e164 = /^\+[1-9]\d{6,14}$/;
	// const dateSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
	const dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
	const date$1 = /*@__PURE__*/ new RegExp(`^${dateSource}$`);
	function timeSource(args) {
	    const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
	    const regex = typeof args.precision === "number"
	        ? args.precision === -1
	            ? `${hhmm}`
	            : args.precision === 0
	                ? `${hhmm}:[0-5]\\d`
	                : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}`
	        : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
	    return regex;
	}
	function time$1(args) {
	    return new RegExp(`^${timeSource(args)}$`);
	}
	// Adapted from https://stackoverflow.com/a/3143231
	function datetime$1(args) {
	    const time = timeSource({ precision: args.precision });
	    const opts = ["Z"];
	    if (args.local)
	        opts.push("");
	    // if (args.offset) opts.push(`([+-]\\d{2}:\\d{2})`);
	    if (args.offset)
	        opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
	    const timeRegex = `${time}(?:${opts.join("|")})`;
	    return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
	}
	const string$1 = (params) => {
	    const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
	    return new RegExp(`^${regex}$`);
	};
	// regex for string with no uppercase letters
	const lowercase = /^[^A-Z]*$/;
	// regex for string with no lowercase letters
	const uppercase = /^[^a-z]*$/;

	// import { $ZodType } from "./schemas.js";
	const $ZodCheck = /*@__PURE__*/ $constructor("$ZodCheck", (inst, def) => {
	    var _a;
	    inst._zod ?? (inst._zod = {});
	    inst._zod.def = def;
	    (_a = inst._zod).onattach ?? (_a.onattach = []);
	});
	const $ZodCheckMaxLength = /*@__PURE__*/ $constructor("$ZodCheckMaxLength", (inst, def) => {
	    var _a;
	    $ZodCheck.init(inst, def);
	    (_a = inst._zod.def).when ?? (_a.when = (payload) => {
	        const val = payload.value;
	        return !nullish(val) && val.length !== undefined;
	    });
	    inst._zod.onattach.push((inst) => {
	        const curr = (inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY);
	        if (def.maximum < curr)
	            inst._zod.bag.maximum = def.maximum;
	    });
	    inst._zod.check = (payload) => {
	        const input = payload.value;
	        const length = input.length;
	        if (length <= def.maximum)
	            return;
	        const origin = getLengthableOrigin(input);
	        payload.issues.push({
	            origin,
	            code: "too_big",
	            maximum: def.maximum,
	            inclusive: true,
	            input,
	            inst,
	            continue: !def.abort,
	        });
	    };
	});
	const $ZodCheckMinLength = /*@__PURE__*/ $constructor("$ZodCheckMinLength", (inst, def) => {
	    var _a;
	    $ZodCheck.init(inst, def);
	    (_a = inst._zod.def).when ?? (_a.when = (payload) => {
	        const val = payload.value;
	        return !nullish(val) && val.length !== undefined;
	    });
	    inst._zod.onattach.push((inst) => {
	        const curr = (inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY);
	        if (def.minimum > curr)
	            inst._zod.bag.minimum = def.minimum;
	    });
	    inst._zod.check = (payload) => {
	        const input = payload.value;
	        const length = input.length;
	        if (length >= def.minimum)
	            return;
	        const origin = getLengthableOrigin(input);
	        payload.issues.push({
	            origin,
	            code: "too_small",
	            minimum: def.minimum,
	            inclusive: true,
	            input,
	            inst,
	            continue: !def.abort,
	        });
	    };
	});
	const $ZodCheckLengthEquals = /*@__PURE__*/ $constructor("$ZodCheckLengthEquals", (inst, def) => {
	    var _a;
	    $ZodCheck.init(inst, def);
	    (_a = inst._zod.def).when ?? (_a.when = (payload) => {
	        const val = payload.value;
	        return !nullish(val) && val.length !== undefined;
	    });
	    inst._zod.onattach.push((inst) => {
	        const bag = inst._zod.bag;
	        bag.minimum = def.length;
	        bag.maximum = def.length;
	        bag.length = def.length;
	    });
	    inst._zod.check = (payload) => {
	        const input = payload.value;
	        const length = input.length;
	        if (length === def.length)
	            return;
	        const origin = getLengthableOrigin(input);
	        const tooBig = length > def.length;
	        payload.issues.push({
	            origin,
	            ...(tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length }),
	            inclusive: true,
	            exact: true,
	            input: payload.value,
	            inst,
	            continue: !def.abort,
	        });
	    };
	});
	const $ZodCheckStringFormat = /*@__PURE__*/ $constructor("$ZodCheckStringFormat", (inst, def) => {
	    var _a, _b;
	    $ZodCheck.init(inst, def);
	    inst._zod.onattach.push((inst) => {
	        const bag = inst._zod.bag;
	        bag.format = def.format;
	        if (def.pattern) {
	            bag.patterns ?? (bag.patterns = new Set());
	            bag.patterns.add(def.pattern);
	        }
	    });
	    if (def.pattern)
	        (_a = inst._zod).check ?? (_a.check = (payload) => {
	            def.pattern.lastIndex = 0;
	            if (def.pattern.test(payload.value))
	                return;
	            payload.issues.push({
	                origin: "string",
	                code: "invalid_format",
	                format: def.format,
	                input: payload.value,
	                ...(def.pattern ? { pattern: def.pattern.toString() } : {}),
	                inst,
	                continue: !def.abort,
	            });
	        });
	    else
	        (_b = inst._zod).check ?? (_b.check = () => { });
	});
	const $ZodCheckRegex = /*@__PURE__*/ $constructor("$ZodCheckRegex", (inst, def) => {
	    $ZodCheckStringFormat.init(inst, def);
	    inst._zod.check = (payload) => {
	        def.pattern.lastIndex = 0;
	        if (def.pattern.test(payload.value))
	            return;
	        payload.issues.push({
	            origin: "string",
	            code: "invalid_format",
	            format: "regex",
	            input: payload.value,
	            pattern: def.pattern.toString(),
	            inst,
	            continue: !def.abort,
	        });
	    };
	});
	const $ZodCheckLowerCase = /*@__PURE__*/ $constructor("$ZodCheckLowerCase", (inst, def) => {
	    def.pattern ?? (def.pattern = lowercase);
	    $ZodCheckStringFormat.init(inst, def);
	});
	const $ZodCheckUpperCase = /*@__PURE__*/ $constructor("$ZodCheckUpperCase", (inst, def) => {
	    def.pattern ?? (def.pattern = uppercase);
	    $ZodCheckStringFormat.init(inst, def);
	});
	const $ZodCheckIncludes = /*@__PURE__*/ $constructor("$ZodCheckIncludes", (inst, def) => {
	    $ZodCheck.init(inst, def);
	    const escapedRegex = escapeRegex(def.includes);
	    const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
	    def.pattern = pattern;
	    inst._zod.onattach.push((inst) => {
	        const bag = inst._zod.bag;
	        bag.patterns ?? (bag.patterns = new Set());
	        bag.patterns.add(pattern);
	    });
	    inst._zod.check = (payload) => {
	        if (payload.value.includes(def.includes, def.position))
	            return;
	        payload.issues.push({
	            origin: "string",
	            code: "invalid_format",
	            format: "includes",
	            includes: def.includes,
	            input: payload.value,
	            inst,
	            continue: !def.abort,
	        });
	    };
	});
	const $ZodCheckStartsWith = /*@__PURE__*/ $constructor("$ZodCheckStartsWith", (inst, def) => {
	    $ZodCheck.init(inst, def);
	    const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
	    def.pattern ?? (def.pattern = pattern);
	    inst._zod.onattach.push((inst) => {
	        const bag = inst._zod.bag;
	        bag.patterns ?? (bag.patterns = new Set());
	        bag.patterns.add(pattern);
	    });
	    inst._zod.check = (payload) => {
	        if (payload.value.startsWith(def.prefix))
	            return;
	        payload.issues.push({
	            origin: "string",
	            code: "invalid_format",
	            format: "starts_with",
	            prefix: def.prefix,
	            input: payload.value,
	            inst,
	            continue: !def.abort,
	        });
	    };
	});
	const $ZodCheckEndsWith = /*@__PURE__*/ $constructor("$ZodCheckEndsWith", (inst, def) => {
	    $ZodCheck.init(inst, def);
	    const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
	    def.pattern ?? (def.pattern = pattern);
	    inst._zod.onattach.push((inst) => {
	        const bag = inst._zod.bag;
	        bag.patterns ?? (bag.patterns = new Set());
	        bag.patterns.add(pattern);
	    });
	    inst._zod.check = (payload) => {
	        if (payload.value.endsWith(def.suffix))
	            return;
	        payload.issues.push({
	            origin: "string",
	            code: "invalid_format",
	            format: "ends_with",
	            suffix: def.suffix,
	            input: payload.value,
	            inst,
	            continue: !def.abort,
	        });
	    };
	});
	const $ZodCheckOverwrite = /*@__PURE__*/ $constructor("$ZodCheckOverwrite", (inst, def) => {
	    $ZodCheck.init(inst, def);
	    inst._zod.check = (payload) => {
	        payload.value = def.tx(payload.value);
	    };
	});

	class Doc {
	    constructor(args = []) {
	        this.content = [];
	        this.indent = 0;
	        if (this)
	            this.args = args;
	    }
	    indented(fn) {
	        this.indent += 1;
	        fn(this);
	        this.indent -= 1;
	    }
	    write(arg) {
	        if (typeof arg === "function") {
	            arg(this, { execution: "sync" });
	            arg(this, { execution: "async" });
	            return;
	        }
	        const content = arg;
	        const lines = content.split("\n").filter((x) => x);
	        const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
	        const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
	        for (const line of dedented) {
	            this.content.push(line);
	        }
	    }
	    compile() {
	        const F = Function;
	        const args = this?.args;
	        const content = this?.content ?? [``];
	        const lines = [...content.map((x) => `  ${x}`)];
	        // console.log(lines.join("\n"));
	        return new F(...args, lines.join("\n"));
	    }
	}

	const version = {
	    major: 4,
	    minor: 3,
	    patch: 6,
	};

	const $ZodType = /*@__PURE__*/ $constructor("$ZodType", (inst, def) => {
	    var _a;
	    inst ?? (inst = {});
	    inst._zod.def = def; // set _def property
	    inst._zod.bag = inst._zod.bag || {}; // initialize _bag object
	    inst._zod.version = version;
	    const checks = [...(inst._zod.def.checks ?? [])];
	    // if inst is itself a checks.$ZodCheck, run it as a check
	    if (inst._zod.traits.has("$ZodCheck")) {
	        checks.unshift(inst);
	    }
	    for (const ch of checks) {
	        for (const fn of ch._zod.onattach) {
	            fn(inst);
	        }
	    }
	    if (checks.length === 0) {
	        // deferred initializer
	        // inst._zod.parse is not yet defined
	        (_a = inst._zod).deferred ?? (_a.deferred = []);
	        inst._zod.deferred?.push(() => {
	            inst._zod.run = inst._zod.parse;
	        });
	    }
	    else {
	        const runChecks = (payload, checks, ctx) => {
	            let isAborted = aborted(payload);
	            let asyncResult;
	            for (const ch of checks) {
	                if (ch._zod.def.when) {
	                    const shouldRun = ch._zod.def.when(payload);
	                    if (!shouldRun)
	                        continue;
	                }
	                else if (isAborted) {
	                    continue;
	                }
	                const currLen = payload.issues.length;
	                const _ = ch._zod.check(payload);
	                if (_ instanceof Promise && ctx?.async === false) {
	                    throw new $ZodAsyncError();
	                }
	                if (asyncResult || _ instanceof Promise) {
	                    asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
	                        await _;
	                        const nextLen = payload.issues.length;
	                        if (nextLen === currLen)
	                            return;
	                        if (!isAborted)
	                            isAborted = aborted(payload, currLen);
	                    });
	                }
	                else {
	                    const nextLen = payload.issues.length;
	                    if (nextLen === currLen)
	                        continue;
	                    if (!isAborted)
	                        isAborted = aborted(payload, currLen);
	                }
	            }
	            if (asyncResult) {
	                return asyncResult.then(() => {
	                    return payload;
	                });
	            }
	            return payload;
	        };
	        const handleCanaryResult = (canary, payload, ctx) => {
	            // abort if the canary is aborted
	            if (aborted(canary)) {
	                canary.aborted = true;
	                return canary;
	            }
	            // run checks first, then
	            const checkResult = runChecks(payload, checks, ctx);
	            if (checkResult instanceof Promise) {
	                if (ctx.async === false)
	                    throw new $ZodAsyncError();
	                return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
	            }
	            return inst._zod.parse(checkResult, ctx);
	        };
	        inst._zod.run = (payload, ctx) => {
	            if (ctx.skipChecks) {
	                return inst._zod.parse(payload, ctx);
	            }
	            if (ctx.direction === "backward") {
	                // run canary
	                // initial pass (no checks)
	                const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
	                if (canary instanceof Promise) {
	                    return canary.then((canary) => {
	                        return handleCanaryResult(canary, payload, ctx);
	                    });
	                }
	                return handleCanaryResult(canary, payload, ctx);
	            }
	            // forward
	            const result = inst._zod.parse(payload, ctx);
	            if (result instanceof Promise) {
	                if (ctx.async === false)
	                    throw new $ZodAsyncError();
	                return result.then((result) => runChecks(result, checks, ctx));
	            }
	            return runChecks(result, checks, ctx);
	        };
	    }
	    // Lazy initialize ~standard to avoid creating objects for every schema
	    defineLazy(inst, "~standard", () => ({
	        validate: (value) => {
	            try {
	                const r = safeParse$1(inst, value);
	                return r.success ? { value: r.data } : { issues: r.error?.issues };
	            }
	            catch (_) {
	                return safeParseAsync$1(inst, value).then((r) => (r.success ? { value: r.data } : { issues: r.error?.issues }));
	            }
	        },
	        vendor: "zod",
	        version: 1,
	    }));
	});
	const $ZodString = /*@__PURE__*/ $constructor("$ZodString", (inst, def) => {
	    $ZodType.init(inst, def);
	    inst._zod.pattern = [...(inst?._zod.bag?.patterns ?? [])].pop() ?? string$1(inst._zod.bag);
	    inst._zod.parse = (payload, _) => {
	        if (def.coerce)
	            try {
	                payload.value = String(payload.value);
	            }
	            catch (_) { }
	        if (typeof payload.value === "string")
	            return payload;
	        payload.issues.push({
	            expected: "string",
	            code: "invalid_type",
	            input: payload.value,
	            inst,
	        });
	        return payload;
	    };
	});
	const $ZodStringFormat = /*@__PURE__*/ $constructor("$ZodStringFormat", (inst, def) => {
	    // check initialization must come first
	    $ZodCheckStringFormat.init(inst, def);
	    $ZodString.init(inst, def);
	});
	const $ZodGUID = /*@__PURE__*/ $constructor("$ZodGUID", (inst, def) => {
	    def.pattern ?? (def.pattern = guid);
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodUUID = /*@__PURE__*/ $constructor("$ZodUUID", (inst, def) => {
	    if (def.version) {
	        const versionMap = {
	            v1: 1,
	            v2: 2,
	            v3: 3,
	            v4: 4,
	            v5: 5,
	            v6: 6,
	            v7: 7,
	            v8: 8,
	        };
	        const v = versionMap[def.version];
	        if (v === undefined)
	            throw new Error(`Invalid UUID version: "${def.version}"`);
	        def.pattern ?? (def.pattern = uuid(v));
	    }
	    else
	        def.pattern ?? (def.pattern = uuid());
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodEmail = /*@__PURE__*/ $constructor("$ZodEmail", (inst, def) => {
	    def.pattern ?? (def.pattern = email);
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodURL = /*@__PURE__*/ $constructor("$ZodURL", (inst, def) => {
	    $ZodStringFormat.init(inst, def);
	    inst._zod.check = (payload) => {
	        try {
	            // Trim whitespace from input
	            const trimmed = payload.value.trim();
	            // @ts-ignore
	            const url = new URL(trimmed);
	            if (def.hostname) {
	                def.hostname.lastIndex = 0;
	                if (!def.hostname.test(url.hostname)) {
	                    payload.issues.push({
	                        code: "invalid_format",
	                        format: "url",
	                        note: "Invalid hostname",
	                        pattern: def.hostname.source,
	                        input: payload.value,
	                        inst,
	                        continue: !def.abort,
	                    });
	                }
	            }
	            if (def.protocol) {
	                def.protocol.lastIndex = 0;
	                if (!def.protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol)) {
	                    payload.issues.push({
	                        code: "invalid_format",
	                        format: "url",
	                        note: "Invalid protocol",
	                        pattern: def.protocol.source,
	                        input: payload.value,
	                        inst,
	                        continue: !def.abort,
	                    });
	                }
	            }
	            // Set the output value based on normalize flag
	            if (def.normalize) {
	                // Use normalized URL
	                payload.value = url.href;
	            }
	            else {
	                // Preserve the original input (trimmed)
	                payload.value = trimmed;
	            }
	            return;
	        }
	        catch (_) {
	            payload.issues.push({
	                code: "invalid_format",
	                format: "url",
	                input: payload.value,
	                inst,
	                continue: !def.abort,
	            });
	        }
	    };
	});
	const $ZodEmoji = /*@__PURE__*/ $constructor("$ZodEmoji", (inst, def) => {
	    def.pattern ?? (def.pattern = emoji());
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodNanoID = /*@__PURE__*/ $constructor("$ZodNanoID", (inst, def) => {
	    def.pattern ?? (def.pattern = nanoid);
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodCUID = /*@__PURE__*/ $constructor("$ZodCUID", (inst, def) => {
	    def.pattern ?? (def.pattern = cuid);
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodCUID2 = /*@__PURE__*/ $constructor("$ZodCUID2", (inst, def) => {
	    def.pattern ?? (def.pattern = cuid2);
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodULID = /*@__PURE__*/ $constructor("$ZodULID", (inst, def) => {
	    def.pattern ?? (def.pattern = ulid);
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodXID = /*@__PURE__*/ $constructor("$ZodXID", (inst, def) => {
	    def.pattern ?? (def.pattern = xid);
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodKSUID = /*@__PURE__*/ $constructor("$ZodKSUID", (inst, def) => {
	    def.pattern ?? (def.pattern = ksuid);
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodISODateTime = /*@__PURE__*/ $constructor("$ZodISODateTime", (inst, def) => {
	    def.pattern ?? (def.pattern = datetime$1(def));
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodISODate = /*@__PURE__*/ $constructor("$ZodISODate", (inst, def) => {
	    def.pattern ?? (def.pattern = date$1);
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodISOTime = /*@__PURE__*/ $constructor("$ZodISOTime", (inst, def) => {
	    def.pattern ?? (def.pattern = time$1(def));
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodISODuration = /*@__PURE__*/ $constructor("$ZodISODuration", (inst, def) => {
	    def.pattern ?? (def.pattern = duration$1);
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodIPv4 = /*@__PURE__*/ $constructor("$ZodIPv4", (inst, def) => {
	    def.pattern ?? (def.pattern = ipv4);
	    $ZodStringFormat.init(inst, def);
	    inst._zod.bag.format = `ipv4`;
	});
	const $ZodIPv6 = /*@__PURE__*/ $constructor("$ZodIPv6", (inst, def) => {
	    def.pattern ?? (def.pattern = ipv6);
	    $ZodStringFormat.init(inst, def);
	    inst._zod.bag.format = `ipv6`;
	    inst._zod.check = (payload) => {
	        try {
	            // @ts-ignore
	            new URL(`http://[${payload.value}]`);
	            // return;
	        }
	        catch {
	            payload.issues.push({
	                code: "invalid_format",
	                format: "ipv6",
	                input: payload.value,
	                inst,
	                continue: !def.abort,
	            });
	        }
	    };
	});
	const $ZodCIDRv4 = /*@__PURE__*/ $constructor("$ZodCIDRv4", (inst, def) => {
	    def.pattern ?? (def.pattern = cidrv4);
	    $ZodStringFormat.init(inst, def);
	});
	const $ZodCIDRv6 = /*@__PURE__*/ $constructor("$ZodCIDRv6", (inst, def) => {
	    def.pattern ?? (def.pattern = cidrv6); // not used for validation
	    $ZodStringFormat.init(inst, def);
	    inst._zod.check = (payload) => {
	        const parts = payload.value.split("/");
	        try {
	            if (parts.length !== 2)
	                throw new Error();
	            const [address, prefix] = parts;
	            if (!prefix)
	                throw new Error();
	            const prefixNum = Number(prefix);
	            if (`${prefixNum}` !== prefix)
	                throw new Error();
	            if (prefixNum < 0 || prefixNum > 128)
	                throw new Error();
	            // @ts-ignore
	            new URL(`http://[${address}]`);
	        }
	        catch {
	            payload.issues.push({
	                code: "invalid_format",
	                format: "cidrv6",
	                input: payload.value,
	                inst,
	                continue: !def.abort,
	            });
	        }
	    };
	});
	//////////////////////////////   ZodBase64   //////////////////////////////
	function isValidBase64(data) {
	    if (data === "")
	        return true;
	    if (data.length % 4 !== 0)
	        return false;
	    try {
	        // @ts-ignore
	        atob(data);
	        return true;
	    }
	    catch {
	        return false;
	    }
	}
	const $ZodBase64 = /*@__PURE__*/ $constructor("$ZodBase64", (inst, def) => {
	    def.pattern ?? (def.pattern = base64);
	    $ZodStringFormat.init(inst, def);
	    inst._zod.bag.contentEncoding = "base64";
	    inst._zod.check = (payload) => {
	        if (isValidBase64(payload.value))
	            return;
	        payload.issues.push({
	            code: "invalid_format",
	            format: "base64",
	            input: payload.value,
	            inst,
	            continue: !def.abort,
	        });
	    };
	});
	//////////////////////////////   ZodBase64   //////////////////////////////
	function isValidBase64URL(data) {
	    if (!base64url.test(data))
	        return false;
	    const base64 = data.replace(/[-_]/g, (c) => (c === "-" ? "+" : "/"));
	    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
	    return isValidBase64(padded);
	}
	const $ZodBase64URL = /*@__PURE__*/ $constructor("$ZodBase64URL", (inst, def) => {
	    def.pattern ?? (def.pattern = base64url);
	    $ZodStringFormat.init(inst, def);
	    inst._zod.bag.contentEncoding = "base64url";
	    inst._zod.check = (payload) => {
	        if (isValidBase64URL(payload.value))
	            return;
	        payload.issues.push({
	            code: "invalid_format",
	            format: "base64url",
	            input: payload.value,
	            inst,
	            continue: !def.abort,
	        });
	    };
	});
	const $ZodE164 = /*@__PURE__*/ $constructor("$ZodE164", (inst, def) => {
	    def.pattern ?? (def.pattern = e164);
	    $ZodStringFormat.init(inst, def);
	});
	//////////////////////////////   ZodJWT   //////////////////////////////
	function isValidJWT(token, algorithm = null) {
	    try {
	        const tokensParts = token.split(".");
	        if (tokensParts.length !== 3)
	            return false;
	        const [header] = tokensParts;
	        if (!header)
	            return false;
	        // @ts-ignore
	        const parsedHeader = JSON.parse(atob(header));
	        if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
	            return false;
	        if (!parsedHeader.alg)
	            return false;
	        if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
	            return false;
	        return true;
	    }
	    catch {
	        return false;
	    }
	}
	const $ZodJWT = /*@__PURE__*/ $constructor("$ZodJWT", (inst, def) => {
	    $ZodStringFormat.init(inst, def);
	    inst._zod.check = (payload) => {
	        if (isValidJWT(payload.value, def.alg))
	            return;
	        payload.issues.push({
	            code: "invalid_format",
	            format: "jwt",
	            input: payload.value,
	            inst,
	            continue: !def.abort,
	        });
	    };
	});
	const $ZodUnknown = /*@__PURE__*/ $constructor("$ZodUnknown", (inst, def) => {
	    $ZodType.init(inst, def);
	    inst._zod.parse = (payload) => payload;
	});
	const $ZodNever = /*@__PURE__*/ $constructor("$ZodNever", (inst, def) => {
	    $ZodType.init(inst, def);
	    inst._zod.parse = (payload, _ctx) => {
	        payload.issues.push({
	            expected: "never",
	            code: "invalid_type",
	            input: payload.value,
	            inst,
	        });
	        return payload;
	    };
	});
	function handleArrayResult(result, final, index) {
	    if (result.issues.length) {
	        final.issues.push(...prefixIssues(index, result.issues));
	    }
	    final.value[index] = result.value;
	}
	const $ZodArray = /*@__PURE__*/ $constructor("$ZodArray", (inst, def) => {
	    $ZodType.init(inst, def);
	    inst._zod.parse = (payload, ctx) => {
	        const input = payload.value;
	        if (!Array.isArray(input)) {
	            payload.issues.push({
	                expected: "array",
	                code: "invalid_type",
	                input,
	                inst,
	            });
	            return payload;
	        }
	        payload.value = Array(input.length);
	        const proms = [];
	        for (let i = 0; i < input.length; i++) {
	            const item = input[i];
	            const result = def.element._zod.run({
	                value: item,
	                issues: [],
	            }, ctx);
	            if (result instanceof Promise) {
	                proms.push(result.then((result) => handleArrayResult(result, payload, i)));
	            }
	            else {
	                handleArrayResult(result, payload, i);
	            }
	        }
	        if (proms.length) {
	            return Promise.all(proms).then(() => payload);
	        }
	        return payload; //handleArrayResultsAsync(parseResults, final);
	    };
	});
	function handlePropertyResult(result, final, key, input, isOptionalOut) {
	    if (result.issues.length) {
	        // For optional-out schemas, ignore errors on absent keys
	        if (isOptionalOut && !(key in input)) {
	            return;
	        }
	        final.issues.push(...prefixIssues(key, result.issues));
	    }
	    if (result.value === undefined) {
	        if (key in input) {
	            final.value[key] = undefined;
	        }
	    }
	    else {
	        final.value[key] = result.value;
	    }
	}
	function normalizeDef(def) {
	    const keys = Object.keys(def.shape);
	    for (const k of keys) {
	        if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
	            throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
	        }
	    }
	    const okeys = optionalKeys(def.shape);
	    return {
	        ...def,
	        keys,
	        keySet: new Set(keys),
	        numKeys: keys.length,
	        optionalKeys: new Set(okeys),
	    };
	}
	function handleCatchall(proms, input, payload, ctx, def, inst) {
	    const unrecognized = [];
	    // iterate over input keys
	    const keySet = def.keySet;
	    const _catchall = def.catchall._zod;
	    const t = _catchall.def.type;
	    const isOptionalOut = _catchall.optout === "optional";
	    for (const key in input) {
	        if (keySet.has(key))
	            continue;
	        if (t === "never") {
	            unrecognized.push(key);
	            continue;
	        }
	        const r = _catchall.run({ value: input[key], issues: [] }, ctx);
	        if (r instanceof Promise) {
	            proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalOut)));
	        }
	        else {
	            handlePropertyResult(r, payload, key, input, isOptionalOut);
	        }
	    }
	    if (unrecognized.length) {
	        payload.issues.push({
	            code: "unrecognized_keys",
	            keys: unrecognized,
	            input,
	            inst,
	        });
	    }
	    if (!proms.length)
	        return payload;
	    return Promise.all(proms).then(() => {
	        return payload;
	    });
	}
	const $ZodObject = /*@__PURE__*/ $constructor("$ZodObject", (inst, def) => {
	    // requires cast because technically $ZodObject doesn't extend
	    $ZodType.init(inst, def);
	    // const sh = def.shape;
	    const desc = Object.getOwnPropertyDescriptor(def, "shape");
	    if (!desc?.get) {
	        const sh = def.shape;
	        Object.defineProperty(def, "shape", {
	            get: () => {
	                const newSh = { ...sh };
	                Object.defineProperty(def, "shape", {
	                    value: newSh,
	                });
	                return newSh;
	            },
	        });
	    }
	    const _normalized = cached(() => normalizeDef(def));
	    defineLazy(inst._zod, "propValues", () => {
	        const shape = def.shape;
	        const propValues = {};
	        for (const key in shape) {
	            const field = shape[key]._zod;
	            if (field.values) {
	                propValues[key] ?? (propValues[key] = new Set());
	                for (const v of field.values)
	                    propValues[key].add(v);
	            }
	        }
	        return propValues;
	    });
	    const isObject = isObject$1;
	    const catchall = def.catchall;
	    let value;
	    inst._zod.parse = (payload, ctx) => {
	        value ?? (value = _normalized.value);
	        const input = payload.value;
	        if (!isObject(input)) {
	            payload.issues.push({
	                expected: "object",
	                code: "invalid_type",
	                input,
	                inst,
	            });
	            return payload;
	        }
	        payload.value = {};
	        const proms = [];
	        const shape = value.shape;
	        for (const key of value.keys) {
	            const el = shape[key];
	            const isOptionalOut = el._zod.optout === "optional";
	            const r = el._zod.run({ value: input[key], issues: [] }, ctx);
	            if (r instanceof Promise) {
	                proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalOut)));
	            }
	            else {
	                handlePropertyResult(r, payload, key, input, isOptionalOut);
	            }
	        }
	        if (!catchall) {
	            return proms.length ? Promise.all(proms).then(() => payload) : payload;
	        }
	        return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
	    };
	});
	const $ZodObjectJIT = /*@__PURE__*/ $constructor("$ZodObjectJIT", (inst, def) => {
	    // requires cast because technically $ZodObject doesn't extend
	    $ZodObject.init(inst, def);
	    const superParse = inst._zod.parse;
	    const _normalized = cached(() => normalizeDef(def));
	    const generateFastpass = (shape) => {
	        const doc = new Doc(["shape", "payload", "ctx"]);
	        const normalized = _normalized.value;
	        const parseStr = (key) => {
	            const k = esc(key);
	            return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
	        };
	        doc.write(`const input = payload.value;`);
	        const ids = Object.create(null);
	        let counter = 0;
	        for (const key of normalized.keys) {
	            ids[key] = `key_${counter++}`;
	        }
	        // A: preserve key order {
	        doc.write(`const newResult = {};`);
	        for (const key of normalized.keys) {
	            const id = ids[key];
	            const k = esc(key);
	            const schema = shape[key];
	            const isOptionalOut = schema?._zod?.optout === "optional";
	            doc.write(`const ${id} = ${parseStr(key)};`);
	            if (isOptionalOut) {
	                // For optional-out schemas, ignore errors on absent keys
	                doc.write(`
        if (${id}.issues.length) {
          if (${k} in input) {
            payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${k}, ...iss.path] : [${k}]
            })));
          }
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
	            }
	            else {
	                doc.write(`
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
	            }
	        }
	        doc.write(`payload.value = newResult;`);
	        doc.write(`return payload;`);
	        const fn = doc.compile();
	        return (payload, ctx) => fn(shape, payload, ctx);
	    };
	    let fastpass;
	    const isObject = isObject$1;
	    const jit = !globalConfig.jitless;
	    const allowsEval$1 = allowsEval;
	    const fastEnabled = jit && allowsEval$1.value; // && !def.catchall;
	    const catchall = def.catchall;
	    let value;
	    inst._zod.parse = (payload, ctx) => {
	        value ?? (value = _normalized.value);
	        const input = payload.value;
	        if (!isObject(input)) {
	            payload.issues.push({
	                expected: "object",
	                code: "invalid_type",
	                input,
	                inst,
	            });
	            return payload;
	        }
	        if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
	            // always synchronous
	            if (!fastpass)
	                fastpass = generateFastpass(def.shape);
	            payload = fastpass(payload, ctx);
	            if (!catchall)
	                return payload;
	            return handleCatchall([], input, payload, ctx, value, inst);
	        }
	        return superParse(payload, ctx);
	    };
	});
	function handleUnionResults(results, final, inst, ctx) {
	    for (const result of results) {
	        if (result.issues.length === 0) {
	            final.value = result.value;
	            return final;
	        }
	    }
	    const nonaborted = results.filter((r) => !aborted(r));
	    if (nonaborted.length === 1) {
	        final.value = nonaborted[0].value;
	        return nonaborted[0];
	    }
	    final.issues.push({
	        code: "invalid_union",
	        input: final.value,
	        inst,
	        errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config()))),
	    });
	    return final;
	}
	const $ZodUnion = /*@__PURE__*/ $constructor("$ZodUnion", (inst, def) => {
	    $ZodType.init(inst, def);
	    defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : undefined);
	    defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
	    defineLazy(inst._zod, "values", () => {
	        if (def.options.every((o) => o._zod.values)) {
	            return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
	        }
	        return undefined;
	    });
	    defineLazy(inst._zod, "pattern", () => {
	        if (def.options.every((o) => o._zod.pattern)) {
	            const patterns = def.options.map((o) => o._zod.pattern);
	            return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
	        }
	        return undefined;
	    });
	    const single = def.options.length === 1;
	    const first = def.options[0]._zod.run;
	    inst._zod.parse = (payload, ctx) => {
	        if (single) {
	            return first(payload, ctx);
	        }
	        let async = false;
	        const results = [];
	        for (const option of def.options) {
	            const result = option._zod.run({
	                value: payload.value,
	                issues: [],
	            }, ctx);
	            if (result instanceof Promise) {
	                results.push(result);
	                async = true;
	            }
	            else {
	                if (result.issues.length === 0)
	                    return result;
	                results.push(result);
	            }
	        }
	        if (!async)
	            return handleUnionResults(results, payload, inst, ctx);
	        return Promise.all(results).then((results) => {
	            return handleUnionResults(results, payload, inst, ctx);
	        });
	    };
	});
	const $ZodIntersection = /*@__PURE__*/ $constructor("$ZodIntersection", (inst, def) => {
	    $ZodType.init(inst, def);
	    inst._zod.parse = (payload, ctx) => {
	        const input = payload.value;
	        const left = def.left._zod.run({ value: input, issues: [] }, ctx);
	        const right = def.right._zod.run({ value: input, issues: [] }, ctx);
	        const async = left instanceof Promise || right instanceof Promise;
	        if (async) {
	            return Promise.all([left, right]).then(([left, right]) => {
	                return handleIntersectionResults(payload, left, right);
	            });
	        }
	        return handleIntersectionResults(payload, left, right);
	    };
	});
	function mergeValues(a, b) {
	    // const aType = parse.t(a);
	    // const bType = parse.t(b);
	    if (a === b) {
	        return { valid: true, data: a };
	    }
	    if (a instanceof Date && b instanceof Date && +a === +b) {
	        return { valid: true, data: a };
	    }
	    if (isPlainObject(a) && isPlainObject(b)) {
	        const bKeys = Object.keys(b);
	        const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
	        const newObj = { ...a, ...b };
	        for (const key of sharedKeys) {
	            const sharedValue = mergeValues(a[key], b[key]);
	            if (!sharedValue.valid) {
	                return {
	                    valid: false,
	                    mergeErrorPath: [key, ...sharedValue.mergeErrorPath],
	                };
	            }
	            newObj[key] = sharedValue.data;
	        }
	        return { valid: true, data: newObj };
	    }
	    if (Array.isArray(a) && Array.isArray(b)) {
	        if (a.length !== b.length) {
	            return { valid: false, mergeErrorPath: [] };
	        }
	        const newArray = [];
	        for (let index = 0; index < a.length; index++) {
	            const itemA = a[index];
	            const itemB = b[index];
	            const sharedValue = mergeValues(itemA, itemB);
	            if (!sharedValue.valid) {
	                return {
	                    valid: false,
	                    mergeErrorPath: [index, ...sharedValue.mergeErrorPath],
	                };
	            }
	            newArray.push(sharedValue.data);
	        }
	        return { valid: true, data: newArray };
	    }
	    return { valid: false, mergeErrorPath: [] };
	}
	function handleIntersectionResults(result, left, right) {
	    // Track which side(s) report each key as unrecognized
	    const unrecKeys = new Map();
	    let unrecIssue;
	    for (const iss of left.issues) {
	        if (iss.code === "unrecognized_keys") {
	            unrecIssue ?? (unrecIssue = iss);
	            for (const k of iss.keys) {
	                if (!unrecKeys.has(k))
	                    unrecKeys.set(k, {});
	                unrecKeys.get(k).l = true;
	            }
	        }
	        else {
	            result.issues.push(iss);
	        }
	    }
	    for (const iss of right.issues) {
	        if (iss.code === "unrecognized_keys") {
	            for (const k of iss.keys) {
	                if (!unrecKeys.has(k))
	                    unrecKeys.set(k, {});
	                unrecKeys.get(k).r = true;
	            }
	        }
	        else {
	            result.issues.push(iss);
	        }
	    }
	    // Report only keys unrecognized by BOTH sides
	    const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
	    if (bothKeys.length && unrecIssue) {
	        result.issues.push({ ...unrecIssue, keys: bothKeys });
	    }
	    if (aborted(result))
	        return result;
	    const merged = mergeValues(left.value, right.value);
	    if (!merged.valid) {
	        throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
	    }
	    result.value = merged.data;
	    return result;
	}
	const $ZodEnum = /*@__PURE__*/ $constructor("$ZodEnum", (inst, def) => {
	    $ZodType.init(inst, def);
	    const values = getEnumValues(def.entries);
	    const valuesSet = new Set(values);
	    inst._zod.values = valuesSet;
	    inst._zod.pattern = new RegExp(`^(${values
        .filter((k) => propertyKeyTypes.has(typeof k))
        .map((o) => (typeof o === "string" ? escapeRegex(o) : o.toString()))
        .join("|")})$`);
	    inst._zod.parse = (payload, _ctx) => {
	        const input = payload.value;
	        if (valuesSet.has(input)) {
	            return payload;
	        }
	        payload.issues.push({
	            code: "invalid_value",
	            values,
	            input,
	            inst,
	        });
	        return payload;
	    };
	});
	const $ZodTransform = /*@__PURE__*/ $constructor("$ZodTransform", (inst, def) => {
	    $ZodType.init(inst, def);
	    inst._zod.parse = (payload, ctx) => {
	        if (ctx.direction === "backward") {
	            throw new $ZodEncodeError(inst.constructor.name);
	        }
	        const _out = def.transform(payload.value, payload);
	        if (ctx.async) {
	            const output = _out instanceof Promise ? _out : Promise.resolve(_out);
	            return output.then((output) => {
	                payload.value = output;
	                return payload;
	            });
	        }
	        if (_out instanceof Promise) {
	            throw new $ZodAsyncError();
	        }
	        payload.value = _out;
	        return payload;
	    };
	});
	function handleOptionalResult(result, input) {
	    if (result.issues.length && input === undefined) {
	        return { issues: [], value: undefined };
	    }
	    return result;
	}
	const $ZodOptional = /*@__PURE__*/ $constructor("$ZodOptional", (inst, def) => {
	    $ZodType.init(inst, def);
	    inst._zod.optin = "optional";
	    inst._zod.optout = "optional";
	    defineLazy(inst._zod, "values", () => {
	        return def.innerType._zod.values ? new Set([...def.innerType._zod.values, undefined]) : undefined;
	    });
	    defineLazy(inst._zod, "pattern", () => {
	        const pattern = def.innerType._zod.pattern;
	        return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
	    });
	    inst._zod.parse = (payload, ctx) => {
	        if (def.innerType._zod.optin === "optional") {
	            const result = def.innerType._zod.run(payload, ctx);
	            if (result instanceof Promise)
	                return result.then((r) => handleOptionalResult(r, payload.value));
	            return handleOptionalResult(result, payload.value);
	        }
	        if (payload.value === undefined) {
	            return payload;
	        }
	        return def.innerType._zod.run(payload, ctx);
	    };
	});
	const $ZodExactOptional = /*@__PURE__*/ $constructor("$ZodExactOptional", (inst, def) => {
	    // Call parent init - inherits optin/optout = "optional"
	    $ZodOptional.init(inst, def);
	    // Override values/pattern to NOT add undefined
	    defineLazy(inst._zod, "values", () => def.innerType._zod.values);
	    defineLazy(inst._zod, "pattern", () => def.innerType._zod.pattern);
	    // Override parse to just delegate (no undefined handling)
	    inst._zod.parse = (payload, ctx) => {
	        return def.innerType._zod.run(payload, ctx);
	    };
	});
	const $ZodNullable = /*@__PURE__*/ $constructor("$ZodNullable", (inst, def) => {
	    $ZodType.init(inst, def);
	    defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
	    defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
	    defineLazy(inst._zod, "pattern", () => {
	        const pattern = def.innerType._zod.pattern;
	        return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
	    });
	    defineLazy(inst._zod, "values", () => {
	        return def.innerType._zod.values ? new Set([...def.innerType._zod.values, null]) : undefined;
	    });
	    inst._zod.parse = (payload, ctx) => {
	        // Forward direction (decode): allow null to pass through
	        if (payload.value === null)
	            return payload;
	        return def.innerType._zod.run(payload, ctx);
	    };
	});
	const $ZodDefault = /*@__PURE__*/ $constructor("$ZodDefault", (inst, def) => {
	    $ZodType.init(inst, def);
	    // inst._zod.qin = "true";
	    inst._zod.optin = "optional";
	    defineLazy(inst._zod, "values", () => def.innerType._zod.values);
	    inst._zod.parse = (payload, ctx) => {
	        if (ctx.direction === "backward") {
	            return def.innerType._zod.run(payload, ctx);
	        }
	        // Forward direction (decode): apply defaults for undefined input
	        if (payload.value === undefined) {
	            payload.value = def.defaultValue;
	            /**
	             * $ZodDefault returns the default value immediately in forward direction.
	             * It doesn't pass the default value into the validator ("prefault"). There's no reason to pass the default value through validation. The validity of the default is enforced by TypeScript statically. Otherwise, it's the responsibility of the user to ensure the default is valid. In the case of pipes with divergent in/out types, you can specify the default on the `in` schema of your ZodPipe to set a "prefault" for the pipe.   */
	            return payload;
	        }
	        // Forward direction: continue with default handling
	        const result = def.innerType._zod.run(payload, ctx);
	        if (result instanceof Promise) {
	            return result.then((result) => handleDefaultResult(result, def));
	        }
	        return handleDefaultResult(result, def);
	    };
	});
	function handleDefaultResult(payload, def) {
	    if (payload.value === undefined) {
	        payload.value = def.defaultValue;
	    }
	    return payload;
	}
	const $ZodPrefault = /*@__PURE__*/ $constructor("$ZodPrefault", (inst, def) => {
	    $ZodType.init(inst, def);
	    inst._zod.optin = "optional";
	    defineLazy(inst._zod, "values", () => def.innerType._zod.values);
	    inst._zod.parse = (payload, ctx) => {
	        if (ctx.direction === "backward") {
	            return def.innerType._zod.run(payload, ctx);
	        }
	        // Forward direction (decode): apply prefault for undefined input
	        if (payload.value === undefined) {
	            payload.value = def.defaultValue;
	        }
	        return def.innerType._zod.run(payload, ctx);
	    };
	});
	const $ZodNonOptional = /*@__PURE__*/ $constructor("$ZodNonOptional", (inst, def) => {
	    $ZodType.init(inst, def);
	    defineLazy(inst._zod, "values", () => {
	        const v = def.innerType._zod.values;
	        return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
	    });
	    inst._zod.parse = (payload, ctx) => {
	        const result = def.innerType._zod.run(payload, ctx);
	        if (result instanceof Promise) {
	            return result.then((result) => handleNonOptionalResult(result, inst));
	        }
	        return handleNonOptionalResult(result, inst);
	    };
	});
	function handleNonOptionalResult(payload, inst) {
	    if (!payload.issues.length && payload.value === undefined) {
	        payload.issues.push({
	            code: "invalid_type",
	            expected: "nonoptional",
	            input: payload.value,
	            inst,
	        });
	    }
	    return payload;
	}
	const $ZodCatch = /*@__PURE__*/ $constructor("$ZodCatch", (inst, def) => {
	    $ZodType.init(inst, def);
	    defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
	    defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
	    defineLazy(inst._zod, "values", () => def.innerType._zod.values);
	    inst._zod.parse = (payload, ctx) => {
	        if (ctx.direction === "backward") {
	            return def.innerType._zod.run(payload, ctx);
	        }
	        // Forward direction (decode): apply catch logic
	        const result = def.innerType._zod.run(payload, ctx);
	        if (result instanceof Promise) {
	            return result.then((result) => {
	                payload.value = result.value;
	                if (result.issues.length) {
	                    payload.value = def.catchValue({
	                        ...payload,
	                        error: {
	                            issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config())),
	                        },
	                        input: payload.value,
	                    });
	                    payload.issues = [];
	                }
	                return payload;
	            });
	        }
	        payload.value = result.value;
	        if (result.issues.length) {
	            payload.value = def.catchValue({
	                ...payload,
	                error: {
	                    issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config())),
	                },
	                input: payload.value,
	            });
	            payload.issues = [];
	        }
	        return payload;
	    };
	});
	const $ZodPipe = /*@__PURE__*/ $constructor("$ZodPipe", (inst, def) => {
	    $ZodType.init(inst, def);
	    defineLazy(inst._zod, "values", () => def.in._zod.values);
	    defineLazy(inst._zod, "optin", () => def.in._zod.optin);
	    defineLazy(inst._zod, "optout", () => def.out._zod.optout);
	    defineLazy(inst._zod, "propValues", () => def.in._zod.propValues);
	    inst._zod.parse = (payload, ctx) => {
	        if (ctx.direction === "backward") {
	            const right = def.out._zod.run(payload, ctx);
	            if (right instanceof Promise) {
	                return right.then((right) => handlePipeResult(right, def.in, ctx));
	            }
	            return handlePipeResult(right, def.in, ctx);
	        }
	        const left = def.in._zod.run(payload, ctx);
	        if (left instanceof Promise) {
	            return left.then((left) => handlePipeResult(left, def.out, ctx));
	        }
	        return handlePipeResult(left, def.out, ctx);
	    };
	});
	function handlePipeResult(left, next, ctx) {
	    if (left.issues.length) {
	        // prevent further checks
	        left.aborted = true;
	        return left;
	    }
	    return next._zod.run({ value: left.value, issues: left.issues }, ctx);
	}
	const $ZodReadonly = /*@__PURE__*/ $constructor("$ZodReadonly", (inst, def) => {
	    $ZodType.init(inst, def);
	    defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
	    defineLazy(inst._zod, "values", () => def.innerType._zod.values);
	    defineLazy(inst._zod, "optin", () => def.innerType?._zod?.optin);
	    defineLazy(inst._zod, "optout", () => def.innerType?._zod?.optout);
	    inst._zod.parse = (payload, ctx) => {
	        if (ctx.direction === "backward") {
	            return def.innerType._zod.run(payload, ctx);
	        }
	        const result = def.innerType._zod.run(payload, ctx);
	        if (result instanceof Promise) {
	            return result.then(handleReadonlyResult);
	        }
	        return handleReadonlyResult(result);
	    };
	});
	function handleReadonlyResult(payload) {
	    payload.value = Object.freeze(payload.value);
	    return payload;
	}
	const $ZodCustom = /*@__PURE__*/ $constructor("$ZodCustom", (inst, def) => {
	    $ZodCheck.init(inst, def);
	    $ZodType.init(inst, def);
	    inst._zod.parse = (payload, _) => {
	        return payload;
	    };
	    inst._zod.check = (payload) => {
	        const input = payload.value;
	        const r = def.fn(input);
	        if (r instanceof Promise) {
	            return r.then((r) => handleRefineResult(r, payload, input, inst));
	        }
	        handleRefineResult(r, payload, input, inst);
	        return;
	    };
	});
	function handleRefineResult(result, payload, input, inst) {
	    if (!result) {
	        const _iss = {
	            code: "custom",
	            input,
	            inst, // incorporates params.error into issue reporting
	            path: [...(inst._zod.def.path ?? [])], // incorporates params.error into issue reporting
	            continue: !inst._zod.def.abort,
	            // params: inst._zod.def.params,
	        };
	        if (inst._zod.def.params)
	            _iss.params = inst._zod.def.params;
	        payload.issues.push(issue(_iss));
	    }
	}

	var _a;
	class $ZodRegistry {
	    constructor() {
	        this._map = new WeakMap();
	        this._idmap = new Map();
	    }
	    add(schema, ..._meta) {
	        const meta = _meta[0];
	        this._map.set(schema, meta);
	        if (meta && typeof meta === "object" && "id" in meta) {
	            this._idmap.set(meta.id, schema);
	        }
	        return this;
	    }
	    clear() {
	        this._map = new WeakMap();
	        this._idmap = new Map();
	        return this;
	    }
	    remove(schema) {
	        const meta = this._map.get(schema);
	        if (meta && typeof meta === "object" && "id" in meta) {
	            this._idmap.delete(meta.id);
	        }
	        this._map.delete(schema);
	        return this;
	    }
	    get(schema) {
	        // return this._map.get(schema) as any;
	        // inherit metadata
	        const p = schema._zod.parent;
	        if (p) {
	            const pm = { ...(this.get(p) ?? {}) };
	            delete pm.id; // do not inherit id
	            const f = { ...pm, ...this._map.get(schema) };
	            return Object.keys(f).length ? f : undefined;
	        }
	        return this._map.get(schema);
	    }
	    has(schema) {
	        return this._map.has(schema);
	    }
	}
	// registries
	function registry() {
	    return new $ZodRegistry();
	}
	(_a = globalThis).__zod_globalRegistry ?? (_a.__zod_globalRegistry = registry());
	const globalRegistry = globalThis.__zod_globalRegistry;

	// @__NO_SIDE_EFFECTS__
	function _string(Class, params) {
	    return new Class({
	        type: "string",
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _email(Class, params) {
	    return new Class({
	        type: "string",
	        format: "email",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _guid(Class, params) {
	    return new Class({
	        type: "string",
	        format: "guid",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _uuid(Class, params) {
	    return new Class({
	        type: "string",
	        format: "uuid",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _uuidv4(Class, params) {
	    return new Class({
	        type: "string",
	        format: "uuid",
	        check: "string_format",
	        abort: false,
	        version: "v4",
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _uuidv6(Class, params) {
	    return new Class({
	        type: "string",
	        format: "uuid",
	        check: "string_format",
	        abort: false,
	        version: "v6",
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _uuidv7(Class, params) {
	    return new Class({
	        type: "string",
	        format: "uuid",
	        check: "string_format",
	        abort: false,
	        version: "v7",
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _url(Class, params) {
	    return new Class({
	        type: "string",
	        format: "url",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _emoji(Class, params) {
	    return new Class({
	        type: "string",
	        format: "emoji",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _nanoid(Class, params) {
	    return new Class({
	        type: "string",
	        format: "nanoid",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _cuid(Class, params) {
	    return new Class({
	        type: "string",
	        format: "cuid",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _cuid2(Class, params) {
	    return new Class({
	        type: "string",
	        format: "cuid2",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _ulid(Class, params) {
	    return new Class({
	        type: "string",
	        format: "ulid",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _xid(Class, params) {
	    return new Class({
	        type: "string",
	        format: "xid",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _ksuid(Class, params) {
	    return new Class({
	        type: "string",
	        format: "ksuid",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _ipv4(Class, params) {
	    return new Class({
	        type: "string",
	        format: "ipv4",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _ipv6(Class, params) {
	    return new Class({
	        type: "string",
	        format: "ipv6",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _cidrv4(Class, params) {
	    return new Class({
	        type: "string",
	        format: "cidrv4",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _cidrv6(Class, params) {
	    return new Class({
	        type: "string",
	        format: "cidrv6",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _base64(Class, params) {
	    return new Class({
	        type: "string",
	        format: "base64",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _base64url(Class, params) {
	    return new Class({
	        type: "string",
	        format: "base64url",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _e164(Class, params) {
	    return new Class({
	        type: "string",
	        format: "e164",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _jwt(Class, params) {
	    return new Class({
	        type: "string",
	        format: "jwt",
	        check: "string_format",
	        abort: false,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _isoDateTime(Class, params) {
	    return new Class({
	        type: "string",
	        format: "datetime",
	        check: "string_format",
	        offset: false,
	        local: false,
	        precision: null,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _isoDate(Class, params) {
	    return new Class({
	        type: "string",
	        format: "date",
	        check: "string_format",
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _isoTime(Class, params) {
	    return new Class({
	        type: "string",
	        format: "time",
	        check: "string_format",
	        precision: null,
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _isoDuration(Class, params) {
	    return new Class({
	        type: "string",
	        format: "duration",
	        check: "string_format",
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _unknown(Class) {
	    return new Class({
	        type: "unknown",
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _never(Class, params) {
	    return new Class({
	        type: "never",
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _maxLength(maximum, params) {
	    const ch = new $ZodCheckMaxLength({
	        check: "max_length",
	        ...normalizeParams(params),
	        maximum,
	    });
	    return ch;
	}
	// @__NO_SIDE_EFFECTS__
	function _minLength(minimum, params) {
	    return new $ZodCheckMinLength({
	        check: "min_length",
	        ...normalizeParams(params),
	        minimum,
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _length(length, params) {
	    return new $ZodCheckLengthEquals({
	        check: "length_equals",
	        ...normalizeParams(params),
	        length,
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _regex(pattern, params) {
	    return new $ZodCheckRegex({
	        check: "string_format",
	        format: "regex",
	        ...normalizeParams(params),
	        pattern,
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _lowercase(params) {
	    return new $ZodCheckLowerCase({
	        check: "string_format",
	        format: "lowercase",
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _uppercase(params) {
	    return new $ZodCheckUpperCase({
	        check: "string_format",
	        format: "uppercase",
	        ...normalizeParams(params),
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _includes(includes, params) {
	    return new $ZodCheckIncludes({
	        check: "string_format",
	        format: "includes",
	        ...normalizeParams(params),
	        includes,
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _startsWith(prefix, params) {
	    return new $ZodCheckStartsWith({
	        check: "string_format",
	        format: "starts_with",
	        ...normalizeParams(params),
	        prefix,
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _endsWith(suffix, params) {
	    return new $ZodCheckEndsWith({
	        check: "string_format",
	        format: "ends_with",
	        ...normalizeParams(params),
	        suffix,
	    });
	}
	// @__NO_SIDE_EFFECTS__
	function _overwrite(tx) {
	    return new $ZodCheckOverwrite({
	        check: "overwrite",
	        tx,
	    });
	}
	// normalize
	// @__NO_SIDE_EFFECTS__
	function _normalize(form) {
	    return _overwrite((input) => input.normalize(form));
	}
	// trim
	// @__NO_SIDE_EFFECTS__
	function _trim() {
	    return _overwrite((input) => input.trim());
	}
	// toLowerCase
	// @__NO_SIDE_EFFECTS__
	function _toLowerCase() {
	    return _overwrite((input) => input.toLowerCase());
	}
	// toUpperCase
	// @__NO_SIDE_EFFECTS__
	function _toUpperCase() {
	    return _overwrite((input) => input.toUpperCase());
	}
	// slugify
	// @__NO_SIDE_EFFECTS__
	function _slugify() {
	    return _overwrite((input) => slugify(input));
	}
	// @__NO_SIDE_EFFECTS__
	function _array(Class, element, params) {
	    return new Class({
	        type: "array",
	        element,
	        // get element() {
	        //   return element;
	        // },
	        ...normalizeParams(params),
	    });
	}
	// same as _custom but defaults to abort:false
	// @__NO_SIDE_EFFECTS__
	function _refine(Class, fn, _params) {
	    const schema = new Class({
	        type: "custom",
	        check: "custom",
	        fn: fn,
	        ...normalizeParams(_params),
	    });
	    return schema;
	}
	// @__NO_SIDE_EFFECTS__
	function _superRefine(fn) {
	    const ch = _check((payload) => {
	        payload.addIssue = (issue$1) => {
	            if (typeof issue$1 === "string") {
	                payload.issues.push(issue(issue$1, payload.value, ch._zod.def));
	            }
	            else {
	                // for Zod 3 backwards compatibility
	                const _issue = issue$1;
	                if (_issue.fatal)
	                    _issue.continue = false;
	                _issue.code ?? (_issue.code = "custom");
	                _issue.input ?? (_issue.input = payload.value);
	                _issue.inst ?? (_issue.inst = ch);
	                _issue.continue ?? (_issue.continue = !ch._zod.def.abort); // abort is always undefined, so this is always true...
	                payload.issues.push(issue(_issue));
	            }
	        };
	        return fn(payload.value, payload);
	    });
	    return ch;
	}
	// @__NO_SIDE_EFFECTS__
	function _check(fn, params) {
	    const ch = new $ZodCheck({
	        check: "custom",
	        ...normalizeParams(params),
	    });
	    ch._zod.check = fn;
	    return ch;
	}

	// function initializeContext<T extends schemas.$ZodType>(inputs: JSONSchemaGeneratorParams<T>): ToJSONSchemaContext<T> {
	//   return {
	//     processor: inputs.processor,
	//     metadataRegistry: inputs.metadata ?? globalRegistry,
	//     target: inputs.target ?? "draft-2020-12",
	//     unrepresentable: inputs.unrepresentable ?? "throw",
	//   };
	// }
	function initializeContext(params) {
	    // Normalize target: convert old non-hyphenated versions to hyphenated versions
	    let target = params?.target ?? "draft-2020-12";
	    if (target === "draft-4")
	        target = "draft-04";
	    if (target === "draft-7")
	        target = "draft-07";
	    return {
	        processors: params.processors ?? {},
	        metadataRegistry: params?.metadata ?? globalRegistry,
	        target,
	        unrepresentable: params?.unrepresentable ?? "throw",
	        override: params?.override ?? (() => { }),
	        io: params?.io ?? "output",
	        counter: 0,
	        seen: new Map(),
	        cycles: params?.cycles ?? "ref",
	        reused: params?.reused ?? "inline",
	        external: params?.external ?? undefined,
	    };
	}
	function process(schema, ctx, _params = { path: [], schemaPath: [] }) {
	    var _a;
	    const def = schema._zod.def;
	    // check for schema in seens
	    const seen = ctx.seen.get(schema);
	    if (seen) {
	        seen.count++;
	        // check if cycle
	        const isCycle = _params.schemaPath.includes(schema);
	        if (isCycle) {
	            seen.cycle = _params.path;
	        }
	        return seen.schema;
	    }
	    // initialize
	    const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
	    ctx.seen.set(schema, result);
	    // custom method overrides default behavior
	    const overrideSchema = schema._zod.toJSONSchema?.();
	    if (overrideSchema) {
	        result.schema = overrideSchema;
	    }
	    else {
	        const params = {
	            ..._params,
	            schemaPath: [..._params.schemaPath, schema],
	            path: _params.path,
	        };
	        if (schema._zod.processJSONSchema) {
	            schema._zod.processJSONSchema(ctx, result.schema, params);
	        }
	        else {
	            const _json = result.schema;
	            const processor = ctx.processors[def.type];
	            if (!processor) {
	                throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
	            }
	            processor(schema, ctx, _json, params);
	        }
	        const parent = schema._zod.parent;
	        if (parent) {
	            // Also set ref if processor didn't (for inheritance)
	            if (!result.ref)
	                result.ref = parent;
	            process(parent, ctx, params);
	            ctx.seen.get(parent).isParent = true;
	        }
	    }
	    // metadata
	    const meta = ctx.metadataRegistry.get(schema);
	    if (meta)
	        Object.assign(result.schema, meta);
	    if (ctx.io === "input" && isTransforming(schema)) {
	        // examples/defaults only apply to output type of pipe
	        delete result.schema.examples;
	        delete result.schema.default;
	    }
	    // set prefault as default
	    if (ctx.io === "input" && result.schema._prefault)
	        (_a = result.schema).default ?? (_a.default = result.schema._prefault);
	    delete result.schema._prefault;
	    // pulling fresh from ctx.seen in case it was overwritten
	    const _result = ctx.seen.get(schema);
	    return _result.schema;
	}
	function extractDefs(ctx, schema
	// params: EmitParams
	) {
	    // iterate over seen map;
	    const root = ctx.seen.get(schema);
	    if (!root)
	        throw new Error("Unprocessed schema. This is a bug in Zod.");
	    // Track ids to detect duplicates across different schemas
	    const idToSchema = new Map();
	    for (const entry of ctx.seen.entries()) {
	        const id = ctx.metadataRegistry.get(entry[0])?.id;
	        if (id) {
	            const existing = idToSchema.get(id);
	            if (existing && existing !== entry[0]) {
	                throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
	            }
	            idToSchema.set(id, entry[0]);
	        }
	    }
	    // returns a ref to the schema
	    // defId will be empty if the ref points to an external schema (or #)
	    const makeURI = (entry) => {
	        // comparing the seen objects because sometimes
	        // multiple schemas map to the same seen object.
	        // e.g. lazy
	        // external is configured
	        const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
	        if (ctx.external) {
	            const externalId = ctx.external.registry.get(entry[0])?.id; // ?? "__shared";// `__schema${ctx.counter++}`;
	            // check if schema is in the external registry
	            const uriGenerator = ctx.external.uri ?? ((id) => id);
	            if (externalId) {
	                return { ref: uriGenerator(externalId) };
	            }
	            // otherwise, add to __shared
	            const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
	            entry[1].defId = id; // set defId so it will be reused if needed
	            return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${id}` };
	        }
	        if (entry[1] === root) {
	            return { ref: "#" };
	        }
	        // self-contained schema
	        const uriPrefix = `#`;
	        const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
	        const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
	        return { defId, ref: defUriPrefix + defId };
	    };
	    // stored cached version in `def` property
	    // remove all properties, set $ref
	    const extractToDef = (entry) => {
	        // if the schema is already a reference, do not extract it
	        if (entry[1].schema.$ref) {
	            return;
	        }
	        const seen = entry[1];
	        const { ref, defId } = makeURI(entry);
	        seen.def = { ...seen.schema };
	        // defId won't be set if the schema is a reference to an external schema
	        // or if the schema is the root schema
	        if (defId)
	            seen.defId = defId;
	        // wipe away all properties except $ref
	        const schema = seen.schema;
	        for (const key in schema) {
	            delete schema[key];
	        }
	        schema.$ref = ref;
	    };
	    // throw on cycles
	    // break cycles
	    if (ctx.cycles === "throw") {
	        for (const entry of ctx.seen.entries()) {
	            const seen = entry[1];
	            if (seen.cycle) {
	                throw new Error("Cycle detected: " +
	                    `#/${seen.cycle?.join("/")}/<root>` +
	                    '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
	            }
	        }
	    }
	    // extract schemas into $defs
	    for (const entry of ctx.seen.entries()) {
	        const seen = entry[1];
	        // convert root schema to # $ref
	        if (schema === entry[0]) {
	            extractToDef(entry); // this has special handling for the root schema
	            continue;
	        }
	        // extract schemas that are in the external registry
	        if (ctx.external) {
	            const ext = ctx.external.registry.get(entry[0])?.id;
	            if (schema !== entry[0] && ext) {
	                extractToDef(entry);
	                continue;
	            }
	        }
	        // extract schemas with `id` meta
	        const id = ctx.metadataRegistry.get(entry[0])?.id;
	        if (id) {
	            extractToDef(entry);
	            continue;
	        }
	        // break cycles
	        if (seen.cycle) {
	            // any
	            extractToDef(entry);
	            continue;
	        }
	        // extract reused schemas
	        if (seen.count > 1) {
	            if (ctx.reused === "ref") {
	                extractToDef(entry);
	                // biome-ignore lint:
	                continue;
	            }
	        }
	    }
	}
	function finalize(ctx, schema) {
	    const root = ctx.seen.get(schema);
	    if (!root)
	        throw new Error("Unprocessed schema. This is a bug in Zod.");
	    // flatten refs - inherit properties from parent schemas
	    const flattenRef = (zodSchema) => {
	        const seen = ctx.seen.get(zodSchema);
	        // already processed
	        if (seen.ref === null)
	            return;
	        const schema = seen.def ?? seen.schema;
	        const _cached = { ...schema };
	        const ref = seen.ref;
	        seen.ref = null; // prevent infinite recursion
	        if (ref) {
	            flattenRef(ref);
	            const refSeen = ctx.seen.get(ref);
	            const refSchema = refSeen.schema;
	            // merge referenced schema into current
	            if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
	                // older drafts can't combine $ref with other properties
	                schema.allOf = schema.allOf ?? [];
	                schema.allOf.push(refSchema);
	            }
	            else {
	                Object.assign(schema, refSchema);
	            }
	            // restore child's own properties (child wins)
	            Object.assign(schema, _cached);
	            const isParentRef = zodSchema._zod.parent === ref;
	            // For parent chain, child is a refinement - remove parent-only properties
	            if (isParentRef) {
	                for (const key in schema) {
	                    if (key === "$ref" || key === "allOf")
	                        continue;
	                    if (!(key in _cached)) {
	                        delete schema[key];
	                    }
	                }
	            }
	            // When ref was extracted to $defs, remove properties that match the definition
	            if (refSchema.$ref && refSeen.def) {
	                for (const key in schema) {
	                    if (key === "$ref" || key === "allOf")
	                        continue;
	                    if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
	                        delete schema[key];
	                    }
	                }
	            }
	        }
	        // If parent was extracted (has $ref), propagate $ref to this schema
	        // This handles cases like: readonly().meta({id}).describe()
	        // where processor sets ref to innerType but parent should be referenced
	        const parent = zodSchema._zod.parent;
	        if (parent && parent !== ref) {
	            // Ensure parent is processed first so its def has inherited properties
	            flattenRef(parent);
	            const parentSeen = ctx.seen.get(parent);
	            if (parentSeen?.schema.$ref) {
	                schema.$ref = parentSeen.schema.$ref;
	                // De-duplicate with parent's definition
	                if (parentSeen.def) {
	                    for (const key in schema) {
	                        if (key === "$ref" || key === "allOf")
	                            continue;
	                        if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
	                            delete schema[key];
	                        }
	                    }
	                }
	            }
	        }
	        // execute overrides
	        ctx.override({
	            zodSchema: zodSchema,
	            jsonSchema: schema,
	            path: seen.path ?? [],
	        });
	    };
	    for (const entry of [...ctx.seen.entries()].reverse()) {
	        flattenRef(entry[0]);
	    }
	    const result = {};
	    if (ctx.target === "draft-2020-12") {
	        result.$schema = "https://json-schema.org/draft/2020-12/schema";
	    }
	    else if (ctx.target === "draft-07") {
	        result.$schema = "http://json-schema.org/draft-07/schema#";
	    }
	    else if (ctx.target === "draft-04") {
	        result.$schema = "http://json-schema.org/draft-04/schema#";
	    }
	    else if (ctx.target === "openapi-3.0") ;
	    else ;
	    if (ctx.external?.uri) {
	        const id = ctx.external.registry.get(schema)?.id;
	        if (!id)
	            throw new Error("Schema is missing an `id` property");
	        result.$id = ctx.external.uri(id);
	    }
	    Object.assign(result, root.def ?? root.schema);
	    // build defs object
	    const defs = ctx.external?.defs ?? {};
	    for (const entry of ctx.seen.entries()) {
	        const seen = entry[1];
	        if (seen.def && seen.defId) {
	            defs[seen.defId] = seen.def;
	        }
	    }
	    // set definitions in result
	    if (ctx.external) ;
	    else {
	        if (Object.keys(defs).length > 0) {
	            if (ctx.target === "draft-2020-12") {
	                result.$defs = defs;
	            }
	            else {
	                result.definitions = defs;
	            }
	        }
	    }
	    try {
	        // this "finalizes" this schema and ensures all cycles are removed
	        // each call to finalize() is functionally independent
	        // though the seen map is shared
	        const finalized = JSON.parse(JSON.stringify(result));
	        Object.defineProperty(finalized, "~standard", {
	            value: {
	                ...schema["~standard"],
	                jsonSchema: {
	                    input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
	                    output: createStandardJSONSchemaMethod(schema, "output", ctx.processors),
	                },
	            },
	            enumerable: false,
	            writable: false,
	        });
	        return finalized;
	    }
	    catch (_err) {
	        throw new Error("Error converting schema to JSON.");
	    }
	}
	function isTransforming(_schema, _ctx) {
	    const ctx = _ctx ?? { seen: new Set() };
	    if (ctx.seen.has(_schema))
	        return false;
	    ctx.seen.add(_schema);
	    const def = _schema._zod.def;
	    if (def.type === "transform")
	        return true;
	    if (def.type === "array")
	        return isTransforming(def.element, ctx);
	    if (def.type === "set")
	        return isTransforming(def.valueType, ctx);
	    if (def.type === "lazy")
	        return isTransforming(def.getter(), ctx);
	    if (def.type === "promise" ||
	        def.type === "optional" ||
	        def.type === "nonoptional" ||
	        def.type === "nullable" ||
	        def.type === "readonly" ||
	        def.type === "default" ||
	        def.type === "prefault") {
	        return isTransforming(def.innerType, ctx);
	    }
	    if (def.type === "intersection") {
	        return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
	    }
	    if (def.type === "record" || def.type === "map") {
	        return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
	    }
	    if (def.type === "pipe") {
	        return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
	    }
	    if (def.type === "object") {
	        for (const key in def.shape) {
	            if (isTransforming(def.shape[key], ctx))
	                return true;
	        }
	        return false;
	    }
	    if (def.type === "union") {
	        for (const option of def.options) {
	            if (isTransforming(option, ctx))
	                return true;
	        }
	        return false;
	    }
	    if (def.type === "tuple") {
	        for (const item of def.items) {
	            if (isTransforming(item, ctx))
	                return true;
	        }
	        if (def.rest && isTransforming(def.rest, ctx))
	            return true;
	        return false;
	    }
	    return false;
	}
	/**
	 * Creates a toJSONSchema method for a schema instance.
	 * This encapsulates the logic of initializing context, processing, extracting defs, and finalizing.
	 */
	const createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
	    const ctx = initializeContext({ ...params, processors });
	    process(schema, ctx);
	    extractDefs(ctx, schema);
	    return finalize(ctx, schema);
	};
	const createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
	    const { libraryOptions, target } = params ?? {};
	    const ctx = initializeContext({ ...(libraryOptions ?? {}), target, io, processors });
	    process(schema, ctx);
	    extractDefs(ctx, schema);
	    return finalize(ctx, schema);
	};

	const formatMap = {
	    guid: "uuid",
	    url: "uri",
	    datetime: "date-time",
	    json_string: "json-string",
	    regex: "", // do not set
	};
	// ==================== SIMPLE TYPE PROCESSORS ====================
	const stringProcessor = (schema, ctx, _json, _params) => {
	    const json = _json;
	    json.type = "string";
	    const { minimum, maximum, format, patterns, contentEncoding } = schema._zod
	        .bag;
	    if (typeof minimum === "number")
	        json.minLength = minimum;
	    if (typeof maximum === "number")
	        json.maxLength = maximum;
	    // custom pattern overrides format
	    if (format) {
	        json.format = formatMap[format] ?? format;
	        if (json.format === "")
	            delete json.format; // empty format is not valid
	        // JSON Schema format: "time" requires a full time with offset or Z
	        // z.iso.time() does not include timezone information, so format: "time" should never be used
	        if (format === "time") {
	            delete json.format;
	        }
	    }
	    if (contentEncoding)
	        json.contentEncoding = contentEncoding;
	    if (patterns && patterns.size > 0) {
	        const regexes = [...patterns];
	        if (regexes.length === 1)
	            json.pattern = regexes[0].source;
	        else if (regexes.length > 1) {
	            json.allOf = [
	                ...regexes.map((regex) => ({
	                    ...(ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0"
	                        ? { type: "string" }
	                        : {}),
	                    pattern: regex.source,
	                })),
	            ];
	        }
	    }
	};
	const neverProcessor = (_schema, _ctx, json, _params) => {
	    json.not = {};
	};
	const unknownProcessor = (_schema, _ctx, _json, _params) => {
	    // empty schema accepts anything
	};
	const enumProcessor = (schema, _ctx, json, _params) => {
	    const def = schema._zod.def;
	    const values = getEnumValues(def.entries);
	    // Number enums can have both string and number values
	    if (values.every((v) => typeof v === "number"))
	        json.type = "number";
	    if (values.every((v) => typeof v === "string"))
	        json.type = "string";
	    json.enum = values;
	};
	const customProcessor = (_schema, ctx, _json, _params) => {
	    if (ctx.unrepresentable === "throw") {
	        throw new Error("Custom types cannot be represented in JSON Schema");
	    }
	};
	const transformProcessor = (_schema, ctx, _json, _params) => {
	    if (ctx.unrepresentable === "throw") {
	        throw new Error("Transforms cannot be represented in JSON Schema");
	    }
	};
	// ==================== COMPOSITE TYPE PROCESSORS ====================
	const arrayProcessor = (schema, ctx, _json, params) => {
	    const json = _json;
	    const def = schema._zod.def;
	    const { minimum, maximum } = schema._zod.bag;
	    if (typeof minimum === "number")
	        json.minItems = minimum;
	    if (typeof maximum === "number")
	        json.maxItems = maximum;
	    json.type = "array";
	    json.items = process(def.element, ctx, { ...params, path: [...params.path, "items"] });
	};
	const objectProcessor = (schema, ctx, _json, params) => {
	    const json = _json;
	    const def = schema._zod.def;
	    json.type = "object";
	    json.properties = {};
	    const shape = def.shape;
	    for (const key in shape) {
	        json.properties[key] = process(shape[key], ctx, {
	            ...params,
	            path: [...params.path, "properties", key],
	        });
	    }
	    // required keys
	    const allKeys = new Set(Object.keys(shape));
	    const requiredKeys = new Set([...allKeys].filter((key) => {
	        const v = def.shape[key]._zod;
	        if (ctx.io === "input") {
	            return v.optin === undefined;
	        }
	        else {
	            return v.optout === undefined;
	        }
	    }));
	    if (requiredKeys.size > 0) {
	        json.required = Array.from(requiredKeys);
	    }
	    // catchall
	    if (def.catchall?._zod.def.type === "never") {
	        // strict
	        json.additionalProperties = false;
	    }
	    else if (!def.catchall) {
	        // regular
	        if (ctx.io === "output")
	            json.additionalProperties = false;
	    }
	    else if (def.catchall) {
	        json.additionalProperties = process(def.catchall, ctx, {
	            ...params,
	            path: [...params.path, "additionalProperties"],
	        });
	    }
	};
	const unionProcessor = (schema, ctx, json, params) => {
	    const def = schema._zod.def;
	    // Exclusive unions (inclusive === false) use oneOf (exactly one match) instead of anyOf (one or more matches)
	    // This includes both z.xor() and discriminated unions
	    const isExclusive = def.inclusive === false;
	    const options = def.options.map((x, i) => process(x, ctx, {
	        ...params,
	        path: [...params.path, isExclusive ? "oneOf" : "anyOf", i],
	    }));
	    if (isExclusive) {
	        json.oneOf = options;
	    }
	    else {
	        json.anyOf = options;
	    }
	};
	const intersectionProcessor = (schema, ctx, json, params) => {
	    const def = schema._zod.def;
	    const a = process(def.left, ctx, {
	        ...params,
	        path: [...params.path, "allOf", 0],
	    });
	    const b = process(def.right, ctx, {
	        ...params,
	        path: [...params.path, "allOf", 1],
	    });
	    const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
	    const allOf = [
	        ...(isSimpleIntersection(a) ? a.allOf : [a]),
	        ...(isSimpleIntersection(b) ? b.allOf : [b]),
	    ];
	    json.allOf = allOf;
	};
	const nullableProcessor = (schema, ctx, json, params) => {
	    const def = schema._zod.def;
	    const inner = process(def.innerType, ctx, params);
	    const seen = ctx.seen.get(schema);
	    if (ctx.target === "openapi-3.0") {
	        seen.ref = def.innerType;
	        json.nullable = true;
	    }
	    else {
	        json.anyOf = [inner, { type: "null" }];
	    }
	};
	const nonoptionalProcessor = (schema, ctx, _json, params) => {
	    const def = schema._zod.def;
	    process(def.innerType, ctx, params);
	    const seen = ctx.seen.get(schema);
	    seen.ref = def.innerType;
	};
	const defaultProcessor = (schema, ctx, json, params) => {
	    const def = schema._zod.def;
	    process(def.innerType, ctx, params);
	    const seen = ctx.seen.get(schema);
	    seen.ref = def.innerType;
	    json.default = JSON.parse(JSON.stringify(def.defaultValue));
	};
	const prefaultProcessor = (schema, ctx, json, params) => {
	    const def = schema._zod.def;
	    process(def.innerType, ctx, params);
	    const seen = ctx.seen.get(schema);
	    seen.ref = def.innerType;
	    if (ctx.io === "input")
	        json._prefault = JSON.parse(JSON.stringify(def.defaultValue));
	};
	const catchProcessor = (schema, ctx, json, params) => {
	    const def = schema._zod.def;
	    process(def.innerType, ctx, params);
	    const seen = ctx.seen.get(schema);
	    seen.ref = def.innerType;
	    let catchValue;
	    try {
	        catchValue = def.catchValue(undefined);
	    }
	    catch {
	        throw new Error("Dynamic catch values are not supported in JSON Schema");
	    }
	    json.default = catchValue;
	};
	const pipeProcessor = (schema, ctx, _json, params) => {
	    const def = schema._zod.def;
	    const innerType = ctx.io === "input" ? (def.in._zod.def.type === "transform" ? def.out : def.in) : def.out;
	    process(innerType, ctx, params);
	    const seen = ctx.seen.get(schema);
	    seen.ref = innerType;
	};
	const readonlyProcessor = (schema, ctx, json, params) => {
	    const def = schema._zod.def;
	    process(def.innerType, ctx, params);
	    const seen = ctx.seen.get(schema);
	    seen.ref = def.innerType;
	    json.readOnly = true;
	};
	const optionalProcessor = (schema, ctx, _json, params) => {
	    const def = schema._zod.def;
	    process(def.innerType, ctx, params);
	    const seen = ctx.seen.get(schema);
	    seen.ref = def.innerType;
	};

	const ZodISODateTime = /*@__PURE__*/ $constructor("ZodISODateTime", (inst, def) => {
	    $ZodISODateTime.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	function datetime(params) {
	    return _isoDateTime(ZodISODateTime, params);
	}
	const ZodISODate = /*@__PURE__*/ $constructor("ZodISODate", (inst, def) => {
	    $ZodISODate.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	function date(params) {
	    return _isoDate(ZodISODate, params);
	}
	const ZodISOTime = /*@__PURE__*/ $constructor("ZodISOTime", (inst, def) => {
	    $ZodISOTime.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	function time(params) {
	    return _isoTime(ZodISOTime, params);
	}
	const ZodISODuration = /*@__PURE__*/ $constructor("ZodISODuration", (inst, def) => {
	    $ZodISODuration.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	function duration(params) {
	    return _isoDuration(ZodISODuration, params);
	}

	const initializer = (inst, issues) => {
	    $ZodError.init(inst, issues);
	    inst.name = "ZodError";
	    Object.defineProperties(inst, {
	        format: {
	            value: (mapper) => formatError(inst, mapper),
	            // enumerable: false,
	        },
	        flatten: {
	            value: (mapper) => flattenError(inst, mapper),
	            // enumerable: false,
	        },
	        addIssue: {
	            value: (issue) => {
	                inst.issues.push(issue);
	                inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
	            },
	            // enumerable: false,
	        },
	        addIssues: {
	            value: (issues) => {
	                inst.issues.push(...issues);
	                inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
	            },
	            // enumerable: false,
	        },
	        isEmpty: {
	            get() {
	                return inst.issues.length === 0;
	            },
	            // enumerable: false,
	        },
	    });
	    // Object.defineProperty(inst, "isEmpty", {
	    //   get() {
	    //     return inst.issues.length === 0;
	    //   },
	    // });
	};
	const ZodRealError = $constructor("ZodError", initializer, {
	    Parent: Error,
	});
	// /** @deprecated Use `z.core.$ZodErrorMapCtx` instead. */
	// export type ErrorMapCtx = core.$ZodErrorMapCtx;

	const parse = /* @__PURE__ */ _parse(ZodRealError);
	const parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
	const safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
	const safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
	// Codec functions
	const encode = /* @__PURE__ */ _encode(ZodRealError);
	const decode = /* @__PURE__ */ _decode(ZodRealError);
	const encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
	const decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
	const safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
	const safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
	const safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
	const safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

	const ZodType = /*@__PURE__*/ $constructor("ZodType", (inst, def) => {
	    $ZodType.init(inst, def);
	    Object.assign(inst["~standard"], {
	        jsonSchema: {
	            input: createStandardJSONSchemaMethod(inst, "input"),
	            output: createStandardJSONSchemaMethod(inst, "output"),
	        },
	    });
	    inst.toJSONSchema = createToJSONSchemaMethod(inst, {});
	    inst.def = def;
	    inst.type = def.type;
	    Object.defineProperty(inst, "_def", { value: def });
	    // base methods
	    inst.check = (...checks) => {
	        return inst.clone(mergeDefs(def, {
	            checks: [
	                ...(def.checks ?? []),
	                ...checks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch),
	            ],
	        }), {
	            parent: true,
	        });
	    };
	    inst.with = inst.check;
	    inst.clone = (def, params) => clone$1(inst, def, params);
	    inst.brand = () => inst;
	    inst.register = ((reg, meta) => {
	        reg.add(inst, meta);
	        return inst;
	    });
	    // parsing
	    inst.parse = (data, params) => parse(inst, data, params, { callee: inst.parse });
	    inst.safeParse = (data, params) => safeParse(inst, data, params);
	    inst.parseAsync = async (data, params) => parseAsync(inst, data, params, { callee: inst.parseAsync });
	    inst.safeParseAsync = async (data, params) => safeParseAsync(inst, data, params);
	    inst.spa = inst.safeParseAsync;
	    // encoding/decoding
	    inst.encode = (data, params) => encode(inst, data, params);
	    inst.decode = (data, params) => decode(inst, data, params);
	    inst.encodeAsync = async (data, params) => encodeAsync(inst, data, params);
	    inst.decodeAsync = async (data, params) => decodeAsync(inst, data, params);
	    inst.safeEncode = (data, params) => safeEncode(inst, data, params);
	    inst.safeDecode = (data, params) => safeDecode(inst, data, params);
	    inst.safeEncodeAsync = async (data, params) => safeEncodeAsync(inst, data, params);
	    inst.safeDecodeAsync = async (data, params) => safeDecodeAsync(inst, data, params);
	    // refinements
	    inst.refine = (check, params) => inst.check(refine(check, params));
	    inst.superRefine = (refinement) => inst.check(superRefine(refinement));
	    inst.overwrite = (fn) => inst.check(_overwrite(fn));
	    // wrappers
	    inst.optional = () => optional(inst);
	    inst.exactOptional = () => exactOptional(inst);
	    inst.nullable = () => nullable(inst);
	    inst.nullish = () => optional(nullable(inst));
	    inst.nonoptional = (params) => nonoptional(inst, params);
	    inst.array = () => array(inst);
	    inst.or = (arg) => union$1([inst, arg]);
	    inst.and = (arg) => intersection$1(inst, arg);
	    inst.transform = (tx) => pipe(inst, transform(tx));
	    inst.default = (def) => _default(inst, def);
	    inst.prefault = (def) => prefault(inst, def);
	    // inst.coalesce = (def, params) => coalesce(inst, def, params);
	    inst.catch = (params) => _catch(inst, params);
	    inst.pipe = (target) => pipe(inst, target);
	    inst.readonly = () => readonly(inst);
	    // meta
	    inst.describe = (description) => {
	        const cl = inst.clone();
	        globalRegistry.add(cl, { description });
	        return cl;
	    };
	    Object.defineProperty(inst, "description", {
	        get() {
	            return globalRegistry.get(inst)?.description;
	        },
	        configurable: true,
	    });
	    inst.meta = (...args) => {
	        if (args.length === 0) {
	            return globalRegistry.get(inst);
	        }
	        const cl = inst.clone();
	        globalRegistry.add(cl, args[0]);
	        return cl;
	    };
	    // helpers
	    inst.isOptional = () => inst.safeParse(undefined).success;
	    inst.isNullable = () => inst.safeParse(null).success;
	    inst.apply = (fn) => fn(inst);
	    return inst;
	});
	/** @internal */
	const _ZodString = /*@__PURE__*/ $constructor("_ZodString", (inst, def) => {
	    $ZodString.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json);
	    const bag = inst._zod.bag;
	    inst.format = bag.format ?? null;
	    inst.minLength = bag.minimum ?? null;
	    inst.maxLength = bag.maximum ?? null;
	    // validations
	    inst.regex = (...args) => inst.check(_regex(...args));
	    inst.includes = (...args) => inst.check(_includes(...args));
	    inst.startsWith = (...args) => inst.check(_startsWith(...args));
	    inst.endsWith = (...args) => inst.check(_endsWith(...args));
	    inst.min = (...args) => inst.check(_minLength(...args));
	    inst.max = (...args) => inst.check(_maxLength(...args));
	    inst.length = (...args) => inst.check(_length(...args));
	    inst.nonempty = (...args) => inst.check(_minLength(1, ...args));
	    inst.lowercase = (params) => inst.check(_lowercase(params));
	    inst.uppercase = (params) => inst.check(_uppercase(params));
	    // transforms
	    inst.trim = () => inst.check(_trim());
	    inst.normalize = (...args) => inst.check(_normalize(...args));
	    inst.toLowerCase = () => inst.check(_toLowerCase());
	    inst.toUpperCase = () => inst.check(_toUpperCase());
	    inst.slugify = () => inst.check(_slugify());
	});
	const ZodString = /*@__PURE__*/ $constructor("ZodString", (inst, def) => {
	    $ZodString.init(inst, def);
	    _ZodString.init(inst, def);
	    inst.email = (params) => inst.check(_email(ZodEmail, params));
	    inst.url = (params) => inst.check(_url(ZodURL, params));
	    inst.jwt = (params) => inst.check(_jwt(ZodJWT, params));
	    inst.emoji = (params) => inst.check(_emoji(ZodEmoji, params));
	    inst.guid = (params) => inst.check(_guid(ZodGUID, params));
	    inst.uuid = (params) => inst.check(_uuid(ZodUUID, params));
	    inst.uuidv4 = (params) => inst.check(_uuidv4(ZodUUID, params));
	    inst.uuidv6 = (params) => inst.check(_uuidv6(ZodUUID, params));
	    inst.uuidv7 = (params) => inst.check(_uuidv7(ZodUUID, params));
	    inst.nanoid = (params) => inst.check(_nanoid(ZodNanoID, params));
	    inst.guid = (params) => inst.check(_guid(ZodGUID, params));
	    inst.cuid = (params) => inst.check(_cuid(ZodCUID, params));
	    inst.cuid2 = (params) => inst.check(_cuid2(ZodCUID2, params));
	    inst.ulid = (params) => inst.check(_ulid(ZodULID, params));
	    inst.base64 = (params) => inst.check(_base64(ZodBase64, params));
	    inst.base64url = (params) => inst.check(_base64url(ZodBase64URL, params));
	    inst.xid = (params) => inst.check(_xid(ZodXID, params));
	    inst.ksuid = (params) => inst.check(_ksuid(ZodKSUID, params));
	    inst.ipv4 = (params) => inst.check(_ipv4(ZodIPv4, params));
	    inst.ipv6 = (params) => inst.check(_ipv6(ZodIPv6, params));
	    inst.cidrv4 = (params) => inst.check(_cidrv4(ZodCIDRv4, params));
	    inst.cidrv6 = (params) => inst.check(_cidrv6(ZodCIDRv6, params));
	    inst.e164 = (params) => inst.check(_e164(ZodE164, params));
	    // iso
	    inst.datetime = (params) => inst.check(datetime(params));
	    inst.date = (params) => inst.check(date(params));
	    inst.time = (params) => inst.check(time(params));
	    inst.duration = (params) => inst.check(duration(params));
	});
	function string(params) {
	    return _string(ZodString, params);
	}
	const ZodStringFormat = /*@__PURE__*/ $constructor("ZodStringFormat", (inst, def) => {
	    $ZodStringFormat.init(inst, def);
	    _ZodString.init(inst, def);
	});
	const ZodEmail = /*@__PURE__*/ $constructor("ZodEmail", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodEmail.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodGUID = /*@__PURE__*/ $constructor("ZodGUID", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodGUID.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodUUID = /*@__PURE__*/ $constructor("ZodUUID", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodUUID.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodURL = /*@__PURE__*/ $constructor("ZodURL", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodURL.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodEmoji = /*@__PURE__*/ $constructor("ZodEmoji", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodEmoji.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodNanoID = /*@__PURE__*/ $constructor("ZodNanoID", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodNanoID.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodCUID = /*@__PURE__*/ $constructor("ZodCUID", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodCUID.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodCUID2 = /*@__PURE__*/ $constructor("ZodCUID2", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodCUID2.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodULID = /*@__PURE__*/ $constructor("ZodULID", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodULID.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodXID = /*@__PURE__*/ $constructor("ZodXID", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodXID.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodKSUID = /*@__PURE__*/ $constructor("ZodKSUID", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodKSUID.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodIPv4 = /*@__PURE__*/ $constructor("ZodIPv4", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodIPv4.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodIPv6 = /*@__PURE__*/ $constructor("ZodIPv6", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodIPv6.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodCIDRv4 = /*@__PURE__*/ $constructor("ZodCIDRv4", (inst, def) => {
	    $ZodCIDRv4.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodCIDRv6 = /*@__PURE__*/ $constructor("ZodCIDRv6", (inst, def) => {
	    $ZodCIDRv6.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodBase64 = /*@__PURE__*/ $constructor("ZodBase64", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodBase64.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodBase64URL = /*@__PURE__*/ $constructor("ZodBase64URL", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodBase64URL.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodE164 = /*@__PURE__*/ $constructor("ZodE164", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodE164.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodJWT = /*@__PURE__*/ $constructor("ZodJWT", (inst, def) => {
	    // ZodStringFormat.init(inst, def);
	    $ZodJWT.init(inst, def);
	    ZodStringFormat.init(inst, def);
	});
	const ZodUnknown = /*@__PURE__*/ $constructor("ZodUnknown", (inst, def) => {
	    $ZodUnknown.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor();
	});
	function unknown() {
	    return _unknown(ZodUnknown);
	}
	const ZodNever = /*@__PURE__*/ $constructor("ZodNever", (inst, def) => {
	    $ZodNever.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json);
	});
	function never(params) {
	    return _never(ZodNever, params);
	}
	const ZodArray = /*@__PURE__*/ $constructor("ZodArray", (inst, def) => {
	    $ZodArray.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
	    inst.element = def.element;
	    inst.min = (minLength, params) => inst.check(_minLength(minLength, params));
	    inst.nonempty = (params) => inst.check(_minLength(1, params));
	    inst.max = (maxLength, params) => inst.check(_maxLength(maxLength, params));
	    inst.length = (len, params) => inst.check(_length(len, params));
	    inst.unwrap = () => inst.element;
	});
	function array(element, params) {
	    return _array(ZodArray, element, params);
	}
	const ZodObject = /*@__PURE__*/ $constructor("ZodObject", (inst, def) => {
	    $ZodObjectJIT.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
	    defineLazy(inst, "shape", () => {
	        return def.shape;
	    });
	    inst.keyof = () => _enum(Object.keys(inst._zod.def.shape));
	    inst.catchall = (catchall) => inst.clone({ ...inst._zod.def, catchall: catchall });
	    inst.passthrough = () => inst.clone({ ...inst._zod.def, catchall: unknown() });
	    inst.loose = () => inst.clone({ ...inst._zod.def, catchall: unknown() });
	    inst.strict = () => inst.clone({ ...inst._zod.def, catchall: never() });
	    inst.strip = () => inst.clone({ ...inst._zod.def, catchall: undefined });
	    inst.extend = (incoming) => {
	        return extend$1(inst, incoming);
	    };
	    inst.safeExtend = (incoming) => {
	        return safeExtend(inst, incoming);
	    };
	    inst.merge = (other) => merge(inst, other);
	    inst.pick = (mask) => pick$1(inst, mask);
	    inst.omit = (mask) => omit$1(inst, mask);
	    inst.partial = (...args) => partial$1(ZodOptional, inst, args[0]);
	    inst.required = (...args) => required(ZodNonOptional, inst, args[0]);
	});
	function object$1(shape, params) {
	    const def = {
	        type: "object",
	        shape: shape ?? {},
	        ...normalizeParams(params),
	    };
	    return new ZodObject(def);
	}
	const ZodUnion = /*@__PURE__*/ $constructor("ZodUnion", (inst, def) => {
	    $ZodUnion.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
	    inst.options = def.options;
	});
	function union$1(options, params) {
	    return new ZodUnion({
	        type: "union",
	        options: options,
	        ...normalizeParams(params),
	    });
	}
	const ZodIntersection = /*@__PURE__*/ $constructor("ZodIntersection", (inst, def) => {
	    $ZodIntersection.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
	});
	function intersection$1(left, right) {
	    return new ZodIntersection({
	        type: "intersection",
	        left: left,
	        right: right,
	    });
	}
	const ZodEnum = /*@__PURE__*/ $constructor("ZodEnum", (inst, def) => {
	    $ZodEnum.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json);
	    inst.enum = def.entries;
	    inst.options = Object.values(def.entries);
	    const keys = new Set(Object.keys(def.entries));
	    inst.extract = (values, params) => {
	        const newEntries = {};
	        for (const value of values) {
	            if (keys.has(value)) {
	                newEntries[value] = def.entries[value];
	            }
	            else
	                throw new Error(`Key ${value} not found in enum`);
	        }
	        return new ZodEnum({
	            ...def,
	            checks: [],
	            ...normalizeParams(params),
	            entries: newEntries,
	        });
	    };
	    inst.exclude = (values, params) => {
	        const newEntries = { ...def.entries };
	        for (const value of values) {
	            if (keys.has(value)) {
	                delete newEntries[value];
	            }
	            else
	                throw new Error(`Key ${value} not found in enum`);
	        }
	        return new ZodEnum({
	            ...def,
	            checks: [],
	            ...normalizeParams(params),
	            entries: newEntries,
	        });
	    };
	});
	function _enum(values, params) {
	    const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
	    return new ZodEnum({
	        type: "enum",
	        entries,
	        ...normalizeParams(params),
	    });
	}
	const ZodTransform = /*@__PURE__*/ $constructor("ZodTransform", (inst, def) => {
	    $ZodTransform.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx);
	    inst._zod.parse = (payload, _ctx) => {
	        if (_ctx.direction === "backward") {
	            throw new $ZodEncodeError(inst.constructor.name);
	        }
	        payload.addIssue = (issue$1) => {
	            if (typeof issue$1 === "string") {
	                payload.issues.push(issue(issue$1, payload.value, def));
	            }
	            else {
	                // for Zod 3 backwards compatibility
	                const _issue = issue$1;
	                if (_issue.fatal)
	                    _issue.continue = false;
	                _issue.code ?? (_issue.code = "custom");
	                _issue.input ?? (_issue.input = payload.value);
	                _issue.inst ?? (_issue.inst = inst);
	                // _issue.continue ??= true;
	                payload.issues.push(issue(_issue));
	            }
	        };
	        const output = def.transform(payload.value, payload);
	        if (output instanceof Promise) {
	            return output.then((output) => {
	                payload.value = output;
	                return payload;
	            });
	        }
	        payload.value = output;
	        return payload;
	    };
	});
	function transform(fn) {
	    return new ZodTransform({
	        type: "transform",
	        transform: fn,
	    });
	}
	const ZodOptional = /*@__PURE__*/ $constructor("ZodOptional", (inst, def) => {
	    $ZodOptional.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	    inst.unwrap = () => inst._zod.def.innerType;
	});
	function optional(innerType) {
	    return new ZodOptional({
	        type: "optional",
	        innerType: innerType,
	    });
	}
	const ZodExactOptional = /*@__PURE__*/ $constructor("ZodExactOptional", (inst, def) => {
	    $ZodExactOptional.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	    inst.unwrap = () => inst._zod.def.innerType;
	});
	function exactOptional(innerType) {
	    return new ZodExactOptional({
	        type: "optional",
	        innerType: innerType,
	    });
	}
	const ZodNullable = /*@__PURE__*/ $constructor("ZodNullable", (inst, def) => {
	    $ZodNullable.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
	    inst.unwrap = () => inst._zod.def.innerType;
	});
	function nullable(innerType) {
	    return new ZodNullable({
	        type: "nullable",
	        innerType: innerType,
	    });
	}
	const ZodDefault = /*@__PURE__*/ $constructor("ZodDefault", (inst, def) => {
	    $ZodDefault.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
	    inst.unwrap = () => inst._zod.def.innerType;
	    inst.removeDefault = inst.unwrap;
	});
	function _default(innerType, defaultValue) {
	    return new ZodDefault({
	        type: "default",
	        innerType: innerType,
	        get defaultValue() {
	            return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
	        },
	    });
	}
	const ZodPrefault = /*@__PURE__*/ $constructor("ZodPrefault", (inst, def) => {
	    $ZodPrefault.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
	    inst.unwrap = () => inst._zod.def.innerType;
	});
	function prefault(innerType, defaultValue) {
	    return new ZodPrefault({
	        type: "prefault",
	        innerType: innerType,
	        get defaultValue() {
	            return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
	        },
	    });
	}
	const ZodNonOptional = /*@__PURE__*/ $constructor("ZodNonOptional", (inst, def) => {
	    $ZodNonOptional.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
	    inst.unwrap = () => inst._zod.def.innerType;
	});
	function nonoptional(innerType, params) {
	    return new ZodNonOptional({
	        type: "nonoptional",
	        innerType: innerType,
	        ...normalizeParams(params),
	    });
	}
	const ZodCatch = /*@__PURE__*/ $constructor("ZodCatch", (inst, def) => {
	    $ZodCatch.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
	    inst.unwrap = () => inst._zod.def.innerType;
	    inst.removeCatch = inst.unwrap;
	});
	function _catch(innerType, catchValue) {
	    return new ZodCatch({
	        type: "catch",
	        innerType: innerType,
	        catchValue: (typeof catchValue === "function" ? catchValue : () => catchValue),
	    });
	}
	const ZodPipe = /*@__PURE__*/ $constructor("ZodPipe", (inst, def) => {
	    $ZodPipe.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
	    inst.in = def.in;
	    inst.out = def.out;
	});
	function pipe(in_, out) {
	    return new ZodPipe({
	        type: "pipe",
	        in: in_,
	        out: out,
	        // ...util.normalizeParams(params),
	    });
	}
	const ZodReadonly = /*@__PURE__*/ $constructor("ZodReadonly", (inst, def) => {
	    $ZodReadonly.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
	    inst.unwrap = () => inst._zod.def.innerType;
	});
	function readonly(innerType) {
	    return new ZodReadonly({
	        type: "readonly",
	        innerType: innerType,
	    });
	}
	const ZodCustom = /*@__PURE__*/ $constructor("ZodCustom", (inst, def) => {
	    $ZodCustom.init(inst, def);
	    ZodType.init(inst, def);
	    inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx);
	});
	function refine(fn, _params = {}) {
	    return _refine(ZodCustom, fn, _params);
	}
	// superRefine
	function superRefine(fn) {
	    return _superRefine(fn);
	}

	const LoginPageModel = Backbone.Model.extend({
		//Fields error messages
		defaults: {
			username: "",
			password: "",
			form: "",
		},
		resetForm: function () {
			this.set({
				username: "",
				password: "",
				form: "",
			});
		},
		submitForm: function (username, password) {
			const result = LoginSchema.safeParse({ username, password });
			if (result.success) {
				return true;
			}

			let errorUsername = "";
			let errorPassword = "";
			let errorForm = "";
			result.error.issues.forEach(({ message, path }) => {
				const id = path?.[0];
				switch (id) {
					case "username":
						errorUsername = message;
						break;
					case "password":
						errorPassword = message;
						break;
					default:
						errorForm = message;
						break;
				}
			});
			this.set({
				username: errorUsername,
				password: errorPassword,
				form: errorForm,
			});

			return false;
		},
	});

	const LoginSchema = object$1({
		username: string().min(3, "Username must be at least 3 characters"),
		password: string().min(3, "Password must be at least 3 characters"),
	});

	// Current version.
	var VERSION = '1.13.7';

	// Establish the root object, `window` (`self`) in the browser, `global`
	// on the server, or `this` in some virtual machines. We use `self`
	// instead of `window` for `WebWorker` support.
	var root = (typeof self == 'object' && self.self === self && self) ||
	          (typeof global == 'object' && global.global === global && global) ||
	          Function('return this')() ||
	          {};

	// Save bytes in the minified (but not gzipped) version:
	var ArrayProto = Array.prototype, ObjProto = Object.prototype;
	var SymbolProto = typeof Symbol !== 'undefined' ? Symbol.prototype : null;

	// Create quick reference variables for speed access to core prototypes.
	var push = ArrayProto.push,
	    slice = ArrayProto.slice,
	    toString = ObjProto.toString,
	    hasOwnProperty = ObjProto.hasOwnProperty;

	// Modern feature detection.
	var supportsArrayBuffer = typeof ArrayBuffer !== 'undefined',
	    supportsDataView = typeof DataView !== 'undefined';

	// All **ECMAScript 5+** native function implementations that we hope to use
	// are declared here.
	var nativeIsArray = Array.isArray,
	    nativeKeys = Object.keys,
	    nativeCreate = Object.create,
	    nativeIsView = supportsArrayBuffer && ArrayBuffer.isView;

	// Create references to these builtin functions because we override them.
	var _isNaN = isNaN,
	    _isFinite = isFinite;

	// Keys in IE < 9 that won't be iterated by `for key in ...` and thus missed.
	var hasEnumBug = !{toString: null}.propertyIsEnumerable('toString');
	var nonEnumerableProps = ['valueOf', 'isPrototypeOf', 'toString',
	  'propertyIsEnumerable', 'hasOwnProperty', 'toLocaleString'];

	// The largest integer that can be represented exactly.
	var MAX_ARRAY_INDEX = Math.pow(2, 53) - 1;

	// Some functions take a variable number of arguments, or a few expected
	// arguments at the beginning and then a variable number of values to operate
	// on. This helper accumulates all remaining arguments past the function’s
	// argument length (or an explicit `startIndex`), into an array that becomes
	// the last argument. Similar to ES6’s "rest parameter".
	function restArguments(func, startIndex) {
	  startIndex = startIndex == null ? func.length - 1 : +startIndex;
	  return function() {
	    var length = Math.max(arguments.length - startIndex, 0),
	        rest = Array(length),
	        index = 0;
	    for (; index < length; index++) {
	      rest[index] = arguments[index + startIndex];
	    }
	    switch (startIndex) {
	      case 0: return func.call(this, rest);
	      case 1: return func.call(this, arguments[0], rest);
	      case 2: return func.call(this, arguments[0], arguments[1], rest);
	    }
	    var args = Array(startIndex + 1);
	    for (index = 0; index < startIndex; index++) {
	      args[index] = arguments[index];
	    }
	    args[startIndex] = rest;
	    return func.apply(this, args);
	  };
	}

	// Is a given variable an object?
	function isObject(obj) {
	  var type = typeof obj;
	  return type === 'function' || (type === 'object' && !!obj);
	}

	// Is a given value equal to null?
	function isNull(obj) {
	  return obj === null;
	}

	// Is a given variable undefined?
	function isUndefined(obj) {
	  return obj === void 0;
	}

	// Is a given value a boolean?
	function isBoolean(obj) {
	  return obj === true || obj === false || toString.call(obj) === '[object Boolean]';
	}

	// Is a given value a DOM element?
	function isElement(obj) {
	  return !!(obj && obj.nodeType === 1);
	}

	// Internal function for creating a `toString`-based type tester.
	function tagTester(name) {
	  var tag = '[object ' + name + ']';
	  return function(obj) {
	    return toString.call(obj) === tag;
	  };
	}

	var isString = tagTester('String');

	var isNumber = tagTester('Number');

	var isDate = tagTester('Date');

	var isRegExp = tagTester('RegExp');

	var isError = tagTester('Error');

	var isSymbol = tagTester('Symbol');

	var isArrayBuffer = tagTester('ArrayBuffer');

	var isFunction$1 = tagTester('Function');

	// Optimize `isFunction` if appropriate. Work around some `typeof` bugs in old
	// v8, IE 11 (#1621), Safari 8 (#1929), and PhantomJS (#2236).
	var nodelist = root.document && root.document.childNodes;
	if (typeof /./ != 'function' && typeof Int8Array != 'object' && typeof nodelist != 'function') {
	  isFunction$1 = function(obj) {
	    return typeof obj == 'function' || false;
	  };
	}

	var isFunction = isFunction$1;

	var hasObjectTag = tagTester('Object');

	// In IE 10 - Edge 13, `DataView` has string tag `'[object Object]'`.
	// In IE 11, the most common among them, this problem also applies to
	// `Map`, `WeakMap` and `Set`.
	// Also, there are cases where an application can override the native
	// `DataView` object, in cases like that we can't use the constructor
	// safely and should just rely on alternate `DataView` checks
	var hasDataViewBug = (
	      supportsDataView && (!/\[native code\]/.test(String(DataView)) || hasObjectTag(new DataView(new ArrayBuffer(8))))
	    ),
	    isIE11 = (typeof Map !== 'undefined' && hasObjectTag(new Map));

	var isDataView$1 = tagTester('DataView');

	// In IE 10 - Edge 13, we need a different heuristic
	// to determine whether an object is a `DataView`.
	// Also, in cases where the native `DataView` is
	// overridden we can't rely on the tag itself.
	function alternateIsDataView(obj) {
	  return obj != null && isFunction(obj.getInt8) && isArrayBuffer(obj.buffer);
	}

	var isDataView = (hasDataViewBug ? alternateIsDataView : isDataView$1);

	// Is a given value an array?
	// Delegates to ECMA5's native `Array.isArray`.
	var isArray = nativeIsArray || tagTester('Array');

	// Internal function to check whether `key` is an own property name of `obj`.
	function has$1(obj, key) {
	  return obj != null && hasOwnProperty.call(obj, key);
	}

	var isArguments$1 = tagTester('Arguments');

	// Define a fallback version of the method in browsers (ahem, IE < 9), where
	// there isn't any inspectable "Arguments" type.
	(function() {
	  if (!isArguments$1(arguments)) {
	    isArguments$1 = function(obj) {
	      return has$1(obj, 'callee');
	    };
	  }
	}());

	var isArguments = isArguments$1;

	// Is a given object a finite number?
	function isFinite$1(obj) {
	  return !isSymbol(obj) && _isFinite(obj) && !isNaN(parseFloat(obj));
	}

	// Is the given value `NaN`?
	function isNaN$1(obj) {
	  return isNumber(obj) && _isNaN(obj);
	}

	// Predicate-generating function. Often useful outside of Underscore.
	function constant(value) {
	  return function() {
	    return value;
	  };
	}

	// Common internal logic for `isArrayLike` and `isBufferLike`.
	function createSizePropertyCheck(getSizeProperty) {
	  return function(collection) {
	    var sizeProperty = getSizeProperty(collection);
	    return typeof sizeProperty == 'number' && sizeProperty >= 0 && sizeProperty <= MAX_ARRAY_INDEX;
	  }
	}

	// Internal helper to generate a function to obtain property `key` from `obj`.
	function shallowProperty(key) {
	  return function(obj) {
	    return obj == null ? void 0 : obj[key];
	  };
	}

	// Internal helper to obtain the `byteLength` property of an object.
	var getByteLength = shallowProperty('byteLength');

	// Internal helper to determine whether we should spend extensive checks against
	// `ArrayBuffer` et al.
	var isBufferLike = createSizePropertyCheck(getByteLength);

	// Is a given value a typed array?
	var typedArrayPattern = /\[object ((I|Ui)nt(8|16|32)|Float(32|64)|Uint8Clamped|Big(I|Ui)nt64)Array\]/;
	function isTypedArray$1(obj) {
	  // `ArrayBuffer.isView` is the most future-proof, so use it when available.
	  // Otherwise, fall back on the above regular expression.
	  return nativeIsView ? (nativeIsView(obj) && !isDataView(obj)) :
	                isBufferLike(obj) && typedArrayPattern.test(toString.call(obj));
	}

	var isTypedArray = supportsArrayBuffer ? isTypedArray$1 : constant(false);

	// Internal helper to obtain the `length` property of an object.
	var getLength = shallowProperty('length');

	// Internal helper to create a simple lookup structure.
	// `collectNonEnumProps` used to depend on `_.contains`, but this led to
	// circular imports. `emulatedSet` is a one-off solution that only works for
	// arrays of strings.
	function emulatedSet(keys) {
	  var hash = {};
	  for (var l = keys.length, i = 0; i < l; ++i) hash[keys[i]] = true;
	  return {
	    contains: function(key) { return hash[key] === true; },
	    push: function(key) {
	      hash[key] = true;
	      return keys.push(key);
	    }
	  };
	}

	// Internal helper. Checks `keys` for the presence of keys in IE < 9 that won't
	// be iterated by `for key in ...` and thus missed. Extends `keys` in place if
	// needed.
	function collectNonEnumProps(obj, keys) {
	  keys = emulatedSet(keys);
	  var nonEnumIdx = nonEnumerableProps.length;
	  var constructor = obj.constructor;
	  var proto = (isFunction(constructor) && constructor.prototype) || ObjProto;

	  // Constructor is a special case.
	  var prop = 'constructor';
	  if (has$1(obj, prop) && !keys.contains(prop)) keys.push(prop);

	  while (nonEnumIdx--) {
	    prop = nonEnumerableProps[nonEnumIdx];
	    if (prop in obj && obj[prop] !== proto[prop] && !keys.contains(prop)) {
	      keys.push(prop);
	    }
	  }
	}

	// Retrieve the names of an object's own properties.
	// Delegates to **ECMAScript 5**'s native `Object.keys`.
	function keys(obj) {
	  if (!isObject(obj)) return [];
	  if (nativeKeys) return nativeKeys(obj);
	  var keys = [];
	  for (var key in obj) if (has$1(obj, key)) keys.push(key);
	  // Ahem, IE < 9.
	  if (hasEnumBug) collectNonEnumProps(obj, keys);
	  return keys;
	}

	// Is a given array, string, or object empty?
	// An "empty" object has no enumerable own-properties.
	function isEmpty(obj) {
	  if (obj == null) return true;
	  // Skip the more expensive `toString`-based type checks if `obj` has no
	  // `.length`.
	  var length = getLength(obj);
	  if (typeof length == 'number' && (
	    isArray(obj) || isString(obj) || isArguments(obj)
	  )) return length === 0;
	  return getLength(keys(obj)) === 0;
	}

	// Returns whether an object has a given set of `key:value` pairs.
	function isMatch(object, attrs) {
	  var _keys = keys(attrs), length = _keys.length;
	  if (object == null) return !length;
	  var obj = Object(object);
	  for (var i = 0; i < length; i++) {
	    var key = _keys[i];
	    if (attrs[key] !== obj[key] || !(key in obj)) return false;
	  }
	  return true;
	}

	// If Underscore is called as a function, it returns a wrapped object that can
	// be used OO-style. This wrapper holds altered versions of all functions added
	// through `_.mixin`. Wrapped objects may be chained.
	function _$2(obj) {
	  if (obj instanceof _$2) return obj;
	  if (!(this instanceof _$2)) return new _$2(obj);
	  this._wrapped = obj;
	}

	_$2.VERSION = VERSION;

	// Extracts the result from a wrapped and chained object.
	_$2.prototype.value = function() {
	  return this._wrapped;
	};

	// Provide unwrapping proxies for some methods used in engine operations
	// such as arithmetic and JSON stringification.
	_$2.prototype.valueOf = _$2.prototype.toJSON = _$2.prototype.value;

	_$2.prototype.toString = function() {
	  return String(this._wrapped);
	};

	// Internal function to wrap or shallow-copy an ArrayBuffer,
	// typed array or DataView to a new view, reusing the buffer.
	function toBufferView(bufferSource) {
	  return new Uint8Array(
	    bufferSource.buffer || bufferSource,
	    bufferSource.byteOffset || 0,
	    getByteLength(bufferSource)
	  );
	}

	// We use this string twice, so give it a name for minification.
	var tagDataView = '[object DataView]';

	// Internal recursive comparison function for `_.isEqual`.
	function eq(a, b, aStack, bStack) {
	  // Identical objects are equal. `0 === -0`, but they aren't identical.
	  // See the [Harmony `egal` proposal](https://wiki.ecmascript.org/doku.php?id=harmony:egal).
	  if (a === b) return a !== 0 || 1 / a === 1 / b;
	  // `null` or `undefined` only equal to itself (strict comparison).
	  if (a == null || b == null) return false;
	  // `NaN`s are equivalent, but non-reflexive.
	  if (a !== a) return b !== b;
	  // Exhaust primitive checks
	  var type = typeof a;
	  if (type !== 'function' && type !== 'object' && typeof b != 'object') return false;
	  return deepEq(a, b, aStack, bStack);
	}

	// Internal recursive comparison function for `_.isEqual`.
	function deepEq(a, b, aStack, bStack) {
	  // Unwrap any wrapped objects.
	  if (a instanceof _$2) a = a._wrapped;
	  if (b instanceof _$2) b = b._wrapped;
	  // Compare `[[Class]]` names.
	  var className = toString.call(a);
	  if (className !== toString.call(b)) return false;
	  // Work around a bug in IE 10 - Edge 13.
	  if (hasDataViewBug && className == '[object Object]' && isDataView(a)) {
	    if (!isDataView(b)) return false;
	    className = tagDataView;
	  }
	  switch (className) {
	    // These types are compared by value.
	    case '[object RegExp]':
	      // RegExps are coerced to strings for comparison (Note: '' + /a/i === '/a/i')
	    case '[object String]':
	      // Primitives and their corresponding object wrappers are equivalent; thus, `"5"` is
	      // equivalent to `new String("5")`.
	      return '' + a === '' + b;
	    case '[object Number]':
	      // `NaN`s are equivalent, but non-reflexive.
	      // Object(NaN) is equivalent to NaN.
	      if (+a !== +a) return +b !== +b;
	      // An `egal` comparison is performed for other numeric values.
	      return +a === 0 ? 1 / +a === 1 / b : +a === +b;
	    case '[object Date]':
	    case '[object Boolean]':
	      // Coerce dates and booleans to numeric primitive values. Dates are compared by their
	      // millisecond representations. Note that invalid dates with millisecond representations
	      // of `NaN` are not equivalent.
	      return +a === +b;
	    case '[object Symbol]':
	      return SymbolProto.valueOf.call(a) === SymbolProto.valueOf.call(b);
	    case '[object ArrayBuffer]':
	    case tagDataView:
	      // Coerce to typed array so we can fall through.
	      return deepEq(toBufferView(a), toBufferView(b), aStack, bStack);
	  }

	  var areArrays = className === '[object Array]';
	  if (!areArrays && isTypedArray(a)) {
	      var byteLength = getByteLength(a);
	      if (byteLength !== getByteLength(b)) return false;
	      if (a.buffer === b.buffer && a.byteOffset === b.byteOffset) return true;
	      areArrays = true;
	  }
	  if (!areArrays) {
	    if (typeof a != 'object' || typeof b != 'object') return false;

	    // Objects with different constructors are not equivalent, but `Object`s or `Array`s
	    // from different frames are.
	    var aCtor = a.constructor, bCtor = b.constructor;
	    if (aCtor !== bCtor && !(isFunction(aCtor) && aCtor instanceof aCtor &&
	                             isFunction(bCtor) && bCtor instanceof bCtor)
	                        && ('constructor' in a && 'constructor' in b)) {
	      return false;
	    }
	  }
	  // Assume equality for cyclic structures. The algorithm for detecting cyclic
	  // structures is adapted from ES 5.1 section 15.12.3, abstract operation `JO`.

	  // Initializing stack of traversed objects.
	  // It's done here since we only need them for objects and arrays comparison.
	  aStack = aStack || [];
	  bStack = bStack || [];
	  var length = aStack.length;
	  while (length--) {
	    // Linear search. Performance is inversely proportional to the number of
	    // unique nested structures.
	    if (aStack[length] === a) return bStack[length] === b;
	  }

	  // Add the first object to the stack of traversed objects.
	  aStack.push(a);
	  bStack.push(b);

	  // Recursively compare objects and arrays.
	  if (areArrays) {
	    // Compare array lengths to determine if a deep comparison is necessary.
	    length = a.length;
	    if (length !== b.length) return false;
	    // Deep compare the contents, ignoring non-numeric properties.
	    while (length--) {
	      if (!eq(a[length], b[length], aStack, bStack)) return false;
	    }
	  } else {
	    // Deep compare objects.
	    var _keys = keys(a), key;
	    length = _keys.length;
	    // Ensure that both objects contain the same number of properties before comparing deep equality.
	    if (keys(b).length !== length) return false;
	    while (length--) {
	      // Deep compare each member
	      key = _keys[length];
	      if (!(has$1(b, key) && eq(a[key], b[key], aStack, bStack))) return false;
	    }
	  }
	  // Remove the first object from the stack of traversed objects.
	  aStack.pop();
	  bStack.pop();
	  return true;
	}

	// Perform a deep comparison to check if two objects are equal.
	function isEqual(a, b) {
	  return eq(a, b);
	}

	// Retrieve all the enumerable property names of an object.
	function allKeys(obj) {
	  if (!isObject(obj)) return [];
	  var keys = [];
	  for (var key in obj) keys.push(key);
	  // Ahem, IE < 9.
	  if (hasEnumBug) collectNonEnumProps(obj, keys);
	  return keys;
	}

	// Since the regular `Object.prototype.toString` type tests don't work for
	// some types in IE 11, we use a fingerprinting heuristic instead, based
	// on the methods. It's not great, but it's the best we got.
	// The fingerprint method lists are defined below.
	function ie11fingerprint(methods) {
	  var length = getLength(methods);
	  return function(obj) {
	    if (obj == null) return false;
	    // `Map`, `WeakMap` and `Set` have no enumerable keys.
	    var keys = allKeys(obj);
	    if (getLength(keys)) return false;
	    for (var i = 0; i < length; i++) {
	      if (!isFunction(obj[methods[i]])) return false;
	    }
	    // If we are testing against `WeakMap`, we need to ensure that
	    // `obj` doesn't have a `forEach` method in order to distinguish
	    // it from a regular `Map`.
	    return methods !== weakMapMethods || !isFunction(obj[forEachName]);
	  };
	}

	// In the interest of compact minification, we write
	// each string in the fingerprints only once.
	var forEachName = 'forEach',
	    hasName = 'has',
	    commonInit = ['clear', 'delete'],
	    mapTail = ['get', hasName, 'set'];

	// `Map`, `WeakMap` and `Set` each have slightly different
	// combinations of the above sublists.
	var mapMethods = commonInit.concat(forEachName, mapTail),
	    weakMapMethods = commonInit.concat(mapTail),
	    setMethods = ['add'].concat(commonInit, forEachName, hasName);

	var isMap = isIE11 ? ie11fingerprint(mapMethods) : tagTester('Map');

	var isWeakMap = isIE11 ? ie11fingerprint(weakMapMethods) : tagTester('WeakMap');

	var isSet = isIE11 ? ie11fingerprint(setMethods) : tagTester('Set');

	var isWeakSet = tagTester('WeakSet');

	// Retrieve the values of an object's properties.
	function values(obj) {
	  var _keys = keys(obj);
	  var length = _keys.length;
	  var values = Array(length);
	  for (var i = 0; i < length; i++) {
	    values[i] = obj[_keys[i]];
	  }
	  return values;
	}

	// Convert an object into a list of `[key, value]` pairs.
	// The opposite of `_.object` with one argument.
	function pairs(obj) {
	  var _keys = keys(obj);
	  var length = _keys.length;
	  var pairs = Array(length);
	  for (var i = 0; i < length; i++) {
	    pairs[i] = [_keys[i], obj[_keys[i]]];
	  }
	  return pairs;
	}

	// Invert the keys and values of an object. The values must be serializable.
	function invert(obj) {
	  var result = {};
	  var _keys = keys(obj);
	  for (var i = 0, length = _keys.length; i < length; i++) {
	    result[obj[_keys[i]]] = _keys[i];
	  }
	  return result;
	}

	// Return a sorted list of the function names available on the object.
	function functions(obj) {
	  var names = [];
	  for (var key in obj) {
	    if (isFunction(obj[key])) names.push(key);
	  }
	  return names.sort();
	}

	// An internal function for creating assigner functions.
	function createAssigner(keysFunc, defaults) {
	  return function(obj) {
	    var length = arguments.length;
	    if (defaults) obj = Object(obj);
	    if (length < 2 || obj == null) return obj;
	    for (var index = 1; index < length; index++) {
	      var source = arguments[index],
	          keys = keysFunc(source),
	          l = keys.length;
	      for (var i = 0; i < l; i++) {
	        var key = keys[i];
	        if (!defaults || obj[key] === void 0) obj[key] = source[key];
	      }
	    }
	    return obj;
	  };
	}

	// Extend a given object with all the properties in passed-in object(s).
	var extend = createAssigner(allKeys);

	// Assigns a given object with all the own properties in the passed-in
	// object(s).
	// (https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/assign)
	var extendOwn = createAssigner(keys);

	// Fill in a given object with default properties.
	var defaults = createAssigner(allKeys, true);

	// Create a naked function reference for surrogate-prototype-swapping.
	function ctor() {
	  return function(){};
	}

	// An internal function for creating a new object that inherits from another.
	function baseCreate(prototype) {
	  if (!isObject(prototype)) return {};
	  if (nativeCreate) return nativeCreate(prototype);
	  var Ctor = ctor();
	  Ctor.prototype = prototype;
	  var result = new Ctor;
	  Ctor.prototype = null;
	  return result;
	}

	// Creates an object that inherits from the given prototype object.
	// If additional properties are provided then they will be added to the
	// created object.
	function create(prototype, props) {
	  var result = baseCreate(prototype);
	  if (props) extendOwn(result, props);
	  return result;
	}

	// Create a (shallow-cloned) duplicate of an object.
	function clone(obj) {
	  if (!isObject(obj)) return obj;
	  return isArray(obj) ? obj.slice() : extend({}, obj);
	}

	// Invokes `interceptor` with the `obj` and then returns `obj`.
	// The primary purpose of this method is to "tap into" a method chain, in
	// order to perform operations on intermediate results within the chain.
	function tap(obj, interceptor) {
	  interceptor(obj);
	  return obj;
	}

	// Normalize a (deep) property `path` to array.
	// Like `_.iteratee`, this function can be customized.
	function toPath$1(path) {
	  return isArray(path) ? path : [path];
	}
	_$2.toPath = toPath$1;

	// Internal wrapper for `_.toPath` to enable minification.
	// Similar to `cb` for `_.iteratee`.
	function toPath(path) {
	  return _$2.toPath(path);
	}

	// Internal function to obtain a nested property in `obj` along `path`.
	function deepGet(obj, path) {
	  var length = path.length;
	  for (var i = 0; i < length; i++) {
	    if (obj == null) return void 0;
	    obj = obj[path[i]];
	  }
	  return length ? obj : void 0;
	}

	// Get the value of the (deep) property on `path` from `object`.
	// If any property in `path` does not exist or if the value is
	// `undefined`, return `defaultValue` instead.
	// The `path` is normalized through `_.toPath`.
	function get(object, path, defaultValue) {
	  var value = deepGet(object, toPath(path));
	  return isUndefined(value) ? defaultValue : value;
	}

	// Shortcut function for checking if an object has a given property directly on
	// itself (in other words, not on a prototype). Unlike the internal `has`
	// function, this public version can also traverse nested properties.
	function has(obj, path) {
	  path = toPath(path);
	  var length = path.length;
	  for (var i = 0; i < length; i++) {
	    var key = path[i];
	    if (!has$1(obj, key)) return false;
	    obj = obj[key];
	  }
	  return !!length;
	}

	// Keep the identity function around for default iteratees.
	function identity(value) {
	  return value;
	}

	// Returns a predicate for checking whether an object has a given set of
	// `key:value` pairs.
	function matcher(attrs) {
	  attrs = extendOwn({}, attrs);
	  return function(obj) {
	    return isMatch(obj, attrs);
	  };
	}

	// Creates a function that, when passed an object, will traverse that object’s
	// properties down the given `path`, specified as an array of keys or indices.
	function property(path) {
	  path = toPath(path);
	  return function(obj) {
	    return deepGet(obj, path);
	  };
	}

	// Internal function that returns an efficient (for current engines) version
	// of the passed-in callback, to be repeatedly applied in other Underscore
	// functions.
	function optimizeCb(func, context, argCount) {
	  if (context === void 0) return func;
	  switch (argCount == null ? 3 : argCount) {
	    case 1: return function(value) {
	      return func.call(context, value);
	    };
	    // The 2-argument case is omitted because we’re not using it.
	    case 3: return function(value, index, collection) {
	      return func.call(context, value, index, collection);
	    };
	    case 4: return function(accumulator, value, index, collection) {
	      return func.call(context, accumulator, value, index, collection);
	    };
	  }
	  return function() {
	    return func.apply(context, arguments);
	  };
	}

	// An internal function to generate callbacks that can be applied to each
	// element in a collection, returning the desired result — either `_.identity`,
	// an arbitrary callback, a property matcher, or a property accessor.
	function baseIteratee(value, context, argCount) {
	  if (value == null) return identity;
	  if (isFunction(value)) return optimizeCb(value, context, argCount);
	  if (isObject(value) && !isArray(value)) return matcher(value);
	  return property(value);
	}

	// External wrapper for our callback generator. Users may customize
	// `_.iteratee` if they want additional predicate/iteratee shorthand styles.
	// This abstraction hides the internal-only `argCount` argument.
	function iteratee(value, context) {
	  return baseIteratee(value, context, Infinity);
	}
	_$2.iteratee = iteratee;

	// The function we call internally to generate a callback. It invokes
	// `_.iteratee` if overridden, otherwise `baseIteratee`.
	function cb(value, context, argCount) {
	  if (_$2.iteratee !== iteratee) return _$2.iteratee(value, context);
	  return baseIteratee(value, context, argCount);
	}

	// Returns the results of applying the `iteratee` to each element of `obj`.
	// In contrast to `_.map` it returns an object.
	function mapObject(obj, iteratee, context) {
	  iteratee = cb(iteratee, context);
	  var _keys = keys(obj),
	      length = _keys.length,
	      results = {};
	  for (var index = 0; index < length; index++) {
	    var currentKey = _keys[index];
	    results[currentKey] = iteratee(obj[currentKey], currentKey, obj);
	  }
	  return results;
	}

	// Predicate-generating function. Often useful outside of Underscore.
	function noop(){}

	// Generates a function for a given object that returns a given property.
	function propertyOf(obj) {
	  if (obj == null) return noop;
	  return function(path) {
	    return get(obj, path);
	  };
	}

	// Run a function **n** times.
	function times(n, iteratee, context) {
	  var accum = Array(Math.max(0, n));
	  iteratee = optimizeCb(iteratee, context, 1);
	  for (var i = 0; i < n; i++) accum[i] = iteratee(i);
	  return accum;
	}

	// Return a random integer between `min` and `max` (inclusive).
	function random(min, max) {
	  if (max == null) {
	    max = min;
	    min = 0;
	  }
	  return min + Math.floor(Math.random() * (max - min + 1));
	}

	// A (possibly faster) way to get the current timestamp as an integer.
	var now = Date.now || function() {
	  return new Date().getTime();
	};

	// Internal helper to generate functions for escaping and unescaping strings
	// to/from HTML interpolation.
	function createEscaper(map) {
	  var escaper = function(match) {
	    return map[match];
	  };
	  // Regexes for identifying a key that needs to be escaped.
	  var source = '(?:' + keys(map).join('|') + ')';
	  var testRegexp = RegExp(source);
	  var replaceRegexp = RegExp(source, 'g');
	  return function(string) {
	    string = string == null ? '' : '' + string;
	    return testRegexp.test(string) ? string.replace(replaceRegexp, escaper) : string;
	  };
	}

	// Internal list of HTML entities for escaping.
	var escapeMap = {
	  '&': '&amp;',
	  '<': '&lt;',
	  '>': '&gt;',
	  '"': '&quot;',
	  "'": '&#x27;',
	  '`': '&#x60;'
	};

	// Function for escaping strings to HTML interpolation.
	var escape = createEscaper(escapeMap);

	// Internal list of HTML entities for unescaping.
	var unescapeMap = invert(escapeMap);

	// Function for unescaping strings from HTML interpolation.
	var unescape = createEscaper(unescapeMap);

	// By default, Underscore uses ERB-style template delimiters. Change the
	// following template settings to use alternative delimiters.
	var templateSettings = _$2.templateSettings = {
	  evaluate: /<%([\s\S]+?)%>/g,
	  interpolate: /<%=([\s\S]+?)%>/g,
	  escape: /<%-([\s\S]+?)%>/g
	};

	// When customizing `_.templateSettings`, if you don't want to define an
	// interpolation, evaluation or escaping regex, we need one that is
	// guaranteed not to match.
	var noMatch = /(.)^/;

	// Certain characters need to be escaped so that they can be put into a
	// string literal.
	var escapes = {
	  "'": "'",
	  '\\': '\\',
	  '\r': 'r',
	  '\n': 'n',
	  '\u2028': 'u2028',
	  '\u2029': 'u2029'
	};

	var escapeRegExp = /\\|'|\r|\n|\u2028|\u2029/g;

	function escapeChar(match) {
	  return '\\' + escapes[match];
	}

	// In order to prevent third-party code injection through
	// `_.templateSettings.variable`, we test it against the following regular
	// expression. It is intentionally a bit more liberal than just matching valid
	// identifiers, but still prevents possible loopholes through defaults or
	// destructuring assignment.
	var bareIdentifier = /^\s*(\w|\$)+\s*$/;

	// JavaScript micro-templating, similar to John Resig's implementation.
	// Underscore templating handles arbitrary delimiters, preserves whitespace,
	// and correctly escapes quotes within interpolated code.
	// NB: `oldSettings` only exists for backwards compatibility.
	function template(text, settings, oldSettings) {
	  if (!settings && oldSettings) settings = oldSettings;
	  settings = defaults({}, settings, _$2.templateSettings);

	  // Combine delimiters into one regular expression via alternation.
	  var matcher = RegExp([
	    (settings.escape || noMatch).source,
	    (settings.interpolate || noMatch).source,
	    (settings.evaluate || noMatch).source
	  ].join('|') + '|$', 'g');

	  // Compile the template source, escaping string literals appropriately.
	  var index = 0;
	  var source = "__p+='";
	  text.replace(matcher, function(match, escape, interpolate, evaluate, offset) {
	    source += text.slice(index, offset).replace(escapeRegExp, escapeChar);
	    index = offset + match.length;

	    if (escape) {
	      source += "'+\n((__t=(" + escape + "))==null?'':_.escape(__t))+\n'";
	    } else if (interpolate) {
	      source += "'+\n((__t=(" + interpolate + "))==null?'':__t)+\n'";
	    } else if (evaluate) {
	      source += "';\n" + evaluate + "\n__p+='";
	    }

	    // Adobe VMs need the match returned to produce the correct offset.
	    return match;
	  });
	  source += "';\n";

	  var argument = settings.variable;
	  if (argument) {
	    // Insure against third-party code injection. (CVE-2021-23358)
	    if (!bareIdentifier.test(argument)) throw new Error(
	      'variable is not a bare identifier: ' + argument
	    );
	  } else {
	    // If a variable is not specified, place data values in local scope.
	    source = 'with(obj||{}){\n' + source + '}\n';
	    argument = 'obj';
	  }

	  source = "var __t,__p='',__j=Array.prototype.join," +
	    "print=function(){__p+=__j.call(arguments,'');};\n" +
	    source + 'return __p;\n';

	  var render;
	  try {
	    render = new Function(argument, '_', source);
	  } catch (e) {
	    e.source = source;
	    throw e;
	  }

	  var template = function(data) {
	    return render.call(this, data, _$2);
	  };

	  // Provide the compiled source as a convenience for precompilation.
	  template.source = 'function(' + argument + '){\n' + source + '}';

	  return template;
	}

	// Traverses the children of `obj` along `path`. If a child is a function, it
	// is invoked with its parent as context. Returns the value of the final
	// child, or `fallback` if any child is undefined.
	function result(obj, path, fallback) {
	  path = toPath(path);
	  var length = path.length;
	  if (!length) {
	    return isFunction(fallback) ? fallback.call(obj) : fallback;
	  }
	  for (var i = 0; i < length; i++) {
	    var prop = obj == null ? void 0 : obj[path[i]];
	    if (prop === void 0) {
	      prop = fallback;
	      i = length; // Ensure we don't continue iterating.
	    }
	    obj = isFunction(prop) ? prop.call(obj) : prop;
	  }
	  return obj;
	}

	// Generate a unique integer id (unique within the entire client session).
	// Useful for temporary DOM ids.
	var idCounter = 0;
	function uniqueId(prefix) {
	  var id = ++idCounter + '';
	  return prefix ? prefix + id : id;
	}

	// Start chaining a wrapped Underscore object.
	function chain(obj) {
	  var instance = _$2(obj);
	  instance._chain = true;
	  return instance;
	}

	// Internal function to execute `sourceFunc` bound to `context` with optional
	// `args`. Determines whether to execute a function as a constructor or as a
	// normal function.
	function executeBound(sourceFunc, boundFunc, context, callingContext, args) {
	  if (!(callingContext instanceof boundFunc)) return sourceFunc.apply(context, args);
	  var self = baseCreate(sourceFunc.prototype);
	  var result = sourceFunc.apply(self, args);
	  if (isObject(result)) return result;
	  return self;
	}

	// Partially apply a function by creating a version that has had some of its
	// arguments pre-filled, without changing its dynamic `this` context. `_` acts
	// as a placeholder by default, allowing any combination of arguments to be
	// pre-filled. Set `_.partial.placeholder` for a custom placeholder argument.
	var partial = restArguments(function(func, boundArgs) {
	  var placeholder = partial.placeholder;
	  var bound = function() {
	    var position = 0, length = boundArgs.length;
	    var args = Array(length);
	    for (var i = 0; i < length; i++) {
	      args[i] = boundArgs[i] === placeholder ? arguments[position++] : boundArgs[i];
	    }
	    while (position < arguments.length) args.push(arguments[position++]);
	    return executeBound(func, bound, this, this, args);
	  };
	  return bound;
	});

	partial.placeholder = _$2;

	// Create a function bound to a given object (assigning `this`, and arguments,
	// optionally).
	var bind = restArguments(function(func, context, args) {
	  if (!isFunction(func)) throw new TypeError('Bind must be called on a function');
	  var bound = restArguments(function(callArgs) {
	    return executeBound(func, bound, context, this, args.concat(callArgs));
	  });
	  return bound;
	});

	// Internal helper for collection methods to determine whether a collection
	// should be iterated as an array or as an object.
	// Related: https://people.mozilla.org/~jorendorff/es6-draft.html#sec-tolength
	// Avoids a very nasty iOS 8 JIT bug on ARM-64. #2094
	var isArrayLike = createSizePropertyCheck(getLength);

	// Internal implementation of a recursive `flatten` function.
	function flatten$1(input, depth, strict, output) {
	  output = output || [];
	  if (!depth && depth !== 0) {
	    depth = Infinity;
	  } else if (depth <= 0) {
	    return output.concat(input);
	  }
	  var idx = output.length;
	  for (var i = 0, length = getLength(input); i < length; i++) {
	    var value = input[i];
	    if (isArrayLike(value) && (isArray(value) || isArguments(value))) {
	      // Flatten current level of array or arguments object.
	      if (depth > 1) {
	        flatten$1(value, depth - 1, strict, output);
	        idx = output.length;
	      } else {
	        var j = 0, len = value.length;
	        while (j < len) output[idx++] = value[j++];
	      }
	    } else if (!strict) {
	      output[idx++] = value;
	    }
	  }
	  return output;
	}

	// Bind a number of an object's methods to that object. Remaining arguments
	// are the method names to be bound. Useful for ensuring that all callbacks
	// defined on an object belong to it.
	var bindAll = restArguments(function(obj, keys) {
	  keys = flatten$1(keys, false, false);
	  var index = keys.length;
	  if (index < 1) throw new Error('bindAll must be passed function names');
	  while (index--) {
	    var key = keys[index];
	    obj[key] = bind(obj[key], obj);
	  }
	  return obj;
	});

	// Memoize an expensive function by storing its results.
	function memoize(func, hasher) {
	  var memoize = function(key) {
	    var cache = memoize.cache;
	    var address = '' + (hasher ? hasher.apply(this, arguments) : key);
	    if (!has$1(cache, address)) cache[address] = func.apply(this, arguments);
	    return cache[address];
	  };
	  memoize.cache = {};
	  return memoize;
	}

	// Delays a function for the given number of milliseconds, and then calls
	// it with the arguments supplied.
	var delay = restArguments(function(func, wait, args) {
	  return setTimeout(function() {
	    return func.apply(null, args);
	  }, wait);
	});

	// Defers a function, scheduling it to run after the current call stack has
	// cleared.
	var defer = partial(delay, _$2, 1);

	// Returns a function, that, when invoked, will only be triggered at most once
	// during a given window of time. Normally, the throttled function will run
	// as much as it can, without ever going more than once per `wait` duration;
	// but if you'd like to disable the execution on the leading edge, pass
	// `{leading: false}`. To disable execution on the trailing edge, ditto.
	function throttle(func, wait, options) {
	  var timeout, context, args, result;
	  var previous = 0;
	  if (!options) options = {};

	  var later = function() {
	    previous = options.leading === false ? 0 : now();
	    timeout = null;
	    result = func.apply(context, args);
	    if (!timeout) context = args = null;
	  };

	  var throttled = function() {
	    var _now = now();
	    if (!previous && options.leading === false) previous = _now;
	    var remaining = wait - (_now - previous);
	    context = this;
	    args = arguments;
	    if (remaining <= 0 || remaining > wait) {
	      if (timeout) {
	        clearTimeout(timeout);
	        timeout = null;
	      }
	      previous = _now;
	      result = func.apply(context, args);
	      if (!timeout) context = args = null;
	    } else if (!timeout && options.trailing !== false) {
	      timeout = setTimeout(later, remaining);
	    }
	    return result;
	  };

	  throttled.cancel = function() {
	    clearTimeout(timeout);
	    previous = 0;
	    timeout = context = args = null;
	  };

	  return throttled;
	}

	// When a sequence of calls of the returned function ends, the argument
	// function is triggered. The end of a sequence is defined by the `wait`
	// parameter. If `immediate` is passed, the argument function will be
	// triggered at the beginning of the sequence instead of at the end.
	function debounce(func, wait, immediate) {
	  var timeout, previous, args, result, context;

	  var later = function() {
	    var passed = now() - previous;
	    if (wait > passed) {
	      timeout = setTimeout(later, wait - passed);
	    } else {
	      timeout = null;
	      if (!immediate) result = func.apply(context, args);
	      // This check is needed because `func` can recursively invoke `debounced`.
	      if (!timeout) args = context = null;
	    }
	  };

	  var debounced = restArguments(function(_args) {
	    context = this;
	    args = _args;
	    previous = now();
	    if (!timeout) {
	      timeout = setTimeout(later, wait);
	      if (immediate) result = func.apply(context, args);
	    }
	    return result;
	  });

	  debounced.cancel = function() {
	    clearTimeout(timeout);
	    timeout = args = context = null;
	  };

	  return debounced;
	}

	// Returns the first function passed as an argument to the second,
	// allowing you to adjust arguments, run code before and after, and
	// conditionally execute the original function.
	function wrap(func, wrapper) {
	  return partial(wrapper, func);
	}

	// Returns a negated version of the passed-in predicate.
	function negate(predicate) {
	  return function() {
	    return !predicate.apply(this, arguments);
	  };
	}

	// Returns a function that is the composition of a list of functions, each
	// consuming the return value of the function that follows.
	function compose() {
	  var args = arguments;
	  var start = args.length - 1;
	  return function() {
	    var i = start;
	    var result = args[start].apply(this, arguments);
	    while (i--) result = args[i].call(this, result);
	    return result;
	  };
	}

	// Returns a function that will only be executed on and after the Nth call.
	function after(times, func) {
	  return function() {
	    if (--times < 1) {
	      return func.apply(this, arguments);
	    }
	  };
	}

	// Returns a function that will only be executed up to (but not including) the
	// Nth call.
	function before(times, func) {
	  var memo;
	  return function() {
	    if (--times > 0) {
	      memo = func.apply(this, arguments);
	    }
	    if (times <= 1) func = null;
	    return memo;
	  };
	}

	// Returns a function that will be executed at most one time, no matter how
	// often you call it. Useful for lazy initialization.
	var once = partial(before, 2);

	// Returns the first key on an object that passes a truth test.
	function findKey(obj, predicate, context) {
	  predicate = cb(predicate, context);
	  var _keys = keys(obj), key;
	  for (var i = 0, length = _keys.length; i < length; i++) {
	    key = _keys[i];
	    if (predicate(obj[key], key, obj)) return key;
	  }
	}

	// Internal function to generate `_.findIndex` and `_.findLastIndex`.
	function createPredicateIndexFinder(dir) {
	  return function(array, predicate, context) {
	    predicate = cb(predicate, context);
	    var length = getLength(array);
	    var index = dir > 0 ? 0 : length - 1;
	    for (; index >= 0 && index < length; index += dir) {
	      if (predicate(array[index], index, array)) return index;
	    }
	    return -1;
	  };
	}

	// Returns the first index on an array-like that passes a truth test.
	var findIndex = createPredicateIndexFinder(1);

	// Returns the last index on an array-like that passes a truth test.
	var findLastIndex = createPredicateIndexFinder(-1);

	// Use a comparator function to figure out the smallest index at which
	// an object should be inserted so as to maintain order. Uses binary search.
	function sortedIndex(array, obj, iteratee, context) {
	  iteratee = cb(iteratee, context, 1);
	  var value = iteratee(obj);
	  var low = 0, high = getLength(array);
	  while (low < high) {
	    var mid = Math.floor((low + high) / 2);
	    if (iteratee(array[mid]) < value) low = mid + 1; else high = mid;
	  }
	  return low;
	}

	// Internal function to generate the `_.indexOf` and `_.lastIndexOf` functions.
	function createIndexFinder(dir, predicateFind, sortedIndex) {
	  return function(array, item, idx) {
	    var i = 0, length = getLength(array);
	    if (typeof idx == 'number') {
	      if (dir > 0) {
	        i = idx >= 0 ? idx : Math.max(idx + length, i);
	      } else {
	        length = idx >= 0 ? Math.min(idx + 1, length) : idx + length + 1;
	      }
	    } else if (sortedIndex && idx && length) {
	      idx = sortedIndex(array, item);
	      return array[idx] === item ? idx : -1;
	    }
	    if (item !== item) {
	      idx = predicateFind(slice.call(array, i, length), isNaN$1);
	      return idx >= 0 ? idx + i : -1;
	    }
	    for (idx = dir > 0 ? i : length - 1; idx >= 0 && idx < length; idx += dir) {
	      if (array[idx] === item) return idx;
	    }
	    return -1;
	  };
	}

	// Return the position of the first occurrence of an item in an array,
	// or -1 if the item is not included in the array.
	// If the array is large and already in sort order, pass `true`
	// for **isSorted** to use binary search.
	var indexOf = createIndexFinder(1, findIndex, sortedIndex);

	// Return the position of the last occurrence of an item in an array,
	// or -1 if the item is not included in the array.
	var lastIndexOf = createIndexFinder(-1, findLastIndex);

	// Return the first value which passes a truth test.
	function find(obj, predicate, context) {
	  var keyFinder = isArrayLike(obj) ? findIndex : findKey;
	  var key = keyFinder(obj, predicate, context);
	  if (key !== void 0 && key !== -1) return obj[key];
	}

	// Convenience version of a common use case of `_.find`: getting the first
	// object containing specific `key:value` pairs.
	function findWhere(obj, attrs) {
	  return find(obj, matcher(attrs));
	}

	// The cornerstone for collection functions, an `each`
	// implementation, aka `forEach`.
	// Handles raw objects in addition to array-likes. Treats all
	// sparse array-likes as if they were dense.
	function each(obj, iteratee, context) {
	  iteratee = optimizeCb(iteratee, context);
	  var i, length;
	  if (isArrayLike(obj)) {
	    for (i = 0, length = obj.length; i < length; i++) {
	      iteratee(obj[i], i, obj);
	    }
	  } else {
	    var _keys = keys(obj);
	    for (i = 0, length = _keys.length; i < length; i++) {
	      iteratee(obj[_keys[i]], _keys[i], obj);
	    }
	  }
	  return obj;
	}

	// Return the results of applying the iteratee to each element.
	function map(obj, iteratee, context) {
	  iteratee = cb(iteratee, context);
	  var _keys = !isArrayLike(obj) && keys(obj),
	      length = (_keys || obj).length,
	      results = Array(length);
	  for (var index = 0; index < length; index++) {
	    var currentKey = _keys ? _keys[index] : index;
	    results[index] = iteratee(obj[currentKey], currentKey, obj);
	  }
	  return results;
	}

	// Internal helper to create a reducing function, iterating left or right.
	function createReduce(dir) {
	  // Wrap code that reassigns argument variables in a separate function than
	  // the one that accesses `arguments.length` to avoid a perf hit. (#1991)
	  var reducer = function(obj, iteratee, memo, initial) {
	    var _keys = !isArrayLike(obj) && keys(obj),
	        length = (_keys || obj).length,
	        index = dir > 0 ? 0 : length - 1;
	    if (!initial) {
	      memo = obj[_keys ? _keys[index] : index];
	      index += dir;
	    }
	    for (; index >= 0 && index < length; index += dir) {
	      var currentKey = _keys ? _keys[index] : index;
	      memo = iteratee(memo, obj[currentKey], currentKey, obj);
	    }
	    return memo;
	  };

	  return function(obj, iteratee, memo, context) {
	    var initial = arguments.length >= 3;
	    return reducer(obj, optimizeCb(iteratee, context, 4), memo, initial);
	  };
	}

	// **Reduce** builds up a single result from a list of values, aka `inject`,
	// or `foldl`.
	var reduce = createReduce(1);

	// The right-associative version of reduce, also known as `foldr`.
	var reduceRight = createReduce(-1);

	// Return all the elements that pass a truth test.
	function filter(obj, predicate, context) {
	  var results = [];
	  predicate = cb(predicate, context);
	  each(obj, function(value, index, list) {
	    if (predicate(value, index, list)) results.push(value);
	  });
	  return results;
	}

	// Return all the elements for which a truth test fails.
	function reject(obj, predicate, context) {
	  return filter(obj, negate(cb(predicate)), context);
	}

	// Determine whether all of the elements pass a truth test.
	function every(obj, predicate, context) {
	  predicate = cb(predicate, context);
	  var _keys = !isArrayLike(obj) && keys(obj),
	      length = (_keys || obj).length;
	  for (var index = 0; index < length; index++) {
	    var currentKey = _keys ? _keys[index] : index;
	    if (!predicate(obj[currentKey], currentKey, obj)) return false;
	  }
	  return true;
	}

	// Determine if at least one element in the object passes a truth test.
	function some(obj, predicate, context) {
	  predicate = cb(predicate, context);
	  var _keys = !isArrayLike(obj) && keys(obj),
	      length = (_keys || obj).length;
	  for (var index = 0; index < length; index++) {
	    var currentKey = _keys ? _keys[index] : index;
	    if (predicate(obj[currentKey], currentKey, obj)) return true;
	  }
	  return false;
	}

	// Determine if the array or object contains a given item (using `===`).
	function contains(obj, item, fromIndex, guard) {
	  if (!isArrayLike(obj)) obj = values(obj);
	  if (typeof fromIndex != 'number' || guard) fromIndex = 0;
	  return indexOf(obj, item, fromIndex) >= 0;
	}

	// Invoke a method (with arguments) on every item in a collection.
	var invoke = restArguments(function(obj, path, args) {
	  var contextPath, func;
	  if (isFunction(path)) {
	    func = path;
	  } else {
	    path = toPath(path);
	    contextPath = path.slice(0, -1);
	    path = path[path.length - 1];
	  }
	  return map(obj, function(context) {
	    var method = func;
	    if (!method) {
	      if (contextPath && contextPath.length) {
	        context = deepGet(context, contextPath);
	      }
	      if (context == null) return void 0;
	      method = context[path];
	    }
	    return method == null ? method : method.apply(context, args);
	  });
	});

	// Convenience version of a common use case of `_.map`: fetching a property.
	function pluck(obj, key) {
	  return map(obj, property(key));
	}

	// Convenience version of a common use case of `_.filter`: selecting only
	// objects containing specific `key:value` pairs.
	function where(obj, attrs) {
	  return filter(obj, matcher(attrs));
	}

	// Return the maximum element (or element-based computation).
	function max(obj, iteratee, context) {
	  var result = -Infinity, lastComputed = -Infinity,
	      value, computed;
	  if (iteratee == null || (typeof iteratee == 'number' && typeof obj[0] != 'object' && obj != null)) {
	    obj = isArrayLike(obj) ? obj : values(obj);
	    for (var i = 0, length = obj.length; i < length; i++) {
	      value = obj[i];
	      if (value != null && value > result) {
	        result = value;
	      }
	    }
	  } else {
	    iteratee = cb(iteratee, context);
	    each(obj, function(v, index, list) {
	      computed = iteratee(v, index, list);
	      if (computed > lastComputed || (computed === -Infinity && result === -Infinity)) {
	        result = v;
	        lastComputed = computed;
	      }
	    });
	  }
	  return result;
	}

	// Return the minimum element (or element-based computation).
	function min(obj, iteratee, context) {
	  var result = Infinity, lastComputed = Infinity,
	      value, computed;
	  if (iteratee == null || (typeof iteratee == 'number' && typeof obj[0] != 'object' && obj != null)) {
	    obj = isArrayLike(obj) ? obj : values(obj);
	    for (var i = 0, length = obj.length; i < length; i++) {
	      value = obj[i];
	      if (value != null && value < result) {
	        result = value;
	      }
	    }
	  } else {
	    iteratee = cb(iteratee, context);
	    each(obj, function(v, index, list) {
	      computed = iteratee(v, index, list);
	      if (computed < lastComputed || (computed === Infinity && result === Infinity)) {
	        result = v;
	        lastComputed = computed;
	      }
	    });
	  }
	  return result;
	}

	// Safely create a real, live array from anything iterable.
	var reStrSymbol = /[^\ud800-\udfff]|[\ud800-\udbff][\udc00-\udfff]|[\ud800-\udfff]/g;
	function toArray(obj) {
	  if (!obj) return [];
	  if (isArray(obj)) return slice.call(obj);
	  if (isString(obj)) {
	    // Keep surrogate pair characters together.
	    return obj.match(reStrSymbol);
	  }
	  if (isArrayLike(obj)) return map(obj, identity);
	  return values(obj);
	}

	// Sample **n** random values from a collection using the modern version of the
	// [Fisher-Yates shuffle](https://en.wikipedia.org/wiki/Fisher–Yates_shuffle).
	// If **n** is not specified, returns a single random element.
	// The internal `guard` argument allows it to work with `_.map`.
	function sample(obj, n, guard) {
	  if (n == null || guard) {
	    if (!isArrayLike(obj)) obj = values(obj);
	    return obj[random(obj.length - 1)];
	  }
	  var sample = toArray(obj);
	  var length = getLength(sample);
	  n = Math.max(Math.min(n, length), 0);
	  var last = length - 1;
	  for (var index = 0; index < n; index++) {
	    var rand = random(index, last);
	    var temp = sample[index];
	    sample[index] = sample[rand];
	    sample[rand] = temp;
	  }
	  return sample.slice(0, n);
	}

	// Shuffle a collection.
	function shuffle(obj) {
	  return sample(obj, Infinity);
	}

	// Sort the object's values by a criterion produced by an iteratee.
	function sortBy(obj, iteratee, context) {
	  var index = 0;
	  iteratee = cb(iteratee, context);
	  return pluck(map(obj, function(value, key, list) {
	    return {
	      value: value,
	      index: index++,
	      criteria: iteratee(value, key, list)
	    };
	  }).sort(function(left, right) {
	    var a = left.criteria;
	    var b = right.criteria;
	    if (a !== b) {
	      if (a > b || a === void 0) return 1;
	      if (a < b || b === void 0) return -1;
	    }
	    return left.index - right.index;
	  }), 'value');
	}

	// An internal function used for aggregate "group by" operations.
	function group(behavior, partition) {
	  return function(obj, iteratee, context) {
	    var result = partition ? [[], []] : {};
	    iteratee = cb(iteratee, context);
	    each(obj, function(value, index) {
	      var key = iteratee(value, index, obj);
	      behavior(result, value, key);
	    });
	    return result;
	  };
	}

	// Groups the object's values by a criterion. Pass either a string attribute
	// to group by, or a function that returns the criterion.
	var groupBy = group(function(result, value, key) {
	  if (has$1(result, key)) result[key].push(value); else result[key] = [value];
	});

	// Indexes the object's values by a criterion, similar to `_.groupBy`, but for
	// when you know that your index values will be unique.
	var indexBy = group(function(result, value, key) {
	  result[key] = value;
	});

	// Counts instances of an object that group by a certain criterion. Pass
	// either a string attribute to count by, or a function that returns the
	// criterion.
	var countBy = group(function(result, value, key) {
	  if (has$1(result, key)) result[key]++; else result[key] = 1;
	});

	// Split a collection into two arrays: one whose elements all pass the given
	// truth test, and one whose elements all do not pass the truth test.
	var partition = group(function(result, value, pass) {
	  result[pass ? 0 : 1].push(value);
	}, true);

	// Return the number of elements in a collection.
	function size(obj) {
	  if (obj == null) return 0;
	  return isArrayLike(obj) ? obj.length : keys(obj).length;
	}

	// Internal `_.pick` helper function to determine whether `key` is an enumerable
	// property name of `obj`.
	function keyInObj(value, key, obj) {
	  return key in obj;
	}

	// Return a copy of the object only containing the allowed properties.
	var pick = restArguments(function(obj, keys) {
	  var result = {}, iteratee = keys[0];
	  if (obj == null) return result;
	  if (isFunction(iteratee)) {
	    if (keys.length > 1) iteratee = optimizeCb(iteratee, keys[1]);
	    keys = allKeys(obj);
	  } else {
	    iteratee = keyInObj;
	    keys = flatten$1(keys, false, false);
	    obj = Object(obj);
	  }
	  for (var i = 0, length = keys.length; i < length; i++) {
	    var key = keys[i];
	    var value = obj[key];
	    if (iteratee(value, key, obj)) result[key] = value;
	  }
	  return result;
	});

	// Return a copy of the object without the disallowed properties.
	var omit = restArguments(function(obj, keys) {
	  var iteratee = keys[0], context;
	  if (isFunction(iteratee)) {
	    iteratee = negate(iteratee);
	    if (keys.length > 1) context = keys[1];
	  } else {
	    keys = map(flatten$1(keys, false, false), String);
	    iteratee = function(value, key) {
	      return !contains(keys, key);
	    };
	  }
	  return pick(obj, iteratee, context);
	});

	// Returns everything but the last entry of the array. Especially useful on
	// the arguments object. Passing **n** will return all the values in
	// the array, excluding the last N.
	function initial(array, n, guard) {
	  return slice.call(array, 0, Math.max(0, array.length - (n == null || guard ? 1 : n)));
	}

	// Get the first element of an array. Passing **n** will return the first N
	// values in the array. The **guard** check allows it to work with `_.map`.
	function first(array, n, guard) {
	  if (array == null || array.length < 1) return n == null || guard ? void 0 : [];
	  if (n == null || guard) return array[0];
	  return initial(array, array.length - n);
	}

	// Returns everything but the first entry of the `array`. Especially useful on
	// the `arguments` object. Passing an **n** will return the rest N values in the
	// `array`.
	function rest(array, n, guard) {
	  return slice.call(array, n == null || guard ? 1 : n);
	}

	// Get the last element of an array. Passing **n** will return the last N
	// values in the array.
	function last(array, n, guard) {
	  if (array == null || array.length < 1) return n == null || guard ? void 0 : [];
	  if (n == null || guard) return array[array.length - 1];
	  return rest(array, Math.max(0, array.length - n));
	}

	// Trim out all falsy values from an array.
	function compact(array) {
	  return filter(array, Boolean);
	}

	// Flatten out an array, either recursively (by default), or up to `depth`.
	// Passing `true` or `false` as `depth` means `1` or `Infinity`, respectively.
	function flatten(array, depth) {
	  return flatten$1(array, depth, false);
	}

	// Take the difference between one array and a number of other arrays.
	// Only the elements present in just the first array will remain.
	var difference = restArguments(function(array, rest) {
	  rest = flatten$1(rest, true, true);
	  return filter(array, function(value){
	    return !contains(rest, value);
	  });
	});

	// Return a version of the array that does not contain the specified value(s).
	var without = restArguments(function(array, otherArrays) {
	  return difference(array, otherArrays);
	});

	// Produce a duplicate-free version of the array. If the array has already
	// been sorted, you have the option of using a faster algorithm.
	// The faster algorithm will not work with an iteratee if the iteratee
	// is not a one-to-one function, so providing an iteratee will disable
	// the faster algorithm.
	function uniq(array, isSorted, iteratee, context) {
	  if (!isBoolean(isSorted)) {
	    context = iteratee;
	    iteratee = isSorted;
	    isSorted = false;
	  }
	  if (iteratee != null) iteratee = cb(iteratee, context);
	  var result = [];
	  var seen = [];
	  for (var i = 0, length = getLength(array); i < length; i++) {
	    var value = array[i],
	        computed = iteratee ? iteratee(value, i, array) : value;
	    if (isSorted && !iteratee) {
	      if (!i || seen !== computed) result.push(value);
	      seen = computed;
	    } else if (iteratee) {
	      if (!contains(seen, computed)) {
	        seen.push(computed);
	        result.push(value);
	      }
	    } else if (!contains(result, value)) {
	      result.push(value);
	    }
	  }
	  return result;
	}

	// Produce an array that contains the union: each distinct element from all of
	// the passed-in arrays.
	var union = restArguments(function(arrays) {
	  return uniq(flatten$1(arrays, true, true));
	});

	// Produce an array that contains every item shared between all the
	// passed-in arrays.
	function intersection(array) {
	  var result = [];
	  var argsLength = arguments.length;
	  for (var i = 0, length = getLength(array); i < length; i++) {
	    var item = array[i];
	    if (contains(result, item)) continue;
	    var j;
	    for (j = 1; j < argsLength; j++) {
	      if (!contains(arguments[j], item)) break;
	    }
	    if (j === argsLength) result.push(item);
	  }
	  return result;
	}

	// Complement of zip. Unzip accepts an array of arrays and groups
	// each array's elements on shared indices.
	function unzip(array) {
	  var length = (array && max(array, getLength).length) || 0;
	  var result = Array(length);

	  for (var index = 0; index < length; index++) {
	    result[index] = pluck(array, index);
	  }
	  return result;
	}

	// Zip together multiple lists into a single array -- elements that share
	// an index go together.
	var zip = restArguments(unzip);

	// Converts lists into objects. Pass either a single array of `[key, value]`
	// pairs, or two parallel arrays of the same length -- one of keys, and one of
	// the corresponding values. Passing by pairs is the reverse of `_.pairs`.
	function object(list, values) {
	  var result = {};
	  for (var i = 0, length = getLength(list); i < length; i++) {
	    if (values) {
	      result[list[i]] = values[i];
	    } else {
	      result[list[i][0]] = list[i][1];
	    }
	  }
	  return result;
	}

	// Generate an integer Array containing an arithmetic progression. A port of
	// the native Python `range()` function. See
	// [the Python documentation](https://docs.python.org/library/functions.html#range).
	function range(start, stop, step) {
	  if (stop == null) {
	    stop = start || 0;
	    start = 0;
	  }
	  if (!step) {
	    step = stop < start ? -1 : 1;
	  }

	  var length = Math.max(Math.ceil((stop - start) / step), 0);
	  var range = Array(length);

	  for (var idx = 0; idx < length; idx++, start += step) {
	    range[idx] = start;
	  }

	  return range;
	}

	// Chunk a single array into multiple arrays, each containing `count` or fewer
	// items.
	function chunk(array, count) {
	  if (count == null || count < 1) return [];
	  var result = [];
	  var i = 0, length = array.length;
	  while (i < length) {
	    result.push(slice.call(array, i, i += count));
	  }
	  return result;
	}

	// Helper function to continue chaining intermediate results.
	function chainResult(instance, obj) {
	  return instance._chain ? _$2(obj).chain() : obj;
	}

	// Add your own custom functions to the Underscore object.
	function mixin(obj) {
	  each(functions(obj), function(name) {
	    var func = _$2[name] = obj[name];
	    _$2.prototype[name] = function() {
	      var args = [this._wrapped];
	      push.apply(args, arguments);
	      return chainResult(this, func.apply(_$2, args));
	    };
	  });
	  return _$2;
	}

	// Add all mutator `Array` functions to the wrapper.
	each(['pop', 'push', 'reverse', 'shift', 'sort', 'splice', 'unshift'], function(name) {
	  var method = ArrayProto[name];
	  _$2.prototype[name] = function() {
	    var obj = this._wrapped;
	    if (obj != null) {
	      method.apply(obj, arguments);
	      if ((name === 'shift' || name === 'splice') && obj.length === 0) {
	        delete obj[0];
	      }
	    }
	    return chainResult(this, obj);
	  };
	});

	// Add all accessor `Array` functions to the wrapper.
	each(['concat', 'join', 'slice'], function(name) {
	  var method = ArrayProto[name];
	  _$2.prototype[name] = function() {
	    var obj = this._wrapped;
	    if (obj != null) obj = method.apply(obj, arguments);
	    return chainResult(this, obj);
	  };
	});

	// Named Exports
	// =============

	var allExports = /*#__PURE__*/Object.freeze({
		__proto__: null,
		VERSION: VERSION,
		after: after,
		all: every,
		allKeys: allKeys,
		any: some,
		assign: extendOwn,
		before: before,
		bind: bind,
		bindAll: bindAll,
		chain: chain,
		chunk: chunk,
		clone: clone,
		collect: map,
		compact: compact,
		compose: compose,
		constant: constant,
		contains: contains,
		countBy: countBy,
		create: create,
		debounce: debounce,
		default: _$2,
		defaults: defaults,
		defer: defer,
		delay: delay,
		detect: find,
		difference: difference,
		drop: rest,
		each: each,
		escape: escape,
		every: every,
		extend: extend,
		extendOwn: extendOwn,
		filter: filter,
		find: find,
		findIndex: findIndex,
		findKey: findKey,
		findLastIndex: findLastIndex,
		findWhere: findWhere,
		first: first,
		flatten: flatten,
		foldl: reduce,
		foldr: reduceRight,
		forEach: each,
		functions: functions,
		get: get,
		groupBy: groupBy,
		has: has,
		head: first,
		identity: identity,
		include: contains,
		includes: contains,
		indexBy: indexBy,
		indexOf: indexOf,
		initial: initial,
		inject: reduce,
		intersection: intersection,
		invert: invert,
		invoke: invoke,
		isArguments: isArguments,
		isArray: isArray,
		isArrayBuffer: isArrayBuffer,
		isBoolean: isBoolean,
		isDataView: isDataView,
		isDate: isDate,
		isElement: isElement,
		isEmpty: isEmpty,
		isEqual: isEqual,
		isError: isError,
		isFinite: isFinite$1,
		isFunction: isFunction,
		isMap: isMap,
		isMatch: isMatch,
		isNaN: isNaN$1,
		isNull: isNull,
		isNumber: isNumber,
		isObject: isObject,
		isRegExp: isRegExp,
		isSet: isSet,
		isString: isString,
		isSymbol: isSymbol,
		isTypedArray: isTypedArray,
		isUndefined: isUndefined,
		isWeakMap: isWeakMap,
		isWeakSet: isWeakSet,
		iteratee: iteratee,
		keys: keys,
		last: last,
		lastIndexOf: lastIndexOf,
		map: map,
		mapObject: mapObject,
		matcher: matcher,
		matches: matcher,
		max: max,
		memoize: memoize,
		methods: functions,
		min: min,
		mixin: mixin,
		negate: negate,
		noop: noop,
		now: now,
		object: object,
		omit: omit,
		once: once,
		pairs: pairs,
		partial: partial,
		partition: partition,
		pick: pick,
		pluck: pluck,
		property: property,
		propertyOf: propertyOf,
		random: random,
		range: range,
		reduce: reduce,
		reduceRight: reduceRight,
		reject: reject,
		rest: rest,
		restArguments: restArguments,
		result: result,
		sample: sample,
		select: filter,
		shuffle: shuffle,
		size: size,
		some: some,
		sortBy: sortBy,
		sortedIndex: sortedIndex,
		tail: rest,
		take: first,
		tap: tap,
		template: template,
		templateSettings: templateSettings,
		throttle: throttle,
		times: times,
		toArray: toArray,
		toPath: toPath$1,
		transpose: unzip,
		unescape: unescape,
		union: union,
		uniq: uniq,
		unique: uniq,
		uniqueId: uniqueId,
		unzip: unzip,
		values: values,
		where: where,
		without: without,
		wrap: wrap,
		zip: zip
	});

	// Default Export
	// ==============
	// In this module, we mix our bundled exports into the `_` object and export
	// the result. This is analogous to setting `module.exports = _` in CommonJS.
	// Hence, this module is also the entry point of our UMD bundle and the package
	// entry point for CommonJS and AMD users. In other words, this is (the source
	// of) the module you are interfacing with when you do any of the following:
	//
	// ```js
	// // CommonJS
	// var _ = require('underscore');
	//
	// // AMD
	// define(['underscore'], function(_) {...});
	//
	// // UMD in the browser
	// // _ is available as a global variable
	// ```

	// Add all of the Underscore functions to the wrapper object.
	var _$1 = mixin(allExports);
	// Legacy Node.js API.
	_$1._ = _$1;

	// Global event triggered from all around the app, consumed in the HeaderView
	const headerEvent = _.extend({}, Backbone.Events);

	var templateHtml$1 = "<div class=\"max-w-4xl mx-auto mt-4\">\n    <div class=\"flex justify-between\">\n        <h2 class=\"text-xl font-bold\">Hello <%= fullname %>\n        </h2>\n    </div>\n    <div class=\"mt-4\">\n        <p>You have purchased <%= totalCorns %> corn<%= totalCorns===1 ? '' : 's' %>.</p>\n        <div class=\"flex gap-2 mt-4 items-center\">\n            <button type=\"button\"\n                class=\"border-1 px-4 py-2 rounded-lg border-stone-600 bg-stone-600 text-white hover:border-stone-900 hover:bg-stone-900 hover:underline cursor-pointer\"\n                data-button=\"purchaseButton\">Buy\n                a corn</button>\n            <span class=\"text-sm\">\n                <%= timeLeft ? `(Wait ${timeLeft} seconds to buy another one!)` : \"\" %>\n            </span>\n\n        </div>\n    </div>\n</div>";

	const BaseView = Backbone.View.extend({
		// clean up function to execute when view is about to be removed.
		close: function () {
			this.remove();
			this.unbind();
			if (this.onClose) {
				this.onClose();
			}
		},

		// Mark field label, input and error with error
		setFieldError: function (fieldId, errorMessage) {
			this.$(`[data-label='${fieldId}']`).addClass("text-red-500");
			this.$(`[data-field='${fieldId}']`)
				.removeClass("border-stone-400")
				.addClass("text-red-500 border-red-500")
				.attr("aria-invalid", "true");
			this.$(`[data-error='${fieldId}']`)
				.text(errorMessage)
				.removeClass("hidden")
				.attr("aria-hidden", "false");
		},

		clearFieldError: function (event) {
			const fieldId = event.currentTarget.id.split("__")[1];

			this.$(`[data-label='${fieldId}']`).removeClass("text-red-500");
			this.$(`[data-field='${fieldId}']`)
				.removeClass("text-red-500 border-red-500")
				.addClass("border-stone-400")
				.attr("aria-invalid", "false");
			this.$(`[data-error='${fieldId}']`)
				.addClass("hidden")
				.empty()
				.attr("aria-hidden", "true");
		},

		// Generic form reset function
		clearForm: function () {
			const $form = this.$("form");

			if ($form.length !== 1) {
				return;
			}

			$form[0].reset();

			this.$("[data-label]").removeClass("text-red-500");

			this.$("[data-field]")
				.removeClass("text-red-500 border-red-500")
				.addClass("border-stone-400")
				.attr("aria-invalid", "false");

			this.$("[data-error]")
				.addClass("hidden")
				.empty()
				.attr("aria-hidden", "true");
		},
	});

	const compiled$1 = _$1.template(templateHtml$1);

	const DashboardPageView = BaseView.extend({
		timeLeftTimeoutId: 0,

		initialize: function (model) {
			this.model = model;
			this.listenTo(this.model, "change", this.render);
			this.model.fetch({
				error: () => {
					headerEvent.trigger("error", {
						message: "Error loading data, please reload",
					});
				},
			});
		},

		events: {
			"click [data-button='purchaseButton']": "handlePurchase",
		},

		handlePurchase: function () {
			this.model.save(
				{},
				{
					context: this,
					success: function () {
						// Render again to show next purchase warning
						this.render();
					},
					error: function (_, xhr) {
						const errorData = xhr.responseJSON;
						headerEvent.trigger("error", { message: errorData.message });
					},
				},
			);
		},

		render: function () {
			const timeLeft = this.model.get("timeLeft");
			clearInterval(this.timeLeftTimeoutId);

			if (timeLeft > 0) {
				// update purchase warning time
				this.timeLeftTimeoutId = setTimeout(() => {
					this.model.set("timeLeft", timeLeft - 1);
				}, 1000);
			}

			const html = compiled$1({
				fullname: this.model.get("fullname") || "User",
				totalCorns: this.model.get("totalCorns"),
				timeLeft,
			});

			this.$el.html(html);

			return this;
		},
	});

	const SessionModel = Backbone.Model.extend({
		url: "/api/session",
		defaults: {
			username: "",
			password: "",
			sessionId: null,
			fullname: "",
		},

		parse: function (response) {
			return {
				sessionId: response.sessionId,
				fullname: response.fullname,
			};
		},
	});

	const setSessionHeader = (sessionId) => {
		$.ajaxSetup({
			beforeSend: (xhr) => {
				if (sessionId) {
					xhr.setRequestHeader("Authorization", `Bearer ${sessionId}`);
				}
			},
		});

		headerEvent.trigger("login");
	};

	var templateHtml = "<form class=\"max-w-4xl mx-auto mt-4\">\n    <fieldset class=\"grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-4 border-2 rounded-lg border-stone-300 mt-4 p-2\">\n        <legend class=\"mx-2 px-2\">Enter any username and password</legend>\n\n        <label id=\"field-label__username\" for=\"field-input__username\" data-label=\"username\">Username</label>\n\n        <div class=\"flex flex-col\">\n            <input type=\"text\" class=\"border-2 border-stone-400 rounded-lg px-2 py-1\"\n                aria-labelledby=\"field-label__username\" name=\"field-input__username\" id=\"field-input__username\"\n                maxlength=\"250\" required data-field=\"username\" />\n            <span class=\"text-sm text-red-500 pl-2 hidden\" data-error=\"username\" role=\"alert\" aria-live=\"polite\"\n                aria-hidden=\"true\"></span>\n        </div>\n\n        <label id=\"field-label__password\" for=\"field-input__password\" data-label=\"password\">Password</label>\n\n        <div class=\"flex flex-col\">\n            <input type=\"password\" class=\"border-2 border-stone-400 rounded-lg px-2 py-1\"\n                aria-labelledby=\"field-label__password\" name=\"field-input__password\" id=\"field-input__password\"\n                maxlength=\"10\" required data-field=\"password\" />\n            <span class=\"text-sm text-red-500\" data-error=\"password\" role=\"alert\" aria-live=\"polite\"\n                aria-hidden=\"true\"></span>\n        </div>\n\n    </fieldset>\n\n    <div class=\"flex flex-col sm:flex-row gap-4 mt-4\">\n        <button type=\"reset\" data-reset=\"form__reset\"\n            class=\"border-1 px-4 py-2 rounded-lg border-stone-600 bg-white text-stone-600 hover:border-stone-900 hover:text-stone-900 hover:underline cursor-pointer\">Reset</button>\n        <button type=\"submit\"\n            class=\"border-1 px-4 py-2 rounded-lg border-stone-600 bg-stone-600 text-white hover:border-stone-900 hover:bg-stone-900 hover:underline cursor-pointer\">Submit</button>\n    </div>\n</form>";

	const compiled = _$1.template(templateHtml);

	const LoginPageView = BaseView.extend({
		initialize: function (model) {
			this.model = model;
			this.listenTo(this.model, "change", this.render);
		},

		events: {
			"input input": "clearFieldError",
			"click [data-reset='form__reset']": "handleReset",
			submit: "handleSubmit",
		},

		handleReset: function () {
			this.model.resetForm();
		},

		render: function () {
			const html = compiled({});
			this.$el.html(html);
			this.clearForm();

			const errorUsername = this.model.get("username");
			const errorPassword = this.model.get("password");
			const errorForm = this.model.get("form");

			if (errorUsername) {
				this.setFieldError("username", errorUsername);
			}
			if (errorPassword) {
				this.setFieldError("password", errorPassword);
			}
			if (errorForm) {
				headerEvent.trigger("error", { message: errorForm });
			}

			return this;
		},

		handleSubmit: function (event) {
			event.preventDefault();

			const username = this.$("[data-field='username']").val();
			const password = this.$("[data-field='password']").val();
			if (!this.model.submitForm(username, password)) {
				this.render();
				return;
			}
			const sessionModel = new SessionModel();
			sessionModel.save(
				{ username, password },
				{
					context: this,
					success: function (model, _) {
						const sessionId = model.get("sessionId");
						const fullname = model.get("fullname");
						sessionStorage.setItem("sessionId", sessionId);
						sessionStorage.setItem("fullname", fullname);

						setSessionHeader(sessionId);

						Backbone.history.navigate("dashboard", { trigger: true });
					},
					error: function (_, xhr) {
						const errorData = xhr.responseJSON;
						headerEvent.trigger("error", {
							message: errorData.message || "Invalid login",
						});
					},
				},
			);
		},
	});

	const AppRouter = Backbone.Router.extend({
		routes: {
			"": "showLogin",
			dashboard: "showDashboard",
		},

		// Backbone calls execute before every route callback
		execute: function (callback, args, name) {
			const isAuthenticated = !!sessionStorage.getItem("sessionId");

			// If the user isn't logged in and isn't already on the login page
			if (!isAuthenticated && name !== "showLogin") {
				this.navigate("", { trigger: true });
				return false; // Prevents the original route from running
			}

			// If logged in and trying to go to login page, redirect to dashboard
			if (isAuthenticated && name === "showLogin") {
				this.navigate("dashboard", { trigger: true });
				return false;
			}

			if (callback) {
				callback.apply(this, args);
			}
		},

		showLogin: function () {
			const loginModel = new LoginPageModel();
			const view = new LoginPageView(loginModel);
			this.swapView(view);
		},

		showDashboard: function () {
			const dashboardModel = new DashboardModel();
			const view = new DashboardPageView(dashboardModel);
			this.swapView(view);
		},

		// The helper function that prevents memory leaks
		swapView: function (newView) {
			if (this.currentView) {
				this.currentView.close(); // Clean up the old view
			}

			this.currentView = newView;
			$("#mainAppContainer").html(this.currentView.render().el);
		},
	});

	const HeaderView = Backbone.View.extend({
		el: "#headerContainer",

		events: {
			"click [data-logout]": "handleLogout",
			"click [data-errorButton]": "handleCloseError",
		},

		initialize: function () {
			this.listenTo(headerEvent, "error", this.showError);
			this.listenTo(headerEvent, "login", this.render);
			this.render();
		},

		render: function () {
			const sessionId = sessionStorage.getItem("sessionId");
			if (sessionId) {
				this.$("[data-logout]").removeClass("hidden");
			} else {
				this.$("[data-logout]").addClass("hidden");
			}
		},

		handleLogout: function () {
			sessionStorage.removeItem("sessionId");
			sessionStorage.removeItem("fullname");
			this.render();
			Backbone.history.navigate("", { trigger: true });
		},

		handleCloseError: function () {
			this.$("[data-toast]").removeClass("right-12").addClass("right-[-100%]");
		},

		showError: function (event) {
			this.$("[data-toast]").removeClass("right-[-100%]").addClass("right-12");
			this.$("[data-toast] p").text(event.message);
		},
	});

	$(() => {
		const sessionId = sessionStorage.getItem("sessionId");
		if (sessionId) {
			setSessionHeader(sessionId);
		}

		// 1. Setup the router
		window.app = {
			router: new AppRouter(),
		};

		// Create the header view
		new HeaderView();

		Backbone.history.start({ root: "/" });
	});

})();
