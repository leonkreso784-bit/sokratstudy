// GENERATED FILE, DO NOT EDIT BY HAND. Source: platform/services/api/src/supabase-entry.ts
// Build: cd platform && pnpm --filter @sokrat/api build:supabase
// src/db.ts
import { Client, Pool } from "npm:pg@8.23.1";
function poolDb(config) {
  const pool = new Pool({ max: 3, idleTimeoutMillis: 1e4, connectionTimeoutMillis: 1e4, ...config });
  pool.on("error", () => {
  });
  return {
    query: async (q, p = []) => (await pool.query(q, p)).rows,
    close: () => pool.end()
  };
}
var isForeignKeyError = (e) => e?.code === "23503";

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/http-exception.js
var HTTPException = class extends Error {
  res;
  status;
  /**
  * Creates an instance of `HTTPException`.
  * @param status - HTTP status code for the exception. Defaults to 500.
  * @param options - Additional options for the exception.
  */
  constructor(status = 500, options) {
    super(options?.message, { cause: options?.cause });
    this.res = options?.res;
    this.status = status;
  }
  /**
  * Returns the response object associated with the exception.
  * If a response object is not provided, a new response is created with the error message and status code.
  * @returns The response object.
  */
  getResponse() {
    if (this.res) return new Response(this.res.body, {
      status: this.status,
      headers: this.res.headers
    });
    return new Response(this.message, { status: this.status });
  }
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/request/constants.js
var GET_MATCH_RESULT = /* @__PURE__ */ Symbol();

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/utils/buffer.js
var bufferToFormData = (arrayBuffer, contentType) => {
  return new Response(arrayBuffer, { headers: { "Content-Type": contentType.replace(/^[^;]+/, (mediaType) => mediaType.toLowerCase()) } }).formData();
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/utils/body.js
var MAX_NESTED_OBJECTS = 1e4;
var isRawRequest = (request) => "headers" in request;
var parseBody = async (request, options = /* @__PURE__ */ Object.create(null)) => {
  const { all = false, dot = false } = options;
  const mediaType = (isRawRequest(request) ? request.headers : request.raw.headers).get("Content-Type")?.split(";")[0].trim().toLowerCase();
  if (mediaType === "multipart/form-data" || mediaType === "application/x-www-form-urlencoded") return parseFormData(request, {
    all,
    dot
  });
  return {};
};
async function parseFormData(request, options) {
  if (!isRawRequest(request) && request.bodyCache.formData) return convertFormDataToBodyData(await request.bodyCache.formData, options);
  const headers = isRawRequest(request) ? request.headers : request.raw.headers;
  const arrayBuffer = await request.arrayBuffer();
  const formDataPromise = bufferToFormData(arrayBuffer, headers.get("Content-Type") || "");
  if (!isRawRequest(request)) request.bodyCache.formData = formDataPromise;
  const formData = await formDataPromise;
  if (formData) return convertFormDataToBodyData(formData, options);
  return {};
}
function convertFormDataToBodyData(formData, options) {
  const form = /* @__PURE__ */ Object.create(null);
  const nestingState = { count: 0 };
  formData.forEach((value, key) => {
    if (!(options.all || key.endsWith("[]"))) form[key] = value;
    else handleParsingAllValues(form, key, value);
  });
  if (options.dot) Object.entries(form).forEach(([key, value]) => {
    if (key.includes(".")) {
      handleParsingNestedValues(form, key, value, nestingState);
      delete form[key];
    }
  });
  return form;
}
var handleParsingAllValues = (form, key, value) => {
  if (form[key] !== void 0) {
    if (Array.isArray(form[key])) form[key].push(value);
    else form[key] = [form[key], value];
  } else if (!key.endsWith("[]")) form[key] = value;
  else form[key] = [value];
};
var handleParsingNestedValues = (form, key, value, state) => {
  if (/(?:^|\.)__proto__\./.test(key)) return;
  let nestedForm = form;
  const keys = key.split(".", 34);
  if (keys.length > 33) throwNestingLimitExceeded();
  keys.forEach((key2, index) => {
    if (index === keys.length - 1) nestedForm[key2] = value;
    else {
      if (!nestedForm[key2] || typeof nestedForm[key2] !== "object" || Array.isArray(nestedForm[key2]) || nestedForm[key2] instanceof File) {
        if (state.count++ >= MAX_NESTED_OBJECTS) throwNestingLimitExceeded();
        nestedForm[key2] = /* @__PURE__ */ Object.create(null);
      }
      nestedForm = nestedForm[key2];
    }
  });
};
var throwNestingLimitExceeded = () => {
  throw new Error("Nesting limit exceeded");
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/utils/url.js
var splitPath = (path) => {
  const paths = path.split("/");
  if (paths[0] === "") paths.shift();
  return paths;
};
var splitRoutingPath = (routePath2) => {
  const { groups, path } = extractGroupsFromPath(routePath2);
  const paths = splitPath(path);
  return replaceGroupMarks(paths, groups);
};
var extractGroupsFromPath = (path) => {
  const groups = [];
  path = path.replace(/\{[^}]+\}/g, (match2, index) => {
    const mark = `@${index}`;
    groups.push([mark, match2]);
    return mark;
  });
  return {
    groups,
    path
  };
};
var replaceGroupMarks = (paths, groups) => {
  for (let i = groups.length - 1; i >= 0; i--) {
    const [mark] = groups[i];
    for (let j = paths.length - 1; j >= 0; j--) if (paths[j].includes(mark)) {
      paths[j] = paths[j].replace(mark, groups[i][1]);
      break;
    }
  }
  return paths;
};
var patternCache = {};
var getPattern = (label, next) => {
  if (label === "*") return "*";
  const match2 = label.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
  if (match2) {
    const cacheKey = `${label}#${next}`;
    if (!patternCache[cacheKey]) {
      if (match2[2]) patternCache[cacheKey] = next && next[0] !== ":" && next[0] !== "*" ? [
        cacheKey,
        match2[1],
        new RegExp(`^${match2[2]}(?=/${next})`)
      ] : [
        label,
        match2[1],
        new RegExp(`^${match2[2]}$`)
      ];
      else patternCache[cacheKey] = [
        label,
        match2[1],
        true
      ];
    }
    return patternCache[cacheKey];
  }
  return null;
};
var tryDecode = (str3, decoder) => {
  try {
    return decoder(str3);
  } catch {
    return str3.replace(/(?:%[0-9A-Fa-f]{2})+/g, (match2) => {
      try {
        return decoder(match2);
      } catch {
        return match2;
      }
    });
  }
};
var decodeURIWithPreservedPercent = (value) => decodeURI(value.includes("%25") ? value.replace(/%25/g, "%2525") : value);
var getPath = (request) => {
  const url = request.url;
  const start = url.indexOf("/", url.indexOf(":") + 4);
  let i = start;
  for (; i < url.length; i++) {
    const charCode = url.charCodeAt(i);
    if (charCode === 37) {
      const queryIndex = url.indexOf("?", i);
      const hashIndex = url.indexOf("#", i);
      const end = queryIndex === -1 ? hashIndex === -1 ? void 0 : hashIndex : hashIndex === -1 ? queryIndex : Math.min(queryIndex, hashIndex);
      const path = url.slice(start, end);
      const decoded = tryDecode(path, decodeURIWithPreservedPercent);
      if (/%(?![0-9A-Fa-f]{2})/.test(path)) {
        const rewritten = new URL("http://localhost");
        rewritten.pathname = decoded.replace(/[\\\t\n\r]/g, encodeURIComponent);
        if (tryDecode(rewritten.pathname, decodeURIWithPreservedPercent) !== decoded) return tryDecode(path.replace(/%(?![0-9A-Fa-f]{2})/g, "%25"), decodeURIWithPreservedPercent);
      }
      return decoded;
    } else if (charCode === 63 || charCode === 35) break;
  }
  return url.slice(start, i);
};
var getPathNoStrict = (request) => {
  const result = getPath(request);
  return result.length > 1 && result.at(-1) === "/" ? result.slice(0, -1) : result;
};
var mergePath = (base, sub, ...rest) => {
  if (rest.length) sub = mergePath(sub, ...rest);
  return `${base?.[0] === "/" ? "" : "/"}${base}${sub === "/" ? "" : `${base?.at(-1) === "/" ? "" : "/"}${sub?.[0] === "/" ? sub.slice(1) : sub}`}`;
};
var checkOptionalParameter = (path) => {
  if (path.charCodeAt(path.length - 1) !== 63 || !path.includes(":")) return null;
  const segments = path.split("/");
  const results = [];
  let basePath = "";
  segments.forEach((segment) => {
    if (segment !== "" && !/\:/.test(segment)) basePath += "/" + segment;
    else if (/\:/.test(segment)) {
      if (segment.charCodeAt(segment.length - 1) === 63) {
        if (results.length === 0 && basePath === "") results.push("/");
        else results.push(basePath);
        const optionalSegment = segment.slice(0, -1);
        basePath += "/" + optionalSegment;
        results.push(basePath);
      } else basePath += "/" + segment;
    }
  });
  return results.filter((v, i, a) => a.indexOf(v) === i);
};
var tryDecodeURIComponent = (str3) => str3.indexOf("%") !== -1 ? tryDecode(str3, decodeURIComponent_) : str3;
var _decodeURI = (value) => {
  if (value.indexOf("+") !== -1) value = value.replace(/\+/g, " ");
  return tryDecodeURIComponent(value);
};
var _getQueryParam = (url, key, multiple) => {
  const hashIndex = url.indexOf("#", 8);
  if (hashIndex !== -1) url = url.slice(0, hashIndex);
  let encoded;
  if (!multiple && key && !/[%+&=]/.test(key)) {
    const queryIndex = url.indexOf("?", 8);
    let keyIndex2 = queryIndex;
    if (keyIndex2 === -1) return;
    if (!url.startsWith(key, keyIndex2 + 1)) keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    while (keyIndex2 !== -1) {
      const trailingKeyCode = url.charCodeAt(keyIndex2 + key.length + 1);
      if (trailingKeyCode === 61 || trailingKeyCode === 38 || isNaN(trailingKeyCode)) {
        if (keyIndex2 > queryIndex && /(?:^|&)[^=&]*[%+]/.test(url.slice(queryIndex + 1, keyIndex2))) break;
        if (trailingKeyCode === 61) {
          const valueIndex = keyIndex2 + key.length + 2;
          const endIndex = url.indexOf("&", valueIndex);
          return _decodeURI(url.slice(valueIndex, endIndex === -1 ? void 0 : endIndex));
        }
        return "";
      }
      keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    }
    encoded = /[%+]/.test(url);
    if (!encoded) return;
  }
  const results = /* @__PURE__ */ Object.create(null);
  encoded ??= /[%+]/.test(url);
  let keyIndex = url.indexOf("?", 8);
  while (keyIndex !== -1) {
    const nextKeyIndex = url.indexOf("&", keyIndex + 1);
    let valueIndex = url.indexOf("=", keyIndex);
    if (valueIndex > nextKeyIndex && nextKeyIndex !== -1) valueIndex = -1;
    let name = url.slice(keyIndex + 1, valueIndex === -1 ? nextKeyIndex === -1 ? void 0 : nextKeyIndex : valueIndex);
    if (encoded) name = _decodeURI(name);
    keyIndex = nextKeyIndex;
    if (name === "") continue;
    let value;
    if (valueIndex === -1) value = "";
    else {
      value = url.slice(valueIndex + 1, nextKeyIndex === -1 ? void 0 : nextKeyIndex);
      if (encoded) value = _decodeURI(value);
    }
    if (multiple) {
      if (!(results[name] && Array.isArray(results[name]))) results[name] = [];
      results[name].push(value);
    } else results[name] ??= value;
  }
  return key ? results[key] : results;
};
var getQueryParam = _getQueryParam;
var getQueryParams = (url, key) => {
  return _getQueryParam(url, key, true);
};
var decodeURIComponent_ = decodeURIComponent;

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/request.js
var HonoRequest = class {
  /**
  * `.raw` can get the raw Request object.
  *
  * @see {@link https://hono.dev/docs/api/request#raw}
  *
  * @example
  * ```ts
  * // For Cloudflare Workers
  * app.post('/', async (c) => {
  *   const metadata = c.req.raw.cf?.hostMetadata?
  *   ...
  * })
  * ```
  */
  raw;
  #validatedData;
  #matchResult;
  routeIndex = 0;
  /**
  * `.path` can get the pathname of the request.
  *
  * @see {@link https://hono.dev/docs/api/request#path}
  *
  * @example
  * ```ts
  * app.get('/about/me', (c) => {
  *   const pathname = c.req.path // `/about/me`
  * })
  * ```
  */
  path;
  bodyCache = {};
  constructor(request, path = "/", matchResult = [[]]) {
    this.raw = request;
    this.path = path;
    this.#matchResult = matchResult;
  }
  param(key) {
    return key ? this.#getDecodedParam(key) : this.#getAllDecodedParams();
  }
  #getDecodedParam(key) {
    const paramKey = this.#matchResult[0][this.routeIndex]?.[1][key];
    const param = this.#getParamValue(paramKey);
    return param && tryDecodeURIComponent(param);
  }
  #getAllDecodedParams() {
    const decoded = {};
    const keys = Object.keys(this.#matchResult[0][this.routeIndex]?.[1] ?? {});
    for (const key of keys) {
      const value = this.#getParamValue(this.#matchResult[0][this.routeIndex][1][key]);
      if (value !== void 0) decoded[key] = tryDecodeURIComponent(value);
    }
    return decoded;
  }
  #getParamValue(paramKey) {
    return this.#matchResult[1] ? this.#matchResult[1][paramKey] : paramKey;
  }
  query(key) {
    return getQueryParam(this.url, key);
  }
  queries(key) {
    return getQueryParams(this.url, key);
  }
  header(name) {
    if (name) return this.raw.headers.get(name) ?? void 0;
    const headerData = /* @__PURE__ */ Object.create(null);
    this.raw.headers.forEach((value, key) => {
      headerData[key] = value;
    });
    return headerData;
  }
  async parseBody(options) {
    return parseBody(this, options);
  }
  #cachedBody = (key) => {
    const { bodyCache, raw: raw2 } = this;
    const cachedBody = bodyCache[key];
    if (cachedBody) return cachedBody;
    for (const anyCachedKey in bodyCache) return bodyCache[anyCachedKey].then((body) => {
      if (anyCachedKey === "json") body = JSON.stringify(body);
      const contentType = anyCachedKey === "formData" ? void 0 : raw2.headers.get("content-type");
      return new Response(body, { headers: contentType ? { "Content-Type": contentType } : void 0 })[key]();
    });
    return bodyCache[key] = raw2[key]();
  };
  /**
  * `.json()` can parse Request body of type `application/json`
  *
  * @see {@link https://hono.dev/docs/api/request#json}
  *
  * @example
  * ```ts
  * app.post('/entry', async (c) => {
  *   const body = await c.req.json()
  * })
  * ```
  */
  json() {
    return this.#cachedBody("text").then((text) => JSON.parse(text));
  }
  /**
  * `.text()` can parse Request body of type `text/plain`
  *
  * @see {@link https://hono.dev/docs/api/request#text}
  *
  * @example
  * ```ts
  * app.post('/entry', async (c) => {
  *   const body = await c.req.text()
  * })
  * ```
  */
  text() {
    return this.#cachedBody("text");
  }
  /**
  * `.arrayBuffer()` parse Request body as an `ArrayBuffer`
  *
  * @see {@link https://hono.dev/docs/api/request#arraybuffer}
  *
  * @example
  * ```ts
  * app.post('/entry', async (c) => {
  *   const body = await c.req.arrayBuffer()
  * })
  * ```
  */
  arrayBuffer() {
    return this.#cachedBody("arrayBuffer");
  }
  /**
  * `.bytes()` parses the request body as a `Uint8Array`.
  *
  * @see {@link https://hono.dev/docs/api/request#bytes}
  *
  * @example
  * ```ts
  * app.post('/entry', async (c) => {
  *   const body = await c.req.bytes()
  * })
  * ```
  */
  bytes() {
    return this.#cachedBody("arrayBuffer").then((buffer) => new Uint8Array(buffer));
  }
  /**
  * Parses the request body as a `Blob`.
  * @example
  * ```ts
  * app.post('/entry', async (c) => {
  *   const body = await c.req.blob();
  * });
  * ```
  * @see https://hono.dev/docs/api/request#blob
  */
  blob() {
    return this.#cachedBody("blob");
  }
  /**
  * Parses the request body as `FormData`.
  * @example
  * ```ts
  * app.post('/entry', async (c) => {
  *   const body = await c.req.formData();
  * });
  * ```
  * @see https://hono.dev/docs/api/request#formdata
  */
  formData() {
    return this.#cachedBody("formData");
  }
  /**
  * Adds validated data to the request.
  *
  * @param target - The target of the validation.
  * @param data - The validated data to add.
  */
  addValidatedData(target, data) {
    (this.#validatedData ??= {})[target] = data;
  }
  valid(target) {
    return this.#validatedData?.[target];
  }
  /**
  * `.url` can get the request url strings.
  *
  * @see {@link https://hono.dev/docs/api/request#url}
  *
  * @example
  * ```ts
  * app.get('/about/me', (c) => {
  *   const url = c.req.url // `http://localhost:8787/about/me`
  *   ...
  * })
  * ```
  */
  get url() {
    return this.raw.url;
  }
  /**
  * `.method` can get the method name of the request.
  *
  * @see {@link https://hono.dev/docs/api/request#method}
  *
  * @example
  * ```ts
  * app.get('/about/me', (c) => {
  *   const method = c.req.method // `GET`
  * })
  * ```
  */
  get method() {
    return this.raw.method;
  }
  get [GET_MATCH_RESULT]() {
    return this.#matchResult;
  }
  /**
  * `.matchedRoutes` can return a matched route in the handler
  *
  * @deprecated
  *
  * Use matchedRoutes helper defined in "hono/route" instead.
  *
  * @see {@link https://hono.dev/docs/api/request#matchedroutes}
  *
  * @example
  * ```ts
  * app.use('*', async function logger(c, next) {
  *   await next()
  *   c.req.matchedRoutes.forEach(({ handler, method, path }, i) => {
  *     const name = handler.name || (handler.length < 2 ? '[handler]' : '[middleware]')
  *     console.log(
  *       method,
  *       ' ',
  *       path,
  *       ' '.repeat(Math.max(10 - path.length, 0)),
  *       name,
  *       i === c.req.routeIndex ? '<- respond from here' : ''
  *     )
  *   })
  * })
  * ```
  */
  get matchedRoutes() {
    return this.#matchResult[0].map(([[, route]]) => route);
  }
  /**
  * `.routePath` can retrieve the path registered within the handler
  *
  * @deprecated
  *
  * Use routePath helper defined in "hono/route" instead.
  *
  * @see {@link https://hono.dev/docs/api/request#routepath}
  *
  * @example
  * ```ts
  * app.get('/posts/:id', (c) => {
  *   return c.json({ path: c.req.routePath })
  * })
  * ```
  */
  get routePath() {
    return this.#matchResult[0].map(([[, route]]) => route)[this.routeIndex].path;
  }
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/utils/html.js
var HtmlEscapedCallbackPhase = {
  Stringify: 1,
  BeforeStream: 2,
  Stream: 3
};
var raw = (value, callbacks) => {
  const escapedString = new String(value);
  escapedString.isEscaped = true;
  escapedString.callbacks = callbacks;
  return escapedString;
};
var resolveCallback = async (str3, phase, preserveCallbacks, context, buffer) => {
  if (typeof str3 === "object" && !(str3 instanceof String)) {
    if (!(str3 instanceof Promise)) str3 = str3.toString();
    if (str3 instanceof Promise) str3 = await str3;
  }
  const callbacks = str3.callbacks;
  if (!callbacks?.length) return Promise.resolve(str3);
  if (buffer) buffer[0] += str3;
  else buffer = [str3];
  const resStr = Promise.all(callbacks.map((c) => c({
    phase,
    buffer,
    context
  }))).then((res) => Promise.all(res.filter(Boolean).map((str4) => resolveCallback(str4, phase, false, context, buffer))).then(() => buffer[0]));
  if (preserveCallbacks) return raw(await resStr, callbacks);
  else return resStr;
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/context.js
var TEXT_PLAIN = "text/plain; charset=UTF-8";
var setDefaultContentType = (contentType, headers) => {
  return {
    "Content-Type": contentType,
    ...headers
  };
};
var createResponseInstance = (body, init) => new Response(body, init);
var Context = class {
  #rawRequest;
  #req;
  /**
  * `.env` can get bindings (environment variables, secrets, KV namespaces, D1 database, R2 bucket etc.) in Cloudflare Workers.
  *
  * @see {@link https://hono.dev/docs/api/context#env}
  *
  * @example
  * ```ts
  * // Environment object for Cloudflare Workers
  * app.get('*', async c => {
  *   const counter = c.env.COUNTER
  * })
  * ```
  */
  env = {};
  #var;
  finalized = false;
  /**
  * `.error` can get the error object from the middleware if the Handler throws an error.
  *
  * @see {@link https://hono.dev/docs/api/context#error}
  *
  * @example
  * ```ts
  * app.use('*', async (c, next) => {
  *   await next()
  *   if (c.error) {
  *     // do something...
  *   }
  * })
  * ```
  */
  error;
  #status;
  #executionCtx;
  #res;
  #layout;
  #renderer;
  #notFoundHandler;
  #preparedHeaders;
  #matchResult;
  #path;
  /**
  * Creates an instance of the Context class.
  *
  * @param req - The Request object.
  * @param options - Optional configuration options for the context.
  */
  constructor(req, options) {
    this.#rawRequest = req;
    if (options) {
      this.#executionCtx = options.executionCtx;
      this.env = options.env;
      this.#notFoundHandler = options.notFoundHandler;
      this.#path = options.path;
      this.#matchResult = options.matchResult;
    }
  }
  /**
  * `.req` is the instance of {@link HonoRequest}.
  */
  get req() {
    this.#req ??= new HonoRequest(this.#rawRequest, this.#path, this.#matchResult);
    return this.#req;
  }
  /**
  * @see {@link https://hono.dev/docs/api/context#event}
  * The FetchEvent associated with the current request.
  *
  * @throws Will throw an error if the context does not have a FetchEvent.
  */
  get event() {
    if (this.#executionCtx && "respondWith" in this.#executionCtx) return this.#executionCtx;
    else throw Error("This context has no FetchEvent");
  }
  /**
  * @see {@link https://hono.dev/docs/api/context#executionctx}
  * The ExecutionContext associated with the current request.
  *
  * @throws Will throw an error if the context does not have an ExecutionContext.
  */
  get executionCtx() {
    if (this.#executionCtx) return this.#executionCtx;
    else throw Error("This context has no ExecutionContext");
  }
  /**
  * @see {@link https://hono.dev/docs/api/context#res}
  * The Response object for the current request.
  */
  get res() {
    return this.#res ||= createResponseInstance(null, { headers: this.#preparedHeaders ??= new Headers() });
  }
  /**
  * Sets the Response object for the current request.
  *
  * @param _res - The Response object to set.
  */
  set res(_res) {
    if (this.#res && _res) {
      _res = createResponseInstance(_res.body, _res);
      for (const [k, v] of this.#res.headers.entries()) {
        if (k === "content-type") continue;
        if (k === "set-cookie") {
          const cookies = this.#res.headers.getSetCookie();
          _res.headers.delete("set-cookie");
          for (const cookie of cookies) _res.headers.append("set-cookie", cookie);
        } else _res.headers.set(k, v);
      }
    }
    this.#res = _res;
    this.finalized = true;
  }
  /**
  * `.render()` can create a response within a layout.
  *
  * @see {@link https://hono.dev/docs/api/context#render-setrenderer}
  *
  * @example
  * ```ts
  * app.get('/', (c) => {
  *   return c.render('Hello!')
  * })
  * ```
  */
  render = (...args) => {
    this.#renderer ??= (content) => this.html(content);
    return this.#renderer(...args);
  };
  /**
  * Sets the layout for the response.
  *
  * @param layout - The layout to set.
  * @returns The layout function.
  */
  setLayout = (layout) => this.#layout = layout;
  /**
  * Gets the current layout for the response.
  *
  * @returns The current layout function.
  */
  getLayout = () => this.#layout;
  /**
  * `.setRenderer()` can set the layout in the custom middleware.
  *
  * @see {@link https://hono.dev/docs/api/context#render-setrenderer}
  *
  * @example
  * ```tsx
  * app.use('*', async (c, next) => {
  *   c.setRenderer((content) => {
  *     return c.html(
  *       <html>
  *         <body>
  *           <p>{content}</p>
  *         </body>
  *       </html>
  *     )
  *   })
  *   await next()
  * })
  * ```
  */
  setRenderer = (renderer) => {
    this.#renderer = renderer;
  };
  /**
  * `.header()` can set headers.
  *
  * @see {@link https://hono.dev/docs/api/context#header}
  *
  * @example
  * ```ts
  * app.get('/welcome', (c) => {
  *   // Set headers
  *   c.header('X-Message', 'Hello!')
  *   c.header('Content-Type', 'text/plain')
  *
  *   // Append multiple headers using the append option (e.g. Vary)
  *   c.header('Vary', 'Accept-Encoding', { append: true })
  *   c.header('Vary', 'User-Agent', { append: true })
  *
  *   return c.body('Thank you for coming')
  * })
  * ```
  */
  header = (name, value, options) => {
    if (this.finalized && !this.#res.bodyUsed) this.#res = createResponseInstance(this.#res.body, this.#res);
    const headers = this.#res ? this.#res.headers : this.#preparedHeaders ??= new Headers();
    if (value === void 0) headers.delete(name);
    else if (options?.append) headers.append(name, value);
    else headers.set(name, value);
  };
  status = (status) => {
    this.#status = status;
  };
  /**
  * `.set()` can set the value specified by the key.
  *
  * @see {@link https://hono.dev/docs/api/context#set-get}
  *
  * @example
  * ```ts
  * app.use('*', async (c, next) => {
  *   c.set('message', 'Hono is hot!!')
  *   await next()
  * })
  * ```
  */
  set = (key, value) => {
    this.#var ??= /* @__PURE__ */ new Map();
    this.#var.set(key, value);
  };
  /**
  * `.get()` can use the value specified by the key.
  *
  * @see {@link https://hono.dev/docs/api/context#set-get}
  *
  * @example
  * ```ts
  * app.get('/', (c) => {
  *   const message = c.get('message')
  *   return c.text(`The message is "${message}"`)
  * })
  * ```
  */
  get = (key) => {
    return this.#var ? this.#var.get(key) : void 0;
  };
  /**
  * `.var` can access the value of a variable.
  *
  * @see {@link https://hono.dev/docs/api/context#var}
  *
  * @example
  * ```ts
  * const result = c.var.client.oneMethod()
  * ```
  */
  get var() {
    if (!this.#var) return {};
    return Object.fromEntries(this.#var);
  }
  #newResponse(data, arg, headers) {
    let responseHeaders = this.#res ? new Headers(this.#res.headers) : this.#preparedHeaders;
    if (typeof arg === "object" && arg.headers) {
      responseHeaders ??= new Headers();
      for (const [key, value] of new Headers(arg.headers)) if (key === "set-cookie") responseHeaders.append(key, value);
      else responseHeaders.set(key, value);
    }
    if (headers) {
      if (!responseHeaders) {
        let count = 0;
        for (const k in headers) if (++count > 1 || typeof headers[k] !== "string") {
          responseHeaders = new Headers();
          break;
        }
      }
      if (responseHeaders) for (const k in headers) {
        const v = headers[k];
        if (typeof v === "string") responseHeaders.set(k, v);
        else {
          responseHeaders.delete(k);
          for (const v2 of v) responseHeaders.append(k, v2);
        }
      }
    }
    const status = typeof arg === "number" ? arg : arg?.status ?? this.#status;
    return createResponseInstance(data, {
      status,
      headers: responseHeaders ?? headers
    });
  }
  newResponse = (...args) => this.#newResponse(...args);
  /**
  * `.body()` can return the HTTP response.
  * You can set headers with `.header()` and set HTTP status code with `.status`.
  * This can also be set in `.text()`, `.json()` and so on.
  *
  * @see {@link https://hono.dev/docs/api/context#body}
  *
  * @example
  * ```ts
  * app.get('/welcome', (c) => {
  *   // Set headers
  *   c.header('X-Message', 'Hello!')
  *   c.header('Content-Type', 'text/plain')
  *   // Set HTTP status code
  *   c.status(201)
  *
  *   // Return the response body
  *   return c.body('Thank you for coming')
  * })
  * ```
  */
  body = (data, arg, headers) => this.#newResponse(data, arg, headers);
  /**
  * `.text()` can render text as `Content-Type:text/plain`.
  *
  * @see {@link https://hono.dev/docs/api/context#text}
  *
  * @example
  * ```ts
  * app.get('/say', (c) => {
  *   return c.text('Hello!')
  * })
  * ```
  */
  text = (text, arg, headers) => {
    return !this.#preparedHeaders && !this.#status && !arg && !headers && !this.finalized ? new Response(text) : this.#newResponse(text, arg, setDefaultContentType(TEXT_PLAIN, headers));
  };
  /**
  * `.json()` can render JSON as `Content-Type:application/json`.
  *
  * @see {@link https://hono.dev/docs/api/context#json}
  *
  * @example
  * ```ts
  * app.get('/api', (c) => {
  *   return c.json({ message: 'Hello!' })
  * })
  * ```
  */
  json = (object, arg, headers) => {
    return this.#newResponse(JSON.stringify(object), arg, setDefaultContentType("application/json", headers));
  };
  html = (html, arg, headers) => {
    const res = (html2) => this.#newResponse(html2, arg, setDefaultContentType("text/html; charset=UTF-8", headers));
    return typeof html === "object" ? resolveCallback(html, HtmlEscapedCallbackPhase.Stringify, false, {}).then(res) : res(html);
  };
  /**
  * `.redirect()` can Redirect, default status code is 302.
  *
  * @see {@link https://hono.dev/docs/api/context#redirect}
  *
  * @example
  * ```ts
  * app.get('/redirect', (c) => {
  *   return c.redirect('/')
  * })
  * app.get('/redirect-permanently', (c) => {
  *   return c.redirect('/', 301)
  * })
  * ```
  */
  redirect = (location, status) => {
    const locationString = String(location);
    this.header("Location", !/[^\x00-\xFF]/.test(locationString) ? locationString : encodeURI(locationString));
    return this.newResponse(null, status ?? 302);
  };
  /**
  * `.notFound()` can return the Not Found Response.
  *
  * @see {@link https://hono.dev/docs/api/context#notfound}
  *
  * @example
  * ```ts
  * app.get('/notfound', (c) => {
  *   return c.notFound()
  * })
  * ```
  */
  notFound = () => {
    this.#notFoundHandler ??= () => createResponseInstance();
    return this.#notFoundHandler(this);
  };
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/compose.js
var compose = (middleware, onError, onNotFound) => {
  return (context, next) => {
    let index = -1;
    return dispatch(0);
    async function dispatch(i) {
      if (i <= index) throw new Error("next() called multiple times");
      index = i;
      let res;
      let isError = false;
      let handler;
      if (middleware[i]) {
        handler = middleware[i][0][0];
        context.req.routeIndex = i;
      } else handler = i === middleware.length && next || void 0;
      if (handler) try {
        res = await handler(context, () => dispatch(i + 1));
      } catch (err) {
        if (err instanceof Error && onError) {
          context.error = err;
          res = await onError(err, context);
          isError = true;
        } else throw err;
      }
      else if (context.finalized === false && onNotFound) res = await onNotFound(context);
      if (res && (context.finalized === false || isError)) context.res = res;
      return context;
    }
  };
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/helper/route/index.js
var matchedRoutes = (c) => c.req[GET_MATCH_RESULT][0].map(([[, route]]) => route);
var routePath = (c, index) => matchedRoutes(c).at(index ?? c.req.routeIndex)?.path ?? "";

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/router.js
var METHODS = [
  "get",
  "post",
  "put",
  "delete",
  "options",
  "patch",
  "query"
];
var MESSAGE_MATCHER_IS_ALREADY_BUILT = "Can not add a route since the matcher is already built.";
var UnsupportedPathError = class extends Error {
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/utils/constants.js
var COMPOSED_HANDLER = "__COMPOSED_HANDLER";

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/utils/mount.js
var countTrailingSlashes = (path) => {
  let index = path.length;
  while (index > 0 && path.charCodeAt(index - 1) === 47) index--;
  return path.length - index;
};
var getPathPrefixLength = (c, pathPrefix, routePath2) => {
  if (!/[:*]/.test(pathPrefix)) return pathPrefix.length;
  const path = c.req.path;
  const matchResult = c.req[GET_MATCH_RESULT];
  const paramNames = /* @__PURE__ */ new Set();
  let length = 0;
  for (const part of splitRoutingPath(pathPrefix)) {
    if (part[0] === ":" && part.endsWith("}?")) throw new Error(`mount(): Optional regular expression parameters are not supported in "${routePath2}".`);
    const pattern = getPattern(part);
    if (pattern && pattern !== "*") {
      const name = pattern[1];
      if (paramNames.has(name)) throw new Error(`mount(): Duplicate path parameter "${name}" in "${routePath2}".`);
      paramNames.add(name);
    }
    if (pattern && pattern !== "*" && pattern[2] !== true) {
      const value = matchResult.length === 2 ? matchResult[1][matchResult[0][c.req.routeIndex][1][pattern[1]]] : matchResult[0][c.req.routeIndex][1][pattern[1]];
      length += value.length + 1;
    } else if (pattern || part.endsWith("*")) {
      const end = path.indexOf("/", length + 1);
      length = end === -1 ? path.length : end;
    } else length += part.length + 1;
  }
  return length;
};
var createMountedRequest = (c, pathPrefix, routePath2) => {
  if (/[^/]\*$/.test(routePath2)) throw new Error(`mount(): Wildcard must follow "/" in "${routePath2}".`);
  const prefixLength = getPathPrefixLength(c, pathPrefix, routePath2);
  const path = c.req.path.slice(prefixLength) || "/";
  if (prefixLength > c.req.path.length || path[0] !== "/" || /\/(?:\.|%2e){1,2}(?:\/|$)/i.test(path)) throw new HTTPException(400, { message: "Invalid mounted path" });
  const rawUrl = c.req.raw.url;
  if (/^[^/?#]*\/\/[^/?#\\]*[?#\\]/.test(rawUrl)) throw new HTTPException(400, { message: "Invalid mounted path" });
  const rawPathEnd = rawUrl.search(/[?#]/);
  const rawTrailingSlashes = countTrailingSlashes(rawPathEnd === -1 ? rawUrl : rawUrl.slice(0, rawPathEnd));
  if (rawTrailingSlashes > 1 && countTrailingSlashes(c.req.path) === rawTrailingSlashes - 1) throw new HTTPException(400, { message: "Invalid mounted path" });
  const url = new URL(rawUrl);
  url.pathname = path.replace(/[\\\t\n\r]/g, encodeURIComponent);
  if (path.includes("%")) {
  }
  return new Request(url, c.req.raw);
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/hono-base.js
var notFoundHandler = (c) => {
  return c.text("404 Not Found", 404);
};
var errorHandler = (err, c) => {
  if ("getResponse" in err) {
    const res = err.getResponse();
    return c.newResponse(res.body, res);
  }
  console.error(err);
  return c.text("Internal Server Error", 500);
};
var Hono = class Hono2 {
  get;
  post;
  put;
  delete;
  options;
  patch;
  query;
  all;
  on;
  use;
  router;
  getPath;
  _basePath = "/";
  #path = "/";
  routes = [];
  constructor(options = {}) {
    [...METHODS, "all"].forEach((method) => {
      this[method] = (args1, ...args) => {
        const methodName = method.toUpperCase();
        if (typeof args1 === "string") this.#path = args1;
        else this.#addRoute(methodName, this.#path, args1);
        args.forEach((handler) => {
          this.#addRoute(methodName, this.#path, handler);
        });
        return this;
      };
    });
    this.on = (method, path, ...handlers) => {
      for (const p of [path].flat()) {
        this.#path = p;
        for (const m of [method].flat()) {
          const methodName = m.toUpperCase();
          for (const handler of handlers) this.#addRoute(methodName, this.#path, handler);
        }
      }
      return this;
    };
    this.use = (arg1, ...handlers) => {
      if (typeof arg1 === "string") this.#path = arg1;
      else {
        this.#path = "*";
        handlers.unshift(arg1);
      }
      handlers.forEach((handler) => {
        this.#addRoute("ALL", this.#path, handler);
      });
      return this;
    };
    const { strict, ...optionsWithoutStrict } = options;
    Object.assign(this, optionsWithoutStrict);
    this.getPath = strict ?? true ? options.getPath ?? getPath : getPathNoStrict;
  }
  #clone() {
    const clone = new Hono2({
      router: this.router,
      getPath: this.getPath
    });
    clone.errorHandler = this.errorHandler;
    clone.#notFoundHandler = this.#notFoundHandler;
    clone.routes = this.routes;
    return clone;
  }
  #notFoundHandler = notFoundHandler;
  errorHandler = errorHandler;
  /**
  * `.route()` allows grouping other Hono instance in routes.
  *
  * @see {@link https://hono.dev/docs/api/routing#grouping}
  *
  * @param {string} path - base Path
  * @param {Hono} app - other Hono instance
  * @returns {Hono} routed Hono instance
  *
  * @example
  * ```ts
  * const app = new Hono()
  * const app2 = new Hono()
  *
  * app2.get("/user", (c) => c.text("user"))
  * app.route("/api", app2) // GET /api/user
  * ```
  */
  route(path, app) {
    const subApp = this.basePath(path);
    app.routes.map((r) => {
      let handler;
      if (app.errorHandler === errorHandler) handler = r.handler;
      else {
        handler = async (c, next) => (await compose([], app.errorHandler)(c, () => r.handler(c, next))).res;
        handler[COMPOSED_HANDLER] = r.handler;
      }
      subApp.#addRoute(r.method, r.path, handler, r.basePath);
    });
    return this;
  }
  /**
  * `.basePath()` allows base paths to be specified.
  *
  * @see {@link https://hono.dev/docs/api/routing#base-path}
  *
  * @param {string} path - base Path
  * @returns {Hono} changed Hono instance
  *
  * @example
  * ```ts
  * const api = new Hono().basePath('/api')
  * ```
  */
  basePath(path) {
    const subApp = this.#clone();
    subApp._basePath = mergePath(this._basePath, path);
    return subApp;
  }
  /**
  * `.onError()` handles an error and returns a customized Response.
  *
  * @see {@link https://hono.dev/docs/api/hono#error-handling}
  *
  * @param {ErrorHandler} handler - request Handler for error
  * @returns {Hono} changed Hono instance
  *
  * @example
  * ```ts
  * app.onError((err, c) => {
  *   console.error(`${err}`)
  *   return c.text('Custom Error Message', 500)
  * })
  * ```
  */
  onError = (handler) => {
    this.errorHandler = handler;
    return this;
  };
  /**
  * `.notFound()` allows you to customize a Not Found Response.
  *
  * @see {@link https://hono.dev/docs/api/hono#not-found}
  *
  * @param {NotFoundHandler} handler - request handler for not-found
  * @returns {Hono} changed Hono instance
  *
  * @example
  * ```ts
  * app.notFound((c) => {
  *   return c.text('Custom 404 Message', 404)
  * })
  * ```
  */
  notFound = (handler) => {
    this.#notFoundHandler = handler;
    return this;
  };
  /**
  * `.mount()` allows you to mount applications built with other frameworks into your Hono application.
  *
  * @deprecated Use `mount()` from `hono/mount` instead. `.mount()` will be removed in v5.
  *
  * @see {@link https://hono.dev/docs/api/hono#mount}
  *
  * @param {string} path - base Path
  * @param {Function} applicationHandler - other Request Handler
  * @param {MountOptions} [options] - options of `.mount()`
  * @returns {Hono} mounted Hono instance
  * @throws {Error} If automatic request rewriting encounters duplicate path parameter names or an optional regular expression parameter.
  * @throws {HTTPException} With status 400 if automatic request rewriting cannot safely preserve the routed path.
  *
  * @example
  * ```ts
  * import { Router as IttyRouter } from 'itty-router'
  * import { Hono } from 'hono'
  * // Create itty-router application
  * const ittyRouter = IttyRouter()
  * // GET /itty-router/hello
  * ittyRouter.get('/hello', () => new Response('Hello from itty-router'))
  *
  * const app = new Hono()
  * app.mount('/itty-router', ittyRouter.handle)
  * ```
  *
  * @example
  * ```ts
  * const app = new Hono()
  * // Send the request to another application without modification.
  * app.mount('/app', anotherApp, {
  *   replaceRequest: (req) => req,
  * })
  * ```
  */
  mount(path, applicationHandler, options) {
    let replaceRequest;
    let optionHandler;
    if (options) {
      if (typeof options === "function") optionHandler = options;
      else {
        optionHandler = options.optionHandler;
        if (options.replaceRequest === false) replaceRequest = (request) => request;
        else replaceRequest = options.replaceRequest;
      }
    }
    const getOptions = optionHandler ? (c) => {
      const options2 = optionHandler(c);
      return Array.isArray(options2) ? options2 : [options2];
    } : (c) => {
      let executionContext = void 0;
      try {
        executionContext = c.executionCtx;
      } catch {
      }
      return [c.env, executionContext];
    };
    const defaultReplaceRequest = (c) => {
      const mountedRoutePath = routePath(c);
      return createMountedRequest(c, mountedRoutePath.replace(/\/?\*$/, ""), mountedRoutePath);
    };
    const handler = async (c, next) => {
      const res = await applicationHandler(replaceRequest ? replaceRequest(c.req.raw) : defaultReplaceRequest(c), ...getOptions(c));
      if (res) return res;
      await next();
    };
    this.#addRoute("ALL", mergePath(path, "*"), handler);
    return this;
  }
  #addRoute(method, path, handler, baseRoutePath) {
    path = mergePath(this._basePath, path);
    const r = {
      basePath: baseRoutePath !== void 0 ? mergePath(this._basePath, baseRoutePath) : this._basePath,
      path,
      method,
      handler
    };
    this.router.add(method, path, [handler, r]);
    this.routes.push(r);
  }
  #handleError(err, c) {
    if (err instanceof Error) return this.errorHandler(err, c);
    throw err;
  }
  #dispatch(request, executionCtx, env2, method) {
    if (method === "HEAD") return (async () => new Response(null, await this.#dispatch(request, executionCtx, env2, "GET")))();
    const path = this.getPath(request, { env: env2 });
    const matchResult = this.router.match(method, path);
    const c = new Context(request, {
      path,
      matchResult,
      env: env2,
      executionCtx,
      notFoundHandler: this.#notFoundHandler
    });
    if (matchResult[0].length === 1) {
      let res;
      try {
        res = matchResult[0][0][0][0](c, async () => {
          c.res = await this.#notFoundHandler(c);
        });
      } catch (err) {
        return this.#handleError(err, c);
      }
      return res instanceof Promise ? res.then((resolved) => resolved || (c.finalized ? c.res : this.#notFoundHandler(c))).catch((err) => this.#handleError(err, c)) : res ?? this.#notFoundHandler(c);
    }
    const composed = compose(matchResult[0], this.errorHandler, this.#notFoundHandler);
    return (async () => {
      try {
        const context = await composed(c);
        if (!context.finalized) throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");
        return context.res;
      } catch (err) {
        return this.#handleError(err, c);
      }
    })();
  }
  /**
  * `.fetch()` will be entry point of your app.
  *
  * @see {@link https://hono.dev/docs/api/hono#fetch}
  *
  * @param {Request} request - request Object of request
  * @param {Env} env - env Object
  * @param {ExecutionContext} executionCtx - context of execution
  * @returns {Response | Promise<Response>} response of request
  *
  */
  fetch = (request, ...rest) => {
    return this.#dispatch(request, rest[1], rest[0], request.method);
  };
  /**
  * `.request()` is a useful method for testing.
  * You can pass a URL or pathname to send a GET request.
  * app will return a Response object.
  * ```ts
  * test('GET /hello is ok', async () => {
  *   const res = await app.request('/hello')
  *   expect(res.status).toBe(200)
  * })
  * ```
  * @see https://hono.dev/docs/api/hono#request
  */
  request = (input, requestInit, Env, executionCtx) => {
    if (input instanceof Request) return this.fetch(requestInit ? new Request(input, requestInit) : input, Env, executionCtx);
    input = input.toString();
    return this.fetch(new Request(/^https?:\/\//.test(input) ? input : `http://localhost${mergePath("/", input)}`, requestInit), Env, executionCtx);
  };
  /**
  * `.fire()` automatically adds a global fetch event listener.
  * This can be useful for environments that adhere to the Service Worker API, such as non-ES module Cloudflare Workers.
  * @deprecated
  * Use `fire` from `hono/service-worker` instead.
  * ```ts
  * import { Hono } from 'hono'
  * import { fire } from 'hono/service-worker'
  *
  * const app = new Hono()
  * // ...
  * fire(app)
  * ```
  * @see https://hono.dev/docs/api/hono#fire
  * @see https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API
  * @see https://developers.cloudflare.com/workers/reference/migrate-to-module-workers/
  */
  fire = () => {
    addEventListener("fetch", (event) => {
      event.respondWith(this.#dispatch(event.request, event, void 0, event.request.method));
    });
  };
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/router/utils.js
var createNullObject = () => /* @__PURE__ */ Object.create(null);

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/router/reg-exp-router/matcher.js
var emptyParam = [];
function match(method, path) {
  const matchers = this.buildAllMatchers();
  const match2 = ((method2, path2) => {
    const matcher = matchers[method2] || matchers["ALL"];
    const staticMatch = matcher[2][path2];
    if (staticMatch) return staticMatch;
    const match3 = path2.match(matcher[0]);
    if (!match3) return [[], emptyParam];
    const index = match3.indexOf("", 1);
    return [matcher[1][index], match3];
  });
  this.match = match2;
  return match2(method, path);
}

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/router/reg-exp-router/node.js
var LABEL_REG_EXP_STR = "[^/]+";
var ONLY_WILDCARD_REG_EXP_STR = "[^]*";
var TAIL_WILDCARD_REG_EXP_STR = "(?:|/[^]*)";
var PATH_ERROR = /* @__PURE__ */ Symbol();
var regExpMetaChars = /* @__PURE__ */ new Set(".\\+*[^]$()");
function compareKey(a, b) {
  if (a.length === 1) return b.length === 1 ? a < b ? -1 : 1 : -1;
  if (b.length === 1) return 1;
  if (a === "[^]*" || a === "(?:|/[^]*)") return b === "[^]*" ? -1 : 1;
  else if (b === "[^]*" || b === "(?:|/[^]*)") return -1;
  if (a === "[^/]+") return 1;
  else if (b === "[^/]+") return -1;
  return a.length === b.length ? a < b ? -1 : 1 : b.length - a.length;
}
var Node = class Node2 {
  #index;
  #varIndex;
  #children = createNullObject();
  insert(tokens, index, paramMap, context, keys) {
    let node = this;
    for (let i = 0, len = tokens.length; i < len; i++) {
      const token = tokens[i];
      const pattern = token.length === 1 ? token === "*" ? i === len - 1 ? [
        "",
        "",
        ONLY_WILDCARD_REG_EXP_STR
      ] : [
        "",
        "",
        LABEL_REG_EXP_STR
      ] : null : token === "/*" ? [
        "",
        "",
        TAIL_WILDCARD_REG_EXP_STR
      ] : token.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
      let nextNode;
      if (pattern) {
        const name = pattern[1];
        let regexpStr = pattern[2] || "[^/]+";
        if (name && pattern[2]) {
          if (new RegExp(regexpStr).test("")) throw PATH_ERROR;
          regexpStr = regexpStr.replace(/^\((?!\?:)(?=[^)]+\)$)/, "(?:");
          if (/\((?!\?:)/.test(regexpStr)) throw PATH_ERROR;
          if (regexpStr.length === 1 && regExpMetaChars.has(regexpStr)) throw PATH_ERROR;
        }
        keys.push(regexpStr);
        nextNode = node.#children[regexpStr];
        if (!nextNode) {
          if (regexpStr !== "[^]*" && regexpStr !== "(?:|/[^]*)") {
            for (const k in node.#children) if ((regexpStr.length > 1 || k.length > 1) && k !== "[^]*" && k !== "(?:|/[^]*)") throw PATH_ERROR;
          }
          nextNode = node.#children[regexpStr] = new Node2();
        }
        if (name !== "") {
          nextNode.#varIndex ??= context.varIndex++;
          paramMap.push([name, nextNode.#varIndex]);
        }
      } else {
        keys.push(token);
        nextNode = node.#children[token];
        if (!nextNode) {
          for (const k in node.#children) if (k.length > 1 && k !== "[^]*" && k !== "(?:|/[^]*)") throw PATH_ERROR;
          nextNode = node.#children[token] = new Node2();
        }
      }
      node = nextNode;
    }
    if (node.#index !== void 0) throw PATH_ERROR;
    node.#index = index;
  }
  buildRegExpStr() {
    const strList = Object.keys(this.#children).sort(compareKey).map((k) => {
      const c = this.#children[k];
      const childStr = c.buildRegExpStr();
      return childStr === "" ? "" : (typeof c.#varIndex === "number" ? `(${k})@${c.#varIndex}` : regExpMetaChars.has(k) ? `\\${k}` : k) + childStr;
    }).filter(Boolean);
    if (typeof this.#index === "number" && this.#index !== -1) strList.unshift(`#${this.#index}`);
    if (strList.length === 0) return "";
    if (strList.length === 1) return strList[0];
    return "(?:" + strList.join("|") + ")";
  }
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/router/reg-exp-router/trie.js
var Trie = class {
  #context = { varIndex: 0 };
  #root = new Node();
  #index = 0;
  paths = createNullObject();
  insert(path, isStatic) {
    const keys = [];
    if (isStatic) {
      this.#root.insert(path.split(""), -1, [], this.#context, keys);
      this.paths[path] = [
        -1,
        [],
        keys
      ];
      return;
    }
    const paramAssoc = [];
    const groups = [];
    let markedPath = path;
    for (let i = 0; ; ) {
      let replaced = false;
      markedPath = markedPath.replace(/\{(?:\{[\d,]+\}|[^}])+\}/g, (m) => {
        const mark = `@\\${i}`;
        groups[i] = [mark, m];
        i++;
        replaced = true;
        return mark;
      });
      if (!replaced) break;
    }
    const tokens = markedPath.match(/(?::[^\/]+)|(?:\/\*$)|./gs) || [];
    for (let i = groups.length - 1; i >= 0; i--) {
      const [mark] = groups[i];
      for (let j = tokens.length - 1; j >= 0; j--) if (tokens[j].indexOf(mark) !== -1) {
        tokens[j] = tokens[j].replace(mark, groups[i][1]);
        break;
      }
    }
    this.#root.insert(tokens, this.#index, paramAssoc, this.#context, keys);
    this.paths[path] = [
      this.#index++,
      paramAssoc,
      keys
    ];
  }
  buildRegExp() {
    let regexp = this.#root.buildRegExpStr();
    if (regexp === "") return [
      /^$/,
      [],
      []
    ];
    let captureIndex = 0;
    const indexReplacementMap = [];
    const paramReplacementMap = [];
    regexp = regexp.replace(/#(\d+)|@(\d+)|\.\*\$/g, (_, handlerIndex, paramIndex) => {
      if (handlerIndex !== void 0) {
        indexReplacementMap[++captureIndex] = Number(handlerIndex);
        return "$()";
      }
      if (paramIndex !== void 0) {
        paramReplacementMap[Number(paramIndex)] = ++captureIndex;
        return "";
      }
      return "";
    });
    return [
      new RegExp(`^${regexp}`),
      indexReplacementMap,
      paramReplacementMap
    ];
  }
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/router/reg-exp-router/router.js
function endsWithWildcard(keys) {
  const tail = keys[keys.length - 1];
  return tail === "[^]*" || tail === "(?:|/[^]*)";
}
function covers(wildcard, target) {
  const last = wildcard.length - 1;
  for (let i = 0; i < last; i++) if (wildcard[i] !== target[i]) return false;
  return wildcard[last] === "[^]*" || target.length === last || target[last] === "/";
}
var RegExpRouter = class {
  name = "RegExpRouter";
  #handlers;
  #tries;
  constructor() {
    this.#handlers = { ["ALL"]: [] };
    this.#tries = { ["ALL"]: new Trie() };
  }
  #insertPath(method, path) {
    try {
      this.#tries[method].insert(path, !/\*|\/:/.test(path));
    } catch (e) {
      throw e === PATH_ERROR ? new UnsupportedPathError(path) : e;
    }
  }
  add(method, path, handler) {
    const handlers = this.#handlers;
    if (!handlers) throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    const tries = this.#tries;
    if (!handlers[method]) {
      tries[method] = new Trie();
      handlers[method] = [...handlers["ALL"]];
      for (const p in tries["ALL"].paths) this.#insertPath(method, p);
    }
    if (path === "/*") path = "*";
    const methods = method === "ALL" ? Object.keys(handlers) : [method];
    const paths = checkOptionalParameter(path) || [path];
    for (const path2 of paths) for (const m of methods) {
      if (!tries[m].paths[path2]) this.#insertPath(m, path2);
      handlers[m].push([handler, path2]);
    }
  }
  match = match;
  buildAllMatchers() {
    const matchers = createNullObject();
    for (const method of Object.keys(this.#handlers)) matchers[method] = this.#buildMatcher(method);
    this.#handlers = this.#tries = void 0;
    return matchers;
  }
  #buildMatcher(method) {
    const handlers = this.#handlers[method];
    const trie = this.#tries[method];
    const staticMap = createNullObject();
    const handlerData = [];
    const [regexp, indexReplacementMap, paramReplacementMap] = trie.buildRegExp();
    const own = createNullObject();
    const entries = handlers.map(([h, p], i) => {
      (own[p] ??= []).push(i);
      return [h, trie.paths[p][1].reduceRight((map, [key, varIndex]) => {
        map[key] = paramReplacementMap[varIndex];
        return map;
      }, createNullObject())];
    });
    const wildcards = Object.keys(own).filter((p) => endsWithWildcard(trie.paths[p][2]));
    for (const path in trie.paths) {
      const [index, , keys] = trie.paths[path];
      const indexes = [...own[path]];
      for (const p of wildcards) if (p !== path && covers(trie.paths[p][2], keys)) indexes.push(...own[p]);
      const data = indexes.sort((a, b) => a - b).map((i) => entries[i]);
      if (index === -1) {
        const last = Math.max(-1, ...data.flatMap(([, map]) => Object.values(map)));
        staticMap[path] = [data, last === -1 ? emptyParam : path.match(regexp).slice(0, last + 1)];
      } else handlerData[index] = data;
    }
    return [
      regexp,
      indexReplacementMap.map((i) => handlerData[i]),
      staticMap
    ];
  }
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/router/smart-router/router.js
var SmartRouter = class {
  name = "SmartRouter";
  #routers = [];
  #routes = [];
  constructor(init) {
    this.#routers = init.routers;
  }
  add(method, path, handler) {
    if (!this.#routes) throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    this.#routes.push([
      method,
      path,
      handler
    ]);
  }
  match(method, path) {
    if (!this.#routes) throw new Error("Fatal error");
    const routers = this.#routers;
    const routes = this.#routes;
    const len = routers.length;
    let i = 0;
    let res;
    for (; i < len; i++) {
      const router = routers[i];
      try {
        for (let i2 = 0, len2 = routes.length; i2 < len2; i2++) router.add(...routes[i2]);
        res = router.match(method, path);
      } catch (e) {
        if (e instanceof UnsupportedPathError) continue;
        throw e;
      }
      this.match = router.match.bind(router);
      this.#routers = [router];
      this.#routes = void 0;
      break;
    }
    if (i === len) throw new Error("Fatal error");
    this.name = `SmartRouter + ${this.activeRouter.name}`;
    return res;
  }
  get activeRouter() {
    if (this.#routes || this.#routers.length !== 1) throw new Error("No active router has been determined yet.");
    return this.#routers[0];
  }
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/router/trie-router/node.js
var emptyParams = createNullObject();
var order = 0;
var Node3 = class Node4 {
  #methods = [];
  #children = createNullObject();
  #patterns = [];
  #pattern;
  #params = emptyParams;
  insert(method, path, handler) {
    let curNode = this;
    const parts = splitRoutingPath(path);
    const possibleKeys = /* @__PURE__ */ new Set();
    let i = 0;
    for (const p of parts) {
      const nextP = parts[++i];
      const pattern = getPattern(p, nextP) || (nextP === void 0 && p && p.indexOf("*") === p.length - 1 ? p : null);
      const isParam = Array.isArray(pattern);
      const key = isParam ? pattern[0] : pattern || p;
      const child = curNode.#children[key] ||= new Node4();
      if (pattern && !child.#pattern) {
        child.#pattern = pattern;
        curNode.#patterns.push(child);
      }
      curNode = child;
      if (isParam) possibleKeys.add(pattern[1]);
    }
    curNode.#methods.push({ [method]: {
      handler,
      possibleKeys: [...possibleKeys],
      score: ++order
    } });
  }
  #pushHandlerSets(handlerSets, node, method, nodeParams, params) {
    for (let i = 0, len = node.#methods.length; i < len; i++) {
      const m = node.#methods[i];
      const handlerSet = m[method] || m["ALL"];
      if (handlerSet) {
        handlerSet.params = createNullObject();
        handlerSets.push(handlerSet);
        for (let i2 = 0, len2 = handlerSet.possibleKeys.length; i2 < len2; i2++) {
          const key = handlerSet.possibleKeys[i2];
          handlerSet.params[key] = params?.[key] && !i2 ? params[key] : nodeParams[key] ?? params?.[key];
        }
      }
    }
  }
  search(method, path) {
    const handlerSets = [];
    this.#params = emptyParams;
    let curNodes = [this];
    const parts = splitPath(path);
    const curNodesQueue = [];
    const len = parts.length;
    let partOffsets = null;
    for (let i = 0; i < len; i++) {
      const part = parts[i];
      const isLast = i === len - 1;
      const tempNodes = [];
      for (let j = 0, len2 = curNodes.length; j < len2; j++) {
        const node = curNodes[j];
        const nextNode = node.#children[part];
        if (nextNode) {
          nextNode.#params = node.#params;
          if (isLast) {
            if (nextNode.#children["*"]) this.#pushHandlerSets(handlerSets, nextNode.#children["*"], method, node.#params);
            this.#pushHandlerSets(handlerSets, nextNode, method, node.#params);
          } else tempNodes.push(nextNode);
        }
        for (const child of node.#patterns) {
          const pattern = child.#pattern;
          const params = node.#params === emptyParams ? {} : { ...node.#params };
          if (typeof pattern === "string") {
            if (pattern === "*" || part.startsWith(pattern.slice(0, -1))) {
              this.#pushHandlerSets(handlerSets, child, method, node.#params);
              if (pattern === "*") {
                child.#params = params;
                tempNodes.push(child);
              }
            }
            continue;
          }
          const [, name, matcher] = pattern;
          if (!part && matcher === true) continue;
          if (matcher !== true) {
            if (!partOffsets) {
              partOffsets = [];
              let offset = path[0] === "/" ? 1 : 0;
              for (let p = 0; p < len; p++) {
                partOffsets[p] = offset;
                offset += parts[p].length + 1;
              }
            }
            const restPathString = path.slice(partOffsets[i]);
            const m = matcher.exec(restPathString);
            if (m) {
              if (!Object.hasOwn(params, name)) params[name] = m[0];
              this.#pushHandlerSets(handlerSets, child, method, node.#params, params);
              if (m[0].length === restPathString.length && child.#children["*"]) this.#pushHandlerSets(handlerSets, child.#children["*"], method, node.#params, params);
              for (const _ in child.#children) {
                child.#params = params;
                const componentCount = m[0].match(/\//g)?.length ?? 0;
                (curNodesQueue[componentCount] ||= []).push(child);
                break;
              }
              continue;
            }
          }
          if (matcher === true || matcher.test(part)) {
            if (!Object.hasOwn(params, name)) params[name] = part;
            if (isLast) {
              this.#pushHandlerSets(handlerSets, child, method, params, node.#params);
              if (child.#children["*"]) this.#pushHandlerSets(handlerSets, child.#children["*"], method, params, node.#params);
            } else {
              child.#params = params;
              tempNodes.push(child);
            }
          }
        }
      }
      const shifted = curNodesQueue.shift();
      curNodes = shifted ? tempNodes.concat(shifted) : tempNodes;
    }
    if (handlerSets[1]) handlerSets.sort((a, b) => {
      return a.score - b.score;
    });
    return [handlerSets.map(({ handler, params }) => [handler, params])];
  }
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/router/trie-router/router.js
var TrieRouter = class {
  name = "TrieRouter";
  #node = new Node3();
  add(method, path, handler) {
    for (const result of checkOptionalParameter(path) || [path]) this.#node.insert(method, result, handler);
  }
  match(method, path) {
    return this.#node.search(method, path);
  }
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/hono.js
var Hono3 = class extends Hono {
  /**
  * Creates an instance of the Hono class.
  *
  * @param options - Optional configuration options for the Hono instance.
  */
  constructor(options = {}) {
    super(options);
    this.router = options.router ?? new SmartRouter({ routers: [new RegExpRouter(), new TrieRouter()] });
  }
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/middleware/body-limit/index.js
var ERROR_MESSAGE = "Payload Too Large";
var bodyLimit = (options) => {
  const onError = options.onError || (() => {
    const res = new Response(ERROR_MESSAGE, { status: 413 });
    throw new HTTPException(413, { res });
  });
  const maxSize = options.maxSize;
  return async function bodyLimit2(c, next) {
    if (!c.req.raw.body) return next();
    const hasTransferEncoding = c.req.raw.headers.has("transfer-encoding");
    if (c.req.raw.headers.has("content-length") && !hasTransferEncoding) return parseInt(c.req.raw.headers.get("content-length") || "0", 10) > maxSize ? onError(c) : next();
    let size = 0;
    let buffer = /* @__PURE__ */ new Uint8Array(0);
    const rawReader = c.req.raw.body.getReader();
    for (; ; ) {
      const { done, value } = await rawReader.read();
      if (done) break;
      const offset = size;
      size += value.length;
      if (size > maxSize) return onError(c);
      if (size > buffer.length) {
        const grown = new Uint8Array(Math.min(maxSize, Math.max(size, buffer.length * 2)));
        grown.set(buffer.subarray(0, offset));
        buffer = grown;
      }
      buffer.set(value, offset);
    }
    c.req.raw = new Request(c.req.raw, { body: buffer.subarray(0, size) });
    return next();
  };
};

// ../../node_modules/.pnpm/hono@4.13.19/node_modules/hono/dist/middleware/cors/index.js
var cors = (options) => {
  const opts = {
    origin: "*",
    allowMethods: [
      "GET",
      "HEAD",
      "PUT",
      "POST",
      "DELETE",
      "PATCH",
      "QUERY"
    ],
    allowHeaders: [],
    exposeHeaders: [],
    ...options
  };
  const exposeHeadersStr = opts.exposeHeaders?.length ? opts.exposeHeaders.join(",") : void 0;
  const allowHeadersStr = opts.allowHeaders?.length ? opts.allowHeaders.join(",") : void 0;
  const findAllowOrigin = ((optsOrigin) => {
    if (typeof optsOrigin === "string") {
      if (optsOrigin === "*") return () => optsOrigin;
      else return (origin) => optsOrigin === origin ? origin : null;
    } else if (typeof optsOrigin === "function") return optsOrigin;
    else return (origin) => optsOrigin.includes(origin) ? origin : null;
  })(opts.origin);
  const findAllowMethods = ((optsAllowMethods) => {
    if (typeof optsAllowMethods === "function") return async (origin, c) => (await optsAllowMethods(origin, c)).join(",");
    else if (Array.isArray(optsAllowMethods)) {
      const methodsStr = optsAllowMethods.join(",");
      return () => methodsStr;
    } else return () => "";
  })(opts.allowMethods);
  return async function cors2(c, next) {
    function set(key, value) {
      c.res.headers.set(key, value);
    }
    const allowOrigin = await findAllowOrigin(c.req.header("origin") || "", c);
    if (allowOrigin) set("Access-Control-Allow-Origin", allowOrigin);
    if (opts.credentials) set("Access-Control-Allow-Credentials", "true");
    if (exposeHeadersStr) set("Access-Control-Expose-Headers", exposeHeadersStr);
    if (c.req.method === "OPTIONS") {
      if (opts.origin !== "*") c.res.headers.append("Vary", "Origin");
      if (opts.maxAge != null) set("Access-Control-Max-Age", opts.maxAge.toString());
      const allowMethods = await findAllowMethods(c.req.header("origin") || "", c);
      if (allowMethods) set("Access-Control-Allow-Methods", allowMethods);
      let headersStr = allowHeadersStr;
      if (!headersStr) {
        const requestHeaders = c.req.header("Access-Control-Request-Headers");
        if (requestHeaders) headersStr = requestHeaders.split(",").map((h) => h.trim()).join(",");
      }
      if (headersStr) {
        set("Access-Control-Allow-Headers", headersStr);
        c.res.headers.append("Vary", "Access-Control-Request-Headers");
      }
      c.res.headers.delete("Content-Length");
      c.res.headers.delete("Content-Type");
      return new Response(null, {
        headers: c.res.headers,
        status: 204,
        statusText: "No Content"
      });
    }
    await next();
    if (opts.origin !== "*") c.header("Vary", "Origin", { append: true });
  };
};

// src/auth.ts
var CROCKFORD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
async function sha256Hex(s2) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s2));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function newToken() {
  const b = crypto.getRandomValues(new Uint8Array(32));
  let s2 = "";
  for (const x of b) s2 += String.fromCharCode(x);
  return btoa(s2).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function newRecoveryKey() {
  const b = crypto.getRandomValues(new Uint8Array(20));
  return [...b].map((x) => CROCKFORD[x & 31]).join("");
}
var formatRecoveryKey = (k) => k.match(/.{1,5}/g).join("-");
function normalizeRecoveryKey(input) {
  const k = input.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
  if (k.length !== 20) return null;
  for (const ch of k) if (!CROCKFORD.includes(ch)) return null;
  return k;
}

// src/invite.ts
var ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
var LENGTH = 8;
function normalizeInviteCode(input) {
  const c = input.toUpperCase().replace(/[\s-]/g, "");
  if (c.length !== LENGTH) return null;
  for (const ch of c) if (!ALPHABET.includes(ch)) return null;
  return c;
}

// src/merlin-cloud.ts
import { createHash } from "node:crypto";

// ../../packages/core/src/time.ts
var TZ = "Europe/Zagreb";
var fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23"
});
function zagrebParts(d) {
  const get2 = (t) => Number(fmt.formatToParts(d).find((p) => p.type === t)?.value);
  return { year: get2("year"), month: get2("month"), day: get2("day"), hour: get2("hour"), minute: get2("minute") };
}
function zagrebInstant(w) {
  const asUtc = (p) => Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  const target = asUtc(w);
  let guess = target - 36e5;
  for (let i = 0; i < 2; i++) guess += target - asUtc(zagrebParts(new Date(guess)));
  return new Date(guess);
}

// ../../packages/core/src/fetch-policy.ts
var MIN_FETCH_GAP_MS = 30 * 6e4;

// ../../packages/connectors/src/merlin.ts
var trimSlash = (s2) => s2.replace(/\/+$/, "");
var MERLIN_ALLOWED_FUNCTIONS = /* @__PURE__ */ new Set([
  "core_webservice_get_site_info",
  "core_calendar_get_action_events_by_timesort",
  "core_course_get_enrolled_courses_by_timeline_classification",
  "core_enrol_get_users_courses",
  "core_course_get_categories",
  // The student's own groups in every course (courseid 0), read-only and not shown to teachers. Used to pick the
  // student's own copy of a per-group activity ("Kolokvij - G3").
  "core_group_get_course_user_groups",
  // "Tvoj termin" (docs/plan/EXAM-SITTING.md): a course's file list, and whether anything in a course changed, so a
  // posted group list is found and read once. All three only read; no *_view_* function is ever allowed.
  "core_course_get_contents",
  "core_course_get_updates_since",
  "core_course_check_updates"
]);
var MerlinError = class extends Error {
  code;
  constructor(code) {
    super(`Merlin: ${code}`);
    this.name = "MerlinError";
    this.code = code;
  }
};
var CREDENTIAL_FIELDS = /* @__PURE__ */ new Set(["userprivateaccesskey", "privatetoken", "token", "wstoken"]);
function withoutCredentials(value) {
  if (typeof value === "string") {
    return value.replace(/(tokenpluginfile\.php(?:\/|\\\/|%2f))[^/\\"'\s?#&%]+/gi, "$1[redacted]").replace(/((?:[?&]|&amp;|&#0*38;|%26)(?:ws)?token(?:=|%3d))[^&"'\s#<>\\]+/gi, "$1[redacted]");
  }
  if (Array.isArray(value)) return value.map((v) => withoutCredentials(v));
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (!CREDENTIAL_FIELDS.has(k.toLowerCase())) out[k] = withoutCredentials(v);
    }
    return out;
  }
  return value;
}
var PAGE = 50;
var MAX_PAGES = 5;
var str = (v) => typeof v === "string" ? v : "";
var cleanTitle = (n) => n.replace(/\s+(?:is due|is closing|closes|closing)$/i, "").trim();
function toDeadline(e) {
  const id = typeof e.id === "number" ? e.id : NaN;
  const sec = typeof e.timesort === "number" ? e.timesort : NaN;
  const url = str(e.url);
  if (!Number.isFinite(id) || !Number.isFinite(sec) || !/^https:\/\/[^\s]+$/.test(url)) return null;
  const mod = str(e.modulename);
  const title = cleanTitle(str(e.name));
  if (!title) return null;
  return {
    id: `merlin:${id}`,
    courseShort: str(e.course?.shortname),
    courseName: str(e.course?.fullname),
    title,
    kind: mod === "assign" ? "assign" : mod === "quiz" ? "quiz" : "other",
    dueAt: new Date(sec * 1e3).toISOString(),
    url,
    actionable: e.action?.actionable === true,
    ...typeof e.course?.id === "number" ? { courseId: e.course.id } : {}
  };
}
function parseUserGroups(raw2) {
  const out = /* @__PURE__ */ new Map();
  const list = raw2?.groups;
  if (!Array.isArray(list)) return out;
  for (const g of list) {
    const x = g ?? {};
    if (typeof x.courseid !== "number" || typeof x.name !== "string" || !x.name.trim()) continue;
    out.set(x.courseid, [...out.get(x.courseid) ?? [], x.name.trim()]);
  }
  return out;
}
function isvuOf(idnumber, shortname) {
  const a = /^(\d{3,})-\d+$/.exec(idnumber.trim());
  if (a) return a[1];
  const b = /^\d{4}-(\d{3,})-\d+$/.exec(shortname.trim());
  return b ? b[1] : null;
}
function parseEnrolledCourses(raw2) {
  if (!Array.isArray(raw2)) return [];
  const out = [];
  for (const r of raw2) {
    if (!r || typeof r !== "object") continue;
    const id = typeof r.id === "number" ? r.id : NaN;
    const name = str(r.fullname).trim();
    if (!Number.isFinite(id) || !name) continue;
    const category = typeof r.category === "number" ? r.category : Number(r.category);
    out.push({ merlinId: id, name, isvu: isvuOf(str(r.idnumber), str(r.shortname)), categoryId: Number.isFinite(category) ? category : 0 });
  }
  return out;
}
function parseCategories(raw2) {
  if (!Array.isArray(raw2)) return [];
  const out = [];
  for (const r of raw2) {
    if (r && typeof r.id === "number" && typeof r.name === "string" && typeof r.path === "string") out.push({ id: r.id, name: r.name.trim(), path: r.path });
  }
  return out;
}
var pathIds = (path) => path.split("/").filter(Boolean).map(Number).filter(Number.isFinite);
function mostCommon(ids) {
  const n = /* @__PURE__ */ new Map();
  for (const i of ids) n.set(i, (n.get(i) ?? 0) + 1);
  let best = null;
  for (const [id, c] of n) if (best === null || c > n.get(best) || c === n.get(best) && id < best) best = id;
  return best;
}
function inferStudies(courses, categories) {
  const byId = new Map(categories.map((c) => [c.id, c]));
  const pathOf = (courseCat) => {
    const c = byId.get(courseCat);
    return c ? pathIds(c.path) : [];
  };
  const study = courses.filter((c) => c.isvu !== null);
  const voters = (study.length ? study : courses).filter((c) => pathOf(c.categoryId).length >= 2);
  const facultyId = mostCommon(voters.map((c) => pathOf(c.categoryId)[1]));
  if (facultyId === null) return { university: null, faculty: null, facultyId: null, programmePath: [], courses };
  const inFaculty = voters.filter((c) => pathOf(c.categoryId)[1] === facultyId).map((c) => pathOf(c.categoryId));
  const universityId = mostCommon(inFaculty.map((p) => p[0]));
  const programmeId = mostCommon(inFaculty.filter((p) => p.length > 2).map((p) => p[2]));
  let programmeIds = [];
  if (programmeId !== null) {
    const group = inFaculty.filter((p) => p[2] === programmeId);
    let prefix = group[0].slice(2);
    for (const p of group) {
      let k = 0;
      while (k < prefix.length && p[2 + k] === prefix[k]) k++;
      prefix = prefix.slice(0, k);
    }
    programmeIds = prefix;
  }
  const name = (id) => id === null ? null : byId.get(id)?.name ?? null;
  return {
    university: name(universityId),
    faculty: name(facultyId),
    facultyId,
    programmePath: programmeIds.map((i) => name(i)).filter((n) => n !== null),
    courses
  };
}
function createMerlinClient(opts) {
  const endpoint = `${trimSlash(opts.site)}/webservice/rest/server.php`;
  async function call(fn, params = {}) {
    if (!MERLIN_ALLOWED_FUNCTIONS.has(fn)) throw new MerlinError("notallowed");
    const body = new URLSearchParams({ wstoken: opts.token, wsfunction: fn, moodlewsrestformat: "json" });
    for (const [k, v] of Object.entries(params)) body.set(k, String(v));
    let res;
    try {
      res = await opts.fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString()
      });
    } catch {
      throw new MerlinError("network");
    }
    if (!res.ok) throw new MerlinError("http");
    let data;
    try {
      data = await res.json();
    } catch {
      throw new MerlinError("malformed");
    }
    const code = data?.errorcode;
    if (typeof code === "string") throw new MerlinError(/^[a-z0-9_]{1,60}$/i.test(code) ? code : "unknown");
    return withoutCredentials(data);
  }
  async function deadlines(now, days = 60) {
    const from = Math.floor(now.getTime() / 1e3);
    const out = /* @__PURE__ */ new Map();
    let after = null;
    for (let page = 0; page < MAX_PAGES; page++) {
      const params = { timesortfrom: from, timesortto: from + days * 86400, limitnum: PAGE };
      if (after !== null) params.aftereventid = after;
      const data = await call("core_calendar_get_action_events_by_timesort", params);
      const events = Array.isArray(data?.events) ? data.events : [];
      for (const e of events) {
        const d = e && typeof e === "object" ? toDeadline(e) : null;
        if (d) out.set(d.id, d);
      }
      const last = typeof data?.lastid === "number" ? data.lastid : events[events.length - 1]?.id;
      if (events.length < PAGE || typeof last !== "number") break;
      after = last;
    }
    return [...out.values()].sort((a, b) => a.dueAt.localeCompare(b.dueAt) || a.id.localeCompare(b.id));
  }
  async function categoriesByIds(ids) {
    const out = /* @__PURE__ */ new Map();
    const unique = [...new Set(ids)].filter((i) => i > 0);
    for (let i = 0; i < unique.length; i += 40) {
      const batch = unique.slice(i, i + 40);
      let rows2 = null;
      try {
        rows2 = parseCategories(await call("core_course_get_categories", { "criteria[0][key]": "ids", "criteria[0][value]": batch.join(","), addsubcategories: 0 }));
      } catch (e) {
        if (e instanceof MerlinError && (e.code === "invalidtoken" || e.code === "network")) throw e;
      }
      if (!rows2 || rows2.length === 0) {
        rows2 = [];
        for (const id of batch) {
          try {
            rows2.push(...parseCategories(await call("core_course_get_categories", { "criteria[0][key]": "id", "criteria[0][value]": id, addsubcategories: 0 })));
          } catch (e) {
            if (e instanceof MerlinError && (e.code === "invalidtoken" || e.code === "network")) throw e;
          }
        }
      }
      for (const r of rows2) out.set(r.id, r);
    }
    return [...out.values()];
  }
  let siteInfoOnce = null;
  const siteInfo = () => siteInfoOnce ??= call("core_webservice_get_site_info");
  async function identity() {
    const info = await siteInfo();
    const firstName = str(info?.firstname).trim();
    const lastName = str(info?.lastname).trim();
    return firstName && lastName ? { firstName, lastName } : null;
  }
  async function courseContents(courseId) {
    return call("core_course_get_contents", { courseid: courseId });
  }
  async function courseChanged(courseId, since, moduleIds = []) {
    const has = (d) => Array.isArray(d?.instances) && d.instances.length > 0;
    const dmlError = (e) => e instanceof MerlinError && e.code === "dmlreadexception";
    try {
      return has(await call("core_course_get_updates_since", { courseid: courseId, since }));
    } catch (e) {
      if (!dmlError(e)) throw e;
      if (moduleIds.length === 0) return true;
    }
    const params = { courseid: courseId };
    moduleIds.slice(0, 300).forEach((id, i) => {
      params[`tocheck[${i}][contextlevel]`] = "module";
      params[`tocheck[${i}][id]`] = id;
      params[`tocheck[${i}][since]`] = since;
    });
    try {
      return has(await call("core_course_check_updates", params));
    } catch (e) {
      if (dmlError(e)) return true;
      throw e;
    }
  }
  async function myStudies() {
    const info = await siteInfo();
    const userid = typeof info?.userid === "number" ? info.userid : NaN;
    if (!Number.isFinite(userid)) throw new MerlinError("malformed");
    const courses = parseEnrolledCourses(await call("core_enrol_get_users_courses", { userid }));
    const first = await categoriesByIds(courses.map((c) => c.categoryId));
    const ancestors = first.flatMap((c) => pathIds(c.path));
    const known = new Set(first.map((c) => c.id));
    const more = await categoriesByIds(ancestors.filter((i) => !known.has(i)));
    const studies = inferStudies(courses, [...first, ...more]);
    try {
      const byCourse = parseUserGroups(await call("core_group_get_course_user_groups", { courseid: 0, userid }));
      for (const c of studies.courses) {
        const g = byCourse.get(c.merlinId);
        if (g?.length) c.groups = g;
      }
    } catch (e) {
      if (e instanceof MerlinError && (e.code === "invalidtoken" || e.code === "network")) throw e;
    }
    return studies;
  }
  return { call, deadlines, myStudies, identity, courseContents, courseChanged };
}

// ../../packages/connectors/src/merlin-ical.ts
var HOST = "moodle.srce.hr";
var USER_AGENT = "Sokrat/1.0 (student deadline reader)";
function parseMerlinCalendarUrl(input) {
  if (typeof input !== "string") return null;
  let u;
  try {
    u = new URL(input.trim());
  } catch {
    return null;
  }
  if (u.protocol !== "https:" || u.hostname !== HOST || u.port !== "" || u.username || u.password) return null;
  const m = /^\/(\d{4}-\d{4})\/calendar\/export_execute\.php$/.exec(u.pathname);
  if (!m) return null;
  const year = m[1];
  const [a, b] = year.split("-").map(Number);
  if (b !== a + 1) return null;
  const userid = u.searchParams.get("userid") ?? "";
  const authtoken = u.searchParams.get("authtoken") ?? "";
  if (!/^\d+$/.test(userid) || !/^[A-Za-z0-9]+$/.test(authtoken)) return null;
  const q = new URLSearchParams({ userid, authtoken, preset_what: "all", preset_time: "recentupcoming" });
  return { url: `https://${HOST}/${year}/calendar/export_execute.php?${q.toString()}`, year };
}
function unfold(text) {
  return text.replace(/\r\n|\r/g, "\n").replace(/\n[ \t]/g, "").split("\n");
}
function parseLine(line) {
  let inQ = false;
  let colon = -1;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') inQ = !inQ;
    else if (c === ":" && !inQ) {
      colon = i;
      break;
    }
  }
  if (colon < 1) return null;
  const head = line.slice(0, colon);
  const value = line.slice(colon + 1);
  const parts = [];
  let cur = "";
  inQ = false;
  for (const c of head) {
    if (c === '"') inQ = !inQ;
    if (c === ";" && !inQ) {
      parts.push(cur);
      cur = "";
    } else cur += c;
  }
  parts.push(cur);
  const params = {};
  for (const p of parts.slice(1)) {
    const eq = p.indexOf("=");
    if (eq > 0) params[p.slice(0, eq).toUpperCase()] = p.slice(eq + 1).replace(/^"|"$/g, "");
  }
  return { name: parts[0].toUpperCase(), params, value };
}
var unescapeText = (s2) => s2.replace(/\\([nN\\;,])/g, (_, c) => c === "n" || c === "N" ? "\n" : c);
function splitList(s2) {
  const out = [];
  let cur = "";
  for (let i = 0; i < s2.length; i++) {
    if (s2[i] === "\\" && i + 1 < s2.length) {
      cur += s2[i] + s2[i + 1];
      i++;
    } else if (s2[i] === ",") {
      out.push(cur);
      cur = "";
    } else cur += s2[i];
  }
  out.push(cur);
  return out.map((x) => unescapeText(x).trim()).filter(Boolean);
}
function parseTime(p) {
  const v = p.value.trim();
  let m = /^(\d{4})(\d{2})(\d{2})$/.exec(v);
  if (m && (p.params.VALUE ?? "DATE").toUpperCase() === "DATE") {
    const [y2, mo2, d2] = [Number(m[1]), Number(m[2]), Number(m[3])];
    if (!validDate(y2, mo2, d2)) return null;
    return { at: zagrebInstant({ year: y2, month: mo2, day: d2, hour: 23, minute: 59 }), allDay: true };
  }
  m = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)$/.exec(v);
  if (!m) return null;
  const [y, mo, d, h, mi, s2] = [1, 2, 3, 4, 5, 6].map((i) => Number(m[i]));
  if (!validDate(y, mo, d) || h > 23 || mi > 59 || s2 > 60) return null;
  if (m[7] === "Z") return { at: new Date(Date.UTC(y, mo - 1, d, h, mi, s2)), allDay: false };
  const tz = (p.params.TZID ?? "").toUpperCase();
  if (tz === "UTC" || tz === "ETC/UTC" || tz === "GMT") return { at: new Date(Date.UTC(y, mo - 1, d, h, mi, s2)), allDay: false };
  return { at: zagrebInstant({ year: y, month: mo, day: d, hour: h, minute: mi }), allDay: false };
}
function validDate(y, mo, d) {
  if (mo < 1 || mo > 12 || d < 1) return false;
  return d <= new Date(Date.UTC(y, mo, 0)).getUTCDate();
}
var SUFFIX = /\s+(?:is due|closes|opens|rok za predaju|zatvara se|otvara se|treba biti predan[aoe]?|istječe)\s*$/i;
var OPENS = /\s+(?:opens|otvara se)\s*$/i;
var DUE_PREFIX = /^rok za\s+/i;
var ATTENDANCE = /^(?:prisutnost|attendance)$/i;
var cleanTitle2 = (s2) => {
  const t = s2.trim();
  const c = t.replace(SUFFIX, "").replace(DUE_PREFIX, "").trim();
  return c || t;
};
var MOD_URL = /^https?:\/\/[^\s]+$/;
function kindOf(url, description, rawTitle) {
  const hay = `${url}
${description}`;
  if (/\/mod\/assign\//.test(hay)) return "assign";
  if (/\/mod\/quiz\//.test(hay)) return "quiz";
  if (DUE_PREFIX.test(rawTitle.trim())) return "assign";
  return "other";
}
var DAY = 864e5;
function parseMerlinIcs(text, opts) {
  const now = (opts?.now ?? /* @__PURE__ */ new Date()).getTime();
  const out = [];
  let ev = null;
  for (const line of unfold(String(text ?? ""))) {
    if (line === "BEGIN:VEVENT") {
      ev = [];
      continue;
    }
    if (line === "END:VEVENT") {
      const d = ev ? toDeadline2(ev, now) : null;
      if (d) out.push(d);
      ev = null;
      continue;
    }
    if (ev) {
      const p = parseLine(line);
      if (p) ev.push(p);
    }
  }
  const seen = /* @__PURE__ */ new Set();
  return out.filter((d) => seen.has(d.id) ? false : (seen.add(d.id), true)).sort((a, b) => a.dueAt.localeCompare(b.dueAt));
}
function toDeadline2(props, now) {
  const get2 = (n) => props.find((p) => p.name === n);
  const uid = get2("UID")?.value.trim();
  const summary = get2("SUMMARY");
  const dtstart = get2("DTSTART");
  if (!uid || !summary || !dtstart) return null;
  const start = parseTime(dtstart);
  if (!start) return null;
  const dtend = get2("DTEND");
  const parsedEnd = dtend ? parseTime(dtend) : null;
  const end = parsedEnd ? parsedEnd.at.getTime() : start.at.getTime();
  if (Math.max(end, start.at.getTime()) < now - DAY) return null;
  const rawTitle = unescapeText(summary.value);
  if (OPENS.test(rawTitle)) return null;
  if (ATTENDANCE.test(rawTitle.trim())) return null;
  const title = cleanTitle2(rawTitle);
  if (!title) return null;
  const rawUrl = unescapeText(get2("URL")?.value.trim() ?? "");
  const url = MOD_URL.test(rawUrl) ? rawUrl : "";
  const description = unescapeText(get2("DESCRIPTION")?.value ?? "");
  const course = splitList(get2("CATEGORIES")?.value ?? "")[0] ?? "";
  if (/\/mod\/attendance\//.test(`${url}
${description}`)) return null;
  const kind = kindOf(url, description, rawTitle);
  return {
    id: `ical:${uid}`,
    courseShort: course,
    courseName: course,
    title,
    kind,
    dueAt: start.at.toISOString(),
    url,
    actionable: kind !== "other"
  };
}
async function fetchMerlinCalendar(url, fetchFn, opts) {
  const parsed = parseMerlinCalendarUrl(url);
  if (!parsed) return { ok: false, reason: "bad_url" };
  let res;
  try {
    res = await fetchFn(parsed.url, { method: "GET", headers: { "User-Agent": USER_AGENT, Accept: "text/calendar" } });
  } catch {
    return { ok: false, reason: "network" };
  }
  if (!res.ok) return { ok: false, reason: "http" };
  let body;
  try {
    body = await res.text();
  } catch {
    return { ok: false, reason: "network" };
  }
  if (!/^\s*BEGIN:VCALENDAR/i.test(body.replace(/^﻿/, ""))) return { ok: false, reason: "not_calendar" };
  return { ok: true, deadlines: parseMerlinIcs(body, opts) };
}

// ../../packages/connectors/src/exam-sitting.ts
function fold(s2) {
  return (s2 || "").replace(/đ/g, "d").replace(/Đ/g, "D").normalize("NFKD").replace(/[̀-ͯ]/g, "");
}
function low(s2) {
  return fold(s2).toLowerCase().replace(/\s+/g, " ").trim();
}
var hhmm = (h, m) => `${String(Number(h)).padStart(2, "0")}:${String(Number(m ?? 0)).padStart(2, "0")}`;
var escapeRe = (s2) => s2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var DATE_RE = /(?<![\d.])(\d{1,2})\.\s*(\d{1,2})\.(?:\s*(\d{4})\.?)?/g;
var BARE_DATE_RE = /(?<![\d./])(?<!\bu )(\d{1,2})[./](\d{1,2})(?![\d.:/])(?!\s*(?:h\b|sat|min))/g;
var MONTHS = {
  sijecanj: 1,
  sijecnj: 1,
  veljac: 2,
  ozuj: 3,
  trav: 4,
  svib: 5,
  lipan: 6,
  lipnj: 6,
  srpan: 7,
  srpnj: 7,
  kolovoz: 8,
  ruj: 9,
  listopad: 10,
  studen: 11,
  prosin: 12
};
var MONTH_RE = new RegExp(`(?<![\\d.])(\\d{1,2})\\.\\s*(${Object.keys(MONTHS).join("|")})\\w*(?:\\s*(\\d{4})\\.?)?`, "g");
var pad2 = (n) => String(n).padStart(2, "0");
function parseDates(text, year) {
  const start = Number(year.slice(0, 4));
  const t = fold(text).toLowerCase();
  const found = [
    ...[...t.matchAll(DATE_RE)].map((m) => [Number(m[1]), Number(m[2]), m[3]]),
    ...[...t.matchAll(BARE_DATE_RE)].map((m) => [Number(m[1]), Number(m[2]), void 0]),
    ...[...t.matchAll(MONTH_RE)].map((m) => [Number(m[1]), MONTHS[m[2]], m[3]])
  ];
  const out = [];
  for (const [d, mo, yy] of found) {
    const y = yy ? Number(yy) : mo >= 9 ? start : start + 1;
    const dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d) out.push(`${y}-${pad2(mo)}-${pad2(d)}`);
  }
  return out;
}
var DASH = String.raw`(?:-|\u2013|do)`;
var T = String.raw`([01]?\d|2[0-3])(?::|\.(?=[0-5]\d\s*(?:h\b|sat|-|\u2013|do\b)))([0-5]\d)`;
var H = String.raw`([01]?\d|2[0-3])`;
var TIME = new RegExp(String.raw`(?<![\d.:])${T}(?![\d])`, "g");
var HOUR = new RegExp(String.raw`\bu\s+${H}\s*(?:h\b|sat)`, "g");
var RANGE = new RegExp(String.raw`(?<![\d.:])${T}\s*${DASH}\s*${T}(?![\d])`, "g");
var ORD = { prv: 1, drug: 2, trec: 3, cetvrt: 4 };
var GROUP_TIME = new RegExp(String.raw`\b(prv|drug|trec|cetvrt)\w*\s+grup\w*[^.;]{0,60}?(?:${T}|\bu\s+${H}\s*(?:h\b|sat))`, "g");
var GROUP_TIME2 = new RegExp(String.raw`\bgrup\w*\s+([1-4a-d])\b[^.;]{0,60}?(?:${T}|\bu\s+${H}\s*(?:h\b|sat))`, "g");
var GROUP_SLOT = new RegExp(String.raw`\bg\s?([1-4])\b\s*:?\s*${T}(?:\s*${DASH}\s*${T})?`, "g");
var TWO_SITTINGS = /\b(?:dvije|tri|cetiri|vise)\s+grup|\bu grupama\b|po grupama|\bprema popisu/;
var LABEL = new RegExp(String.raw`${T}|\bgrup\w*|\btermin\w*`);
var ROOM_CODE = /\b[os]-?\d{2,3}\b/g;
var GROUP_IN_LABEL = /\bgrup\w*\s+([1-4a-d])\b|\b([1-4])\.\s*grup/;
var sentences = (text) => text.split(/(?<=[.!?])\s+(?=[A-ZČĆŠŽĐ])|\n+/).map((s2) => s2.trim()).filter(Boolean);
var groupNo = (g) => /^\d$/.test(g) ? Number(g) : "abcd".indexOf(g) + 1;
var normRoom = (r) => r.toUpperCase().replace(/^([OS])-?/, "$1-");
function facts(text, opts = {}) {
  const year = opts.year ?? "2026-2027";
  const mine = sentences(text).filter((s2) => {
    const ds = parseDates(s2, year);
    return opts.date !== void 0 && ds.includes(opts.date) || ds.length === 0 && (opts.onlyDate ?? true);
  });
  const t = low(mine.join(" "));
  const ranges = [...t.matchAll(RANGE)].map((m) => [hhmm(m[1], m[2]), hhmm(m[3], m[4])]);
  const singles = [...[...t.matchAll(TIME)].map((m) => hhmm(m[1], m[2])), ...[...t.matchAll(HOUR)].map((m) => hhmm(m[1], 0))];
  const groups = {};
  const setOnce = (n, v) => {
    if (!(n in groups)) groups[n] = v;
  };
  for (const m of t.matchAll(GROUP_TIME)) setOnce(ORD[m[1]], m[2] ? hhmm(m[2], m[3]) : hhmm(m[4], 0));
  for (const m of t.matchAll(GROUP_TIME2)) setOnce(groupNo(m[1]), m[2] ? hhmm(m[2], m[3]) : hhmm(m[4], 0));
  const groupEnds = {};
  for (const m of t.matchAll(GROUP_SLOT)) {
    setOnce(Number(m[1]), hhmm(m[2], m[3]));
    if (m[4] && !(Number(m[1]) in groupEnds)) groupEnds[Number(m[1])] = hhmm(m[4], m[5]);
  }
  const rooms = [...new Set([...t.matchAll(ROOM_CODE)].map((m) => normRoom(m[0])))].sort();
  return {
    ranges,
    times: [...new Set(singles)].sort(),
    groups,
    groupEnds,
    rooms,
    sittings: Object.keys(groups).length > 1 || TWO_SITTINGS.test(t)
  };
}
function roomsIn(text) {
  return [...new Set([...low(text).matchAll(ROOM_CODE)].map((m) => normRoom(m[0])))].sort();
}
var EXAM = /kolokvij|ispit|\btest\w*|provjer\w* znanja|nadoknad\w*|popravn\w*/;
var LIST_NAME = /grup|popis|raspored|termin/;
var LIST_DAYS = 14;
var EXAM_TITLE = /kolokvij|ispit|test/;
var isExamTitle = (title) => EXAM_TITLE.test(low(title));
var dayNumber = (iso2) => Math.floor(Date.parse(`${iso2}T00:00:00Z`) / 864e5);
var zagrebIsoDate = (ms) => {
  const p = zagrebParts(new Date(ms));
  return `${p.year}-${pad2(p.month)}-${pad2(p.day)}`;
};
var s = (v) => typeof v === "string" ? v : "";
function examFiles(contents, examDate, year) {
  const out = [];
  for (const sec of Array.isArray(contents) ? contents : []) {
    for (const m of Array.isArray(sec?.modules) ? sec.modules : []) {
      if (m.modname !== "resource" && m.modname !== "folder") continue;
      const files = (Array.isArray(m.contents) ? m.contents : []).filter((c) => (c.type === void 0 || c.type === "file") && s(c.fileurl) && s(c.filename));
      if (files.length === 0) continue;
      const modified = (c) => typeof c.timemodified === "number" ? c.timemodified : 0;
      const f = files.reduce((a, b) => modified(b) > modified(a) ? b : a);
      const name = `${s(m.name)} ${s(f.filename)}`;
      const where = low(`${s(sec.name)} ${name}`);
      if (!(LIST_NAME.test(where) && EXAM.test(where))) continue;
      const up = dayNumber(zagrebIsoDate(modified(f) * 1e3));
      const d = dayNumber(examDate);
      if (up < d - LIST_DAYS || up > d) continue;
      const named = parseDates(name, year);
      if (named.length && !named.includes(examDate)) continue;
      out.push({
        fileName: s(f.filename),
        fileUrl: s(f.fileurl),
        modified: modified(f),
        moduleUrl: /^https:\/\/[^\s]+$/.test(s(m.url)) ? s(m.url) : "",
        isPdf: /\.pdf$/i.test(s(f.filename)) || s(f.mimetype) === "application/pdf"
      });
    }
  }
  return out.sort((a, b) => b.modified - a.modified);
}
function sittingRank(d) {
  if (d.from) return 3;
  if (d.group || d.room) return 2;
  return 1;
}
function keepSitting(existing, incoming) {
  return existing && sittingRank(incoming) < sittingRank(existing) ? existing : incoming;
}
async function sittingFileKey(eventId, fileUrl, modified) {
  const bytes = new TextEncoder().encode(`${eventId}
${fileUrl}
${modified}`);
  return [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function rows(items) {
  const sorted = [...items].sort((a, b) => a.p - b.p || a.y0 - b.y0 || a.x0 - b.x0);
  const lines = [];
  for (const w of sorted) {
    const last = lines[lines.length - 1];
    if (last && last[0].p === w.p && Math.abs(last[0].y0 - w.y0) <= 3) last.push(w);
    else lines.push([w]);
  }
  const segs = [];
  for (const line of lines) {
    let cur = null;
    for (const w of [...line].sort((a, b) => a.x0 - b.x0)) {
      if (cur && w.x0 - cur.x1 < 15) {
        cur.t += ` ${w.t}`;
        cur.x1 = Math.max(cur.x1, w.x1);
      } else {
        cur = { ...w };
        segs.push(cur);
      }
    }
  }
  return segs;
}
var wholeWords = (text, phrase) => new RegExp(String.raw`\b${escapeRe(phrase)}\b`).test(text);
function findStudent(segs, student) {
  const sur = low(student.lastName);
  const first = low(student.firstName).split(" ")[0] ?? "";
  const jmbag = (student.jmbag ?? "").replace(/\D/g, "");
  if (!sur && !jmbag) return null;
  if (jmbag.length >= 8) {
    const hit = segs.find((g) => g.t.replace(/\s/g, "").includes(jmbag));
    if (hit) return hit;
  }
  if (!sur || !first) return null;
  const hasSur = (t) => sur.split(" ").every((w) => wholeWords(t, w));
  for (const g of segs) {
    const t = low(g.t);
    if (hasSur(t) && wholeWords(t, first)) return g;
  }
  for (const g of segs) {
    if (!hasSur(low(g.t))) continue;
    if (segs.some((o) => o !== g && o.p === g.p && Math.abs(o.y0 - g.y0) <= 3 && wholeWords(low(o.t), first))) return g;
  }
  return null;
}
function mySitting(items, student) {
  const segs = rows(items);
  const me = findStudent(segs, student);
  if (!me) return null;
  const labels = segs.filter((g) => g.p === me.p && g !== me && LABEL.test(low(g.t)));
  const cols = [...new Set(labels.map((g) => Math.round(g.x0 / 40)))].sort((a, b) => a - b);
  const over = (g) => g.x0 <= me.x1 + 20 && me.x0 - 20 <= g.x1;
  const above = labels.filter((g) => g.y0 < me.y0 && over(g));
  let pick = above.reduce((best, g) => !best || g.y0 > best.y0 ? g : best, null);
  if (!pick) {
    const cx = (me.x0 + me.x1) / 2;
    pick = labels.reduce((best, g) => {
      const d = Math.abs((g.x0 + g.x1) / 2 - cx);
      return !best || d < Math.abs((best.x0 + best.x1) / 2 - cx) ? g : best;
    }, null);
  }
  const out = { label: pick?.t.trim() ?? "", start: null, end: null, col: null, cols: cols.length, page: me.p };
  if (pick) {
    const t = low(pick.t);
    const rg = new RegExp(RANGE.source).exec(t);
    const tm = new RegExp(TIME.source).exec(t);
    if (rg) {
      out.start = hhmm(rg[1], rg[2]);
      out.end = hhmm(rg[3], rg[4]);
    } else if (tm) out.start = hhmm(tm[1], tm[2]);
    const g = GROUP_IN_LABEL.exec(t);
    if (g) out.col = groupNo(g[1] ?? g[2]);
    if (out.col === null && cols.length > 1) out.col = cols.indexOf(Math.round(pick.x0 / 40)) + 1;
  }
  return out;
}
var rowsText = (items) => rows(items).map((g) => g.t).join("\n");
function sittingFromItems(items, student) {
  const found = mySitting(items, student);
  if (!found) return { notListed: true };
  const text = rowsText(items.filter((i) => i.p === found.page));
  let { start, end } = found;
  if (found.col && !start) {
    const hdr = facts(text, { onlyDate: true });
    start = hdr.groups[found.col] ?? null;
    end = end ?? hdr.groupEnds[found.col] ?? null;
  }
  const own = facts(text, { onlyDate: true }).rooms;
  const rooms = own.length ? own : roomsIn(text);
  return { group: found.col ? `G${found.col}` : null, from: start, to: end, room: rooms.length === 1 ? rooms[0] : null };
}
var MAX_PDF_BYTES = 5 * 1024 * 1024;
var MIN_WORDS = 20;
async function readSitting(pdfBytes, student, opts = {}) {
  if (pdfBytes.length === 0 || pdfBytes.length > MAX_PDF_BYTES) return { unreadable: true };
  if (!(pdfBytes[0] === 37 && pdfBytes[1] === 80 && pdfBytes[2] === 68 && pdfBytes[3] === 70)) return { unreadable: true };
  let items = [];
  try {
    const { getDocumentProxy } = await import("npm:unpdf@3.1.0");
    const pdf = await getDocumentProxy(new Uint8Array(pdfBytes));
    try {
      const last = Math.min(pdf.numPages, Math.max(1, opts.pages ?? 1));
      for (let p = 1; p <= last; p++) {
        const page = await pdf.getPage(p);
        const content = await page.getTextContent();
        const vt = page.getViewport({ scale: 1 }).transform;
        for (const it of content.items) {
          if (!("str" in it) || !it.str.trim()) continue;
          const tr = it.transform;
          const x = vt[0] * tr[4] + vt[2] * tr[5] + vt[4];
          const y = vt[1] * tr[4] + vt[3] * tr[5] + vt[5];
          if (Math.abs(vt[0] * tr[0] + vt[2] * tr[1]) < Math.abs(vt[1] * tr[0] + vt[3] * tr[1])) continue;
          const w = Math.max(it.width, 1);
          for (const m of it.str.matchAll(/\S+/g)) {
            const a = x + w * m.index / it.str.length;
            items.push({ p, x0: a, y0: y, x1: a + w * m[0].length / it.str.length, y1: y + (it.height || 10), t: m[0] });
          }
        }
        page.cleanup();
      }
    } finally {
      await pdf.cleanup();
    }
  } catch {
    return { unreadable: true };
  }
  if (items.length < MIN_WORDS) return { unreadable: true };
  const result = sittingFromItems(items, student);
  items = [];
  return result;
}

// src/merlin-sitting.ts
var SITTING_MAX_DOWNLOADS = 4;
var SITTING_MAX_REQUESTS = 10;
var SITTING_MIN_SPARE = 12;
var EXAM_WINDOW_DAYS = 21;
async function readOne(a, file) {
  let u;
  try {
    u = new URL(file.fileUrl);
  } catch {
    return "failed";
  }
  if (u.origin !== a.origin || !u.pathname.startsWith(`/${a.year}/webservice/pluginfile.php/`)) return "failed";
  let res;
  try {
    res = await a.fetch(`${u.origin}${u.pathname}`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ token: a.token }).toString()
    });
  } catch {
    return "failed";
  }
  if (!res.ok) return "failed";
  const declared = Number(res.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_PDF_BYTES) return { unreadable: true };
  let bytes = new Uint8Array(await res.arrayBuffer());
  if (bytes.length > MAX_PDF_BYTES) return { unreadable: true };
  if (!(bytes[0] === 37 && bytes[1] === 80 && bytes[2] === 68 && bytes[3] === 70)) return "failed";
  const result = await (a.read ?? readSitting)(bytes, a.student);
  bytes = null;
  return result;
}
var publicData = (f, uid) => ({
  fileName: f.fileName,
  postedAt: new Date(f.modified * 1e3).toISOString(),
  deadlineUid: uid
});
async function syncSittings(a) {
  if (!a.student) return;
  const nowMs = a.now.getTime();
  const exams = a.deadlines.filter((d) => {
    const due = Date.parse(d.dueAt);
    return typeof d.courseId === "number" && isExamTitle(d.title) && due > nowMs && due <= nowMs + EXAM_WINDOW_DAYS * 864e5;
  });
  if (exams.length === 0) return;
  if (a.spare && a.spare() < SITTING_MIN_SPARE) return;
  const rows2 = await a.db.query(
    `SELECT deadline_uid, data, file_key, updated_at FROM merlin_sitting
     WHERE account_id = $1::uuid AND year = $2 AND deadline_uid IN (SELECT jsonb_array_elements_text($3::jsonb))`,
    [a.accountId, a.year, JSON.stringify(exams.map((d) => d.id))]
  );
  const have = new Map(rows2.map((r) => [r.deadline_uid, r]));
  const groups = /* @__PURE__ */ new Map();
  for (const d of exams) {
    const key = `${d.courseId}|${zagrebIsoDate(Date.parse(d.dueAt))}`;
    groups.set(key, [...groups.get(key) ?? [], d]);
  }
  const contents = /* @__PURE__ */ new Map();
  const changed = /* @__PURE__ */ new Map();
  const writes = [];
  let downloads = 0;
  let stop = false;
  for (const [key, group] of groups) {
    if (stop) break;
    try {
      const courseId = group[0].courseId;
      const date = key.split("|")[1];
      if (group.every((d) => have.has(d.id))) {
        const since = Math.floor(Math.min(...group.map((d) => new Date(have.get(d.id).updated_at).getTime())) / 1e3);
        const k = `${courseId}|${since}`;
        if (!changed.has(k)) changed.set(k, a.client.courseChanged(courseId, since));
        if (!await changed.get(k)) continue;
      }
      if (!contents.has(courseId)) contents.set(courseId, a.client.courseContents(courseId));
      const files = examFiles(await contents.get(courseId), date, a.year);
      const newest2 = files[0];
      if (!newest2) continue;
      const keys = /* @__PURE__ */ new Map();
      for (const d of group) keys.set(d.id, await sittingFileKey(d.id, newest2.fileUrl, newest2.modified));
      if (group.every((d) => have.get(d.id)?.file_key === keys.get(d.id))) continue;
      let found = null;
      let posted = null;
      for (const f of files) {
        if (!f.isPdf) {
          posted ??= f;
          continue;
        }
        if (downloads >= SITTING_MAX_DOWNLOADS) break;
        downloads++;
        const r = await readOne(a, f);
        if (r === "failed") {
          stop = true;
          break;
        }
        if ("notListed" in r || "unreadable" in r) {
          posted ??= f;
          continue;
        }
        found = { file: f, sitting: r };
        break;
      }
      const fallbackUrl = `${a.origin}/${a.year}/course/view.php?id=${courseId}`;
      for (const d of group) {
        const incoming = found ? { ...found.sitting, ...publicData(found.file, d.id) } : posted ? { listPosted: true, url: posted.moduleUrl || fallbackUrl, ...publicData(posted, d.id) } : null;
        if (!incoming) continue;
        writes.push({ uid: d.id, data: keepSitting(have.get(d.id)?.data ?? null, incoming), file_key: keys.get(d.id) });
      }
    } catch (e) {
      console.error("merlin sitting failed", e instanceof Error ? e.name : "error");
      if (a.capped?.()) stop = true;
    }
  }
  if (writes.length === 0) return;
  await a.db.query(
    `INSERT INTO merlin_sitting (account_id, year, deadline_uid, data, file_key, updated_at)
     SELECT $1::uuid, $2, x.uid, x.data, x.file_key, now() FROM jsonb_to_recordset($3::jsonb) AS x(uid text, data jsonb, file_key text)
     -- Only while the link still exists: a sync that began before the student erased their data writes nothing.
     WHERE EXISTS (SELECT 1 FROM merlin_link WHERE account_id = $1::uuid AND kind = 'token' AND year = $2)
     ON CONFLICT (account_id, year, deadline_uid) DO UPDATE SET data = EXCLUDED.data, file_key = EXCLUDED.file_key, updated_at = now()`,
    [a.accountId, a.year, JSON.stringify(writes)]
  );
}

// src/merlin-crypto.ts
var MerlinKeyError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "MerlinKeyError";
  }
};
var MerlinCryptoError = class extends Error {
  constructor() {
    super("merlin link cannot be decrypted");
    this.name = "MerlinCryptoError";
  }
};
var enc = new TextEncoder();
var aad = (c) => enc.encode(JSON.stringify([c.accountId, c.kind, c.year]));
function fromBase64(s2) {
  try {
    const bin = atob(s2.trim());
    return Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
  } catch {
    return null;
  }
}
async function importKek(kekBase64) {
  if (typeof kekBase64 !== "string" || kekBase64.trim() === "") throw new MerlinKeyError("MERLIN_KEK is not set");
  const raw2 = fromBase64(kekBase64);
  if (!raw2 || raw2.length !== 32) throw new MerlinKeyError("MERLIN_KEK must be 32 bytes, base64 encoded");
  return crypto.subtle.importKey("raw", raw2, "AES-GCM", false, ["encrypt", "decrypt"]);
}
async function encryptSecret(kekBase64, ctx, plaintext) {
  const key = await importKek(kekBase64);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: aad(ctx) }, key, enc.encode(plaintext));
  return { ciphertext: new Uint8Array(ct), iv };
}
async function decryptSecret(kekBase64, ctx, ciphertext, iv) {
  const key = await importKek(kekBase64);
  try {
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv, additionalData: aad(ctx) }, key, ciphertext);
    return new TextDecoder().decode(pt);
  } catch {
    throw new MerlinCryptoError();
  }
}

// src/merlin-cloud.ts
function remoteReader(url, secret, fetchFn = (u, i) => fetch(u, i)) {
  return async (bytes, student) => {
    let bin = "";
    for (let i = 0; i < bytes.length; i += 32768) bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
    const res = await fetchFn(`${url.replace(/\/$/, "")}/read`, {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
      body: JSON.stringify({ pdf: btoa(bin), firstName: student.firstName, lastName: student.lastName }),
      redirect: "manual"
    });
    if (!res.ok) throw new Error("reader");
    return await res.json();
  };
}
var MERLIN_ORIGIN = "https://moodle.srce.hr";
var MERLIN_USER_AGENT = "Sokrat/1.0 (student deadline reader; read-only; +https://sokrat.sokrat-api.workers.dev; simon@seifert.hr)";
var SOURCE_PREFIX = { calendar: "ical:", token: "merlin:" };
var MAX_REQUESTS_PER_ACCOUNT = 12;
var validYear = (y) => {
  const m = typeof y === "string" ? /^(\d{4})-(\d{4})$/.exec(y) : null;
  return !!m && Number(m[2]) === Number(m[1]) + 1;
};
var iso = (v) => v == null ? null : new Date(v).toISOString();
var toHex = (b) => [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
var fromHex = (h) => Uint8Array.from(h.match(/../g) ?? [], (x) => parseInt(x, 16));
function refuseRedirect(res) {
  if (res.status >= 300 && res.status < 400 || res.type === "opaqueredirect") throw new TypeError("redirect refused");
  return res;
}
function politeFetch(base, o = {}) {
  const gap = o.gapMs ?? 1e3;
  const now = o.now ?? Date.now;
  const sleep = o.sleep ?? ((ms) => new Promise((r) => setTimeout(r, ms)));
  let last = -Infinity;
  return async (url, init) => {
    const wait = last + gap - now();
    if (wait > 0) await sleep(wait);
    last = now();
    o.onRequest?.();
    const headers = { ...init.headers, "User-Agent": MERLIN_USER_AGENT };
    try {
      return refuseRedirect(await base(url, { ...init, headers, redirect: "manual", signal: AbortSignal.timeout(o.timeoutMs ?? 1e4) }));
    } catch (e) {
      const why = e instanceof Error ? `${e.name}: ${e.message}` : "unknown";
      console.error("merlin fetch failed", why.replace(/https?:\/\/\S+/g, "<url>").replace(/[0-9a-f]{32}/gi, "<hex>").slice(0, 200));
      throw e;
    }
  };
}
var md5 = (s2) => createHash("md5").update(s2).digest("hex");
function verifyLaunchAnswer(answer, year, passport) {
  const m = /(?:^|[^a-z0-9_])token=([^&\s]+)/i.exec(answer.trim());
  if (!m || !passport) return null;
  try {
    const [sig, tok] = atob(decodeURIComponent(m[1]).trim()).split(":::");
    const token = (tok ?? "").trim().toLowerCase();
    if (!/^[0-9a-f]{32}$/.test(token)) return null;
    return sig === md5(`${MERLIN_ORIGIN}/${year}${passport}`) ? token : null;
  } catch {
    return null;
  }
}
var PASSPORT_TTL = "15 minutes";
var MAX_LIVE_PASSPORTS = 10;
var MAX_ATTEMPTS_PER_HOUR = 6;
function newPassport() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(36).padStart(2, "0")).join("");
}
async function issuePassport(db2, accountId) {
  const passport = newPassport();
  const rows2 = await db2.query(
    `WITH gc AS (DELETE FROM merlin_passport WHERE account_id = $1::uuid AND expires_at < now() RETURNING 1)
     INSERT INTO merlin_passport (passport_hash, account_id, expires_at)
     SELECT $2, $1::uuid, now() + interval '${PASSPORT_TTL}'
     WHERE (SELECT COUNT(*) FROM merlin_passport WHERE account_id = $1::uuid AND expires_at >= now()) < ${MAX_LIVE_PASSPORTS}
     RETURNING 1`,
    [accountId, await sha256Hex(passport)]
  );
  return rows2.length ? passport : null;
}
async function consumePassport(db2, accountId, passport) {
  const rows2 = await db2.query(
    "DELETE FROM merlin_passport WHERE passport_hash = $1 AND account_id = $2::uuid AND expires_at > now() RETURNING 1",
    [await sha256Hex(passport), accountId]
  );
  return rows2.length > 0;
}
async function claimAttempt(db2, accountId) {
  const rows2 = await db2.query(
    `WITH gc AS (DELETE FROM merlin_attempt WHERE account_id = $1::uuid AND at < now() - interval '1 hour' RETURNING 1)
     INSERT INTO merlin_attempt (account_id) SELECT $1::uuid
     WHERE (SELECT COUNT(*) FROM merlin_attempt WHERE account_id = $1::uuid AND at > now() - interval '1 hour') < ${MAX_ATTEMPTS_PER_HOUR}
     RETURNING 1`,
    [accountId]
  );
  return rows2.length > 0;
}
async function claimSyncLock(db2, accountId) {
  const rows2 = await db2.query(
    `INSERT INTO merlin_sync_lock (account_id, at) VALUES ($1::uuid, now())
     ON CONFLICT (account_id) DO UPDATE SET at = now() WHERE merlin_sync_lock.at < now() - interval '10 minutes'
     RETURNING 1`,
    [accountId]
  );
  return rows2.length > 0;
}
async function storeLink(env2, db2, accountId, kind, year, secret) {
  const { ciphertext, iv } = await encryptSecret(env2.MERLIN_KEK, { accountId, kind, year }, secret);
  await db2.query(
    `INSERT INTO merlin_link (account_id, kind, year, ciphertext, iv, status)
     VALUES ($1::uuid, $2, $3, decode($4, 'hex'), decode($5, 'hex'), 'pending')
     ON CONFLICT (account_id, kind, year) DO UPDATE SET ciphertext = EXCLUDED.ciphertext, iv = EXCLUDED.iv,
       status = 'pending', last_error = NULL, next_sync_after = NULL, created_at = now()`,
    [accountId, kind, year, toHex(ciphertext), toHex(iv)]
  );
}
async function loadLinks(db2, accountId) {
  const rows2 = await db2.query(
    "SELECT kind, year, status, last_sync_at FROM merlin_link WHERE account_id = $1 ORDER BY kind, year",
    [accountId]
  );
  return rows2.map((r) => ({ kind: r.kind, year: r.year, status: r.status, lastSyncAt: iso(r.last_sync_at) }));
}
async function deleteLinks(db2, accountId, kind) {
  if (!kind) {
    await db2.query(
      `WITH a AS (DELETE FROM merlin_link WHERE account_id = $1 RETURNING 1),
            b AS (DELETE FROM merlin_deadline WHERE account_id = $1 RETURNING 1),
            c AS (DELETE FROM merlin_sitting WHERE account_id = $1 RETURNING 1)
       DELETE FROM merlin_studies WHERE account_id = $1`,
      [accountId]
    );
  } else if (kind === "calendar") {
    await db2.query(
      `WITH a AS (DELETE FROM merlin_link WHERE account_id = $1 AND kind = 'calendar' RETURNING 1)
       DELETE FROM merlin_deadline WHERE account_id = $1 AND starts_with(uid, 'ical:')`,
      [accountId]
    );
  } else {
    await db2.query(
      `WITH a AS (DELETE FROM merlin_link WHERE account_id = $1 AND kind = 'token' RETURNING 1),
            b AS (DELETE FROM merlin_deadline WHERE account_id = $1 AND starts_with(uid, 'merlin:') RETURNING 1),
            c AS (DELETE FROM merlin_sitting WHERE account_id = $1 RETURNING 1)
       DELETE FROM merlin_studies WHERE account_id = $1`,
      [accountId]
    );
  }
}
function publicSitting(d) {
  if (d.listPosted) return { listPosted: true, url: d.url ?? "" };
  return { group: d.group ?? null, from: d.from ?? null, to: d.to ?? null, room: d.room ?? null, fileName: d.fileName, postedAt: d.postedAt };
}
async function loadData(db2, accountId) {
  const d = await db2.query(
    "SELECT uid, year, title, course, due_at, url, kind FROM merlin_deadline WHERE account_id = $1 ORDER BY due_at, uid",
    [accountId]
  );
  const [s2] = await db2.query(
    "SELECT year, data, updated_at FROM merlin_studies WHERE account_id = $1 ORDER BY year DESC LIMIT 1",
    [accountId]
  );
  const sit = await db2.query(
    "SELECT year, deadline_uid, data FROM merlin_sitting WHERE account_id = $1",
    [accountId]
  );
  const sittings = new Map(sit.map((r) => [`${r.year}|${r.deadline_uid}`, publicSitting(r.data)]));
  return {
    deadlines: mergeDeadlines(d.map((r) => ({ uid: r.uid, year: r.year, title: r.title, course: r.course, dueAt: iso(r.due_at), url: r.url, kind: r.kind })), ownGroupsByCourse(s2?.data)).map((r) => {
      const x = sittings.get(`${r.year}|${r.uid}`);
      return x ? { ...r, sitting: x } : r;
    }),
    studies: s2 ? { ...s2.data, year: s2.year, updatedAt: iso(s2.updated_at) } : null
  };
}
async function applyDeadlines(db2, accountId, kind, year, deadlines) {
  const byUid = /* @__PURE__ */ new Map();
  for (const d of deadlines) {
    byUid.set(d.id, { uid: d.id, title: d.title, course: d.courseName || d.courseShort, due_at: d.dueAt, url: d.url, kind: d.kind });
  }
  await db2.query(
    `WITH incoming AS (
       SELECT * FROM jsonb_to_recordset($3::jsonb) AS x(uid text, title text, course text, due_at timestamptz, url text, kind text)
     ), up AS (
       INSERT INTO merlin_deadline (account_id, uid, year, title, course, due_at, url, kind)
       SELECT $1::uuid, uid, $2, title, course, due_at, url, kind FROM incoming
       -- Only while the link still exists: a sync that began before the student erased their data writes nothing.
       WHERE EXISTS (SELECT 1 FROM merlin_link WHERE account_id = $1::uuid AND kind = $5 AND year = $2)
       ON CONFLICT (account_id, year, uid) DO UPDATE SET title = EXCLUDED.title, course = EXCLUDED.course,
         due_at = EXCLUDED.due_at, url = EXCLUDED.url, kind = EXCLUDED.kind
       RETURNING 1
     ), gc AS (
       DELETE FROM merlin_sitting s WHERE s.account_id = $1::uuid AND s.year = $2 AND starts_with(s.deadline_uid, $4)
         AND s.deadline_uid NOT IN (SELECT uid FROM incoming) RETURNING 1
     )
     DELETE FROM merlin_deadline d WHERE d.account_id = $1::uuid AND d.year = $2 AND starts_with(d.uid, $4)
       AND d.uid NOT IN (SELECT uid FROM incoming)`,
    [accountId, year, JSON.stringify([...byUid.values()]), SOURCE_PREFIX[kind], kind]
  );
}
async function applyStudies(db2, accountId, year, data) {
  await db2.query(
    `INSERT INTO merlin_studies (account_id, year, data, updated_at) SELECT $1::uuid, $2, $3::jsonb, now()
     WHERE EXISTS (SELECT 1 FROM merlin_link WHERE account_id = $1::uuid AND kind = 'token' AND year = $2)
     ON CONFLICT (account_id, year) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`,
    [accountId, year, JSON.stringify(data)]
  );
}
var BACKOFF = "4 hours";
function classify(code, httpStatus, capHit) {
  if (capHit) return { status: "error", code: "budget" };
  if (code === "invalidtoken") return { status: "relogin", code };
  if (code === "http" || code === "network") {
    if (httpStatus === 401 || httpStatus === 403) return { status: "relogin", code: "http" };
    if (httpStatus === 429 || httpStatus === 503) return { status: "backoff", code: "backoff" };
  }
  return { status: "error", code };
}
async function syncAccount(env2, db2, accountId, fetchFn, opts = {}) {
  await importKek(env2.MERLIN_KEK);
  const now = opts.now ?? /* @__PURE__ */ new Date();
  const rows2 = await db2.query(
    `SELECT kind, year, encode(ciphertext, 'hex') AS ct, encode(iv, 'hex') AS iv FROM merlin_link
     WHERE account_id = $1 AND ${opts.only ? "kind = $2 AND year = $3" : "status <> 'relogin'"} ORDER BY kind, year`,
    opts.only ? [accountId, opts.only.kind, opts.only.year] : [accountId]
  );
  let requests = 0;
  let capHit = false;
  let httpStatus = 0;
  const f = async (url, init) => {
    if (requests >= MAX_REQUESTS_PER_ACCOUNT) {
      capHit = true;
      throw new Error("request cap");
    }
    requests++;
    const res = refuseRedirect(await fetchFn(url, { ...init, redirect: "manual" }));
    httpStatus = res.status;
    return res;
  };
  let sittingRequests = 0;
  let sittingCapped = false;
  const sf = async (url, init) => {
    if (sittingRequests >= SITTING_MAX_REQUESTS) {
      sittingCapped = true;
      throw new Error("request cap");
    }
    sittingRequests++;
    return refuseRedirect(await fetchFn(url, { ...init, redirect: "manual" }));
  };
  const out = { accountId, links: [], backoff: false, requests: 0 };
  for (const row of rows2) {
    const ctx = { accountId, kind: row.kind, year: row.year };
    let verdict = { status: "ok", code: null };
    httpStatus = 0;
    capHit = false;
    try {
      const secret = await decryptSecret(env2.MERLIN_KEK, ctx, fromHex(row.ct), fromHex(row.iv));
      if (row.kind === "calendar") {
        let deadlines = opts.calendar;
        if (!deadlines) {
          const r = await fetchMerlinCalendar(secret, f, { now });
          if (!r.ok) throw new MerlinError(r.reason);
          deadlines = r.deadlines;
        }
        await applyDeadlines(db2, accountId, "calendar", row.year, deadlines);
      } else {
        const client = createMerlinClient({ site: `${MERLIN_ORIGIN}/${row.year}`, token: secret, fetch: f });
        await applyStudies(db2, accountId, row.year, await client.myStudies());
        const deadlines = await client.deadlines(now);
        await applyDeadlines(db2, accountId, "token", row.year, deadlines);
        if (env2.MERLIN_SITTING === "1") try {
          await syncSittings({
            db: db2,
            accountId,
            year: row.year,
            origin: MERLIN_ORIGIN,
            token: secret,
            now,
            deadlines,
            fetch: sf,
            student: await client.identity(),
            capped: () => sittingCapped,
            ...opts.spare ? { spare: opts.spare } : {},
            ...env2.SITTING_READER_URL && env2.SITTING_READER_SECRET ? { read: remoteReader(env2.SITTING_READER_URL, env2.SITTING_READER_SECRET) } : {},
            client: createMerlinClient({ site: `${MERLIN_ORIGIN}/${row.year}`, token: secret, fetch: sf })
          });
        } catch (e) {
          console.error("merlin sitting failed", e instanceof Error ? e.name : "error");
        }
      }
    } catch (e) {
      if (e instanceof MerlinCryptoError) {
        verdict = { status: "relogin", code: "decrypt" };
      } else if (e instanceof MerlinError) {
        verdict = classify(e.code, httpStatus, capHit);
      } else {
        throw e;
      }
    }
    if (verdict.status === "backoff") {
      await db2.query(
        `UPDATE merlin_link SET next_sync_after = now() + interval '${BACKOFF}',
           last_error = CASE WHEN kind = $2 AND year = $3 THEN $4 ELSE last_error END
         WHERE account_id = $1 AND status <> 'relogin'`,
        [accountId, row.kind, row.year, verdict.code]
      );
      out.backoff = true;
      const [l2] = (await loadLinks(db2, accountId)).filter((x) => x.kind === row.kind && x.year === row.year);
      if (l2) out.links.push(l2);
      break;
    }
    const [l] = await db2.query(
      `UPDATE merlin_link SET status = $4, last_error = $5, last_sync_at = now(), next_sync_after = NULL
       WHERE account_id = $1 AND kind = $2 AND year = $3 RETURNING last_sync_at`,
      [accountId, row.kind, row.year, verdict.status, verdict.code]
    );
    out.links.push({ kind: row.kind, year: row.year, status: verdict.status, lastSyncAt: iso(l?.last_sync_at) });
  }
  out.requests = requests + sittingRequests;
  return out;
}
var PER_ACCOUNT_RESERVE = 16;
var IDLE_AFTER = "60 days";
var MIN_AGE = "20 hours";
function cronLimitsFromEnv(env2) {
  const num = (v) => v !== void 0 && /^\d{1,9}$/.test(v.trim()) && Number(v) > 0 ? Number(v) : void 0;
  const budgetMs = num(env2.MERLIN_CRON_BUDGET_MS);
  const maxSubrequests = num(env2.MERLIN_CRON_MAX_SUBREQUESTS);
  return { ...budgetMs ? { budgetMs } : {}, ...maxSubrequests ? { maxSubrequests } : {} };
}
async function syncAllMerlin(env2, db2, fetchFn, opts = {}) {
  await importKek(env2.MERLIN_KEK);
  const clock = opts.now ?? Date.now;
  const start = clock();
  const budgetMs = opts.budgetMs ?? 2e4;
  const maxSub = opts.maxSubrequests ?? 45;
  const batch = opts.batchSize ?? 20;
  let used = 0;
  const counted = { query: (q, p) => (used++, db2.query(q, p)) };
  const http = politeFetch(fetchFn, { ...opts, now: clock, onRequest: () => void used++ });
  const done = /* @__PURE__ */ new Set();
  const result = { accounts: 0, subrequests: 0, stopped: "done" };
  const stopWhy = () => clock() - start >= budgetMs ? "budget" : used + PER_ACCOUNT_RESERVE > maxSub ? "subrequests" : null;
  outer: for (; ; ) {
    let why = stopWhy();
    if (why) {
      result.stopped = why;
      break;
    }
    const ids = await counted.query(
      `SELECT l.account_id::text AS id FROM merlin_link l
       JOIN account a ON a.id = l.account_id LEFT JOIN invite i ON i.code_hash = a.invite_hash
       WHERE l.status <> 'relogin' AND NOT COALESCE(i.revoked, false)
         AND a.merlin_enabled AND a.last_seen_at > now() - interval '${IDLE_AFTER}'
         AND (l.next_sync_after IS NULL OR l.next_sync_after <= now())
         AND l.account_id::text NOT IN (SELECT jsonb_array_elements_text($2::jsonb))
       GROUP BY l.account_id
       HAVING MIN(COALESCE(l.last_sync_at, 'epoch')) < now() - interval '${MIN_AGE}'
       ORDER BY MIN(COALESCE(l.last_sync_at, 'epoch')), l.account_id LIMIT $1`,
      [batch, JSON.stringify([...done])]
    );
    if (ids.length === 0) break;
    for (const { id } of ids) {
      why = stopWhy();
      if (why) {
        result.stopped = why;
        break outer;
      }
      done.add(id);
      try {
        const o = await syncAccount(env2, counted, id, http, { spare: () => maxSub - used });
        result.accounts++;
        if (o.backoff) {
          result.stopped = "backoff";
          break outer;
        }
      } catch (e) {
        console.error("merlin sync failed", e instanceof Error ? e.name : "error");
      }
    }
  }
  result.subrequests = used;
  return result;
}
var DUE_PREFIX2 = /^rok za\s+/i;
var titleKey = (t) => t.replace(DUE_PREFIX2, "").toLowerCase().replace(/\s+/g, " ").trim();
var GROUP_TOKEN = /(^|[\s(-])(g\s?\d+)\b\)?/i;
function groupOf(title) {
  const m = GROUP_TOKEN.exec(title);
  if (!m) return null;
  const group = m[2].replace(/\s+/g, "").toUpperCase();
  const base = (title.slice(0, m.index) + (m[1] === "(" ? "" : m[1]) + title.slice(m.index + m[0].length)).replace(/\(\s*\)/g, "").replace(/\s*[-:]\s*$/, "").replace(/\s+-\s+-\s+/g, " - ").replace(/\s{2,}/g, " ").trim();
  return base ? { base, group } : null;
}
function groupLabel(name) {
  const m = /\bg(?:rupa)?\s*g?\s*(\d+)\b/i.exec(name) ?? /\b(\d+)\.?\s*grupa\b/i.exec(name);
  return m ? `G${Number(m[1])}` : null;
}
function ownGroupsByCourse(studies) {
  const out = /* @__PURE__ */ new Map();
  const courses = studies?.courses;
  if (!Array.isArray(courses)) return out;
  for (const c of courses) {
    const x = c ?? {};
    if (typeof x.name !== "string" || !Array.isArray(x.groups)) continue;
    const labels = new Set(x.groups.flatMap((g) => typeof g === "string" && groupLabel(g) ? [groupLabel(g)] : []));
    if (labels.size) out.set(x.name.trim().toLowerCase(), labels);
  }
  return out;
}
function mergeDeadlines(rows2, own = /* @__PURE__ */ new Map()) {
  const byKey = /* @__PURE__ */ new Map();
  for (const r of rows2) {
    const clean = { ...r, title: r.title.replace(DUE_PREFIX2, "").trim() || r.title };
    const key = `${r.year}|${r.dueAt}|${titleKey(r.title)}`;
    const have = byKey.get(key);
    if (!have || have.uid.startsWith("ical:") && r.uid.startsWith("merlin:")) byKey.set(key, clean);
  }
  const out = [];
  const groups = /* @__PURE__ */ new Map();
  for (const r of [...byKey.values()].sort((a, b) => a.dueAt.localeCompare(b.dueAt) || a.uid.localeCompare(b.uid))) {
    const g = groupOf(r.title);
    if (!g) {
      out.push(r);
      continue;
    }
    const key = `${r.year}|${r.course ?? ""}|${g.base.toLowerCase()}`;
    const have = groups.get(key);
    if (have) {
      if (!have.groups.some((x) => x.group === g.group && x.dueAt === r.dueAt)) have.groups.push({ group: g.group, dueAt: r.dueAt });
      continue;
    }
    const first = { ...r, title: g.base, groups: [{ group: g.group, dueAt: r.dueAt }] };
    groups.set(key, first);
    out.push(first);
  }
  for (const v of groups.values()) {
    v.groups.sort((a, b) => a.group.localeCompare(b.group, "hr", { numeric: true }));
    const mine = own.get((v.course ?? "").trim().toLowerCase());
    const hit = mine && v.groups.find((g) => mine.has(g.group));
    if (hit) Object.assign(v, { ownGroup: hit.group, dueAt: hit.dueAt });
    if (v.groups.length === 1 && !hit) {
      delete v.groups;
    }
  }
  return out.sort((a, b) => a.dueAt.localeCompare(b.dueAt) || a.uid.localeCompare(b.uid));
}

// src/sync.ts
var PAGE2 = 500;
var ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;
var UID = /^[0-9a-f]{32}$/;
var MAX_TEXT = 8e3;
var BadRequest = class extends Error {
};
var str2 = (v, max = 200) => typeof v === "string" && v.length > 0 && v.length <= max;
var notFuture = (iso2, now) => Date.parse(iso2) <= now + 864e5;
function parseSyncRequest(body, courseIds, now = Date.now()) {
  if (!body || typeof body !== "object") throw new BadRequest("body");
  const b = body;
  const cursor = b.cursor ?? 0;
  if (typeof cursor !== "number" || !Number.isSafeInteger(cursor) || cursor < 0) throw new BadRequest("cursor");
  const arr = (k) => {
    const v = b[k] ?? [];
    if (!Array.isArray(v) || v.length > PAGE2) throw new BadRequest(k);
    return v.filter((x) => !!x && typeof x === "object");
  };
  const courseOf = (cardId) => {
    const i = cardId.indexOf("::");
    return i > 0 ? cardId.slice(0, i) : "";
  };
  const known = (cardId) => str2(cardId) && courseIds.has(courseOf(cardId));
  const time = (v) => str2(v) && ISO.test(v) && notFuture(v, now);
  let skipped = 0;
  const keep = (rows2, ok, map) => rows2.flatMap((r) => ok(r) ? [map(r)] : (skipped++, []));
  const states = keep(
    arr("states"),
    (s2) => known(s2.cardId) && str2(s2.fsrs, MAX_TEXT) && str2(s2.dueAt) && ISO.test(s2.dueAt) && time(s2.lastReviewAt),
    (s2) => ({ cardId: s2.cardId, fsrs: s2.fsrs, dueAt: s2.dueAt, lastReviewAt: s2.lastReviewAt })
  );
  const logs = keep(
    arr("logs"),
    (l) => str2(l.uid) && UID.test(l.uid) && known(l.cardId) && time(l.at) && typeof l.rating === "number" && Number.isInteger(l.rating) && l.rating >= 1 && l.rating <= 4 && typeof l.elapsedMs === "number" && Number.isFinite(l.elapsedMs) && l.elapsedMs >= 0 && str2(l.log, MAX_TEXT),
    (l) => ({
      uid: l.uid,
      cardId: l.cardId,
      at: l.at,
      rating: l.rating,
      elapsedMs: Math.min(Math.round(l.elapsedMs), 2 ** 31 - 1),
      log: l.log
    })
  );
  const exams = keep(
    arr("exams"),
    (e) => str2(e.courseId) && courseIds.has(e.courseId) && (e.at === null || str2(e.at) && ISO.test(e.at)) && time(e.updatedAt),
    (e) => ({ courseId: e.courseId, at: e.at, updatedAt: e.updatedAt })
  );
  return { cursor, states, logs, exams, skipped };
}
function newest(rows2, key, time) {
  const m = /* @__PURE__ */ new Map();
  for (const r of rows2) {
    const k = key(r);
    const cur = m.get(k);
    if (!cur || time(r) > time(cur)) m.set(k, r);
  }
  return [...m.values()];
}
var MAX_STATES = 6e4;
var MAX_LOGS = 5e5;
var countOf = async (db2, table, accountId) => Number((await db2.query(`SELECT COUNT(*)::text AS n FROM ${table} WHERE account_id = $1`, [accountId]))[0]?.n ?? 0);
async function push(db2, accountId, req) {
  const states = newest(req.states, (s2) => s2.cardId, (s2) => s2.lastReviewAt);
  if (states.length && await countOf(db2, "card_state", accountId) < MAX_STATES) {
    await db2.query(
      `INSERT INTO card_state (account_id, card_id, fsrs, due_at, last_review_at, seq)
       SELECT $1, x."cardId", x.fsrs, x."dueAt", x."lastReviewAt", nextval('sync_seq')
       FROM jsonb_to_recordset($2::jsonb) AS x("cardId" text, fsrs text, "dueAt" text, "lastReviewAt" text)
       ON CONFLICT (account_id, card_id) DO UPDATE SET fsrs = excluded.fsrs, due_at = excluded.due_at,
         last_review_at = excluded.last_review_at, seq = excluded.seq
       WHERE excluded.last_review_at > card_state.last_review_at`,
      [accountId, JSON.stringify(states)]
    );
  }
  if (req.logs.length && await countOf(db2, "review_log", accountId) < MAX_LOGS) {
    await db2.query(
      `INSERT INTO review_log (account_id, uid, card_id, at, rating, elapsed_ms, log, seq)
       SELECT $1, x.uid, x."cardId", x.at, x.rating, x."elapsedMs", x.log, nextval('sync_seq')
       FROM jsonb_to_recordset($2::jsonb) AS x(uid text, "cardId" text, at text, rating smallint, "elapsedMs" integer, log text)
       ON CONFLICT (account_id, uid) DO NOTHING`,
      [accountId, JSON.stringify(req.logs)]
    );
  }
  const exams = newest(req.exams, (e) => e.courseId, (e) => e.updatedAt);
  if (exams.length) {
    await db2.query(
      `INSERT INTO exam (account_id, course_id, at, updated_at, seq)
       SELECT $1, x."courseId", x.at, x."updatedAt", nextval('sync_seq')
       FROM jsonb_to_recordset($2::jsonb) AS x("courseId" text, at text, "updatedAt" text)
       ON CONFLICT (account_id, course_id) DO UPDATE SET at = excluded.at, updated_at = excluded.updated_at, seq = excluded.seq
       WHERE excluded.updated_at > exam.updated_at`,
      [accountId, JSON.stringify(exams)]
    );
  }
}
var OVERLAP = 100;
async function pull(db2, accountId, cursor) {
  const from = Math.max(0, cursor - OVERLAP);
  const [states, logs, exams] = await Promise.all([
    db2.query(
      `SELECT card_id, fsrs, due_at, last_review_at, seq::text AS s FROM card_state
       WHERE account_id = $1 AND seq > $2 ORDER BY seq LIMIT ${PAGE2}`,
      [accountId, from]
    ),
    db2.query(
      `SELECT uid, card_id, at, rating, elapsed_ms, log, seq::text AS s FROM review_log
       WHERE account_id = $1 AND seq > $2 ORDER BY seq LIMIT ${PAGE2}`,
      [accountId, from]
    ),
    db2.query(
      `SELECT course_id, at, updated_at, seq::text AS s FROM exam
       WHERE account_id = $1 AND seq > $2 ORDER BY seq LIMIT ${PAGE2}`,
      [accountId, from]
    )
  ]);
  const tables = [states, logs, exams];
  const full = tables.filter((t) => t.length === PAGE2);
  const more = full.length > 0;
  const last = (t) => Number(t[t.length - 1].s);
  const limit = more ? Math.min(...full.map(last)) : Infinity;
  const keep = (t) => t.filter((r) => Number(r.s) <= limit);
  const all = tables.flatMap((t) => keep(t));
  const next = more ? limit : all.reduce((m, r) => Math.max(m, Number(r.s)), cursor);
  return {
    cursor: next,
    more,
    states: keep(states).map((r) => ({ cardId: r.card_id, fsrs: r.fsrs, dueAt: r.due_at, lastReviewAt: r.last_review_at })),
    logs: keep(logs).map((r) => ({ uid: r.uid, cardId: r.card_id, at: r.at, rating: Number(r.rating), elapsedMs: Number(r.elapsed_ms), log: r.log })),
    exams: keep(exams).map((r) => ({ courseId: r.course_id, at: r.at, updatedAt: r.updated_at }))
  };
}

// src/session-token.ts
var SESSION_PREFIX = "sa1.";
var SESSION_AUD = "sokrat-api";
var SESSION_TTL_S = 900;
var LEEWAY_S = 30;
var enc2 = new TextEncoder();
var b64u = (b) => {
  let s2 = "";
  for (const x of b) s2 += String.fromCharCode(x);
  return btoa(s2).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
var unb64u = (s2) => {
  const b = atob(s2.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s2.length / 4) * 4, "="));
  return Uint8Array.from(b, (ch) => ch.charCodeAt(0));
};
var importKey = (secret, usage) => crypto.subtle.importKey("raw", enc2.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [usage]);
async function issueSessionToken(secret, sub, cid, nowMs = Date.now(), maxExp) {
  const iat = Math.floor(nowMs / 1e3);
  const exp = Math.min(iat + SESSION_TTL_S, typeof maxExp === "number" ? Math.floor(maxExp) : Infinity);
  const p = b64u(enc2.encode(JSON.stringify({ sub, aud: SESSION_AUD, iat, exp, cid })));
  const mac = await crypto.subtle.sign("HMAC", await importKey(secret, "sign"), enc2.encode(p));
  return { token: `${SESSION_PREFIX}${p}.${b64u(new Uint8Array(mac))}`, expiresAt: exp * 1e3 };
}
async function verifySessionToken(secret, token, nowMs = Date.now()) {
  try {
    if (!token.startsWith(SESSION_PREFIX)) return null;
    const parts = token.slice(SESSION_PREFIX.length).split(".");
    if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
    const [p, s2] = parts;
    const ok = await crypto.subtle.verify("HMAC", await importKey(secret, "verify"), unb64u(s2), enc2.encode(p));
    if (!ok) return null;
    const payload = JSON.parse(new TextDecoder().decode(unb64u(p)));
    if (!payload || typeof payload !== "object") return null;
    const { sub, aud, exp, cid } = payload;
    if (aud !== SESSION_AUD || typeof sub !== "string" || !sub) return null;
    if (typeof exp !== "number" || exp + LEEWAY_S < nowMs / 1e3) return null;
    return { sub, cid: typeof cid === "string" ? cid : "first-party" };
  } catch {
    return null;
  }
}

// src/study-auth.ts
var STUDY_ISSUER = typeof __STAGING_STUDY_ISSUER__ === "string" ? __STAGING_STUDY_ISSUER__ : "https://naxjubnedhrbhsuasayu.supabase.co/auth/v1";
var STUDY_CLIENT_ID = "9725c1f0-745e-466b-8521-b462dd13b70d";
var STUDY_CLIENT_IDS = [STUDY_CLIENT_ID, "fe49bcb1-0026-4aba-a0e5-baced50ea738"];
var JWKS_TTL_MS = 36e5;
var REFETCH_GAP_MS = 1e4;
var MAX_COLD_FETCHES = 20;
var LEEWAY_S2 = 60;
var MAX_STALE_MS = 6 * 36e5;
var looksLikeJwt = (t) => /^[\w-]+\.[\w-]+\.[\w-]+$/.test(t);
var b64urlBytes = (s2) => {
  const b = atob(s2.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s2.length / 4) * 4, "="));
  return Uint8Array.from(b, (ch) => ch.charCodeAt(0));
};
var b64urlJson = (s2) => {
  try {
    const v = JSON.parse(new TextDecoder().decode(b64urlBytes(s2)));
    return v && typeof v === "object" && !Array.isArray(v) ? v : null;
  } catch {
    return null;
  }
};
function createStudyVerifier(opts = {}) {
  const doFetch = opts.fetch ?? ((u, i) => fetch(u, i));
  const now = opts.now ?? Date.now;
  const issuer = opts.issuer ?? STUDY_ISSUER;
  const clientIds = opts.clientIds ?? (opts.clientId ? [opts.clientId] : STUDY_CLIENT_IDS);
  let keys;
  let lastFetch = -Infinity;
  let inFlight = 0;
  async function load() {
    const coldStart = !keys && inFlight > 0 && inFlight < MAX_COLD_FETCHES;
    if (now() - lastFetch < REFETCH_GAP_MS && !coldStart) return;
    lastFetch = now();
    inFlight++;
    try {
      const res = await doFetch(`${issuer}/.well-known/jwks.json`);
      if (!res.ok) return;
      const body = await res.json();
      const byKid = /* @__PURE__ */ new Map();
      for (const k of body.keys ?? []) {
        if (!k.kid || k.kty !== "EC" || k.crv !== "P-256" || k.alg && k.alg !== "ES256" || k.use && k.use !== "sig") continue;
        byKid.set(k.kid, await crypto.subtle.importKey("jwk", { kty: "EC", crv: "P-256", x: k.x, y: k.y, ext: true }, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]));
      }
      keys = { at: now(), byKid };
    } catch {
    } finally {
      inFlight--;
    }
  }
  async function keyFor(kid) {
    if (!keys || now() - keys.at > JWKS_TTL_MS || !keys.byKid.has(kid)) await load();
    if (!keys || now() - keys.at > JWKS_TTL_MS + MAX_STALE_MS) return null;
    return keys.byKid.get(kid) ?? null;
  }
  async function check(token) {
    {
      try {
        const parts = token.split(".");
        if (parts.length !== 3 || !looksLikeJwt(token)) return null;
        const [h, p, s2] = parts;
        const header = b64urlJson(h);
        if (!header || header.alg !== "ES256" || typeof header.kid !== "string") return null;
        const payload = b64urlJson(p);
        if (!payload) return null;
        const key = await keyFor(header.kid);
        if (!key) return null;
        const sig = b64urlBytes(s2);
        if (sig.length !== 64) return null;
        const ok = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, sig, new TextEncoder().encode(`${h}.${p}`));
        if (!ok) return null;
        if (payload.iss !== issuer) return null;
        if (typeof payload.exp !== "number" || payload.exp + LEEWAY_S2 < now() / 1e3) return null;
        if (typeof payload.nbf === "number" && payload.nbf - LEEWAY_S2 > now() / 1e3) return null;
        const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
        const cid = payload.client_id;
        let ours;
        if (cid !== void 0) ours = typeof cid === "string" && clientIds.includes(cid);
        else if (aud.some((a) => typeof a === "string" && clientIds.includes(a))) ours = true;
        else ours = aud.includes("authenticated") && typeof payload.session_id === "string" && payload.session_id.length > 0;
        if (!ours) {
          console.error("study token: not our client", Object.keys(payload).sort().join(","));
          return null;
        }
        return typeof payload.sub === "string" && payload.sub.length > 0 ? { sub: payload.sub, cid: typeof cid === "string" ? cid : "first-party", exp: payload.exp } : null;
      } catch {
        return null;
      }
    }
  }
  return {
    verify: async (token) => (await check(token))?.sub ?? null,
    verifyClaims: check
  };
}

// src/app.ts
var WEB_ORIGINS = ["https://sokrat.sokrat-api.workers.dev", "https://www.sokratstudy.com"];
var DEV_ORIGIN = "http://localhost:5173";
var ip = (c) => c.req.header("cf-connecting-ip") ?? "local";
function createApp(deps) {
  const app = new Hono3();
  const study = deps.study ?? createStudyVerifier();
  app.use("*", cors({
    origin: (o, c) => WEB_ORIGINS.includes(o) || o === DEV_ORIGIN && deps.devCors?.(c) === true ? o : null,
    allowMethods: ["GET", "POST", "PUT", "DELETE"],
    allowHeaders: ["Authorization", "Content-Type"],
    maxAge: 86400
  }));
  app.use("*", bodyLimit({ maxSize: 1024 * 1024, onError: (c) => c.json({ error: "too_large" }, 413) }));
  app.onError((e, c) => {
    if (e instanceof BadRequest) return c.json({ error: "bad_request", field: e.message }, 400);
    if (e instanceof MerlinKeyError) {
      console.error("merlin key", e.name);
      return c.json({ error: "merlin_unavailable" }, 503);
    }
    console.error("unhandled", e instanceof Error ? e.name : "error", e.code ?? "");
    return c.json({ error: "server" }, 500);
  });
  const limitIp = async (c) => {
    const rl = deps.ipLimit?.(c);
    return !rl || (await rl.limit({ key: ip(c) })).success;
  };
  const auth = async (c, next) => {
    const h = c.req.header("authorization") ?? "";
    const token = h.startsWith("Bearer ") ? h.slice(7) : "";
    const db2 = deps.db(c);
    let row;
    let tokenHash = "";
    let viaStudy = false;
    let sub = null;
    let cid = "first-party";
    let studyExp = null;
    if (token.startsWith(SESSION_PREFIX)) {
      const key = deps.sessionKey?.(c);
      const s2 = key && c.req.path !== "/v1/session" ? await verifySessionToken(key, token) : null;
      if (s2) ({ sub, cid } = s2);
    } else if (looksLikeJwt(token)) {
      const v = study.verifyClaims ? await study.verifyClaims(token) : null;
      if (v) ({ sub, cid, exp: studyExp } = v);
      else if (!study.verifyClaims) sub = await study.verify(token);
    }
    if (sub) {
      viaStudy = true;
      const find = () => db2.query(
        `SELECT a.id AS account_id, i.revoked, a.merlin_enabled FROM account a
         LEFT JOIN invite i ON i.code_hash = a.invite_hash WHERE a.study_user_id = $1`,
        [sub]
      );
      row = (await find())[0];
      if (!row) {
        try {
          await db2.query("INSERT INTO account (study_user_id) VALUES ($1) ON CONFLICT (study_user_id) DO NOTHING", [sub]);
        } catch (e) {
          if (!isForeignKeyError(e)) throw e;
        }
        row = (await find())[0];
      }
    } else {
      if (token.startsWith(SESSION_PREFIX)) return c.json({ error: "unauthorized" }, 401);
      if (token.length < 40 || token.length > 64) return c.json({ error: "unauthorized" }, 401);
      tokenHash = await sha256Hex(token);
      row = (await db2.query(
        `SELECT s.account_id, i.revoked, a.merlin_enabled FROM session s JOIN account a ON a.id = s.account_id
         LEFT JOIN invite i ON i.code_hash = a.invite_hash WHERE s.token_hash = $1`,
        [tokenHash]
      ))[0];
    }
    if (!row) {
      if (!await limitIp(c)) return c.json({ error: "rate_limited" }, 429);
      return c.json({ error: "unauthorized" }, 401);
    }
    const ownAccount = c.req.path === "/v1/account" && (c.req.method === "DELETE" || c.req.method === "GET");
    if (row.revoked && !ownAccount) return c.json({ error: "invite_revoked" }, 403);
    const rl = deps.accountLimit?.(c);
    if (rl && !(await rl.limit({ key: row.account_id })).success) return c.json({ error: "rate_limited" }, 429);
    c.set("accountId", row.account_id);
    c.set("tokenHash", tokenHash);
    c.set("merlinEnabled", row.merlin_enabled);
    c.set("viaStudy", viaStudy);
    c.set("cid", cid);
    c.set("studyExp", studyExp);
    await next();
  };
  async function newSession(db2, accountId) {
    const token = newToken();
    await db2.query("INSERT INTO session (token_hash, account_id) VALUES ($1, $2)", [await sha256Hex(token), accountId]);
    return token;
  }
  app.post("/v1/session", auth, async (c) => {
    const key = deps.sessionKey?.(c);
    if (!key) return c.json({ error: "session_unavailable" }, 503);
    if (!c.get("viaStudy")) return c.json({ error: "study_account" }, 403);
    const [row] = await deps.db(c).query("SELECT study_user_id FROM account WHERE id = $1", [c.get("accountId")]);
    if (!row?.study_user_id) return c.json({ error: "unauthorized" }, 401);
    const studyExp = c.get("studyExp");
    if (studyExp === null || studyExp * 1e3 <= Date.now()) return c.json({ error: "unauthorized" }, 401);
    return c.json(await issueSessionToken(key, row.study_user_id, c.get("cid"), Date.now(), studyExp));
  });
  app.get("/v1/status", (c) => c.json({ ok: true }));
  async function inviteHash(code) {
    const n = typeof code === "string" ? normalizeInviteCode(code) : null;
    return n ? sha256Hex(n) : null;
  }
  app.post("/v1/invite/check", async (c) => {
    if (!await limitIp(c)) return c.json({ error: "rate_limited" }, 429);
    const body = await c.req.json().catch(() => ({}));
    const hash = await inviteHash(body.code);
    const rows2 = hash ? await deps.db(c).query("SELECT 1 FROM invite WHERE code_hash = $1 AND NOT revoked AND uses < max_uses", [hash]) : [];
    return rows2[0] ? c.json({ ok: true }) : c.json({ error: "invite_invalid" }, 404);
  });
  app.post("/v1/account", async (c) => {
    if (!await limitIp(c)) return c.json({ error: "rate_limited" }, 429);
    const body = await c.req.json().catch(() => ({}));
    const db2 = deps.db(c);
    let row;
    if (body.invite === void 0 && !deps.invitesRequired?.(c)) {
      [row] = await db2.query("INSERT INTO account DEFAULT VALUES RETURNING id");
    } else {
      const hash = await inviteHash(body.invite);
      if (!hash) return c.json({ error: "invite_invalid" }, 403);
      [row] = await db2.query(
        `WITH used AS (
           UPDATE invite SET uses = uses + 1 WHERE code_hash = $1 AND NOT revoked AND uses < max_uses RETURNING code_hash
         ) INSERT INTO account (invite_hash) SELECT code_hash FROM used RETURNING id`,
        [hash]
      );
      if (!row) return c.json({ error: "invite_invalid" }, 403);
    }
    return c.json({ token: await newSession(db2, row.id) }, 201);
  });
  app.post("/v1/account/recovery-key", auth, async (c) => {
    if (c.get("viaStudy")) return c.json({ error: "study_account" }, 403);
    const key = newRecoveryKey();
    const db2 = deps.db(c);
    await db2.query("DELETE FROM session WHERE account_id = $1 AND token_hash <> $2", [c.get("accountId"), c.get("tokenHash")]);
    await db2.query("UPDATE account SET recovery_hash = $2 WHERE id = $1", [c.get("accountId"), await sha256Hex(key)]);
    return c.json({ key: formatRecoveryKey(key) });
  });
  app.get("/v1/account", auth, async (c) => {
    const [row] = await deps.db(c).query(
      "SELECT recovery_hash IS NOT NULL AS has_key, study_user_id IS NOT NULL AS linked FROM account WHERE id = $1",
      [c.get("accountId")]
    );
    return c.json({ hasRecoveryKey: !!row?.has_key, studyLinked: !!row?.linked });
  });
  app.post("/v1/account/link", auth, async (c) => {
    if (c.get("viaStudy")) return c.json({ error: "already_linked" }, 409);
    const body = await c.req.json().catch(() => ({}));
    const sub = typeof body.studyToken === "string" && looksLikeJwt(body.studyToken) ? await study.verify(body.studyToken) : null;
    if (!sub) {
      if (!await limitIp(c)) return c.json({ error: "rate_limited" }, 429);
      return c.json({ error: "study_token_invalid" }, 401);
    }
    const db2 = deps.db(c);
    const id = c.get("accountId");
    const [cur] = await db2.query("SELECT study_user_id FROM account WHERE id = $1", [id]);
    if (cur?.study_user_id === sub) return c.json({ studyLinked: true });
    if (cur?.study_user_id) return c.json({ error: "already_linked" }, 409);
    const taken = await db2.query("SELECT 1 FROM account WHERE study_user_id = $1", [sub]);
    if (taken[0]) return c.json({ error: "already_linked" }, 409);
    try {
      await db2.query("UPDATE account SET study_user_id = $2 WHERE id = $1 AND study_user_id IS NULL", [id, sub]);
    } catch (e) {
      if (isForeignKeyError(e)) return c.json({ error: "study_token_invalid" }, 401);
      return c.json({ error: "already_linked" }, 409);
    }
    return c.json({ studyLinked: true });
  });
  app.post("/v1/account/restore", async (c) => {
    if (!await limitIp(c)) return c.json({ error: "rate_limited" }, 429);
    const body = await c.req.json().catch(() => ({}));
    const key = typeof body.key === "string" ? normalizeRecoveryKey(body.key) : null;
    if (!key) return c.json({ error: "bad_key" }, 400);
    const db2 = deps.db(c);
    const [row] = await db2.query(
      `SELECT a.id, i.revoked FROM account a LEFT JOIN invite i ON i.code_hash = a.invite_hash WHERE a.recovery_hash = $1`,
      [await sha256Hex(key)]
    );
    if (!row) return c.json({ error: "unknown_key" }, 404);
    if (row.revoked) return c.json({ error: "invite_revoked" }, 403);
    const h = c.req.header("authorization") ?? "";
    if (h.startsWith("Bearer ")) {
      await db2.query(
        `DELETE FROM account a USING session s WHERE s.token_hash = $1 AND a.id = s.account_id AND a.id <> $2 AND a.recovery_hash IS NULL AND a.study_user_id IS NULL`,
        [await sha256Hex(h.slice(7)), row.id]
      );
    }
    return c.json({ token: await newSession(db2, row.id) });
  });
  app.delete("/v1/account", auth, async (c) => {
    await deps.db(c).query("DELETE FROM account WHERE id = $1", [c.get("accountId")]);
    return c.body(null, 204);
  });
  app.post("/internal/account/delete", async (c) => {
    const secret = deps.internalDeleteSecret?.(c);
    if (!secret) return c.json({ error: "unavailable" }, 503);
    const given = c.req.header("x-internal-secret") ?? "";
    const [a, b] = await Promise.all([sha256Hex(given), sha256Hex(secret)]);
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    if (diff !== 0 || a.length !== b.length) return c.json({ error: "unauthorized" }, 401);
    const body = await c.req.json().catch(() => null);
    if (!body || typeof body.sub !== "string" || body.sub.length === 0 || body.sub.length > 200) throw new BadRequest("sub");
    await deps.db(c).query("DELETE FROM account WHERE study_user_id = $1", [body.sub]);
    return c.body(null, 204);
  });
  app.post("/v1/sync", auth, async (c) => {
    const body = await c.req.json().catch(() => {
      throw new BadRequest("json");
    });
    const req = parseSyncRequest(body, await deps.courseIds(c), Date.now());
    const db2 = deps.db(c);
    const id = c.get("accountId");
    await push(db2, id, req);
    await db2.query(`UPDATE account SET last_seen_at = now() WHERE id = $1 AND last_seen_at < now() - interval '1 hour'`, [id]);
    return c.json(await pull(db2, id, req.cursor));
  });
  app.post("/v1/reports", auth, async (c) => {
    const b = await c.req.json().catch(() => ({}));
    const ids = await deps.courseIds(c);
    const cardId = typeof b.cardId === "string" ? b.cardId : "";
    const note = typeof b.note === "string" ? b.note.trim() : "";
    if (cardId.length > 200 || !ids.has(cardId.split("::")[0] ?? "") || !note || note.length > 2e3) return c.json({ error: "bad_request" }, 400);
    const r = await deps.db(c).query(
      `INSERT INTO report (account_id, card_id, note) SELECT $1, $2, $3
       WHERE (SELECT COUNT(*) FROM report WHERE account_id = $1 AND created_at > now() - interval '1 day') < 50 RETURNING id`,
      [c.get("accountId"), cardId, note]
    );
    if (!r[0]) return c.json({ error: "rate_limited" }, 429);
    return c.body(null, 204);
  });
  app.post("/v1/pro-interest", auth, async (c) => {
    await deps.db(c).query("INSERT INTO pro_interest (account_id) VALUES ($1) ON CONFLICT DO NOTHING", [c.get("accountId")]);
    return c.body(null, 204);
  });
  const touch = (c) => deps.db(c).query(
    `UPDATE account SET last_seen_at = now() WHERE id = $1 AND last_seen_at < now() - interval '1 hour'`,
    [c.get("accountId")]
  );
  const merlinOn = async (c, next) => {
    if (!c.get("merlinEnabled")) return c.json({ error: "merlin_not_enabled" }, 403);
    await touch(c);
    await next();
  };
  async function merlinCtx(c) {
    const env2 = {
      MERLIN_KEK: deps.merlin?.kek(c),
      MERLIN_SITTING: deps.merlin?.sitting?.(c) ?? c.env?.MERLIN_SITTING,
      SITTING_READER_URL: c.env?.SITTING_READER_URL,
      SITTING_READER_SECRET: c.env?.SITTING_READER_SECRET
    };
    await importKek(env2.MERLIN_KEK);
    const base = deps.merlin?.fetch?.(c) ?? ((u, i) => fetch(u, i));
    return { env: env2, http: politeFetch(base, { gapMs: deps.merlin?.gapMs ?? 1e3 }), db: deps.db(c), accountId: c.get("accountId") };
  }
  const jsonBody = (c) => c.req.json().then((b) => {
    if (!b || typeof b !== "object" || Array.isArray(b)) throw new BadRequest("body");
    return b;
  }, () => {
    throw new BadRequest("json");
  });
  app.put("/v1/merlin/calendar", auth, merlinOn, async (c) => {
    const m = await merlinCtx(c);
    const body = await jsonBody(c);
    if (typeof body.url !== "string" || body.url.length > 2e3) throw new BadRequest("url");
    const parsed = parseMerlinCalendarUrl(body.url);
    if (!parsed) return c.json({ error: "calendar_broken" }, 422);
    if (!await claimAttempt(m.db, m.accountId)) return c.json({ error: "too_soon" }, 429);
    const fetched = await fetchMerlinCalendar(parsed.url, m.http);
    if (!fetched.ok) return c.json({ error: "calendar_broken" }, 422);
    await storeLink(m.env, m.db, m.accountId, "calendar", parsed.year, parsed.url);
    const out = await syncAccount(m.env, m.db, m.accountId, m.http, { only: { kind: "calendar", year: parsed.year }, calendar: fetched.deadlines });
    return c.json(out.links[0] ?? { kind: "calendar", year: parsed.year, status: "pending", lastSyncAt: null });
  });
  app.post("/v1/merlin/passport", auth, merlinOn, async (c) => {
    const passport = await issuePassport(deps.db(c), c.get("accountId"));
    if (!passport) return c.json({ error: "too_soon" }, 429);
    return c.json({ passport });
  });
  app.put("/v1/merlin/token", auth, merlinOn, async (c) => {
    const m = await merlinCtx(c);
    const body = await jsonBody(c);
    const { answer, passport, year } = body;
    if (typeof answer !== "string" || answer.length > 4e3 || typeof passport !== "string" || passport.length < 1 || passport.length > 200 || !validYear(year)) {
      throw new BadRequest("token");
    }
    if (!await claimAttempt(m.db, m.accountId)) return c.json({ error: "too_soon" }, 429);
    if (!await consumePassport(m.db, m.accountId, passport)) {
      console.error("merlin token check: passport");
      return c.json({ error: "token_invalid" }, 422);
    }
    const token = verifyLaunchAnswer(answer, year, passport);
    if (!token) {
      console.error("merlin token check: signature");
      return c.json({ error: "token_invalid" }, 422);
    }
    try {
      const info = await createMerlinClient({ site: `${MERLIN_ORIGIN}/${year}`, token, fetch: m.http }).call("core_webservice_get_site_info");
      if (typeof info?.userid !== "number") {
        console.error("merlin token check: no userid");
        return c.json({ error: "token_invalid" }, 422);
      }
    } catch (e) {
      console.error("merlin token check failed", e instanceof Error ? e.name : "unknown", e?.code ?? "");
      return c.json({ error: "token_invalid" }, 422);
    }
    await storeLink(m.env, m.db, m.accountId, "token", year, token);
    const out = await syncAccount(m.env, m.db, m.accountId, m.http, { only: { kind: "token", year } });
    return c.json(out.links[0] ?? { kind: "token", year, status: "pending", lastSyncAt: null });
  });
  app.get("/v1/merlin", auth, merlinOn, async (c) => {
    const db2 = deps.db(c);
    const id = c.get("accountId");
    const [links, data] = await Promise.all([loadLinks(db2, id), loadData(db2, id)]);
    return c.json({ links, deadlines: data.deadlines, studies: data.studies });
  });
  app.post("/v1/merlin/sync", auth, merlinOn, async (c) => {
    const m = await merlinCtx(c);
    const links = await loadLinks(m.db, m.accountId);
    if (links.length === 0) return c.json({ error: "not_connected" }, 404);
    if (links.every((l) => l.status === "relogin")) return c.json({ error: "relogin", links }, 409);
    if (!await claimSyncLock(m.db, m.accountId)) return c.json({ error: "too_soon" }, 429);
    await syncAccount(m.env, m.db, m.accountId, m.http);
    return c.json({ links: await loadLinks(m.db, m.accountId) });
  });
  app.delete("/v1/merlin", auth, async (c) => {
    await touch(c);
    const kind = c.req.query("kind");
    if (kind !== void 0 && kind !== "calendar" && kind !== "token") throw new BadRequest("kind");
    await deleteLinks(deps.db(c), c.get("accountId"), kind);
    return c.body(null, 204);
  });
  app.notFound((c) => c.json({ error: "not_found" }, 404));
  return app;
}

// src/rate-limit.ts
var RATE_LIMIT_CLEANUP_SQL = `DELETE FROM rate_limit WHERE win < now() - interval '10 minutes'`;
function dbRateLimiter(db2, secret, name, limit) {
  const enc3 = new TextEncoder();
  let hmac;
  return {
    async limit({ key }) {
      hmac ??= crypto.subtle.importKey("raw", enc3.encode(`rate-limit:${secret}`), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
      const mac = new Uint8Array(await crypto.subtle.sign("HMAC", await hmac, enc3.encode(`${name}:${key}`)));
      const id = Array.from(mac, (b) => b.toString(16).padStart(2, "0")).join("");
      const [row] = await db2.query(
        `INSERT INTO rate_limit AS r (key, win, hits) VALUES ($1, date_trunc('minute', now()), 1)
         ON CONFLICT (key) DO UPDATE SET hits = CASE WHEN r.win = EXCLUDED.win THEN r.hits + 1 ELSE 1 END, win = EXCLUDED.win
         RETURNING hits`,
        [id]
      );
      return { success: row.hits <= limit };
    }
  };
}

// src/retention.ts
var RETENTION_SQL = `DELETE FROM account WHERE last_seen_at < now() - interval '12 months'`;

// src/supabase.ts
var FUNCTION_NAME = "sokrat-api";
var CATALOGUE_BUCKET = "sokrat-katalog";
function createSupabaseHandler({ env: env2, db: db2, waitUntil, fetch: fetchFn = (u, i) => fetch(u, i), study }) {
  const files = `${env2.SUPABASE_URL}/storage/v1/object/public/${CATALOGUE_BUCKET}`;
  const ipLimit = dbRateLimiter(db2, env2.SESSION_KEY, "ip", 20);
  const accountLimit = dbRateLimiter(db2, env2.SESSION_KEY, "account", 60);
  let idsCache;
  const app = createApp({
    db: () => db2,
    courseIds: async () => {
      if (idsCache && Date.now() - idsCache.at < 6e5) return idsCache.ids;
      const res = await fetchFn(`${files}/v1/catalogue.json`, {});
      if (!res.ok) {
        if (idsCache) return idsCache.ids;
        throw new Error("catalogue unavailable");
      }
      const cat = await res.json();
      const ids = new Set(cat.institutions.flatMap((i) => i.programmes.flatMap((p) => p.courses.map((x) => x.id))));
      idsCache = { at: Date.now(), ids };
      return ids;
    },
    ipLimit: () => ipLimit,
    accountLimit: () => accountLimit,
    invitesRequired: () => env2.INVITES_REQUIRED === "1",
    study: study ?? createStudyVerifier({ issuer: `${env2.SUPABASE_URL}/auth/v1` }),
    sessionKey: () => env2.SESSION_KEY,
    internalDeleteSecret: () => env2.INTERNAL_DELETE_SECRET,
    merlin: { kek: () => env2.MERLIN_KEK, fetch: () => fetchFn }
  });
  for (const path of ["/v1/catalogue.json", "/v1/courses/:file{[\\w-]+\\.json}"]) {
    app.get(path, (c) => {
      c.header("cache-control", "public, max-age=300");
      return c.redirect(`${files}${c.req.path}`, 302);
    });
  }
  async function runCron(daily) {
    await db2.query(RATE_LIMIT_CLEANUP_SQL);
    if (daily) return void await db2.query(RETENTION_SQL);
    await syncAllMerlin(env2, db2, fetchFn, cronLimitsFromEnv(env2));
  }
  async function cron(req) {
    if (!env2.INTERNAL_CRON_SECRET) return Response.json({ error: "unavailable" }, { status: 503 });
    const [a, b] = await Promise.all([sha256Hex(req.headers.get("x-internal-secret") ?? ""), sha256Hex(env2.INTERNAL_CRON_SECRET)]);
    if (a !== b) return Response.json({ error: "unauthorized" }, { status: 401 });
    const body = await req.json().catch(() => null);
    if (body?.job !== "sync" && body?.job !== "daily") return Response.json({ error: "bad_request" }, { status: 400 });
    waitUntil(runCron(body.job === "daily").catch((e) => console.error("cron failed", e instanceof Error ? e.name : "error")));
    return Response.json({ ok: true }, { status: 202 });
  }
  return async (req) => {
    const url = new URL(req.url);
    if (url.pathname === `/${FUNCTION_NAME}` || url.pathname.startsWith(`/${FUNCTION_NAME}/`)) {
      url.pathname = url.pathname.slice(FUNCTION_NAME.length + 1) || "/";
    }
    if (url.pathname === "/") return Response.json({ error: "no_route" }, { status: 400 });
    if (req.method === "POST" && url.pathname === "/internal/cron") return cron(req);
    return app.fetch(new Request(url, req), env2, { waitUntil, passThroughOnException() {
    } });
  };
}

// src/supabase-entry.ts
var get = (k) => Deno.env.get(k);
var need = (k) => {
  const v = get(k);
  if (!v) throw new Error(`missing setting ${k}`);
  return v;
};
var env = {
  SUPABASE_URL: need("SUPABASE_URL"),
  SESSION_KEY: need("SESSION_KEY"),
  INVITES_REQUIRED: get("INVITES_REQUIRED") ?? "1",
  MERLIN_KEK: get("MERLIN_KEK"),
  INTERNAL_DELETE_SECRET: get("INTERNAL_DELETE_SECRET"),
  INTERNAL_CRON_SECRET: get("INTERNAL_CRON_SECRET"),
  MERLIN_SITTING: get("MERLIN_SITTING"),
  SITTING_READER_URL: get("SITTING_READER_URL"),
  SITTING_READER_SECRET: get("SITTING_READER_SECRET"),
  MERLIN_CRON_BUDGET_MS: get("MERLIN_CRON_BUDGET_MS"),
  MERLIN_CRON_MAX_SUBREQUESTS: get("MERLIN_CRON_MAX_SUBREQUESTS")
};
var local = get("API_DB_NO_TLS") === "1" && ["127.0.0.1", "localhost"].includes(need("API_DB_HOST"));
var db = poolDb({
  host: need("API_DB_HOST"),
  port: Number(get("API_DB_PORT") ?? 6543),
  user: need("API_DB_USER"),
  password: need("API_DB_PASSWORD"),
  database: "postgres",
  ssl: local ? false : { ca: "# Supabase Root 2021 CA — javni korijenski certifikati (NISU tajna).\n# Izvor: ugrađeni u Supabase CLI (`@supabase/cli-*/bin`, točno pinana devDependency), izvučeni 2026-10-12.\n# Prvi je korijen koji staging pooler stvarno šalje u lancu (otisak isti); drugi je njegov nasljednik.\n# Čita ga `scripts/sql-staging.js` (provjera certifikata), brana: tests/unit/sql-staging.test.js.\n\n# C=US, ST=Delware, L=New Castle, O=Supabase Inc, CN=Supabase Root 2021 CA\n# SHA-256 80:70:25:AD:50:D4:ED:21:9D:2C:9C:7D:29:9C:00:4F:82:4E:B0:0C:F7:F6:5A:FE:F6:07:D0:7B:72:E6:CA:FA\n# vrijedi do Apr 26 10:56:53 2031 GMT\n-----BEGIN CERTIFICATE-----\nMIIDxDCCAqygAwIBAgIUbLxMod62P2ktCiAkxnKJwtE9VPYwDQYJKoZIhvcNAQEL\nBQAwazELMAkGA1UEBhMCVVMxEDAOBgNVBAgMB0RlbHdhcmUxEzARBgNVBAcMCk5l\ndyBDYXN0bGUxFTATBgNVBAoMDFN1cGFiYXNlIEluYzEeMBwGA1UEAwwVU3VwYWJh\nc2UgUm9vdCAyMDIxIENBMB4XDTIxMDQyODEwNTY1M1oXDTMxMDQyNjEwNTY1M1ow\nazELMAkGA1UEBhMCVVMxEDAOBgNVBAgMB0RlbHdhcmUxEzARBgNVBAcMCk5ldyBD\nYXN0bGUxFTATBgNVBAoMDFN1cGFiYXNlIEluYzEeMBwGA1UEAwwVU3VwYWJhc2Ug\nUm9vdCAyMDIxIENBMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAqQXW\nQyHOB+qR2GJobCq/CBmQ40G0oDmCC3mzVnn8sv4XNeWtE5XcEL0uVih7Jo4Dkx1Q\nDmGHBH1zDfgs2qXiLb6xpw/CKQPypZW1JssOTMIfQppNQ87K75Ya0p25Y3ePS2t2\nGtvHxNjUV6kjOZjEn2yWEcBdpOVCUYBVFBNMB4YBHkNRDa/+S4uywAoaTWnCJLUi\ncvTlHmMw6xSQQn1UfRQHk50DMCEJ7Cy1RxrZJrkXXRP3LqQL2ijJ6F4yMfh+Gyb4\nO4XajoVj/+R4GwywKYrrS8PrSNtwxr5StlQO8zIQUSMiq26wM8mgELFlS/32Uclt\nNaQ1xBRizkzpZct9DwIDAQABo2AwXjALBgNVHQ8EBAMCAQYwHQYDVR0OBBYEFKjX\nuXY32CztkhImng4yJNUtaUYsMB8GA1UdIwQYMBaAFKjXuXY32CztkhImng4yJNUt\naUYsMA8GA1UdEwEB/wQFMAMBAf8wDQYJKoZIhvcNAQELBQADggEBAB8spzNn+4VU\ntVxbdMaX+39Z50sc7uATmus16jmmHjhIHz+l/9GlJ5KqAMOx26mPZgfzG7oneL2b\nVW+WgYUkTT3XEPFWnTp2RJwQao8/tYPXWEJDc0WVQHrpmnWOFKU/d3MqBgBm5y+6\njB81TU/RG2rVerPDWP+1MMcNNy0491CTL5XQZ7JfDJJ9CCmXSdtTl4uUQnSuv/Qx\nCea13BX2ZgJc7Au30vihLhub52De4P/4gonKsNHYdbWjg7OWKwNv/zitGDVDB9Y2\nCMTyZKG3XEu5Ghl1LEnI3QmEKsqaCLv12BnVjbkSeZsMnevJPs1Ye6TjjJwdik5P\no/bKiIz+Fq8=\n-----END CERTIFICATE-----\n\n# C=US, ST=Delware, L=New Castle, O=Supabase Inc, CN=Supabase Root 2021 CA\n# SHA-256 5F:9B:77:95:1A:7A:A1:30:3F:9B:58:EE:A9:BF:A8:9E:35:8C:FD:C1:5F:97:86:FF:10:D4:93:0A:72:2C:9A:E2\n# vrijedi do Sep  1 08:01:25 2035 GMT\n-----BEGIN CERTIFICATE-----\nMIIDxzCCAq+gAwIBAgIUeX+gpfmsRW9asFkRvjyXjHxbfgcwDQYJKoZIhvcNAQEL\nBQAwazELMAkGA1UEBhMCVVMxEDAOBgNVBAgMB0RlbHdhcmUxEzARBgNVBAcMCk5l\ndyBDYXN0bGUxFTATBgNVBAoMDFN1cGFiYXNlIEluYzEeMBwGA1UEAwwVU3VwYWJh\nc2UgUm9vdCAyMDIxIENBMB4XDTI1MDkwMzA4MDEyNVoXDTM1MDkwMTA4MDEyNVow\nazELMAkGA1UEBhMCVVMxEDAOBgNVBAgMB0RlbHdhcmUxEzARBgNVBAcMCk5ldyBD\nYXN0bGUxFTATBgNVBAoMDFN1cGFiYXNlIEluYzEeMBwGA1UEAwwVU3VwYWJhc2Ug\nUm9vdCAyMDIxIENBMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA5Ve7\ni9UAmc7luUilELPtqzEk8nGHxg7nY0aCStr625M7+K4OPO6RUllTsHh47k1jWyzm\nLXLlyYwCsYCjQp+3vn06H+F/HRUxBt6CK2B7bNng230exTunk0xFvfkX6YgHR7B3\n1B7L25Rq3PhuRFPV4hnGYRam2XBZC4UNPqoAgrhV0HOYzXXAVoTr2yaBTMnB331Z\nRwOmINh7eqTCk/JRZbb6vfZOhZRAVAe9AoRLoG8aKwmeoLGwlu0UuFx6z3E+6bmA\nfSNa8Lx02GEoCdPLw9IRKUFq/SgBpQUKm44H1fDwTjH2CMM0N4p0mL/6wXnNeHvt\nC40MmKZ0RcVmHE5wBwIDAQABo2MwYTAdBgNVHQ4EFgQUjvEE541toZcwtXQlZlcB\nYOBRTnowHwYDVR0jBBgwFoAUjvEE541toZcwtXQlZlcBYOBRTnowDwYDVR0TAQH/\nBAUwAwEB/zAOBgNVHQ8BAf8EBAMCAYYwDQYJKoZIhvcNAQELBQADggEBACD5IcGP\nXKvS9qg0CgEQPFqYavt5c7P+0xxFgiZe+xoG8fUw58yNeK2APtgGPRpxEOGfAlNx\nz9HDt4gcyHEE00B3qAVDm49pqNxioFWzNqU2LGfM/HL1QmN6urR7hCOkVCJddvOc\nFhFX4nZDuRfaBboDvS5HlK3Pzxddp9hvrJi2bemr8HLqYc3HzmVckgPGSLML6t+h\n4LRCXSlQsDgQ1LZ4KHsl4cq7K51N6FOXQBLB5q4lMKhs0VUhCT8Pdsj12+84laCV\nc22q6p2mdT9SaernCSRnWazXWisgpjv3H7Ex4S1DCYjJIwn3PUToGFv1r8YRN2/S\nO19yVSxxCIf64Sg=\n-----END CERTIFICATE-----\n", rejectUnauthorized: true }
});
Deno.serve(createSupabaseHandler({
  env,
  db,
  waitUntil: (p) => typeof EdgeRuntime === "undefined" ? void p : EdgeRuntime.waitUntil(p)
}));
