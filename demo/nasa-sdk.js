var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// sdks/typescript/api/index.ts
var api_exports = {};
__export(api_exports, {
  ApodResponse: () => ApodResponse,
  BadRequestError: () => BadRequestError,
  ForbiddenError: () => ForbiddenError
});

// sdks/typescript/core/json.ts
var toJson = (value, replacer, space) => {
  return JSON.stringify(value, replacer, space);
};
function fromJson(text, reviver) {
  return JSON.parse(text, reviver);
}

// sdks/typescript/errors/NasaApiError.ts
var NasaApiError = class _NasaApiError extends Error {
  constructor({
    message,
    statusCode,
    body,
    rawResponse
  }) {
    super(buildMessage({ message, statusCode, body }));
    Object.setPrototypeOf(this, _NasaApiError.prototype);
    this.statusCode = statusCode;
    this.body = body;
    this.rawResponse = rawResponse;
  }
};
function buildMessage({
  message,
  statusCode,
  body
}) {
  const lines = [];
  if (message != null) {
    lines.push(message);
  }
  if (statusCode != null) {
    lines.push(`Status code: ${statusCode.toString()}`);
  }
  if (body != null) {
    lines.push(`Body: ${toJson(body, void 0, 2)}`);
  }
  return lines.join("\n");
}

// sdks/typescript/errors/NasaApiTimeoutError.ts
var NasaApiTimeoutError = class _NasaApiTimeoutError extends Error {
  constructor(message) {
    super(message);
    Object.setPrototypeOf(this, _NasaApiTimeoutError.prototype);
  }
};

// sdks/typescript/api/errors/BadRequestError.ts
var BadRequestError = class _BadRequestError extends NasaApiError {
  constructor(body, rawResponse) {
    super({
      message: "BadRequestError",
      statusCode: 400,
      body,
      rawResponse
    });
    Object.setPrototypeOf(this, _BadRequestError.prototype);
  }
};

// sdks/typescript/api/errors/ForbiddenError.ts
var ForbiddenError = class _ForbiddenError extends NasaApiError {
  constructor(body, rawResponse) {
    super({
      message: "ForbiddenError",
      statusCode: 403,
      body,
      rawResponse
    });
    Object.setPrototypeOf(this, _ForbiddenError.prototype);
  }
};

// sdks/typescript/api/types/ApodResponse.ts
var ApodResponse;
((ApodResponse2) => {
  ApodResponse2.MediaType = {
    Image: "image",
    Video: "video"
  };
})(ApodResponse || (ApodResponse = {}));

// sdks/typescript/core/headers.ts
function mergeHeaders(...headersArray) {
  const result = {};
  for (const [key, value] of headersArray.filter((headers) => headers != null).flatMap((headers) => Object.entries(headers))) {
    const insensitiveKey = key.toLowerCase();
    if (value != null) {
      result[insensitiveKey] = value;
    } else if (insensitiveKey in result) {
      delete result[insensitiveKey];
    }
  }
  return result;
}

// sdks/typescript/core/fetcher/EndpointSupplier.ts
var EndpointSupplier = {
  get: async (supplier, arg) => {
    if (typeof supplier === "function") {
      return supplier(arg);
    } else {
      return supplier;
    }
  }
};

// sdks/typescript/core/logging/logger.ts
var LogLevel = {
  Debug: "debug",
  Info: "info",
  Warn: "warn",
  Error: "error"
};
var logLevelMap = {
  [LogLevel.Debug]: 1,
  [LogLevel.Info]: 2,
  [LogLevel.Warn]: 3,
  [LogLevel.Error]: 4
};
var ConsoleLogger = class {
  debug(message, ...args) {
    console.debug(message, ...args);
  }
  info(message, ...args) {
    console.info(message, ...args);
  }
  warn(message, ...args) {
    console.warn(message, ...args);
  }
  error(message, ...args) {
    console.error(message, ...args);
  }
};
var Logger = class {
  /**
   * Creates a new logger instance.
   * @param config - Logger configuration
   */
  constructor(config) {
    this.level = logLevelMap[config.level];
    this.logger = config.logger;
    this.silent = config.silent;
  }
  /**
   * Checks if a log level should be output based on configuration.
   * @param level - The log level to check
   * @returns True if the level should be logged
   */
  shouldLog(level) {
    return !this.silent && this.level <= logLevelMap[level];
  }
  /**
   * Checks if debug logging is enabled.
   * @returns True if debug logs should be output
   */
  isDebug() {
    return this.shouldLog(LogLevel.Debug);
  }
  /**
   * Logs a debug message if debug logging is enabled.
   * @param message - The message to log
   * @param args - Additional arguments to log
   */
  debug(message, ...args) {
    if (this.isDebug()) {
      this.logger.debug(message, ...args);
    }
  }
  /**
   * Checks if info logging is enabled.
   * @returns True if info logs should be output
   */
  isInfo() {
    return this.shouldLog(LogLevel.Info);
  }
  /**
   * Logs an info message if info logging is enabled.
   * @param message - The message to log
   * @param args - Additional arguments to log
   */
  info(message, ...args) {
    if (this.isInfo()) {
      this.logger.info(message, ...args);
    }
  }
  /**
   * Checks if warning logging is enabled.
   * @returns True if warning logs should be output
   */
  isWarn() {
    return this.shouldLog(LogLevel.Warn);
  }
  /**
   * Logs a warning message if warning logging is enabled.
   * @param message - The message to log
   * @param args - Additional arguments to log
   */
  warn(message, ...args) {
    if (this.isWarn()) {
      this.logger.warn(message, ...args);
    }
  }
  /**
   * Checks if error logging is enabled.
   * @returns True if error logs should be output
   */
  isError() {
    return this.shouldLog(LogLevel.Error);
  }
  /**
   * Logs an error message if error logging is enabled.
   * @param message - The message to log
   * @param args - Additional arguments to log
   */
  error(message, ...args) {
    if (this.isError()) {
      this.logger.error(message, ...args);
    }
  }
};
function createLogger(config) {
  if (config == null) {
    return defaultLogger;
  }
  if (config instanceof Logger) {
    return config;
  }
  config = config ?? {};
  config.level ??= LogLevel.Info;
  config.logger ??= new ConsoleLogger();
  config.silent ??= true;
  return new Logger(config);
}
var defaultLogger = new Logger({
  level: LogLevel.Info,
  logger: new ConsoleLogger(),
  silent: true
});

// sdks/typescript/core/url/qs.ts
var defaultQsOptions = {
  arrayFormat: "indices",
  encode: true
};
function encodeValue(value, shouldEncode) {
  if (value === void 0) {
    return "";
  }
  if (value === null) {
    return "";
  }
  const stringValue = String(value);
  return shouldEncode ? encodeURIComponent(stringValue) : stringValue;
}
function stringifyObject(obj, prefix = "", options) {
  const parts = [];
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}[${key}]` : key;
    if (value === void 0) {
      continue;
    }
    if (Array.isArray(value)) {
      if (value.length === 0) {
        continue;
      }
      for (let i = 0; i < value.length; i++) {
        const item = value[i];
        if (item === void 0) {
          continue;
        }
        if (typeof item === "object" && !Array.isArray(item) && item !== null) {
          const arrayKey = options.arrayFormat === "indices" ? `${fullKey}[${i}]` : fullKey;
          parts.push(...stringifyObject(item, arrayKey, options));
        } else {
          const arrayKey = options.arrayFormat === "indices" ? `${fullKey}[${i}]` : fullKey;
          const encodedKey = options.encode ? encodeURIComponent(arrayKey) : arrayKey;
          parts.push(`${encodedKey}=${encodeValue(item, options.encode)}`);
        }
      }
    } else if (typeof value === "object" && value !== null) {
      if (Object.keys(value).length === 0) {
        continue;
      }
      parts.push(...stringifyObject(value, fullKey, options));
    } else {
      const encodedKey = options.encode ? encodeURIComponent(fullKey) : fullKey;
      parts.push(`${encodedKey}=${encodeValue(value, options.encode)}`);
    }
  }
  return parts;
}
function toQueryString(obj, options) {
  if (obj == null || typeof obj !== "object") {
    return "";
  }
  const parts = stringifyObject(obj, "", {
    ...defaultQsOptions,
    ...options
  });
  return parts.join("&");
}

// sdks/typescript/core/fetcher/createRequestUrl.ts
function createRequestUrl(baseUrl, queryParameters) {
  const queryString = toQueryString(queryParameters, { arrayFormat: "repeat" });
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
}

// sdks/typescript/core/fetcher/BinaryResponse.ts
function getBinaryResponse(response) {
  const binaryResponse = {
    get bodyUsed() {
      return response.bodyUsed;
    },
    stream: () => response.body,
    arrayBuffer: response.arrayBuffer.bind(response),
    blob: response.blob.bind(response)
  };
  if ("bytes" in response && typeof response.bytes === "function") {
    binaryResponse.bytes = response.bytes.bind(response);
  }
  return binaryResponse;
}

// sdks/typescript/core/fetcher/ResponseWithBody.ts
function isResponseWithBody(response) {
  return response.body != null;
}

// sdks/typescript/core/fetcher/getResponseBody.ts
async function getResponseBody(response, responseType) {
  if (!isResponseWithBody(response)) {
    return void 0;
  }
  switch (responseType) {
    case "binary-response":
      return getBinaryResponse(response);
    case "blob":
      return await response.blob();
    case "arrayBuffer":
      return await response.arrayBuffer();
    case "sse":
      return response.body;
    case "streaming":
      return response.body;
    case "text":
      return await response.text();
  }
  const text = await response.text();
  if (text.length > 0) {
    try {
      const responseBody = fromJson(text);
      return responseBody;
    } catch (_err) {
      return {
        ok: false,
        error: {
          reason: "non-json",
          statusCode: response.status,
          rawBody: text
        }
      };
    }
  }
  return void 0;
}

// sdks/typescript/core/fetcher/getErrorResponseBody.ts
async function getErrorResponseBody(response) {
  let contentType = response.headers.get("Content-Type")?.toLowerCase();
  if (contentType == null || contentType.length === 0) {
    return getResponseBody(response);
  }
  if (contentType.indexOf(";") !== -1) {
    contentType = contentType.split(";")[0]?.trim() ?? "";
  }
  switch (contentType) {
    case "application/hal+json":
    case "application/json":
    case "application/ld+json":
    case "application/problem+json":
    case "application/vnd.api+json":
    case "text/json": {
      const text = await response.text();
      return text.length > 0 ? fromJson(text) : void 0;
    }
    default:
      if (contentType.startsWith("application/vnd.") && contentType.endsWith("+json")) {
        const text = await response.text();
        return text.length > 0 ? fromJson(text) : void 0;
      }
      return await response.text();
  }
}

// sdks/typescript/core/fetcher/getFetchFn.ts
async function getFetchFn() {
  return fetch;
}

// sdks/typescript/core/fetcher/getRequestBody.ts
async function getRequestBody({ body, type }) {
  if (type === "form") {
    return toQueryString(body, { arrayFormat: "repeat", encode: true });
  }
  if (type.includes("json")) {
    return toJson(body);
  } else {
    return body;
  }
}

// sdks/typescript/core/fetcher/Headers.ts
var Headers;
if (typeof globalThis.Headers !== "undefined") {
  Headers = globalThis.Headers;
} else {
  Headers = class Headers2 {
    constructor(init) {
      this.headers = /* @__PURE__ */ new Map();
      if (init) {
        if (init instanceof Headers2) {
          init.forEach((value, key) => this.append(key, value));
        } else if (Array.isArray(init)) {
          for (const [key, value] of init) {
            if (typeof key === "string" && typeof value === "string") {
              this.append(key, value);
            } else {
              throw new TypeError("Each header entry must be a [string, string] tuple");
            }
          }
        } else {
          for (const [key, value] of Object.entries(init)) {
            if (typeof value === "string") {
              this.append(key, value);
            } else {
              throw new TypeError("Header values must be strings");
            }
          }
        }
      }
    }
    append(name, value) {
      const key = name.toLowerCase();
      const existing = this.headers.get(key) || [];
      this.headers.set(key, [...existing, value]);
    }
    delete(name) {
      const key = name.toLowerCase();
      this.headers.delete(key);
    }
    get(name) {
      const key = name.toLowerCase();
      const values = this.headers.get(key);
      return values ? values.join(", ") : null;
    }
    has(name) {
      const key = name.toLowerCase();
      return this.headers.has(key);
    }
    set(name, value) {
      const key = name.toLowerCase();
      this.headers.set(key, [value]);
    }
    forEach(callbackfn, thisArg) {
      const boundCallback = thisArg ? callbackfn.bind(thisArg) : callbackfn;
      this.headers.forEach((values, key) => boundCallback(values.join(", "), key, this));
    }
    getSetCookie() {
      return this.headers.get("set-cookie") || [];
    }
    *entries() {
      for (const [key, values] of this.headers.entries()) {
        yield [key, values.join(", ")];
      }
    }
    *keys() {
      yield* this.headers.keys();
    }
    *values() {
      for (const values of this.headers.values()) {
        yield values.join(", ");
      }
    }
    [Symbol.iterator]() {
      return this.entries();
    }
  };
}

// sdks/typescript/core/fetcher/signals.ts
var TIMEOUT = "timeout";
function getTimeoutSignal(timeoutMs) {
  const controller = new AbortController();
  const abortId = setTimeout(() => controller.abort(TIMEOUT), timeoutMs);
  return { signal: controller.signal, abortId };
}
function anySignal(...args) {
  const signals = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
  const controller = new AbortController();
  for (const signal of signals) {
    if (signal.aborted) {
      controller.abort(signal?.reason);
      break;
    }
    signal.addEventListener("abort", () => controller.abort(signal?.reason), {
      signal: controller.signal
    });
  }
  return controller.signal;
}

// sdks/typescript/core/fetcher/makeRequest.ts
var makeRequest = async (fetchFn, url, method, headers, requestBody, timeoutMs, abortSignal, withCredentials, duplex) => {
  const signals = [];
  let timeoutAbortId;
  if (timeoutMs != null) {
    const { signal, abortId } = getTimeoutSignal(timeoutMs);
    timeoutAbortId = abortId;
    signals.push(signal);
  }
  if (abortSignal != null) {
    signals.push(abortSignal);
  }
  const newSignals = anySignal(signals);
  const response = await fetchFn(url, {
    method,
    headers,
    body: requestBody,
    signal: newSignals,
    credentials: withCredentials ? "include" : void 0,
    // @ts-ignore
    duplex
  });
  if (timeoutAbortId != null) {
    clearTimeout(timeoutAbortId);
  }
  return response;
};

// sdks/typescript/core/fetcher/RawResponse.ts
var abortRawResponse = {
  headers: new Headers(),
  redirected: false,
  status: 499,
  statusText: "Client Closed Request",
  type: "error",
  url: ""
};
var unknownRawResponse = {
  headers: new Headers(),
  redirected: false,
  status: 0,
  statusText: "Unknown Error",
  type: "error",
  url: ""
};
function toRawResponse(response) {
  return {
    headers: response.headers,
    redirected: response.redirected,
    status: response.status,
    statusText: response.statusText,
    type: response.type,
    url: response.url
  };
}

// sdks/typescript/core/fetcher/requestWithRetries.ts
var INITIAL_RETRY_DELAY = 1e3;
var MAX_RETRY_DELAY = 6e4;
var DEFAULT_MAX_RETRIES = 2;
var JITTER_FACTOR = 0.2;
function addPositiveJitter(delay) {
  const jitterMultiplier = 1 + Math.random() * JITTER_FACTOR;
  return delay * jitterMultiplier;
}
function addSymmetricJitter(delay) {
  const jitterMultiplier = 1 + (Math.random() - 0.5) * JITTER_FACTOR;
  return delay * jitterMultiplier;
}
function getRetryDelayFromHeaders(response, retryAttempt) {
  const retryAfter = response.headers.get("Retry-After");
  if (retryAfter) {
    const retryAfterSeconds = parseInt(retryAfter, 10);
    if (!Number.isNaN(retryAfterSeconds) && retryAfterSeconds > 0) {
      return Math.min(retryAfterSeconds * 1e3, MAX_RETRY_DELAY);
    }
    const retryAfterDate = new Date(retryAfter);
    if (!Number.isNaN(retryAfterDate.getTime())) {
      const delay = retryAfterDate.getTime() - Date.now();
      if (delay > 0) {
        return Math.min(Math.max(delay, 0), MAX_RETRY_DELAY);
      }
    }
  }
  const rateLimitReset = response.headers.get("X-RateLimit-Reset");
  if (rateLimitReset) {
    const resetTime = parseInt(rateLimitReset, 10);
    if (!Number.isNaN(resetTime)) {
      const delay = resetTime * 1e3 - Date.now();
      if (delay > 0) {
        return addPositiveJitter(Math.min(delay, MAX_RETRY_DELAY));
      }
    }
  }
  return addSymmetricJitter(Math.min(INITIAL_RETRY_DELAY * 2 ** retryAttempt, MAX_RETRY_DELAY));
}
async function requestWithRetries(requestFn, maxRetries = DEFAULT_MAX_RETRIES) {
  let response = await requestFn();
  for (let i = 0; i < maxRetries; ++i) {
    if ([408, 429].includes(response.status) || response.status >= 500) {
      const delay = getRetryDelayFromHeaders(response, i);
      await new Promise((resolve) => setTimeout(resolve, delay));
      response = await requestFn();
    } else {
      break;
    }
  }
  return response;
}

// sdks/typescript/core/fetcher/Fetcher.ts
var SENSITIVE_HEADERS = /* @__PURE__ */ new Set([
  "authorization",
  "www-authenticate",
  "x-api-key",
  "api-key",
  "apikey",
  "x-api-token",
  "x-auth-token",
  "auth-token",
  "cookie",
  "set-cookie",
  "proxy-authorization",
  "proxy-authenticate",
  "x-csrf-token",
  "x-xsrf-token",
  "x-session-token",
  "x-access-token"
]);
function redactHeaders(headers) {
  const filtered = {};
  for (const [key, value] of headers instanceof Headers ? headers.entries() : Object.entries(headers)) {
    if (SENSITIVE_HEADERS.has(key.toLowerCase())) {
      filtered[key] = "[REDACTED]";
    } else {
      filtered[key] = value;
    }
  }
  return filtered;
}
var SENSITIVE_QUERY_PARAMS = /* @__PURE__ */ new Set([
  "api_key",
  "api-key",
  "apikey",
  "token",
  "access_token",
  "access-token",
  "auth_token",
  "auth-token",
  "password",
  "passwd",
  "secret",
  "api_secret",
  "api-secret",
  "apisecret",
  "key",
  "session",
  "session_id",
  "session-id"
]);
function redactQueryParameters(queryParameters) {
  if (queryParameters == null) {
    return queryParameters;
  }
  const redacted = {};
  for (const [key, value] of Object.entries(queryParameters)) {
    if (SENSITIVE_QUERY_PARAMS.has(key.toLowerCase())) {
      redacted[key] = "[REDACTED]";
    } else {
      redacted[key] = value;
    }
  }
  return redacted;
}
function redactUrl(url) {
  const protocolIndex = url.indexOf("://");
  if (protocolIndex === -1) return url;
  const afterProtocol = protocolIndex + 3;
  const pathStart = url.indexOf("/", afterProtocol);
  let queryStart = url.indexOf("?", afterProtocol);
  let fragmentStart = url.indexOf("#", afterProtocol);
  const firstDelimiter = Math.min(
    pathStart === -1 ? url.length : pathStart,
    queryStart === -1 ? url.length : queryStart,
    fragmentStart === -1 ? url.length : fragmentStart
  );
  let atIndex = -1;
  for (let i = afterProtocol; i < firstDelimiter; i++) {
    if (url[i] === "@") {
      atIndex = i;
    }
  }
  if (atIndex !== -1) {
    url = `${url.slice(0, afterProtocol)}[REDACTED]@${url.slice(atIndex + 1)}`;
  }
  queryStart = url.indexOf("?");
  if (queryStart === -1) return url;
  fragmentStart = url.indexOf("#", queryStart);
  const queryEnd = fragmentStart !== -1 ? fragmentStart : url.length;
  const queryString = url.slice(queryStart + 1, queryEnd);
  if (queryString.length === 0) return url;
  const lower = queryString.toLowerCase();
  const hasSensitive = lower.includes("token") || lower.includes("key") || lower.includes("password") || lower.includes("passwd") || lower.includes("secret") || lower.includes("session") || lower.includes("auth");
  if (!hasSensitive) {
    return url;
  }
  const redactedParams = [];
  const params = queryString.split("&");
  for (const param of params) {
    const equalIndex = param.indexOf("=");
    if (equalIndex === -1) {
      redactedParams.push(param);
      continue;
    }
    const key = param.slice(0, equalIndex);
    let shouldRedact = SENSITIVE_QUERY_PARAMS.has(key.toLowerCase());
    if (!shouldRedact && key.includes("%")) {
      try {
        const decodedKey = decodeURIComponent(key);
        shouldRedact = SENSITIVE_QUERY_PARAMS.has(decodedKey.toLowerCase());
      } catch {
      }
    }
    redactedParams.push(shouldRedact ? `${key}=[REDACTED]` : param);
  }
  return url.slice(0, queryStart + 1) + redactedParams.join("&") + url.slice(queryEnd);
}
async function getHeaders(args) {
  const newHeaders = new Headers();
  newHeaders.set(
    "Accept",
    args.responseType === "json" ? "application/json" : args.responseType === "text" ? "text/plain" : "*/*"
  );
  if (args.body !== void 0 && args.contentType != null) {
    newHeaders.set("Content-Type", args.contentType);
  }
  if (args.headers == null) {
    return newHeaders;
  }
  for (const [key, value] of Object.entries(args.headers)) {
    const result = await EndpointSupplier.get(value, { endpointMetadata: args.endpointMetadata ?? {} });
    if (typeof result === "string") {
      newHeaders.set(key, result);
      continue;
    }
    if (result == null) {
      continue;
    }
    newHeaders.set(key, `${result}`);
  }
  return newHeaders;
}
async function fetcherImpl(args) {
  const url = createRequestUrl(args.url, args.queryParameters);
  const requestBody = await getRequestBody({
    body: args.body,
    type: args.requestType ?? "other"
  });
  const fetchFn = args.fetchFn ?? await getFetchFn();
  const headers = await getHeaders(args);
  const logger = createLogger(args.logging);
  if (logger.isDebug()) {
    const metadata = {
      method: args.method,
      url: redactUrl(url),
      headers: redactHeaders(headers),
      queryParameters: redactQueryParameters(args.queryParameters),
      hasBody: requestBody != null
    };
    logger.debug("Making HTTP request", metadata);
  }
  try {
    const response = await requestWithRetries(
      async () => makeRequest(
        fetchFn,
        url,
        args.method,
        headers,
        requestBody,
        args.timeoutMs,
        args.abortSignal,
        args.withCredentials,
        args.duplex
      ),
      args.maxRetries
    );
    if (response.status >= 200 && response.status < 400) {
      if (logger.isDebug()) {
        const metadata = {
          method: args.method,
          url: redactUrl(url),
          statusCode: response.status,
          responseHeaders: redactHeaders(response.headers)
        };
        logger.debug("HTTP request succeeded", metadata);
      }
      return {
        ok: true,
        body: await getResponseBody(response, args.responseType),
        headers: response.headers,
        rawResponse: toRawResponse(response)
      };
    } else {
      if (logger.isError()) {
        const metadata = {
          method: args.method,
          url: redactUrl(url),
          statusCode: response.status,
          responseHeaders: redactHeaders(Object.fromEntries(response.headers.entries()))
        };
        logger.error("HTTP request failed with error status", metadata);
      }
      return {
        ok: false,
        error: {
          reason: "status-code",
          statusCode: response.status,
          body: await getErrorResponseBody(response)
        },
        rawResponse: toRawResponse(response)
      };
    }
  } catch (error) {
    if (args.abortSignal?.aborted) {
      if (logger.isError()) {
        const metadata = {
          method: args.method,
          url: redactUrl(url)
        };
        logger.error("HTTP request was aborted", metadata);
      }
      return {
        ok: false,
        error: {
          reason: "unknown",
          errorMessage: "The user aborted a request"
        },
        rawResponse: abortRawResponse
      };
    } else if (error instanceof Error && error.name === "AbortError") {
      if (logger.isError()) {
        const metadata = {
          method: args.method,
          url: redactUrl(url),
          timeoutMs: args.timeoutMs
        };
        logger.error("HTTP request timed out", metadata);
      }
      return {
        ok: false,
        error: {
          reason: "timeout"
        },
        rawResponse: abortRawResponse
      };
    } else if (error instanceof Error) {
      if (logger.isError()) {
        const metadata = {
          method: args.method,
          url: redactUrl(url),
          errorMessage: error.message
        };
        logger.error("HTTP request failed with error", metadata);
      }
      return {
        ok: false,
        error: {
          reason: "unknown",
          errorMessage: error.message
        },
        rawResponse: unknownRawResponse
      };
    }
    if (logger.isError()) {
      const metadata = {
        method: args.method,
        url: redactUrl(url),
        error: toJson(error)
      };
      logger.error("HTTP request failed with unknown error", metadata);
    }
    return {
      ok: false,
      error: {
        reason: "unknown",
        errorMessage: toJson(error)
      },
      rawResponse: unknownRawResponse
    };
  }
}
var fetcher = fetcherImpl;

// sdks/typescript/core/fetcher/HttpResponsePromise.ts
var HttpResponsePromise = class _HttpResponsePromise extends Promise {
  constructor(promise) {
    super((resolve) => {
      resolve(void 0);
    });
    this.innerPromise = promise;
  }
  /**
   * Creates an `HttpResponsePromise` from a function that returns a promise.
   *
   * @param fn - A function that returns a promise resolving to a `WithRawResponse` object.
   * @param args - Arguments to pass to the function.
   * @returns An `HttpResponsePromise` instance.
   */
  static fromFunction(fn, ...args) {
    return new _HttpResponsePromise(fn(...args));
  }
  /**
   * Creates a function that returns an `HttpResponsePromise` from a function that returns a promise.
   *
   * @param fn - A function that returns a promise resolving to a `WithRawResponse` object.
   * @returns A function that returns an `HttpResponsePromise` instance.
   */
  static interceptFunction(fn) {
    return (...args) => {
      return _HttpResponsePromise.fromPromise(fn(...args));
    };
  }
  /**
   * Creates an `HttpResponsePromise` from an existing promise.
   *
   * @param promise - A promise resolving to a `WithRawResponse` object.
   * @returns An `HttpResponsePromise` instance.
   */
  static fromPromise(promise) {
    return new _HttpResponsePromise(promise);
  }
  /**
   * Creates an `HttpResponsePromise` from an executor function.
   *
   * @param executor - A function that takes resolve and reject callbacks to create a promise.
   * @returns An `HttpResponsePromise` instance.
   */
  static fromExecutor(executor) {
    const promise = new Promise(executor);
    return new _HttpResponsePromise(promise);
  }
  /**
   * Creates an `HttpResponsePromise` from a resolved result.
   *
   * @param result - A `WithRawResponse` object to resolve immediately.
   * @returns An `HttpResponsePromise` instance.
   */
  static fromResult(result) {
    const promise = Promise.resolve(result);
    return new _HttpResponsePromise(promise);
  }
  unwrap() {
    if (!this.unwrappedPromise) {
      this.unwrappedPromise = this.innerPromise.then(({ data }) => data);
    }
    return this.unwrappedPromise;
  }
  /** @inheritdoc */
  then(onfulfilled, onrejected) {
    return this.unwrap().then(onfulfilled, onrejected);
  }
  /** @inheritdoc */
  catch(onrejected) {
    return this.unwrap().catch(onrejected);
  }
  /** @inheritdoc */
  finally(onfinally) {
    return this.unwrap().finally(onfinally);
  }
  /**
   * Retrieves the data and raw response.
   *
   * @returns A promise resolving to a `WithRawResponse` object.
   */
  async withRawResponse() {
    return await this.innerPromise;
  }
};

// sdks/typescript/core/fetcher/Supplier.ts
var Supplier = {
  get: async (supplier) => {
    if (typeof supplier === "function") {
      return supplier();
    } else {
      return supplier;
    }
  }
};

// sdks/typescript/core/logging/index.ts
var logging_exports = {};
__export(logging_exports, {
  ConsoleLogger: () => ConsoleLogger,
  LogLevel: () => LogLevel,
  Logger: () => Logger,
  createLogger: () => createLogger
});

// sdks/typescript/core/runtime/runtime.ts
var RUNTIME = evaluateRuntime();
function evaluateRuntime() {
  const isBrowser = typeof window !== "undefined" && typeof window.document !== "undefined";
  if (isBrowser) {
    return {
      type: "browser",
      version: window.navigator.userAgent
    };
  }
  const isCloudflare = typeof globalThis !== "undefined" && globalThis?.navigator?.userAgent === "Cloudflare-Workers";
  if (isCloudflare) {
    return {
      type: "workerd"
    };
  }
  const isEdgeRuntime = typeof EdgeRuntime === "string";
  if (isEdgeRuntime) {
    return {
      type: "edge-runtime"
    };
  }
  const isWebWorker = typeof self === "object" && typeof self?.importScripts === "function" && (self.constructor?.name === "DedicatedWorkerGlobalScope" || self.constructor?.name === "ServiceWorkerGlobalScope" || self.constructor?.name === "SharedWorkerGlobalScope");
  if (isWebWorker) {
    return {
      type: "web-worker"
    };
  }
  const isDeno = typeof Deno !== "undefined" && typeof Deno.version !== "undefined" && typeof Deno.version.deno !== "undefined";
  if (isDeno) {
    return {
      type: "deno",
      version: Deno.version.deno
    };
  }
  const isBun = typeof Bun !== "undefined" && typeof Bun.version !== "undefined";
  if (isBun) {
    return {
      type: "bun",
      version: Bun.version
    };
  }
  const isNode = typeof process !== "undefined" && "version" in process && !!process.version && "versions" in process && !!process.versions?.node;
  if (isNode) {
    return {
      type: "node",
      version: process.versions.node,
      parsedVersion: Number(process.versions.node.split(".")[0])
    };
  }
  const isReactNative = typeof navigator !== "undefined" && navigator?.product === "ReactNative";
  if (isReactNative) {
    return {
      type: "react-native"
    };
  }
  return {
    type: "unknown"
  };
}

// sdks/typescript/core/url/index.ts
var url_exports = {};
__export(url_exports, {
  encodePathParam: () => encodePathParam,
  join: () => join,
  toQueryString: () => toQueryString
});

// sdks/typescript/core/url/encodePathParam.ts
function encodePathParam(param) {
  if (param === null) {
    return "null";
  }
  const typeofParam = typeof param;
  switch (typeofParam) {
    case "undefined":
      return "undefined";
    case "string":
    case "number":
    case "boolean":
      break;
    default:
      param = String(param);
      break;
  }
  return encodeURIComponent(param);
}

// sdks/typescript/core/url/join.ts
function join(base, ...segments) {
  if (!base) {
    return "";
  }
  if (segments.length === 0) {
    return base;
  }
  if (base.includes("://")) {
    let url;
    try {
      url = new URL(base);
    } catch {
      return joinPath(base, ...segments);
    }
    const lastSegment = segments[segments.length - 1];
    const shouldPreserveTrailingSlash = lastSegment?.endsWith("/");
    for (const segment of segments) {
      const cleanSegment = trimSlashes(segment);
      if (cleanSegment) {
        url.pathname = joinPathSegments(url.pathname, cleanSegment);
      }
    }
    if (shouldPreserveTrailingSlash && !url.pathname.endsWith("/")) {
      url.pathname += "/";
    }
    return url.toString();
  }
  return joinPath(base, ...segments);
}
function joinPath(base, ...segments) {
  if (segments.length === 0) {
    return base;
  }
  let result = base;
  const lastSegment = segments[segments.length - 1];
  const shouldPreserveTrailingSlash = lastSegment?.endsWith("/");
  for (const segment of segments) {
    const cleanSegment = trimSlashes(segment);
    if (cleanSegment) {
      result = joinPathSegments(result, cleanSegment);
    }
  }
  if (shouldPreserveTrailingSlash && !result.endsWith("/")) {
    result += "/";
  }
  return result;
}
function joinPathSegments(left, right) {
  if (left.endsWith("/")) {
    return left + right;
  }
  return `${left}/${right}`;
}
function trimSlashes(str) {
  if (!str) return str;
  let start = 0;
  let end = str.length;
  if (str.startsWith("/")) start = 1;
  if (str.endsWith("/")) end = str.length - 1;
  return start === 0 && end === str.length ? str : str.slice(start, end);
}

// sdks/typescript/BaseClient.ts
function normalizeClientOptions(options) {
  const headers = mergeHeaders(
    {
      "X-Fern-Language": "JavaScript",
      "X-Fern-Runtime": RUNTIME.type,
      "X-Fern-Runtime-Version": RUNTIME.version
    },
    options?.headers
  );
  return {
    ...options,
    logging: logging_exports.createLogger(options?.logging),
    headers
  };
}

// sdks/typescript/environments.ts
var NasaApiEnvironment = {
  Default: "https://api.nasa.gov"
};

// sdks/typescript/Client.ts
var NasaApiClient = class {
  constructor(options = {}) {
    this._options = normalizeClientOptions(options);
  }
  /**
   * Retrieve the Astronomy Picture of the Day for a specific date or today
   *
   * @param {NasaApi.GetApodRequest} request
   * @param {NasaApiClient.RequestOptions} requestOptions - Request-specific configuration.
   *
   * @throws {@link NasaApi.BadRequestError}
   * @throws {@link NasaApi.ForbiddenError}
   *
   * @example
   *     await client.getApod({
   *         api_key: "api_key"
   *     })
   */
  getApod(request, requestOptions) {
    return HttpResponsePromise.fromPromise(this.__getApod(request, requestOptions));
  }
  async __getApod(request, requestOptions) {
    const { api_key: apiKey, date, hd } = request;
    const _queryParams = {};
    _queryParams.api_key = apiKey;
    if (date != null) {
      _queryParams.date = date;
    }
    if (hd != null) {
      _queryParams.hd = hd.toString();
    }
    const _headers = mergeHeaders(this._options?.headers, requestOptions?.headers);
    const _response = await fetcher({
      url: url_exports.join(
        await Supplier.get(this._options.baseUrl) ?? await Supplier.get(this._options.environment) ?? NasaApiEnvironment.Default,
        "planetary/apod"
      ),
      method: "GET",
      headers: _headers,
      queryParameters: { ..._queryParams, ...requestOptions?.queryParams },
      timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1e3,
      maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
      abortSignal: requestOptions?.abortSignal,
      fetchFn: this._options?.fetch,
      logging: this._options.logging
    });
    if (_response.ok) {
      return { data: _response.body, rawResponse: _response.rawResponse };
    }
    if (_response.error.reason === "status-code") {
      switch (_response.error.statusCode) {
        case 400:
          throw new BadRequestError(_response.error.body, _response.rawResponse);
        case 403:
          throw new ForbiddenError(_response.error.body, _response.rawResponse);
        default:
          throw new NasaApiError({
            statusCode: _response.error.statusCode,
            body: _response.error.body,
            rawResponse: _response.rawResponse
          });
      }
    }
    switch (_response.error.reason) {
      case "non-json":
        throw new NasaApiError({
          statusCode: _response.error.statusCode,
          body: _response.error.rawBody,
          rawResponse: _response.rawResponse
        });
      case "timeout":
        throw new NasaApiTimeoutError("Timeout exceeded when calling GET /planetary/apod.");
      case "unknown":
        throw new NasaApiError({
          message: _response.error.errorMessage,
          rawResponse: _response.rawResponse
        });
    }
  }
};

// sdks/typescript/core/logging/exports.ts
var logging;
((logging2) => {
  logging2.LogLevel = LogLevel;
  logging2.ConsoleLogger = ConsoleLogger;
})(logging || (logging = {}));
export {
  api_exports as NasaApi,
  NasaApiClient,
  NasaApiEnvironment,
  NasaApiError,
  NasaApiTimeoutError,
  logging
};
