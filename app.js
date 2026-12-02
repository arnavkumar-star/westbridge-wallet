var Oo = { exports: {} }, un = {};
var av;
function bh() {
  if (av) return un;
  av = 1;
  var b = /* @__PURE__ */ Symbol.for("react.transitional.element"), D = /* @__PURE__ */ Symbol.for("react.fragment");
  function _(r, p, K) {
    var w = null;
    if (K !== void 0 && (w = "" + K), p.key !== void 0 && (w = "" + p.key), "key" in p) {
      K = {};
      for (var Q in p)
        Q !== "key" && (K[Q] = p[Q]);
    } else K = p;
    return p = K.ref, {
      $$typeof: b,
      type: r,
      key: w,
      ref: p !== void 0 ? p : null,
      props: K
    };
  }
  return un.Fragment = D, un.jsx = _, un.jsxs = _, un;
}
var ev;
function Th() {
  return ev || (ev = 1, Oo.exports = bh()), Oo.exports;
}
var z = Th(), _o = { exports: {} }, V = {};
var uv;
function Eh() {
  if (uv) return V;
  uv = 1;
  var b = /* @__PURE__ */ Symbol.for("react.transitional.element"), D = /* @__PURE__ */ Symbol.for("react.portal"), _ = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), p = /* @__PURE__ */ Symbol.for("react.profiler"), K = /* @__PURE__ */ Symbol.for("react.consumer"), w = /* @__PURE__ */ Symbol.for("react.context"), Q = /* @__PURE__ */ Symbol.for("react.forward_ref"), L = /* @__PURE__ */ Symbol.for("react.suspense"), El = /* @__PURE__ */ Symbol.for("react.memo"), M = /* @__PURE__ */ Symbol.for("react.lazy"), S = /* @__PURE__ */ Symbol.for("react.activity"), R = /* @__PURE__ */ Symbol.for("react.view_transition"), Al = Symbol.iterator;
  function Pl(s) {
    return s === null || typeof s != "object" ? null : (s = Al && s[Al] || s["@@iterator"], typeof s == "function" ? s : null);
  }
  var Yl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, il = Object.assign, lt = {};
  function kl(s, O, x) {
    this.props = s, this.context = O, this.refs = lt, this.updater = x || Yl;
  }
  kl.prototype.isReactComponent = {}, kl.prototype.setState = function(s, O) {
    if (typeof s != "object" && typeof s != "function" && s != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, s, O, "setState");
  }, kl.prototype.forceUpdate = function(s) {
    this.updater.enqueueForceUpdate(this, s, "forceUpdate");
  };
  function Vt() {
  }
  Vt.prototype = kl.prototype;
  function tt(s, O, x) {
    this.props = s, this.context = O, this.refs = lt, this.updater = x || Yl;
  }
  var at = tt.prototype = new Vt();
  at.constructor = tt, il(at, kl.prototype), at.isPureReactComponent = !0;
  var zl = Array.isArray;
  function $() {
  }
  var tl = { H: null, A: null, T: null, S: null }, At = Object.prototype.hasOwnProperty;
  function ct(s, O, x) {
    var q = x.ref;
    return {
      $$typeof: b,
      type: s,
      key: O,
      ref: q !== void 0 ? q : null,
      props: x
    };
  }
  function ft(s, O) {
    return ct(s.type, O, s.props);
  }
  function B(s) {
    return typeof s == "object" && s !== null && s.$$typeof === b;
  }
  function dl(s) {
    var O = { "=": "=0", ":": "=2" };
    return "$" + s.replace(/[=:]/g, function(x) {
      return O[x];
    });
  }
  var vl = /\/+/g;
  function gl(s, O) {
    return typeof s == "object" && s !== null && s.key != null ? dl("" + s.key) : O.toString(36);
  }
  function A(s) {
    switch (s.status) {
      case "fulfilled":
        return s.value;
      case "rejected":
        throw s.reason;
      default:
        switch (typeof s.status == "string" ? s.then($, $) : (s.status = "pending", s.then(
          function(O) {
            s.status === "pending" && (s.status = "fulfilled", s.value = O);
          },
          function(O) {
            s.status === "pending" && (s.status = "rejected", s.reason = O);
          }
        )), s.status) {
          case "fulfilled":
            return s.value;
          case "rejected":
            throw s.reason;
        }
    }
    throw s;
  }
  function Y(s, O, x, q, el) {
    var ul = typeof s;
    (ul === "undefined" || ul === "boolean") && (s = null);
    var cl = !1;
    if (s === null) cl = !0;
    else
      switch (ul) {
        case "bigint":
        case "string":
        case "number":
          cl = !0;
          break;
        case "object":
          switch (s.$$typeof) {
            case b:
            case D:
              cl = !0;
              break;
            case M:
              return cl = s._init, Y(
                cl(s._payload),
                O,
                x,
                q,
                el
              );
          }
      }
    if (cl)
      return el = el(s), cl = q === "" ? "." + gl(s, 0) : q, zl(el) ? (x = "", cl != null && (x = cl.replace(vl, "$&/") + "/"), Y(el, O, x, "", function(ua) {
        return ua;
      })) : el != null && (B(el) && (el = ft(
        el,
        x + (el.key == null || s && s.key === el.key ? "" : ("" + el.key).replace(
          vl,
          "$&/"
        ) + "/") + cl
      )), O.push(el)), 1;
    cl = 0;
    var H = q === "" ? "." : q + ":";
    if (zl(s))
      for (var Z = 0; Z < s.length; Z++)
        q = s[Z], ul = H + gl(q, Z), cl += Y(
          q,
          O,
          x,
          ul,
          el
        );
    else if (Z = Pl(s), typeof Z == "function")
      for (s = Z.call(s), Z = 0; !(q = s.next()).done; )
        q = q.value, ul = H + gl(q, Z++), cl += Y(
          q,
          O,
          x,
          ul,
          el
        );
    else if (ul === "object") {
      if (typeof s.then == "function")
        return Y(
          A(s),
          O,
          x,
          q,
          el
        );
      throw O = String(s), Error(
        "Objects are not valid as a React child (found: " + (O === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : O) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return cl;
  }
  function X(s, O, x) {
    if (s == null) return s;
    var q = [], el = 0;
    return Y(s, q, "", "", function(ul) {
      return O.call(x, ul, el++);
    }), q;
  }
  function bl(s) {
    if (s._status === -1) {
      var O = s._result, x = O();
      x.then(
        function(q) {
          (s._status === 0 || s._status === -1) && (s._status = 1, s._result = q, x.status === void 0 && (x.status = "fulfilled", x.value = q));
        },
        function(q) {
          (s._status === 0 || s._status === -1) && (s._status = 2, s._result = q, x.status === void 0 && (x.status = "rejected", x.reason = q));
        }
      ), s._status === -1 && (s._status = 0, s._result = x);
    }
    if (s._status === 1) return s._result.default;
    throw s._result;
  }
  var sl = typeof reportError == "function" ? reportError : function(s) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var O = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof s == "object" && s !== null && typeof s.message == "string" ? String(s.message) : String(s),
        error: s
      });
      if (!window.dispatchEvent(O)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", s);
      return;
    }
    console.error(s);
  };
  function qt(s) {
    var O = tl.T, x = {};
    x.types = O !== null ? O.types : null, tl.T = x;
    try {
      var q = s(), el = tl.S;
      el !== null && el(x, q), typeof q == "object" && q !== null && typeof q.then == "function" && q.then($, sl);
    } catch (ul) {
      sl(ul);
    } finally {
      O !== null && x.types !== null && (O.types = x.types), tl.T = O;
    }
  }
  function ea(s) {
    var O = tl.T;
    if (O !== null) {
      var x = O.types;
      x === null ? O.types = [s] : x.indexOf(s) === -1 && x.push(s);
    } else qt(ea.bind(null, s));
  }
  var $a = {
    map: X,
    forEach: function(s, O, x) {
      X(
        s,
        function() {
          O.apply(this, arguments);
        },
        x
      );
    },
    count: function(s) {
      var O = 0;
      return X(s, function() {
        O++;
      }), O;
    },
    toArray: function(s) {
      return X(s, function(O) {
        return O;
      }) || [];
    },
    only: function(s) {
      if (!B(s))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return s;
    }
  };
  return V.Activity = S, V.Children = $a, V.Component = kl, V.Fragment = _, V.Profiler = p, V.PureComponent = tt, V.StrictMode = r, V.Suspense = L, V.ViewTransition = R, V.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = tl, V.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(s) {
      return tl.H.useMemoCache(s);
    }
  }, V.addTransitionType = ea, V.cache = function(s) {
    return function() {
      return s.apply(null, arguments);
    };
  }, V.cacheSignal = function() {
    return null;
  }, V.cloneElement = function(s, O, x) {
    if (s == null)
      throw Error(
        "The argument must be a React element, but you passed " + s + "."
      );
    var q = il({}, s.props), el = s.key;
    if (O != null)
      for (ul in O.key !== void 0 && (el = "" + O.key), O)
        !At.call(O, ul) || ul === "key" || ul === "__self" || ul === "__source" || ul === "ref" && O.ref === void 0 || (q[ul] = O[ul]);
    var ul = arguments.length - 2;
    if (ul === 1) q.children = x;
    else if (1 < ul) {
      for (var cl = Array(ul), H = 0; H < ul; H++)
        cl[H] = arguments[H + 2];
      q.children = cl;
    }
    return ct(s.type, el, q);
  }, V.createContext = function(s) {
    return s = {
      $$typeof: w,
      _currentValue: s,
      _currentValue2: s,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, s.Provider = s, s.Consumer = {
      $$typeof: K,
      _context: s
    }, s;
  }, V.createElement = function(s, O, x) {
    var q, el = {}, ul = null;
    if (O != null)
      for (q in O.key !== void 0 && (ul = "" + O.key), O)
        At.call(O, q) && q !== "key" && q !== "__self" && q !== "__source" && (el[q] = O[q]);
    var cl = arguments.length - 2;
    if (cl === 1) el.children = x;
    else if (1 < cl) {
      for (var H = Array(cl), Z = 0; Z < cl; Z++)
        H[Z] = arguments[Z + 2];
      el.children = H;
    }
    if (s && s.defaultProps)
      for (q in cl = s.defaultProps, cl)
        el[q] === void 0 && (el[q] = cl[q]);
    return ct(s, ul, el);
  }, V.createRef = function() {
    return { current: null };
  }, V.forwardRef = function(s) {
    return { $$typeof: Q, render: s };
  }, V.isValidElement = B, V.lazy = function(s) {
    return {
      $$typeof: M,
      _payload: { _status: -1, _result: s },
      _init: bl
    };
  }, V.memo = function(s, O) {
    return {
      $$typeof: El,
      type: s,
      compare: O === void 0 ? null : O
    };
  }, V.startTransition = qt, V.unstable_useCacheRefresh = function() {
    return tl.H.useCacheRefresh();
  }, V.use = function(s) {
    return tl.H.use(s);
  }, V.useActionState = function(s, O, x) {
    return tl.H.useActionState(s, O, x);
  }, V.useCallback = function(s, O) {
    return tl.H.useCallback(s, O);
  }, V.useContext = function(s) {
    return tl.H.useContext(s);
  }, V.useDebugValue = function() {
  }, V.useDeferredValue = function(s, O) {
    return tl.H.useDeferredValue(s, O);
  }, V.useEffect = function(s, O) {
    return tl.H.useEffect(s, O);
  }, V.useEffectEvent = function(s) {
    return tl.H.useEffectEvent(s);
  }, V.useId = function() {
    return tl.H.useId();
  }, V.useImperativeHandle = function(s, O, x) {
    return tl.H.useImperativeHandle(s, O, x);
  }, V.useInsertionEffect = function(s, O) {
    return tl.H.useInsertionEffect(s, O);
  }, V.useLayoutEffect = function(s, O) {
    return tl.H.useLayoutEffect(s, O);
  }, V.useMemo = function(s, O) {
    return tl.H.useMemo(s, O);
  }, V.useOptimistic = function(s, O) {
    return tl.H.useOptimistic(s, O);
  }, V.useReducer = function(s, O, x) {
    return tl.H.useReducer(s, O, x);
  }, V.useRef = function(s) {
    return tl.H.useRef(s);
  }, V.useState = function(s) {
    return tl.H.useState(s);
  }, V.useSyncExternalStore = function(s, O, x) {
    return tl.H.useSyncExternalStore(
      s,
      O,
      x
    );
  }, V.useTransition = function() {
    return tl.H.useTransition();
  }, V.version = "19.3.1", V;
}
var nv;
function po() {
  return nv || (nv = 1, _o.exports = Eh()), _o.exports;
}
var ol = po(), No = { exports: {} }, nn = {}, Ao = { exports: {} }, Do = {};
var iv;
function zh() {
  return iv || (iv = 1, (function(b) {
    function D(A, Y) {
      var X = A.length;
      A.push(Y);
      l: for (; 0 < X; ) {
        var bl = X - 1 >>> 1, sl = A[bl];
        if (0 < p(sl, Y))
          A[bl] = Y, A[X] = sl, X = bl;
        else break l;
      }
    }
    function _(A) {
      return A.length === 0 ? null : A[0];
    }
    function r(A) {
      if (A.length === 0) return null;
      var Y = A[0], X = A.pop();
      if (X !== Y) {
        A[0] = X;
        l: for (var bl = 0, sl = A.length, qt = sl >>> 1; bl < qt; ) {
          var ea = 2 * (bl + 1) - 1, $a = A[ea], s = ea + 1, O = A[s];
          if (0 > p($a, X))
            s < sl && 0 > p(O, $a) ? (A[bl] = O, A[s] = X, bl = s) : (A[bl] = $a, A[ea] = X, bl = ea);
          else if (s < sl && 0 > p(O, X))
            A[bl] = O, A[s] = X, bl = s;
          else break l;
        }
      }
      return Y;
    }
    function p(A, Y) {
      var X = A.sortIndex - Y.sortIndex;
      return X !== 0 ? X : A.id - Y.id;
    }
    if (b.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var K = performance;
      b.unstable_now = function() {
        return K.now();
      };
    } else {
      var w = Date, Q = w.now();
      b.unstable_now = function() {
        return w.now() - Q;
      };
    }
    var L = [], El = [], M = 1, S = null, R = 3, Al = !1, Pl = !1, Yl = !1, il = !1, lt = typeof setTimeout == "function" ? setTimeout : null, kl = typeof clearTimeout == "function" ? clearTimeout : null, Vt = typeof setImmediate < "u" ? setImmediate : null;
    function tt(A) {
      for (var Y = _(El); Y !== null; ) {
        if (Y.callback === null) r(El);
        else if (Y.startTime <= A)
          r(El), Y.sortIndex = Y.expirationTime, D(L, Y);
        else break;
        Y = _(El);
      }
    }
    function at(A) {
      if (Yl = !1, tt(A), !Pl)
        if (_(L) !== null)
          Pl = !0, zl || (zl = !0, B());
        else {
          var Y = _(El);
          Y !== null && gl(at, Y.startTime - A);
        }
    }
    var zl = !1, $ = -1, tl = 5, At = -1;
    function ct() {
      return il ? !0 : !(b.unstable_now() - At < tl);
    }
    function ft() {
      if (il = !1, zl) {
        var A = b.unstable_now();
        At = A;
        var Y = !0;
        try {
          l: {
            Pl = !1, Yl && (Yl = !1, kl($), $ = -1), Al = !0;
            var X = R;
            try {
              t: {
                for (tt(A), S = _(L); S !== null && !(S.expirationTime > A && ct()); ) {
                  var bl = S.callback;
                  if (typeof bl == "function") {
                    S.callback = null, R = S.priorityLevel;
                    var sl = bl(
                      S.expirationTime <= A
                    );
                    if (A = b.unstable_now(), typeof sl == "function") {
                      S.callback = sl, tt(A), Y = !0;
                      break t;
                    }
                    S === _(L) && r(L), tt(A);
                  } else r(L);
                  S = _(L);
                }
                if (S !== null) Y = !0;
                else {
                  var qt = _(El);
                  qt !== null && gl(
                    at,
                    qt.startTime - A
                  ), Y = !1;
                }
              }
              break l;
            } finally {
              S = null, R = X, Al = !1;
            }
            Y = void 0;
          }
        } finally {
          Y ? B() : zl = !1;
        }
      }
    }
    var B;
    if (typeof Vt == "function")
      B = function() {
        Vt(ft);
      };
    else if (typeof MessageChannel < "u") {
      var dl = new MessageChannel(), vl = dl.port2;
      dl.port1.onmessage = ft, B = function() {
        vl.postMessage(null);
      };
    } else
      B = function() {
        lt(ft, 0);
      };
    function gl(A, Y) {
      $ = lt(function() {
        A(b.unstable_now());
      }, Y);
    }
    b.unstable_IdlePriority = 5, b.unstable_ImmediatePriority = 1, b.unstable_LowPriority = 4, b.unstable_NormalPriority = 3, b.unstable_Profiling = null, b.unstable_UserBlockingPriority = 2, b.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, b.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : tl = 0 < A ? Math.floor(1e3 / A) : 5;
    }, b.unstable_getCurrentPriorityLevel = function() {
      return R;
    }, b.unstable_next = function(A) {
      switch (R) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = R;
      }
      var X = R;
      R = Y;
      try {
        return A();
      } finally {
        R = X;
      }
    }, b.unstable_requestPaint = function() {
      il = !0;
    }, b.unstable_runWithPriority = function(A, Y) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var X = R;
      R = A;
      try {
        return Y();
      } finally {
        R = X;
      }
    }, b.unstable_scheduleCallback = function(A, Y, X) {
      var bl = b.unstable_now();
      switch (typeof X == "object" && X !== null ? (X = X.delay, X = typeof X == "number" && 0 < X ? bl + X : bl) : X = bl, A) {
        case 1:
          var sl = -1;
          break;
        case 2:
          sl = 250;
          break;
        case 5:
          sl = 1073741823;
          break;
        case 4:
          sl = 1e4;
          break;
        default:
          sl = 5e3;
      }
      return sl = X + sl, A = {
        id: M++,
        callback: Y,
        priorityLevel: A,
        startTime: X,
        expirationTime: sl,
        sortIndex: -1
      }, X > bl ? (A.sortIndex = X, D(El, A), _(L) === null && A === _(El) && (Yl ? (kl($), $ = -1) : Yl = !0, gl(at, X - bl))) : (A.sortIndex = sl, D(L, A), Pl || Al || (Pl = !0, zl || (zl = !0, B()))), A;
    }, b.unstable_shouldYield = ct, b.unstable_wrapCallback = function(A) {
      var Y = R;
      return function() {
        var X = R;
        R = Y;
        try {
          return A.apply(this, arguments);
        } finally {
          R = X;
        }
      };
    };
  })(Do)), Do;
}
var cv;
function Oh() {
  return cv || (cv = 1, Ao.exports = zh()), Ao.exports;
}
var Mo = { exports: {} }, $l = {};
var fv;
function _h() {
  if (fv) return $l;
  fv = 1;
  var b = po();
  function D(M) {
    var S = "https://react.dev/errors/" + M;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var R = 2; R < arguments.length; R++)
        S += "&args[]=" + encodeURIComponent(arguments[R]);
    }
    return "Minified React error #" + M + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function _() {
  }
  var r = {
    d: {
      f: _,
      r: function() {
        throw Error(D(522));
      },
      D: _,
      C: _,
      L: _,
      m: _,
      X: _,
      S: _,
      M: _
    },
    p: 0,
    findDOMNode: null
  }, p = /* @__PURE__ */ Symbol.for("react.portal"), K = /* @__PURE__ */ Symbol.for("react.recoverable"), w = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function Q(M, S, R) {
    var Al = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: p,
      key: Al == null ? null : Al === w ? w : "" + Al,
      children: M,
      containerInfo: S,
      implementation: R
    };
  }
  var L = b.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function El(M, S) {
    if (M === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return $l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, $l.browser = function(M) {
    return { $$typeof: K, _reason: M };
  }, $l.createPortal = function(M, S) {
    var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(D(299));
    return Q(M, S, null, R);
  }, $l.flushSync = function(M) {
    var S = L.T, R = r.p;
    try {
      if (L.T = null, r.p = 2, M) return M();
    } finally {
      L.T = S, r.p = R, r.d.f();
    }
  }, $l.preconnect = function(M, S) {
    typeof M == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, r.d.C(M, S));
  }, $l.prefetchDNS = function(M) {
    typeof M == "string" && r.d.D(M);
  }, $l.preinit = function(M, S) {
    if (typeof M == "string" && S && typeof S.as == "string") {
      var R = S.as, Al = El(R, S.crossOrigin), Pl = typeof S.integrity == "string" ? S.integrity : void 0, Yl = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      R === "style" ? r.d.S(
        M,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: Al,
          integrity: Pl,
          fetchPriority: Yl
        }
      ) : R === "script" && r.d.X(M, {
        crossOrigin: Al,
        integrity: Pl,
        fetchPriority: Yl,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, $l.preinitModule = function(M, S) {
    if (typeof M == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var R = El(
            S.as,
            S.crossOrigin
          );
          r.d.M(M, {
            crossOrigin: R,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && r.d.M(M);
  }, $l.preload = function(M, S) {
    if (typeof M == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var R = S.as, Al = El(R, S.crossOrigin);
      r.d.L(M, R, {
        crossOrigin: Al,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, $l.preloadModule = function(M, S) {
    if (typeof M == "string")
      if (S) {
        var R = El(S.as, S.crossOrigin);
        r.d.m(M, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: R,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else r.d.m(M);
  }, $l.requestFormReset = function(M) {
    r.d.r(M);
  }, $l.unstable_batchedUpdates = function(M, S) {
    return M(S);
  }, $l.useFormState = function(M, S, R) {
    return L.H.useFormState(M, S, R);
  }, $l.useFormStatus = function() {
    return L.H.useHostTransitionStatus();
  }, $l.version = "19.3.1", $l;
}
var ov;
function Nh() {
  if (ov) return Mo.exports;
  ov = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (D) {
        console.error(D);
      }
  }
  return b(), Mo.exports = _h(), Mo.exports;
}
var sv;
function Ah() {
  if (sv) return nn;
  sv = 1;
  var b = Oh(), D = po(), _ = Nh();
  function r(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function p(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function K(l) {
    for (var t = l, a = t; a && !a.alternate; )
      t = a, (t.flags & 4098) !== 0 && (l = t.return), a = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function w(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Q(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function L(l) {
    if (K(l) !== l)
      throw Error(r(188));
  }
  function El(l) {
    var t = l.alternate;
    if (!t) {
      if (t = K(l), t === null) throw Error(r(188));
      return t !== l ? null : l;
    }
    for (var a = l, e = t; ; ) {
      var u = a.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (e = u.return, e !== null) {
          a = e;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === a) return L(u), l;
          if (n === e) return L(u), t;
          n = n.sibling;
        }
        throw Error(r(188));
      }
      if (a.return !== e.return) a = u, e = n;
      else {
        for (var i = !1, c = u.child; c; ) {
          if (c === a) {
            i = !0, a = u, e = n;
            break;
          }
          if (c === e) {
            i = !0, e = u, a = n;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c; ) {
            if (c === a) {
              i = !0, a = n, e = u;
              break;
            }
            if (c === e) {
              i = !0, e = n, a = u;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(r(189));
        }
      }
      if (a.alternate !== e) throw Error(r(190));
    }
    if (a.tag !== 3) throw Error(r(188));
    return a.stateNode.current === a ? l : t;
  }
  function M(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = M(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function S(l, t, a, e, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && a(l, e, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && S(
        l.child,
        t,
        a,
        e,
        u,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function R(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function Al(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function Pl(l) {
    var t = [null, null], a = R(l);
    return a === null || Yl(
      t,
      l,
      a.child,
      { foundSelf: !1 }
    ), t;
  }
  function Yl(l, t, a, e) {
    for (; a !== null; ) {
      if (a === t) e.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (e.foundSelf) return l[1] = a, !0;
        l[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && Yl(
        l,
        t,
        a.child,
        e
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function il(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var lt = null, kl = null;
  function Vt(l, t, a) {
    return l === a ? !0 : l === t ? (lt = l, !0) : !1;
  }
  function tt(l, t, a) {
    return l === a ? (kl = l, !1) : l === t ? (kl !== null && (lt = l), !0) : !1;
  }
  function at(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function zl(l, t, a) {
    for (var e = 0, u = l; u; u = a(u)) e++;
    u = 0;
    for (var n = t; n; n = a(n)) u++;
    for (; 0 < e - u; ) l = a(l), e--;
    for (; 0 < u - e; ) t = a(t), u--;
    for (; e--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = a(l), t = a(t);
    }
    return null;
  }
  var $ = Object.assign, tl = /* @__PURE__ */ Symbol.for("react.element"), At = /* @__PURE__ */ Symbol.for("react.transitional.element"), ct = /* @__PURE__ */ Symbol.for("react.portal"), ft = /* @__PURE__ */ Symbol.for("react.fragment"), B = /* @__PURE__ */ Symbol.for("react.strict_mode"), dl = /* @__PURE__ */ Symbol.for("react.profiler"), vl = /* @__PURE__ */ Symbol.for("react.consumer"), gl = /* @__PURE__ */ Symbol.for("react.context"), A = /* @__PURE__ */ Symbol.for("react.forward_ref"), Y = /* @__PURE__ */ Symbol.for("react.suspense"), X = /* @__PURE__ */ Symbol.for("react.suspense_list"), bl = /* @__PURE__ */ Symbol.for("react.memo"), sl = /* @__PURE__ */ Symbol.for("react.lazy"), qt = /* @__PURE__ */ Symbol.for("react.activity"), ea = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), $a = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), s = /* @__PURE__ */ Symbol.for("react.view_transition"), O = /* @__PURE__ */ Symbol.for("react.recoverable"), x = Symbol.iterator;
  function q(l) {
    return l === null || typeof l != "object" ? null : (l = x && l[x] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var el = /* @__PURE__ */ Symbol.for("react.client.reference");
  function ul(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === el ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case ft:
        return "Fragment";
      case dl:
        return "Profiler";
      case B:
        return "StrictMode";
      case Y:
        return "Suspense";
      case X:
        return "SuspenseList";
      case qt:
        return "Activity";
      case s:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case ct:
          return "Portal";
        case gl:
          return l.displayName || "Context";
        case vl:
          return (l._context.displayName || "Context") + ".Consumer";
        case A:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case bl:
          return t = l.displayName || null, t !== null ? t : ul(l.type) || "Memo";
        case sl:
          t = l._payload, l = l._init;
          try {
            return ul(l(t));
          } catch {
          }
      }
    return null;
  }
  var cl = Array.isArray, H = D.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Z = _.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ua = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xi = [], be = -1;
  function Lt(l) {
    return { current: l };
  }
  function Zl(l) {
    0 > be || (l.current = Xi[be], Xi[be] = null, be--);
  }
  function Ol(l, t) {
    be++, Xi[be] = l.current, l.current = t;
  }
  var Kt = Lt(null), su = Lt(null), Ta = Lt(null), sn = Lt(null);
  function rn(l, t) {
    switch (Ol(Ta, t), Ol(su, l), Ol(Kt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? rd(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = rd(t), l = dd(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    Zl(Kt), Ol(Kt, l);
  }
  function Te() {
    Zl(Kt), Zl(su), Zl(Ta);
  }
  function Qi(l) {
    var t = l.memoizedState;
    t !== null && (cu._currentValue = t.memoizedState, Ol(sn, l)), t = Kt.current;
    var a = dd(t, l.type);
    t !== a && (Ol(su, l), Ol(Kt, a));
  }
  function dn(l) {
    su.current === l && (Zl(Kt), Zl(su)), sn.current === l && (Zl(sn), cu._currentValue = ua);
  }
  var Zi, Ro;
  function Ea(l) {
    if (Zi === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Zi = t && t[1] || "", Ro = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zi + l + Ro;
  }
  var Vi = !1;
  function Li(l, t) {
    if (!l || Vi) return "";
    Vi = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var e = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var E = function() {
                throw Error();
              };
              if (Object.defineProperty(E.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(E, []);
                } catch (N) {
                  var d = N;
                }
                Reflect.construct(l, [], E);
              } else {
                try {
                  E.call();
                } catch (N) {
                  d = N;
                }
                E = !1;
                try {
                  var h = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), E = !0, new l();
                } finally {
                  E && (h !== void 0 ? Object.defineProperty(l.prototype, "props", h) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (N) {
                d = N;
              }
              (E = l()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (N) {
            if (N && d && typeof N.stack == "string")
              return [N.stack, d.stack];
          }
          return [null, null];
        }
      };
      e.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        e.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        e.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = e.DetermineComponentFrameRoot(), i = n[0], c = n[1];
      if (i && c) {
        var f = i.split(`
`), m = c.split(`
`);
        for (u = e = 0; e < f.length && !f[e].includes("DetermineComponentFrameRoot"); )
          e++;
        for (; u < m.length && !m[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (e === f.length || u === m.length)
          for (e = f.length - 1, u = m.length - 1; 1 <= e && 0 <= u && f[e] !== m[u]; )
            u--;
        for (; 1 <= e && 0 <= u; e--, u--)
          if (f[e] !== m[u]) {
            if (e !== 1 || u !== 1)
              do
                if (e--, u--, 0 > u || f[e] !== m[u]) {
                  var g = `
` + f[e].replace(" at new ", " at ");
                  return l.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", l.displayName)), g;
                }
              while (1 <= e && 0 <= u);
            break;
          }
      }
    } finally {
      Vi = !1, Error.prepareStackTrace = a;
    }
    return (a = l ? l.displayName || l.name : "") ? Ea(a) : "";
  }
  function Ov(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Ea(l.type);
      case 16:
        return Ea("Lazy");
      case 13:
        return l.child !== t && t !== null ? Ea("Suspense Fallback") : Ea("Suspense");
      case 19:
        return Ea("SuspenseList");
      case 0:
      case 15:
        return Li(l.type, !1);
      case 11:
        return Li(l.type.render, !1);
      case 1:
        return Li(l.type, !0);
      case 31:
        return Ea("Activity");
      case 30:
        return Ea("ViewTransition");
      default:
        return "";
    }
  }
  function Ho(l) {
    try {
      var t = "", a = null;
      do
        t += Ov(l, a), a = l, l = l.return;
      while (l);
      return t;
    } catch (e) {
      return `
Error generating stack: ` + e.message + `
` + e.stack;
    }
  }
  var Ki = Object.prototype.hasOwnProperty, wi = b.unstable_scheduleCallback, Ji = b.unstable_cancelCallback, _v = b.unstable_shouldYield, Nv = b.unstable_requestPaint, yt = b.unstable_now, Av = b.unstable_getCurrentPriorityLevel, jo = b.unstable_ImmediatePriority, xo = b.unstable_UserBlockingPriority, vn = b.unstable_NormalPriority, Dv = b.unstable_LowPriority, qo = b.unstable_IdlePriority, Mv = b.log, Cv = b.unstable_setDisableYieldValue, ru = null, ht = null;
  function za(l) {
    if (typeof Mv == "function" && Cv(l), ht && typeof ht.setStrictMode == "function")
      try {
        ht.setStrictMode(ru, l);
      } catch {
      }
  }
  var gt = Math.clz32 ? Math.clz32 : Rv, Uv = Math.log, pv = Math.LN2;
  function Rv(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (Uv(l) / pv | 0) | 0;
  }
  var mn = 256, yn = 262144, hn = 4194304;
  function Fa(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return l;
    }
  }
  function gn(l, t, a) {
    var e = l.pendingLanes;
    if (e === 0) return 0;
    var u = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var c = e & 134217727;
    return c !== 0 ? (e = c & ~n, e !== 0 ? u = Fa(e) : (i &= c, i !== 0 ? u = Fa(i) : a || (a = c & ~l, a !== 0 && (u = Fa(a))))) : (c = e & ~n, c !== 0 ? u = Fa(c) : i !== 0 ? u = Fa(i) : a || (a = e & ~l, a !== 0 && (u = Fa(a)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, a = t & -t, n >= a || n === 32 && (a & 4194048) !== 0) ? t : u;
  }
  function du(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Yo(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var a = l.entangledLanes;
    if (a !== 0)
      for (l = l.entanglements, a &= t; 0 < a; ) {
        var e = 31 - gt(a), u = 1 << e;
        t |= l[e], a &= ~u;
      }
    return t;
  }
  function Hv(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Bo() {
    var l = hn;
    return hn <<= 1, (hn & 62914560) === 0 && (hn = 4194304), l;
  }
  function Wi(l) {
    for (var t = [], a = 0; 31 > a; a++) t.push(l);
    return t;
  }
  function vu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function jv(l, t, a, e, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = a, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= a, l.entangledLanes &= a, l.errorRecoveryDisabledLanes &= a, l.shellSuspendCounter = 0;
    var c = l.entanglements, f = l.expirationTimes, m = l.hiddenUpdates;
    for (a = i & ~a; 0 < a; ) {
      var g = 31 - gt(a), E = 1 << g;
      c[g] = 0, f[g] = -1;
      var d = m[g];
      if (d !== null)
        for (m[g] = null, g = 0; g < d.length; g++) {
          var h = d[g];
          h !== null && (h.lane &= -536870913);
        }
      a &= ~E;
    }
    e !== 0 && Go(l, e, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Go(l, t, a) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var e = 31 - gt(t);
    l.entangledLanes |= t, l.entanglements[e] = l.entanglements[e] | 1073741824 | a & 261930;
  }
  function Xo(l, t) {
    var a = l.entangledLanes |= t;
    for (l = l.entanglements; a; ) {
      var e = 31 - gt(a), u = 1 << e;
      u & t | l[e] & t && (l[e] |= t), a &= ~u;
    }
  }
  function Qo(l, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : $i(a), (a & (l.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function $i(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function Fi(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Zo() {
    var l = Z.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : $d(l.type));
  }
  function Vo(l, t) {
    var a = Z.p;
    try {
      return Z.p = l, t();
    } finally {
      Z.p = a;
    }
  }
  var na = Math.random().toString(36).slice(2), Vl = "__reactFiber$" + na, ot = "__reactProps$" + na, Ee = "__reactContainer$" + na, Lo = "__reactEvents$" + na, xv = "__reactListeners$" + na, qv = "__reactHandles$" + na, Ko = "__reactResources$" + na, mu = "__reactMarker$" + na, Sn = "__reactLoad$" + na;
  function bn(l) {
    delete l[Vl], delete l[ot], delete l[xv], delete l[qv];
  }
  function ka(l) {
    var t;
    if (t = l[Vl]) return t;
    for (var a = l.parentNode; a; ) {
      if (t = a[Ee] || a[Vl]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (l = Cd(l); l !== null; ) {
            if (a = l[Vl]) return a;
            l = Cd(l);
          }
        return t;
      }
      l = a, a = l.parentNode;
    }
    return null;
  }
  function ze(l) {
    if (l = l[Vl] || l[Ee]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function yu(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(r(33));
  }
  function Oe(l) {
    var t = l[Ko];
    return t || (t = l[Ko] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Bl(l) {
    l[mu] = !0;
  }
  function wo(l) {
    l[Sn] = void 0;
  }
  var Jo = /* @__PURE__ */ new Set(), Wo = {};
  function Ia(l, t) {
    _e(l, t), _e(l + "Capture", t);
  }
  function _e(l, t) {
    for (Wo[l] = t, l = 0; l < t.length; l++)
      Jo.add(t[l]);
  }
  var Yv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), $o = {}, Fo = {};
  function Bv(l) {
    return Ki.call(Fo, l) ? !0 : Ki.call($o, l) ? !1 : Yv.test(l) ? Fo[l] = !0 : ($o[l] = !0, !1);
  }
  var nl = !1;
  function ko() {
    var l = nl;
    return nl = !1, l;
  }
  function Tn(l, t, a) {
    if (Bv(t))
      if (a === null) l.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var e = t.toLowerCase().slice(0, 5);
            if (e !== "data-" && e !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, a);
      }
  }
  function En(l, t, a) {
    if (a === null) l.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, a);
    }
  }
  function ia(l, t, a, e) {
    if (e === null) l.removeAttribute(a);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(a);
          return;
      }
      l.setAttributeNS(t, a, e);
    }
  }
  function St(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function Io(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Gv(l, t, a) {
    var e = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof e < "u" && typeof e.get == "function" && typeof e.set == "function") {
      var u = e.get, n = e.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          a = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: e.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(i) {
          a = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function ki(l) {
    if (!l._valueTracker) {
      var t = Io(l) ? "checked" : "value";
      l._valueTracker = Gv(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function Po(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), e = "";
    return l && (e = Io(l) ? l.checked ? "true" : "false" : l.value), l = e, l !== a ? (t.setValue(l), !0) : !1;
  }
  var Xv = /[\n"\\]/g;
  function Dt(l) {
    return l.replace(
      Xv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ii(l, t, a, e, u, n, i, c) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + St(t)) : l.value !== "" + St(t) && (l.value = "" + St(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? Pi(l, St(l.value)) : Pi(l, St(t)) : a != null ? Pi(l, St(a)) : e != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + St(c) : l.removeAttribute("name");
  }
  function ls(l, t, a, e, u, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || a != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        ki(l);
        return;
      }
      a = a != null ? "" + St(a) : "", t = t != null ? "" + St(t) : a, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    e = e ?? u, e = typeof e != "function" && typeof e != "symbol" && !!e, l.checked = c ? l.checked : !!e, l.defaultChecked = !!e, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), ki(l);
  }
  function Pi(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Ne(l, t, a, e) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < a.length; u++)
        t["$" + a[u]] = !0;
      for (a = 0; a < l.length; a++)
        u = t.hasOwnProperty("$" + l[a].value), l[a].selected !== u && (l[a].selected = u), u && e && (l[a].defaultSelected = !0);
    } else {
      for (a = "" + St(a), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === a) {
          l[u].selected = !0, e && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ts(l, t, a) {
    if (t != null && (t = "" + St(t), t !== l.value && (l.value = t), a == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = a != null ? "" + St(a) : "";
  }
  function as(l, t, a, e) {
    if (t == null) {
      if (e != null) {
        if (a != null) throw Error(r(92));
        if (cl(e)) {
          if (1 < e.length) throw Error(r(93));
          e = e[0];
        }
        a = e;
      }
      a == null && (a = ""), t = a;
    }
    a = St(t), l.defaultValue = a, e = l.textContent, e === a && e !== "" && e !== null && (l.value = e), ki(l);
  }
  function Ae(l, t) {
    if (t) {
      var a = l.firstChild;
      if (a && a === l.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Qv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function es(l, t, a) {
    var e = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? e ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : e ? l.setProperty(t, a) : typeof a != "number" || a === 0 || Qv.has(t) ? t === "float" ? l.cssFloat = a : l[t] = ("" + a).trim() : l[t] = a + "px";
  }
  function us(l, t, a) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (l = l.style, a != null) {
      for (var e in a)
        !a.hasOwnProperty(e) || t != null && t.hasOwnProperty(e) || (e.indexOf("--") === 0 ? l.setProperty(e, "") : e === "float" ? l.cssFloat = "" : l[e] = "", nl = !0);
      for (var u in t)
        e = t[u], t.hasOwnProperty(u) && a[u] !== e && (es(l, u, e), nl = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && es(l, n, t[n]);
  }
  function lc(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Zv = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Vv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function zn(l) {
    return Vv.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function wt() {
  }
  var tc = null;
  function ac(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var De = null, Me = null;
  function ns(l) {
    var t = ze(l);
    if (t && (l = t.stateNode)) {
      var a = l[ot] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (Ii(
            l,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = l; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + Dt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var e = a[t];
              if (e !== l && e.form === l.form) {
                var u = e[ot] || null;
                if (!u) throw Error(r(90));
                Ii(
                  e,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              e = a[t], e.form === l.form && Po(e);
          }
          break l;
        case "textarea":
          ts(l, a.value, a.defaultValue);
          break l;
        case "select":
          t = a.value, t != null && Ne(l, !!a.multiple, t, !1);
      }
    }
  }
  var ec = !1;
  function is(l, t, a) {
    if (ec) return l(t, a);
    ec = !0;
    try {
      var e = l(t);
      return e;
    } finally {
      if (ec = !1, (De !== null || Me !== null) && (zi(), De && (t = De, l = Me, Me = De = null, ns(t), l)))
        for (t = 0; t < l.length; t++) ns(l[t]);
    }
  }
  function hu(l, t) {
    var a = l.stateNode;
    if (a === null) return null;
    var e = a[ot] || null;
    if (e === null) return null;
    a = e[t];
    l: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (e = !e.disabled) || (l = l.type, e = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !e;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (a && typeof a != "function")
      throw Error(
        r(231, t, typeof a)
      );
    return a;
  }
  var ca = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), uc = !1;
  if (ca)
    try {
      var gu = {};
      Object.defineProperty(gu, "passive", {
        get: function() {
          uc = !0;
        }
      }), window.addEventListener("test", gu, gu), window.removeEventListener("test", gu, gu);
    } catch {
      uc = !1;
    }
  var Oa = null, nc = null, On = null;
  function cs() {
    if (On) return On;
    var l, t = nc, a = t.length, e, u = "value" in Oa ? Oa.value : Oa.textContent, n = u.length;
    for (l = 0; l < a && t[l] === u[l]; l++) ;
    var i = a - l;
    for (e = 1; e <= i && t[a - e] === u[n - e]; e++) ;
    return On = u.slice(l, 1 < e ? 1 - e : void 0);
  }
  function _n(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function Nn() {
    return !0;
  }
  function fs() {
    return !1;
  }
  function et(l) {
    function t(a, e, u, n, i) {
      this._reactName = a, this._targetInst = u, this.type = e, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (a = l[c], this[c] = a ? a(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Nn : fs, this.isPropagationStopped = fs, this;
    }
    return $(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Nn);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Nn);
      },
      persist: function() {
      },
      isPersistent: Nn
    }), t;
  }
  var _a = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, An = et(_a), Su = $({}, _a, { view: 0, detail: 0 }), Lv = et(Su), ic, cc, bu, Dn = $({}, Su, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: oc,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== bu && (bu && l.type === "mousemove" ? (ic = l.screenX - bu.screenX, cc = l.screenY - bu.screenY) : cc = ic = 0, bu = l), ic);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : cc;
    }
  }), os = et(Dn), Kv = $({}, Dn, { dataTransfer: 0 }), wv = et(Kv), Jv = $({}, Su, { relatedTarget: 0 }), fc = et(Jv), Wv = $({}, _a, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), $v = et(Wv), Fv = $({}, _a, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), kv = et(Fv), Iv = $({}, _a, { data: 0 }), ss = et(Iv), Pv = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, lm = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, tm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function am(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = tm[l]) ? !!t[l] : !1;
  }
  function oc() {
    return am;
  }
  var em = $({}, Su, {
    key: function(l) {
      if (l.key) {
        var t = Pv[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = _n(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? lm[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: oc,
    charCode: function(l) {
      return l.type === "keypress" ? _n(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? _n(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), um = et(em), nm = $({}, Dn, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), rs = et(nm), im = $({}, _a, { submitter: 0 }), cm = et(im), fm = $({}, Su, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: oc
  }), om = et(fm), sm = $({}, _a, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), rm = et(sm), dm = $({}, Dn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), vm = et(dm), mm = $({}, _a, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ym = et(mm), hm = [9, 13, 27, 32], sc = ca && "CompositionEvent" in window, Tu = null;
  ca && "documentMode" in document && (Tu = document.documentMode);
  var gm = ca && "TextEvent" in window && !Tu, ds = ca && (!sc || Tu && 8 < Tu && 11 >= Tu), vs = " ", ms = !1;
  function ys(l, t) {
    switch (l) {
      case "keyup":
        return hm.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function hs(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Ce = !1;
  function Sm(l, t) {
    switch (l) {
      case "compositionend":
        return hs(t);
      case "keypress":
        return t.which !== 32 ? null : (ms = !0, vs);
      case "textInput":
        return l = t.data, l === vs && ms ? null : l;
      default:
        return null;
    }
  }
  function bm(l, t) {
    if (Ce)
      return l === "compositionend" || !sc && ys(l, t) ? (l = cs(), On = nc = Oa = null, Ce = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return ds && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Tm = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function gs(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!Tm[l.type] : t === "textarea";
  }
  function Ss(l, t, a, e) {
    De ? Me ? Me.push(e) : Me = [e] : De = e, t = Mi(t, "onChange"), 0 < t.length && (a = new An(
      "onChange",
      "change",
      null,
      a,
      e
    ), l.push({ event: a, listeners: t }));
  }
  var Eu = null, zu = null;
  function Em(l) {
    nd(l, 0);
  }
  function Mn(l) {
    var t = yu(l);
    if (Po(t)) return l;
  }
  function bs(l, t) {
    if (l === "change") return t;
  }
  var Ts = !1;
  if (ca) {
    var rc;
    if (ca) {
      var dc = "oninput" in document;
      if (!dc) {
        var Es = document.createElement("div");
        Es.setAttribute("oninput", "return;"), dc = typeof Es.oninput == "function";
      }
      rc = dc;
    } else rc = !1;
    Ts = rc && (!document.documentMode || 9 < document.documentMode);
  }
  function zs() {
    Eu && (Eu.detachEvent("onpropertychange", Os), zu = Eu = null);
  }
  function Os(l) {
    if (l.propertyName === "value" && Mn(zu)) {
      var t = [];
      Ss(
        t,
        zu,
        l,
        ac(l)
      ), is(Em, t);
    }
  }
  function zm(l, t, a) {
    l === "focusin" ? (zs(), Eu = t, zu = a, Eu.attachEvent("onpropertychange", Os)) : l === "focusout" && zs();
  }
  function Om(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Mn(zu);
  }
  function _m(l, t) {
    if (l === "click") return Mn(t);
  }
  function Nm(l, t) {
    if (l === "input" || l === "change")
      return Mn(t);
  }
  function Am(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var bt = typeof Object.is == "function" ? Object.is : Am;
  function Ou(l, t) {
    if (bt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(l), e = Object.keys(t);
    if (a.length !== e.length) return !1;
    for (e = 0; e < a.length; e++) {
      var u = a[e];
      if (!Ki.call(t, u) || !bt(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function vc(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function _s(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Ns(l, t) {
    var a = _s(l);
    l = 0;
    for (var e; a; ) {
      if (a.nodeType === 3) {
        if (e = l + a.textContent.length, l <= t && e >= t)
          return { node: a, offset: t - l };
        l = e;
      }
      l: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break l;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = _s(a);
    }
  }
  function As(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? As(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ds(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = vc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) l = t.contentWindow;
      else break;
      t = vc(l.document);
    }
    return t;
  }
  function mc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var Dm = ca && "documentMode" in document && 11 >= document.documentMode, Ue = null, yc = null, _u = null, hc = !1;
  function Ms(l, t, a) {
    var e = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    hc || Ue == null || Ue !== vc(e) || (e = Ue, "selectionStart" in e && mc(e) ? e = { start: e.selectionStart, end: e.selectionEnd } : (e = (e.ownerDocument && e.ownerDocument.defaultView || window).getSelection(), e = {
      anchorNode: e.anchorNode,
      anchorOffset: e.anchorOffset,
      focusNode: e.focusNode,
      focusOffset: e.focusOffset
    }), _u && Ou(_u, e) || (_u = e, e = Mi(yc, "onSelect"), 0 < e.length && (t = new An(
      "onSelect",
      "select",
      null,
      t,
      a
    ), l.push({ event: t, listeners: e }), t.target = Ue)));
  }
  function Pa(l, t) {
    var a = {};
    return a[l.toLowerCase()] = t.toLowerCase(), a["Webkit" + l] = "webkit" + t, a["Moz" + l] = "moz" + t, a;
  }
  var pe = {
    animationend: Pa("Animation", "AnimationEnd"),
    animationiteration: Pa("Animation", "AnimationIteration"),
    animationstart: Pa("Animation", "AnimationStart"),
    transitionrun: Pa("Transition", "TransitionRun"),
    transitionstart: Pa("Transition", "TransitionStart"),
    transitioncancel: Pa("Transition", "TransitionCancel"),
    transitionend: Pa("Transition", "TransitionEnd")
  }, gc = {}, Cs = {};
  ca && (Cs = document.createElement("div").style, "AnimationEvent" in window || (delete pe.animationend.animation, delete pe.animationiteration.animation, delete pe.animationstart.animation), "TransitionEvent" in window || delete pe.transitionend.transition);
  function le(l) {
    if (gc[l]) return gc[l];
    if (!pe[l]) return l;
    var t = pe[l], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Cs)
        return gc[l] = t[a];
    return l;
  }
  var Us = le("animationend"), ps = le("animationiteration"), Rs = le("animationstart"), Mm = le("transitionrun"), Cm = le("transitionstart"), Um = le("transitioncancel"), Hs = le("transitionend"), js = /* @__PURE__ */ new Map(), Sc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Sc.push("scrollEnd");
  function Yt(l, t) {
    js.set(l, t), Ia(t, [l]);
  }
  var pm = 0;
  function fa(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Qt.identifierPrefix;
    var a = pm++;
    return l = "_" + l + "t_" + a.toString(32) + "_", t.autoName = l;
  }
  function xs(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, a = ke;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var u = l[a[e]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? l.default;
  }
  function oa(l, t) {
    return l = xs(l), t = xs(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Cn = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, Mt = [], Re = 0, bc = 0;
  function Un() {
    for (var l = Re, t = bc = Re = 0; t < l; ) {
      var a = Mt[t];
      Mt[t++] = null;
      var e = Mt[t];
      Mt[t++] = null;
      var u = Mt[t];
      Mt[t++] = null;
      var n = Mt[t];
      if (Mt[t++] = null, e !== null && u !== null) {
        var i = e.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), e.pending = u;
      }
      n !== 0 && qs(a, u, n);
    }
  }
  function pn(l, t, a, e) {
    Mt[Re++] = l, Mt[Re++] = t, Mt[Re++] = a, Mt[Re++] = e, bc |= e, l.lanes |= e, l = l.alternate, l !== null && (l.lanes |= e);
  }
  function Tc(l, t, a, e) {
    return pn(l, t, a, e), Rn(l);
  }
  function te(l, t) {
    return pn(l, null, null, t), Rn(l);
  }
  function qs(l, t, a) {
    l.lanes |= a;
    var e = l.alternate;
    e !== null && (e.lanes |= a);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= a, e = n.alternate, e !== null && (e.childLanes |= a), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - gt(a), l = n.hiddenUpdates, e = l[u], e === null ? l[u] = [t] : e.push(t), t.lane = a | 536870912), n) : null;
  }
  function Rn(l) {
    if (50 < wu)
      throw wu = 0, Ei = null, Error(r(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var He = {};
  function Rm(l, t, a, e) {
    this.tag = l, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = e, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function st(l, t, a, e) {
    return new Rm(l, t, a, e);
  }
  function Ec(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function sa(l, t) {
    var a = l.alternate;
    return a === null ? (a = st(
      l.tag,
      t,
      l.key,
      l.mode
    ), a.elementType = l.elementType, a.type = l.type, a.stateNode = l.stateNode, a.alternate = l, l.alternate = a) : (a.pendingProps = t, a.type = l.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = l.flags & 1206910976, a.childLanes = l.childLanes, a.lanes = l.lanes, a.child = l.child, a.memoizedProps = l.memoizedProps, a.memoizedState = l.memoizedState, a.updateQueue = l.updateQueue, t = l.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = l.sibling, a.index = l.index, a.ref = l.ref, a.refCleanup = l.refCleanup, a;
  }
  function Ys(l, t) {
    l.flags &= 1206910978;
    var a = l.alternate;
    return a === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = a.childLanes, l.lanes = a.lanes, l.child = a.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = a.memoizedProps, l.memoizedState = a.memoizedState, l.updateQueue = a.updateQueue, l.type = a.type, t = a.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Hn(l, t, a, e, u, n) {
    var i = 0;
    if (e = l, typeof e == "function") Ec(e) && (i = 1);
    else if (typeof e == "string")
      i = ih(
        l,
        a,
        Kt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (e) {
        case qt:
          return l = st(31, a, t, u), l.elementType = qt, l.lanes = n, l;
        case ft:
          return ae(a.children, u, n, t);
        case B:
          i = 8, u |= 24;
          break;
        case dl:
          return l = st(12, a, t, u | 2), l.elementType = dl, l.lanes = n, l;
        case Y:
          return l = st(13, a, t, u), l.elementType = Y, l.lanes = n, l;
        case X:
          return l = st(19, a, t, u), l.elementType = X, l.lanes = n, l;
        case ea:
        case s:
          return l = u | 32, l = st(30, a, t, l), l.elementType = s, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case gl:
                i = 10;
                break l;
              case vl:
                i = 9;
                break l;
              case A:
                i = 11;
                break l;
              case bl:
                i = 14;
                break l;
              case sl:
                i = 16, e = null;
                break l;
            }
          i = 29, a = Error(
            r(130, l === null ? "null" : typeof l, "")
          ), e = null;
      }
    return t = st(i, a, t, u), t.elementType = l, t.type = e, t.lanes = n, t;
  }
  function ae(l, t, a, e) {
    return l = st(7, l, e, t), l.lanes = a, l;
  }
  function zc(l, t, a) {
    return l = st(6, l, null, t), l.lanes = a, l;
  }
  function Bs(l) {
    var t = st(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Oc(l, t, a) {
    return t = st(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Gs = /* @__PURE__ */ new WeakMap();
  function Ct(l, t) {
    if (typeof l == "object" && l !== null) {
      var a = Gs.get(l);
      return a !== void 0 ? a : (t = {
        value: l,
        source: t,
        stack: Ho(t)
      }, Gs.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Ho(t)
    };
  }
  var je = [], xe = 0, jn = null, Nu = 0, Ut = [], pt = 0, Na = null, Jt = 1, Wt = "";
  function ra(l, t) {
    je[xe++] = Nu, je[xe++] = jn, jn = l, Nu = t;
  }
  function Xs(l, t, a) {
    Ut[pt++] = Jt, Ut[pt++] = Wt, Ut[pt++] = Na, Na = l;
    var e = Jt;
    l = Wt;
    var u = 32 - gt(e) - 1;
    e &= ~(1 << u), a += 1;
    var n = 32 - gt(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (e & (1 << i) - 1).toString(32), e >>= i, u -= i, Jt = 1 << 32 - gt(t) + u | a << u | e, Wt = n + l;
    } else
      Jt = 1 << n | a << u | e, Wt = l;
  }
  function xn(l) {
    l.return !== null && (ra(l, 1), Xs(l, 1, 0));
  }
  function _c(l) {
    for (; l === jn; )
      jn = je[--xe], je[xe] = null, Nu = je[--xe], je[xe] = null;
    for (; l === Na; )
      Na = Ut[--pt], Ut[pt] = null, Wt = Ut[--pt], Ut[pt] = null, Jt = Ut[--pt], Ut[pt] = null;
  }
  function Qs(l, t) {
    Ut[pt++] = Jt, Ut[pt++] = Wt, Ut[pt++] = Na, Jt = t.id, Wt = t.overflow, Na = l;
  }
  var Gl = null, _l = null, F = !1, Aa = null, Rt = !1, Nc = Error(r(519));
  function Da(l) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Au(Ct(t, l)), Nc;
  }
  function Zs(l) {
    var t = l.stateNode, a = l.type, e = l.memoizedProps;
    switch (t[Vl] = l, t[ot] = e, a) {
      case "dialog":
        I("cancel", t), I("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        I("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Wu.length; a++)
          I(Wu[a], t);
        break;
      case "source":
        I("error", t);
        break;
      case "img":
      case "image":
      case "link":
        I("error", t), I("load", t);
        break;
      case "details":
        I("toggle", t);
        break;
      case "input":
        I("invalid", t), ls(
          t,
          e.value,
          e.defaultValue,
          e.checked,
          e.defaultChecked,
          e.type,
          e.name,
          !0
        );
        break;
      case "select":
        I("invalid", t);
        break;
      case "textarea":
        I("invalid", t), as(t, e.value, e.defaultValue, e.children);
    }
    a = e.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || e.suppressHydrationWarning === !0 || od(t.textContent, a) ? (e.popover != null && (I("beforetoggle", t), I("toggle", t)), e.onScroll != null && I("scroll", t), e.onScrollEnd != null && I("scrollend", t), e.onClick != null && (t.onclick = wt), t = !0) : t = !1, t || Da(l, !0);
  }
  function qn(l) {
    for (Gl = l.return; Gl; )
      switch (Gl.tag) {
        case 5:
        case 31:
        case 13:
          Rt = !1;
          return;
        case 27:
        case 3:
          Rt = !0;
          return;
        default:
          Gl = Gl.return;
      }
  }
  function qe(l) {
    if (l !== Gl) return !1;
    if (!F) return qn(l), F = !0, !1;
    var t = l.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = l.type, a = !(a !== "form" && a !== "button") || ao(l.type, l.memoizedProps)), a = !a), a && _l && Da(l), qn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      _l = Md(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      _l = Md(l);
    } else
      t === 27 ? (t = _l, Va(l.type) ? (l = ro, ro = null, _l = l) : _l = t) : _l = Gl ? jt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ee() {
    _l = Gl = null, F = !1;
  }
  function Ac() {
    var l = Aa;
    return l !== null && (vt === null ? vt = l : vt.push.apply(
      vt,
      l
    ), Aa = null), l;
  }
  function Au(l) {
    Aa === null ? Aa = [l] : Aa.push(l);
  }
  var Dc = Lt(null), ue = null, da = null;
  function Ma(l, t, a) {
    Ol(Dc, t._currentValue), t._currentValue = a;
  }
  function va(l) {
    l._currentValue = Dc.current, Zl(Dc);
  }
  function Yn(l, t, a) {
    for (; l !== null; ) {
      var e = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, e !== null && (e.childLanes |= t)) : e !== null && (e.childLanes & t) !== t && (e.childLanes |= t), l === a) break;
      l = l.return;
    }
  }
  function Mc(l, t, a, e) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = u;
          for (var f = 0; f < t.length; f++)
            if (c.context === t[f]) {
              n.lanes |= a, c = n.alternate, c !== null && (c.lanes |= a), Yn(
                n.return,
                a,
                l
              ), e || (i = null);
              break l;
            }
          n = c.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(r(341));
        i.lanes |= a, n = i.alternate, n !== null && (n.lanes |= a), Yn(i, a, l), i = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= a, i = u.alternate, i !== null && (i.lanes |= a), Yn(
          u.return,
          a,
          l
        ), i = u.child, i = i !== null ? i.sibling : null) : i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function ne(l, t, a, e) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(r(387));
        if (i = i.memoizedProps, i !== null) {
          var c = u.type;
          bt(u.pendingProps.value, i.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (u === sn.current) {
        if (i = u.alternate, i === null) throw Error(r(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(cu) : l = [cu]);
      }
      u = u.return;
    }
    return l !== null && Mc(
      t,
      l,
      a,
      e
    ), t.flags |= 262144, l !== null;
  }
  function Bn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!bt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function ie(l) {
    ue = l, da = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Ll(l) {
    return Vs(ue, l);
  }
  function Gn(l, t) {
    return ue === null && ie(l), Vs(l, t);
  }
  function Vs(l, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, da === null) {
      if (l === null) throw Error(r(308));
      da = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else da = da.next = t;
    return a;
  }
  var Hm = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, e) {
        l.push(e);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(a) {
        return a();
      });
    };
  }, jm = b.unstable_scheduleCallback, xm = b.unstable_NormalPriority, Rl = {
    $$typeof: gl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Cc() {
    return {
      controller: new Hm(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Du(l) {
    l.refCount--, l.refCount === 0 && jm(xm, function() {
      l.controller.abort();
    });
  }
  function Ls(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var a = l.transitionTypes;
      for (a === null && (a = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var e = t[l];
        a.indexOf(e) === -1 && a.push(e);
      }
    }
  }
  var Mu = null;
  function qm(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Cu = null, Uc = 0, ce = 0, Ye = null;
  function Ym(l, t) {
    if (Cu === null) {
      var a = Cu = [];
      Uc = 0, ce = Jf(), Ye = {
        status: "pending",
        value: void 0,
        then: function(e) {
          a.push(e);
        }
      };
    }
    return Uc++, t.then(Ks, Ks), t;
  }
  function Ks() {
    if (--Uc === 0 && (Mu = null, Cu !== null)) {
      Ye !== null && (Ye.status = "fulfilled");
      var l = Cu;
      Cu = null, ce = 0, Ye = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Bm(l, t) {
    var a = [], e = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        a.push(u);
      }
    };
    return l.then(
      function() {
        e.status = "fulfilled", e.value = t;
        for (var u = 0; u < a.length; u++) (0, a[u])(t);
      },
      function(u) {
        for (e.status = "rejected", e.reason = u, u = 0; u < a.length; u++)
          (0, a[u])(void 0);
      }
    ), e;
  }
  var ws = H.S;
  H.S = function(l, t) {
    if (B0 = yt(), typeof t == "object" && t !== null && typeof t.then == "function" && Ym(l, t), Mu !== null)
      for (var a = tu; a !== null; )
        Ls(a, Mu), a = a.next;
    if (a = l.types, a !== null) {
      for (var e = tu; e !== null; )
        Ls(e, a), e = e.next;
      if (ce !== 0) {
        e = Mu, e === null && (e = Mu = []);
        for (var u = 0; u < a.length; u++) {
          var n = a[u];
          e.indexOf(n) === -1 && e.push(n);
        }
      }
    }
    ws !== null && ws(l, t);
  };
  var fe = Lt(null);
  function pc() {
    var l = fe.current;
    return l !== null ? l : Tl.pooledCache;
  }
  function Xn(l, t) {
    t === null ? Ol(fe, fe.current) : Ol(fe, t.pool);
  }
  function Js() {
    var l = pc();
    return l === null ? null : { parent: Rl._currentValue, pool: l };
  }
  var Be = Error(r(460)), Rc = Error(r(474)), Qn = Error(r(542)), Zn = { then: function() {
  } };
  function Ws(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function $s(l, t, a) {
    switch (a = l[a], a === void 0 ? l.push(t) : a !== t && (t.then(wt, wt), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, ks(l), l === void 0 && !("reason" in t) ? Error(r(600)) : l;
      default:
        if (typeof t.status == "string") t.then(wt, wt);
        else {
          if (l = Tl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(r(482));
          l = t, l.status = "pending", l.then(
            function(e) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = e;
              }
            },
            function(e) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = e;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, ks(l), l;
        }
        throw se = t, Be;
    }
  }
  function oe(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (se = a, Be) : a;
    }
  }
  var se = null;
  function Fs() {
    if (se === null) throw Error(r(459));
    var l = se;
    return se = null, l;
  }
  function ks(l) {
    if (l === Be || l === Qn)
      throw Error(r(483));
  }
  var Ge = null, Uu = 0;
  function Vn(l) {
    var t = Uu;
    return Uu += 1, Ge === null && (Ge = []), $s(Ge, l, t);
  }
  function Ca(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Ln(l, t) {
    throw t.$$typeof === tl ? Error(r(525)) : (l = Object.prototype.toString.call(t), Error(
      r(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function Is(l) {
    function t(v, o) {
      if (l) {
        var y = v.deletions;
        y === null ? (v.deletions = [o], v.flags |= 16) : y.push(o);
      }
    }
    function a(v, o) {
      if (!l) return null;
      for (; o !== null; )
        t(v, o), o = o.sibling;
      return null;
    }
    function e(v) {
      for (var o = /* @__PURE__ */ new Map(); v !== null; )
        v.key === null ? o.set(v.index, v) : o.set(v.key, v), v = v.sibling;
      return o;
    }
    function u(v, o) {
      return v = sa(v, o), v.index = 0, v.sibling = null, v;
    }
    function n(v, o, y) {
      return v.index = y, l ? (y = v.alternate, y !== null ? (y = y.index, y < o ? (v.flags |= 2, o) : y) : (v.flags |= 134217730, o)) : (v.flags |= 1048576, o);
    }
    function i(v) {
      return l && v.alternate === null && (v.flags |= 134217730), v;
    }
    function c(v, o, y, T) {
      return o === null || o.tag !== 6 ? (o = zc(y, v.mode, T), o.return = v, o) : (o = u(o, y), o.return = v, o);
    }
    function f(v, o, y, T) {
      var C = y.type;
      return C === ft ? (v = g(
        v,
        o,
        y.props.children,
        T,
        y.key
      ), Ca(v, y), v) : o !== null && (o.elementType === C || typeof C == "object" && C !== null && C.$$typeof === sl && oe(C) === o.type) ? (o = u(o, y.props), Ca(o, y), o.return = v, o) : (o = Hn(
        y.type,
        y.key,
        y.props,
        null,
        v.mode,
        T
      ), Ca(o, y), o.return = v, o);
    }
    function m(v, o, y, T) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== y.containerInfo || o.stateNode.implementation !== y.implementation ? (o = Oc(y, v.mode, T), o.return = v, o) : (o = u(o, y.children || []), o.return = v, o);
    }
    function g(v, o, y, T, C) {
      return o === null || o.tag !== 7 ? (o = ae(
        y,
        v.mode,
        T,
        C
      ), o.return = v, o) : (o = u(o, y), o.return = v, o);
    }
    function E(v, o, y) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = zc(
          "" + o,
          v.mode,
          y
        ), o.return = v, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case At:
            return y = Hn(
              o.type,
              o.key,
              o.props,
              null,
              v.mode,
              y
            ), Ca(y, o), y.return = v, y;
          case ct:
            return o = Oc(
              o,
              v.mode,
              y
            ), o.return = v, o;
          case sl:
            return o = oe(o), E(v, o, y);
        }
        if (cl(o) || q(o))
          return o = ae(
            o,
            v.mode,
            y,
            null
          ), o.return = v, o;
        if (typeof o.then == "function")
          return E(v, Vn(o), y);
        if (o.$$typeof === gl)
          return E(
            v,
            Gn(v, o),
            y
          );
        Ln(v, o);
      }
      return null;
    }
    function d(v, o, y, T) {
      var C = o !== null ? o.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return C !== null ? null : c(v, o, "" + y, T);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case At:
            return y.key === C ? f(v, o, y, T) : null;
          case ct:
            return y.key === C ? m(v, o, y, T) : null;
          case sl:
            return y = oe(y), d(v, o, y, T);
        }
        if (cl(y) || q(y))
          return C !== null ? null : g(v, o, y, T, null);
        if (typeof y.then == "function")
          return d(
            v,
            o,
            Vn(y),
            T
          );
        if (y.$$typeof === gl)
          return d(
            v,
            o,
            Gn(v, y),
            T
          );
        Ln(v, y);
      }
      return null;
    }
    function h(v, o, y, T, C) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return v = v.get(y) || null, c(o, v, "" + T, C);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case At:
            return v = v.get(
              T.key === null ? y : T.key
            ) || null, f(o, v, T, C);
          case ct:
            return v = v.get(
              T.key === null ? y : T.key
            ) || null, m(o, v, T, C);
          case sl:
            return T = oe(T), h(
              v,
              o,
              y,
              T,
              C
            );
        }
        if (cl(T) || q(T))
          return v = v.get(y) || null, g(o, v, T, C, null);
        if (typeof T.then == "function")
          return h(
            v,
            o,
            y,
            Vn(T),
            C
          );
        if (T.$$typeof === gl)
          return h(
            v,
            o,
            y,
            Gn(o, T),
            C
          );
        Ln(o, T);
      }
      return null;
    }
    function N(v, o, y, T) {
      for (var C = null, ll = null, j = o, G = o = 0, xl = null; j !== null && G < y.length; G++) {
        j.index > G ? (xl = j, j = null) : xl = j.sibling;
        var al = d(
          v,
          j,
          y[G],
          T
        );
        if (al === null) {
          j === null && (j = xl);
          break;
        }
        l && j && al.alternate === null && t(v, j), o = n(al, o, G), ll === null ? C = al : ll.sibling = al, ll = al, j = xl;
      }
      if (G === y.length)
        return a(v, j), F && ra(v, G), C;
      if (j === null) {
        for (; G < y.length; G++)
          j = E(v, y[G], T), j !== null && (o = n(
            j,
            o,
            G
          ), ll === null ? C = j : ll.sibling = j, ll = j);
        return F && ra(v, G), C;
      }
      for (j = e(j); G < y.length; G++)
        xl = h(
          j,
          v,
          G,
          y[G],
          T
        ), xl !== null && (l && (al = xl.alternate, al !== null && j.delete(al.key === null ? G : al.key)), o = n(
          xl,
          o,
          G
        ), ll === null ? C = xl : ll.sibling = xl, ll = xl);
      return l && j.forEach(function(Wa) {
        return t(v, Wa);
      }), F && ra(v, G), C;
    }
    function U(v, o, y, T) {
      if (y == null) throw Error(r(151));
      for (var C = null, ll = null, j = o, G = o = 0, xl = null, al = y.next(); j !== null && !al.done; G++, al = y.next()) {
        j.index > G ? (xl = j, j = null) : xl = j.sibling;
        var Wa = d(v, j, al.value, T);
        if (Wa === null) {
          j === null && (j = xl);
          break;
        }
        l && j && Wa.alternate === null && t(v, j), o = n(Wa, o, G), ll === null ? C = Wa : ll.sibling = Wa, ll = Wa, j = xl;
      }
      if (al.done)
        return a(v, j), F && ra(v, G), C;
      if (j === null) {
        for (; !al.done; G++, al = y.next())
          al = E(v, al.value, T), al !== null && (o = n(al, o, G), ll === null ? C = al : ll.sibling = al, ll = al);
        return F && ra(v, G), C;
      }
      for (j = e(j); !al.done; G++, al = y.next())
        al = h(j, v, G, al.value, T), al !== null && (l && (xl = al.alternate, xl !== null && j.delete(
          xl.key === null ? G : xl.key
        )), o = n(al, o, G), ll === null ? C = al : ll.sibling = al, ll = al);
      return l && j.forEach(function(Sh) {
        return t(v, Sh);
      }), F && ra(v, G), C;
    }
    function W(v, o, y, T) {
      if (typeof y == "object" && y !== null && y.type === ft && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case At:
            l: {
              for (var C = y.key; o !== null; ) {
                if (o.key === C) {
                  if (C = y.type, C === ft) {
                    if (o.tag === 7) {
                      a(
                        v,
                        o.sibling
                      ), T = u(
                        o,
                        y.props.children
                      ), Ca(T, y), T.return = v, v = T;
                      break l;
                    }
                  } else if (o.elementType === C || typeof C == "object" && C !== null && C.$$typeof === sl && oe(C) === o.type) {
                    a(
                      v,
                      o.sibling
                    ), T = u(o, y.props), Ca(T, y), T.return = v, v = T;
                    break l;
                  }
                  a(v, o);
                  break;
                } else t(v, o);
                o = o.sibling;
              }
              y.type === ft ? (T = ae(
                y.props.children,
                v.mode,
                T,
                y.key
              ), Ca(T, y), T.return = v, v = T) : (T = Hn(
                y.type,
                y.key,
                y.props,
                null,
                v.mode,
                T
              ), Ca(T, y), T.return = v, v = T);
            }
            return i(v);
          case ct:
            l: {
              for (C = y.key; o !== null; ) {
                if (o.key === C)
                  if (o.tag === 4 && o.stateNode.containerInfo === y.containerInfo && o.stateNode.implementation === y.implementation) {
                    a(
                      v,
                      o.sibling
                    ), T = u(o, y.children || []), T.return = v, v = T;
                    break l;
                  } else {
                    a(v, o);
                    break;
                  }
                else t(v, o);
                o = o.sibling;
              }
              T = Oc(y, v.mode, T), T.return = v, v = T;
            }
            return i(v);
          case sl:
            return y = oe(y), W(
              v,
              o,
              y,
              T
            );
        }
        if (cl(y))
          return N(
            v,
            o,
            y,
            T
          );
        if (q(y)) {
          if (C = q(y), typeof C != "function") throw Error(r(150));
          return y = C.call(y), U(
            v,
            o,
            y,
            T
          );
        }
        if (typeof y.then == "function")
          return W(
            v,
            o,
            Vn(y),
            T
          );
        if (y.$$typeof === gl)
          return W(
            v,
            o,
            Gn(v, y),
            T
          );
        Ln(v, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, o !== null && o.tag === 6 ? (a(v, o.sibling), T = u(o, y), T.return = v, v = T) : (a(v, o), T = zc(y, v.mode, T), T.return = v, v = T), i(v)) : a(v, o);
    }
    return function(v, o, y, T) {
      try {
        Uu = 0;
        var C = W(
          v,
          o,
          y,
          T
        );
        return Ge = null, C;
      } catch (j) {
        if (j === Be || j === Qn) throw j;
        var ll = st(29, j, null, v.mode);
        return ll.lanes = T, ll.return = v, ll;
      }
    };
  }
  var re = Is(!0), Ps = Is(!1), Ua = !1;
  function Hc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function jc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function pa(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Ra(l, t, a) {
    var e = l.updateQueue;
    if (e === null) return null;
    if (e = e.shared, (fl & 2) !== 0) {
      var u = e.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), e.pending = t, t = Rn(l), qs(l, null, a), t;
    }
    return pn(l, e, t, a), Rn(l);
  }
  function pu(l, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var e = t.lanes;
      e &= l.pendingLanes, a |= e, t.lanes = a, Xo(l, a);
    }
  }
  function xc(l, t) {
    var a = l.updateQueue, e = l.alternate;
    if (e !== null && (e = e.updateQueue, a === e)) {
      var u = null, n = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var i = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, a = a.next;
        } while (a !== null);
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      a = {
        baseState: e.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: e.shared,
        callbacks: e.callbacks
      }, l.updateQueue = a;
      return;
    }
    l = a.lastBaseUpdate, l === null ? a.firstBaseUpdate = t : l.next = t, a.lastBaseUpdate = t;
  }
  var qc = !1;
  function Ru() {
    if (qc) {
      var l = Ye;
      if (l !== null) throw l;
    }
  }
  function Hu(l, t, a, e) {
    qc = !1;
    var u = l.updateQueue;
    Ua = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var f = c, m = f.next;
      f.next = null, i === null ? n = m : i.next = m, i = f;
      var g = l.alternate;
      g !== null && (g = g.updateQueue, c = g.lastBaseUpdate, c !== i && (c === null ? g.firstBaseUpdate = m : c.next = m, g.lastBaseUpdate = f));
    }
    if (n !== null) {
      var E = u.baseState;
      i = 0, g = m = f = null, c = n;
      do {
        var d = c.lane & -536870913, h = d !== c.lane;
        if (h ? (P & d) === d : (e & d) === d) {
          d !== 0 && d === ce && (qc = !0), g !== null && (g = g.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var N = l, U = c;
            d = t;
            var W = a;
            switch (U.tag) {
              case 1:
                if (N = U.payload, typeof N == "function") {
                  E = N.call(W, E, d);
                  break l;
                }
                E = N;
                break l;
              case 3:
                N.flags = N.flags & -65537 | 128;
              case 0:
                if (N = U.payload, d = typeof N == "function" ? N.call(W, E, d) : N, d == null) break l;
                E = $({}, E, d);
                break l;
              case 2:
                Ua = !0;
            }
          }
          d = c.callback, d !== null && (l.flags |= 64, h && (l.flags |= 8192), h = u.callbacks, h === null ? u.callbacks = [d] : h.push(d));
        } else
          h = {
            lane: d,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, g === null ? (m = g = h, f = E) : g = g.next = h, i |= d;
        if (c = c.next, c === null) {
          if (c = u.shared.pending, c === null)
            break;
          h = c, c = h.next, h.next = null, u.lastBaseUpdate = h, u.shared.pending = null;
        }
      } while (!0);
      g === null && (f = E), u.baseState = f, u.firstBaseUpdate = m, u.lastBaseUpdate = g, n === null && (u.shared.lanes = 0), Ga |= i, l.lanes = i, l.memoizedState = E;
    }
  }
  function lr(l, t) {
    if (typeof l != "function")
      throw Error(r(191, l));
    l.call(t);
  }
  function tr(l, t) {
    var a = l.callbacks;
    if (a !== null)
      for (l.callbacks = null, l = 0; l < a.length; l++)
        lr(a[l], t);
  }
  var Ha = Lt(null), Kn = Lt(0);
  function ar(l, t) {
    l = Sa, Ol(Kn, l), Ol(Ha, t), Sa = l | t.baseLanes;
  }
  function Yc() {
    Ol(Kn, Sa), Ol(Ha, Ha.current);
  }
  function Bc() {
    Sa = Kn.current, Zl(Ha), Zl(Kn);
  }
  var Kl = Lt(null), Il = null;
  function ja(l) {
    var t = l.alternate;
    Ol(wl, wl.current & 1), Ol(Kl, l), Il === null && (t === null || Ha.current !== null || t.memoizedState !== null) && (Il = l);
  }
  function Gc(l) {
    Ol(wl, wl.current), Ol(Kl, l), Il === null && (Il = l);
  }
  function er(l) {
    l.tag === 22 ? (Ol(wl, wl.current), Ol(Kl, l), Il === null && (Il = l)) : xa();
  }
  function xa() {
    Ol(wl, wl.current), Ol(Kl, Kl.current);
  }
  function Tt(l) {
    Zl(Kl), Il === l && (Il = null), Zl(wl);
  }
  var wl = Lt(0);
  function ju(l, t) {
    Ol(Kl, Kl.current), Ol(wl, t);
  }
  function Xc(l) {
    Zl(wl), Zl(Kl), Il === l && (Il = null);
  }
  function wn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || oo(a) || so(a)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var ma = 0, J = null, Sl = null, Hl = null, Jn = !1, Xe = !1, de = !1, Wn = 0, xu = 0, Qe = null, Gm = 0;
  function Cl() {
    throw Error(r(321));
  }
  function Qc(l, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < l.length; a++)
      if (!bt(l[a], t[a])) return !1;
    return !0;
  }
  function Zc(l, t, a, e, u, n) {
    return ma = n, J = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, H.H = l === null || l.memoizedState === null ? Xr : Qr, de = !1, n = a(e, u), de = !1, Xe && (n = nr(
      t,
      a,
      e,
      u
    )), ur(l), n;
  }
  function ur(l) {
    H.H = ti;
    var t = Sl !== null && Sl.next !== null;
    if (ma = 0, Hl = Sl = J = null, Jn = !1, xu = 0, Qe = null, t) throw Error(r(300));
    l === null || jl || (l = l.dependencies, l !== null && Bn(l) && (jl = !0));
  }
  function nr(l, t, a, e) {
    J = l;
    var u = 0;
    do {
      if (Xe && (Qe = null), xu = 0, Xe = !1, 25 <= u) throw Error(r(301));
      if (u += 1, Hl = Sl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      H.H = Jm, n = t(a, e);
    } while (Xe);
    return n;
  }
  function Xm() {
    var l = H.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? qu(t) : t, l = l.useState()[0], (Sl !== null ? Sl.memoizedState : null) !== l && (J.flags |= 1024), t;
  }
  function Vc() {
    var l = Wn !== 0;
    return Wn = 0, l;
  }
  function Lc(l, t, a) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~a;
  }
  function Kc(l) {
    if (Jn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Jn = !1;
    }
    ma = 0, Hl = Sl = J = null, Xe = !1, xu = Wn = 0, Qe = null;
  }
  function ut() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Hl === null ? J.memoizedState = Hl = l : Hl = Hl.next = l, Hl;
  }
  function pl() {
    if (Sl === null) {
      var l = J.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = Sl.next;
    var t = Hl === null ? J.memoizedState : Hl.next;
    if (t !== null)
      Hl = t, Sl = l;
    else {
      if (l === null)
        throw J.alternate === null ? Error(r(467)) : Error(r(310));
      Sl = l, l = {
        memoizedState: Sl.memoizedState,
        baseState: Sl.baseState,
        baseQueue: Sl.baseQueue,
        queue: Sl.queue,
        next: null
      }, Hl === null ? J.memoizedState = Hl = l : Hl = Hl.next = l;
    }
    return Hl;
  }
  function $n() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function qu(l) {
    var t = xu;
    return xu += 1, Qe === null && (Qe = []), l = $s(Qe, l, t), t = J, (Hl === null ? t.memoizedState : Hl.next) === null && (t = t.alternate, H.H = t === null || t.memoizedState === null ? Xr : Qr), l;
  }
  function Fn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return qu(l);
      if (l.$$typeof === O) return;
      if (l.$$typeof === gl) return Ll(l);
    }
    throw Error(r(438, String(l)));
  }
  function wc(l) {
    var t = null, a = J.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var e = J.alternate;
      e !== null && (e = e.updateQueue, e !== null && (e = e.memoCache, e != null && (t = {
        data: e.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = $n(), J.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(l), e = 0; e < l; e++)
        a[e] = $a;
    return t.index++, a;
  }
  function ya(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function kn(l) {
    var t = pl();
    return Jc(t, Sl, l);
  }
  function Jc(l, t, a) {
    var e = l.queue;
    if (e === null) throw Error(r(311));
    e.lastRenderedReducer = a;
    var u = l.baseQueue, n = e.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      t.baseQueue = u = n, e.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var c = i = null, f = null, m = t, g = !1;
      do {
        var E = m.lane & -536870913;
        if (E !== m.lane ? (P & E) === E : (ma & E) === E) {
          var d = m.revertLane;
          if (d === 0)
            f !== null && (f = f.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }), E === ce && (g = !0);
          else if ((ma & d) === d) {
            m = m.next, d === ce && (g = !0);
            continue;
          } else
            E = {
              lane: 0,
              revertLane: m.revertLane,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }, f === null ? (c = f = E, i = n) : f = f.next = E, J.lanes |= d, Ga |= d;
          E = m.action, de && a(n, E), n = m.hasEagerState ? m.eagerState : a(n, E);
        } else
          d = {
            lane: E,
            revertLane: m.revertLane,
            gesture: m.gesture,
            action: m.action,
            hasEagerState: m.hasEagerState,
            eagerState: m.eagerState,
            next: null
          }, f === null ? (c = f = d, i = n) : f = f.next = d, J.lanes |= E, Ga |= E;
        m = m.next;
      } while (m !== null && m !== t);
      if (f === null ? i = n : f.next = c, !bt(n, l.memoizedState) && (jl = !0, g && (a = Ye, a !== null)))
        throw a;
      l.memoizedState = n, l.baseState = i, l.baseQueue = f, e.lastRenderedState = n;
    }
    return u === null && (e.lanes = 0), [l.memoizedState, e.dispatch];
  }
  function Wc(l) {
    var t = pl(), a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = l;
    var e = a.dispatch, u = a.pending, n = t.memoizedState;
    if (u !== null) {
      a.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      bt(n, t.memoizedState) || (jl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), a.lastRenderedState = n;
    }
    return [n, e];
  }
  function ir(l, t, a) {
    var e = J, u = pl(), n = F;
    if (n) {
      if (a === void 0) throw Error(r(407));
      a = a();
    } else a = t();
    var i = !bt(
      (Sl || u).memoizedState,
      a
    );
    if (i && (u.memoizedState = a, jl = !0), u = u.queue, kc(or.bind(null, e, u, l), [
      l
    ]), l = u.getSnapshot !== t || i || Hl !== null && (Hl.memoizedState.tag & 1) !== 0, Ze(
      l ? 9 : 8,
      { destroy: void 0 },
      fr.bind(null, e, u, a, t),
      null
    ), l) {
      if (e.flags |= 2048, Tl === null) throw Error(r(349));
      n || (ma & 127) !== 0 || cr(e, t, a);
    }
    return a;
  }
  function cr(l, t, a) {
    l.flags |= 16384, l = { getSnapshot: t, value: a }, t = J.updateQueue, t === null ? (t = $n(), J.updateQueue = t, t.stores = [l]) : (a = t.stores, a === null ? t.stores = [l] : a.push(l));
  }
  function fr(l, t, a, e) {
    t.value = a, t.getSnapshot = e, sr(t) && rr(l);
  }
  function or(l, t, a) {
    return a(function() {
      sr(t) && rr(l);
    });
  }
  function sr(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var a = t();
      return !bt(l, a);
    } catch {
      return !0;
    }
  }
  function rr(l) {
    var t = te(l, 2);
    t !== null && mt(t, l, 2);
  }
  function $c(l) {
    var t = ut();
    if (typeof l == "function") {
      var a = l;
      if (l = a(), de) {
        za(!0);
        try {
          a();
        } finally {
          za(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ya,
      lastRenderedState: l
    }, t;
  }
  function dr(l, t, a, e) {
    return l.baseState = a, Jc(
      l,
      Sl,
      typeof e == "function" ? e : ya
    );
  }
  function Qm(l, t, a, e, u) {
    if (li(l)) throw Error(r(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: u,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      H.T !== null ? a(!0) : n.isTransition = !1, e(n), a = t.pending, a === null ? (n.next = t.pending = n, vr(t, n)) : (n.next = a.next, t.pending = a.next = n);
    }
  }
  function vr(l, t) {
    var a = t.action, e = t.payload, u = l.state;
    if (t.isTransition) {
      var n = H.T, i = {};
      i.types = n !== null ? n.types : null, H.T = i;
      try {
        var c = a(u, e), f = H.S;
        f !== null && f(i, c), mr(l, t, c);
      } catch (m) {
        Fc(l, t, m);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), H.T = n;
      }
    } else
      try {
        n = a(u, e), mr(l, t, n);
      } catch (m) {
        Fc(l, t, m);
      }
  }
  function mr(l, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(e) {
        yr(l, t, e);
      },
      function(e) {
        return Fc(l, t, e);
      }
    ) : yr(l, t, a);
  }
  function yr(l, t, a) {
    t.status = "fulfilled", t.value = a, hr(t), l.state = a, t = l.pending, t !== null && (a = t.next, a === t ? l.pending = null : (a = a.next, t.next = a, vr(l, a)));
  }
  function Fc(l, t, a) {
    var e = l.pending;
    if (l.pending = null, e !== null) {
      e = e.next;
      do
        t.status = "rejected", t.reason = a, hr(t), t = t.next;
      while (t !== e);
    }
    l.action = null;
  }
  function hr(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function gr(l, t) {
    return t;
  }
  function Sr(l, t) {
    if (F) {
      var a = Tl.formState;
      if (a !== null) {
        l: {
          var e = J;
          if (F) {
            if (_l) {
              t: {
                for (var u = _l, n = Rt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = jt(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                _l = jt(
                  u.nextSibling
                ), e = u.data === "F!";
                break l;
              }
            }
            Da(e);
          }
          e = !1;
        }
        e && (t = a[0]);
      }
    }
    return a = ut(), a.memoizedState = a.baseState = t, e = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: gr,
      lastRenderedState: t
    }, a.queue = e, a = Yr.bind(
      null,
      J,
      e
    ), e.dispatch = a, e = $c(!1), n = af.bind(
      null,
      J,
      !1,
      e.queue
    ), e = ut(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, e.queue = u, a = Qm.bind(
      null,
      J,
      u,
      n,
      a
    ), u.dispatch = a, e.memoizedState = l, [t, a, !1];
  }
  function br(l) {
    var t = pl();
    return Tr(t, Sl, l);
  }
  function Tr(l, t, a) {
    if (t = Jc(
      l,
      t,
      gr
    )[0], l = kn(ya)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var e = qu(t);
      } catch (i) {
        throw i === Be ? Qn : i;
      }
    else e = t;
    t = pl();
    var u = t.queue, n = u.dispatch;
    return a !== t.memoizedState && (J.flags |= 2048, Ze(
      9,
      { destroy: void 0 },
      Zm.bind(null, u, a),
      null
    )), [e, n, l];
  }
  function Zm(l, t) {
    l.action = t;
  }
  function Er(l) {
    var t = pl(), a = Sl;
    if (a !== null)
      return Tr(t, a, l);
    pl(), t = t.memoizedState, a = pl();
    var e = a.queue.dispatch;
    return a.memoizedState = l, [t, e, !1];
  }
  function Ze(l, t, a, e) {
    return l = { tag: l, create: a, deps: e, inst: t, next: null }, t = J.updateQueue, t === null && (t = $n(), J.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = l.next = l : (e = a.next, a.next = l, l.next = e, t.lastEffect = l), l;
  }
  function zr() {
    return pl().memoizedState;
  }
  function In(l, t, a, e) {
    var u = ut();
    J.flags |= l, u.memoizedState = Ze(
      1 | t,
      { destroy: void 0 },
      a,
      e === void 0 ? null : e
    );
  }
  function Pn(l, t, a, e) {
    var u = pl();
    e = e === void 0 ? null : e;
    var n = u.memoizedState.inst;
    Sl !== null && e !== null && Qc(e, Sl.memoizedState.deps) ? u.memoizedState = Ze(t, n, a, e) : (J.flags |= l, u.memoizedState = Ze(
      1 | t,
      n,
      a,
      e
    ));
  }
  function Or(l, t) {
    In(8390656, 8, l, t);
  }
  function kc(l, t) {
    Pn(2048, 8, l, t);
  }
  function Vm(l) {
    J.flags |= 4;
    var t = J.updateQueue;
    if (t === null)
      t = $n(), J.updateQueue = t, t.events = [l];
    else {
      var a = t.events;
      a === null ? t.events = [l] : a.push(l);
    }
  }
  function _r(l) {
    var t = pl().memoizedState;
    return Vm({ ref: t, nextImpl: l }), function() {
      if ((fl & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Nr(l, t) {
    return Pn(4, 2, l, t);
  }
  function Ar(l, t) {
    return Pn(4, 4, l, t);
  }
  function Dr(l, t) {
    if (typeof t == "function") {
      l = l();
      var a = t(l);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function Mr(l, t, a) {
    a = a != null ? a.concat([l]) : null, Pn(4, 4, Dr.bind(null, t, l), a);
  }
  function Ic() {
  }
  function Cr(l, t) {
    var a = pl();
    t = t === void 0 ? null : t;
    var e = a.memoizedState;
    return t !== null && Qc(t, e[1]) ? e[0] : (a.memoizedState = [l, t], l);
  }
  function Ur(l, t) {
    var a = pl();
    t = t === void 0 ? null : t;
    var e = a.memoizedState;
    if (t !== null && Qc(t, e[1]))
      return e[0];
    if (e = l(), de) {
      za(!0);
      try {
        l();
      } finally {
        za(!1);
      }
    }
    return a.memoizedState = [e, t], e;
  }
  function Pc(l, t, a) {
    return a === void 0 || (ma & 1073741824) !== 0 && (P & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = a, l = X0(), J.lanes |= l, Ga |= l, a);
  }
  function pr(l, t, a, e) {
    return bt(a, t) ? a : Ha.current !== null ? (l = Pc(l, a, e), bt(l, t) || (jl = !0), l) : (ma & 106) === 0 || (ma & 1073741824) !== 0 && (P & 261930) === 0 ? (jl = !0, l.memoizedState = a) : (l = X0(), J.lanes |= l, Ga |= l, t);
  }
  function Rr(l, t, a, e, u) {
    var n = Z.p;
    Z.p = n !== 0 && 8 > n ? n : 8;
    var i = H.T, c = {};
    c.types = i !== null ? i.types : null, H.T = c, af(l, !1, t, a);
    try {
      var f = u(), m = H.S;
      if (m !== null && m(c, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var g = Bm(
          f,
          e
        );
        Yu(
          l,
          t,
          g,
          _t(l)
        );
      } else
        Yu(
          l,
          t,
          e,
          _t(l)
        );
    } catch (E) {
      Yu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: E },
        _t()
      );
    } finally {
      Z.p = n, i !== null && c.types !== null && (i.types = c.types), H.T = i;
    }
  }
  function Lm() {
  }
  function lf(l, t, a, e) {
    if (l.tag !== 5) throw Error(r(476));
    var u = Hr(l).queue;
    Rr(
      l,
      u,
      t,
      ua,
      a === null ? Lm : function() {
        return jr(l), a(e);
      }
    );
  }
  function Hr(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ua,
      baseState: ua,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ya,
        lastRenderedState: ua
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ya,
        lastRenderedState: a
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function jr(l) {
    var t = Hr(l);
    t.next === null && (t = l.alternate.memoizedState), Yu(
      l,
      t.next.queue,
      {},
      _t()
    );
  }
  function tf() {
    return Ll(cu);
  }
  function xr() {
    return pl().memoizedState;
  }
  function qr() {
    return pl().memoizedState;
  }
  function Km(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = _t();
          l = pa(a);
          var e = Ra(t, l, a);
          e !== null && (mt(e, t, a), pu(e, t, a)), t = { cache: Cc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function wm(l, t, a) {
    var e = _t();
    a = {
      lane: e,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, li(l) ? Br(t, a) : (a = Tc(l, t, a, e), a !== null && (mt(a, l, e), Gr(a, t, e)));
  }
  function Yr(l, t, a) {
    var e = _t();
    Yu(l, t, a, e);
  }
  function Yu(l, t, a, e) {
    var u = {
      lane: e,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (li(l)) Br(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, c = n(i, a);
          if (u.hasEagerState = !0, u.eagerState = c, bt(c, i))
            return pn(l, t, u, 0), Tl === null && Un(), !1;
        } catch {
        }
      if (a = Tc(l, t, u, e), a !== null)
        return mt(a, l, e), Gr(a, t, e), !0;
    }
    return !1;
  }
  function af(l, t, a, e) {
    if (e = {
      lane: 2,
      revertLane: Jf(),
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, li(l)) {
      if (t) throw Error(r(479));
    } else
      t = Tc(
        l,
        a,
        e,
        2
      ), t !== null && mt(t, l, 2);
  }
  function li(l) {
    var t = l.alternate;
    return l === J || t !== null && t === J;
  }
  function Br(l, t) {
    Xe = Jn = !0;
    var a = l.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), l.pending = t;
  }
  function Gr(l, t, a) {
    if ((a & 4194048) !== 0) {
      var e = t.lanes;
      e &= l.pendingLanes, a |= e, t.lanes = a, Xo(l, a);
    }
  }
  var ti = {
    readContext: Ll,
    use: Fn,
    useCallback: Cl,
    useContext: Cl,
    useEffect: Cl,
    useImperativeHandle: Cl,
    useLayoutEffect: Cl,
    useInsertionEffect: Cl,
    useMemo: Cl,
    useReducer: Cl,
    useRef: Cl,
    useState: Cl,
    useDebugValue: Cl,
    useDeferredValue: Cl,
    useTransition: Cl,
    useSyncExternalStore: Cl,
    useId: Cl,
    useHostTransitionStatus: Cl,
    useFormState: Cl,
    useActionState: Cl,
    useOptimistic: Cl,
    useMemoCache: Cl,
    useCacheRefresh: Cl,
    useEffectEvent: Cl
  }, Xr = {
    readContext: Ll,
    use: Fn,
    useCallback: function(l, t) {
      return ut().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Ll,
    useEffect: Or,
    useImperativeHandle: function(l, t, a) {
      a = a != null ? a.concat([l]) : null, In(
        4194308,
        4,
        Dr.bind(null, t, l),
        a
      );
    },
    useLayoutEffect: function(l, t) {
      return In(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      In(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var a = ut();
      t = t === void 0 ? null : t;
      var e = l();
      if (de) {
        za(!0);
        try {
          l();
        } finally {
          za(!1);
        }
      }
      return a.memoizedState = [e, t], e;
    },
    useReducer: function(l, t, a) {
      var e = ut();
      if (a !== void 0) {
        var u = a(t);
        if (de) {
          za(!0);
          try {
            a(t);
          } finally {
            za(!1);
          }
        }
      } else u = t;
      return e.memoizedState = e.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, e.queue = l, l = l.dispatch = wm.bind(
        null,
        J,
        l
      ), [e.memoizedState, l];
    },
    useRef: function(l) {
      var t = ut();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = $c(l);
      var t = l.queue, a = Yr.bind(null, J, t);
      return t.dispatch = a, [l.memoizedState, a];
    },
    useDebugValue: Ic,
    useDeferredValue: function(l, t) {
      var a = ut();
      return Pc(a, l, t);
    },
    useTransition: function() {
      var l = $c(!1);
      return l = Rr.bind(
        null,
        J,
        l.queue,
        !0,
        !1
      ), ut().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, a) {
      var e = J, u = ut();
      if (F) {
        if (a === void 0)
          throw Error(r(407));
        a = a();
      } else {
        if (a = t(), Tl === null)
          throw Error(r(349));
        (P & 127) !== 0 || cr(e, t, a);
      }
      u.memoizedState = a;
      var n = { value: a, getSnapshot: t };
      return u.queue = n, Or(or.bind(null, e, n, l), [
        l
      ]), e.flags |= 2048, Ze(
        9,
        { destroy: void 0 },
        fr.bind(
          null,
          e,
          n,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var l = ut(), t = Tl.identifierPrefix;
      if (F) {
        var a = Wt, e = Jt;
        a = (e & ~(1 << 32 - gt(e) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Wn++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = Gm++, t = "_" + t + "r_" + a.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: tf,
    useFormState: Sr,
    useActionState: Sr,
    useOptimistic: function(l) {
      var t = ut();
      t.memoizedState = t.baseState = l;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = af.bind(
        null,
        J,
        !0,
        a
      ), a.dispatch = t, [l, t];
    },
    useMemoCache: wc,
    useCacheRefresh: function() {
      return ut().memoizedState = Km.bind(
        null,
        J
      );
    },
    useEffectEvent: function(l) {
      var t = ut(), a = { impl: l };
      return t.memoizedState = a, function() {
        if ((fl & 2) !== 0)
          throw Error(r(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Qr = {
    readContext: Ll,
    use: Fn,
    useCallback: Cr,
    useContext: Ll,
    useEffect: kc,
    useImperativeHandle: Mr,
    useInsertionEffect: Nr,
    useLayoutEffect: Ar,
    useMemo: Ur,
    useReducer: kn,
    useRef: zr,
    useState: function() {
      return kn(ya);
    },
    useDebugValue: Ic,
    useDeferredValue: function(l, t) {
      var a = pl();
      return pr(
        a,
        Sl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = kn(ya)[0], t = pl().memoizedState;
      return [
        typeof l == "boolean" ? l : qu(l),
        t
      ];
    },
    useSyncExternalStore: ir,
    useId: xr,
    useHostTransitionStatus: tf,
    useFormState: br,
    useActionState: br,
    useOptimistic: function(l, t) {
      var a = pl();
      return dr(a, Sl, l, t);
    },
    useMemoCache: wc,
    useCacheRefresh: qr,
    useEffectEvent: _r
  }, Jm = {
    readContext: Ll,
    use: Fn,
    useCallback: Cr,
    useContext: Ll,
    useEffect: kc,
    useImperativeHandle: Mr,
    useInsertionEffect: Nr,
    useLayoutEffect: Ar,
    useMemo: Ur,
    useReducer: Wc,
    useRef: zr,
    useState: function() {
      return Wc(ya);
    },
    useDebugValue: Ic,
    useDeferredValue: function(l, t) {
      var a = pl();
      return Sl === null ? Pc(a, l, t) : pr(
        a,
        Sl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Wc(ya)[0], t = pl().memoizedState;
      return [
        typeof l == "boolean" ? l : qu(l),
        t
      ];
    },
    useSyncExternalStore: ir,
    useId: xr,
    useHostTransitionStatus: tf,
    useFormState: Er,
    useActionState: Er,
    useOptimistic: function(l, t) {
      var a = pl();
      return Sl !== null ? dr(a, Sl, l, t) : (a.baseState = l, [l, a.queue.dispatch]);
    },
    useMemoCache: wc,
    useCacheRefresh: qr,
    useEffectEvent: _r
  };
  function ef(l, t, a, e) {
    t = l.memoizedState, a = a(e, t), a = a == null ? t : $({}, t, a), l.memoizedState = a, l.lanes === 0 && (l.updateQueue.baseState = a);
  }
  var uf = {
    enqueueSetState: function(l, t, a) {
      l = l._reactInternals;
      var e = _t(), u = pa(e);
      u.payload = t, a != null && (u.callback = a), t = Ra(l, u, e), t !== null && (mt(t, l, e), pu(t, l, e));
    },
    enqueueReplaceState: function(l, t, a) {
      l = l._reactInternals;
      var e = _t(), u = pa(e);
      u.tag = 1, u.payload = t, a != null && (u.callback = a), t = Ra(l, u, e), t !== null && (mt(t, l, e), pu(t, l, e));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var a = _t(), e = pa(a);
      e.tag = 2, t != null && (e.callback = t), t = Ra(l, e, a), t !== null && (mt(t, l, a), pu(t, l, a));
    }
  };
  function Zr(l, t, a, e, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(e, n, i) : t.prototype && t.prototype.isPureReactComponent ? !Ou(a, e) || !Ou(u, n) : !0;
  }
  function Vr(l, t, a, e) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, e), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, e), t.state !== l && uf.enqueueReplaceState(t, t.state, null);
  }
  function ve(l, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var e in t)
        e !== "ref" && (a[e] = t[e]);
    }
    if (l = l.defaultProps) {
      a === t && (a = $({}, a));
      for (var u in l)
        a[u] === void 0 && (a[u] = l[u]);
    }
    return a;
  }
  function Lr(l) {
    Cn(l);
  }
  function Kr(l) {
    console.error(l);
  }
  function wr(l) {
    Cn(l);
  }
  function ai(l, t) {
    try {
      var a = l.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function Jr(l, t, a) {
    try {
      var e = l.onCaughtError;
      e(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function nf(l, t, a) {
    return a = pa(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      ai(l, t);
    }, a;
  }
  function Wr(l) {
    return l = pa(l), l.tag = 3, l;
  }
  function $r(l, t, a, e) {
    var u = a.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = e.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        Jr(t, a, e);
      };
    }
    var i = a.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      Jr(t, a, e), typeof u != "function" && (Xa === null ? Xa = /* @__PURE__ */ new Set([this]) : Xa.add(this));
      var c = e.stack;
      this.componentDidCatch(e.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Wm(l, t, a, e, u) {
    if (a.flags |= 32768, e !== null && typeof e == "object" && typeof e.then == "function") {
      if (t = a.alternate, t !== null && ne(
        t,
        a,
        u,
        !0
      ), a = Kl.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return Il === null ? Oi() : a.alternate === null && Ul === 0 && (Ul = 3), a.flags &= -257, a.flags |= 65536, a.lanes = u, e === Zn ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([e]) : t.add(e), Lf(l, e, u)), !1;
          case 22:
            return a.flags |= 65536, e === Zn ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([e])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([e]) : a.add(e)), Lf(l, e, u)), !1;
        }
        throw Error(r(435, a.tag));
      }
      return Lf(l, e, u), Oi(), !1;
    }
    if (F)
      return t = Kl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, e !== Nc && (l = Error(r(422), { cause: e }), Au(Ct(l, a)))) : (e !== Nc && (t = Error(r(423), {
        cause: e
      }), Au(
        Ct(t, a)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, e = Ct(e, a), u = nf(
        l.stateNode,
        e,
        u
      ), xc(l, u), Ul !== 4 && (Ul = 2)), !1;
    var n = Error(r(520), { cause: e });
    if (n = Ct(n, a), Ku === null ? Ku = [n] : Ku.push(n), Ul !== 4 && (Ul = 2), t === null) return !0;
    e = Ct(e, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, l = u & -u, a.lanes |= l, l = nf(a.stateNode, e, l), xc(a, l), !1;
        case 1:
          if (t = a.type, n = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Xa === null || !Xa.has(n))))
            return a.flags |= 65536, u &= -u, a.lanes |= u, u = Wr(u), $r(
              u,
              l,
              a,
              e
            ), xc(a, u), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var cf = Error(r(461)), jl = !1;
  function ql(l, t, a, e) {
    t.child = l === null ? Ps(t, null, a, e) : re(
      t,
      l.child,
      a,
      e
    );
  }
  function Fr(l, t, a, e, u) {
    a = a.render;
    var n = t.ref;
    if ("ref" in e) {
      var i = {};
      for (var c in e)
        c !== "ref" && (i[c] = e[c]);
    } else i = e;
    return ie(t), e = Zc(
      l,
      t,
      a,
      i,
      n,
      u
    ), c = Vc(), l !== null && !jl ? (Lc(l, t, u), ha(l, t, u)) : (F && c && xn(t), t.flags |= 1, ql(l, t, e, u), t.child);
  }
  function kr(l, t, a, e, u) {
    if (l === null) {
      var n = a.type;
      return typeof n == "function" && !Ec(n) && n.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = n, Ir(
        l,
        t,
        n,
        e,
        u
      )) : (l = Hn(
        a.type,
        null,
        e,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !yf(l, u)) {
      var i = n.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Ou, a(i, e) && l.ref === t.ref)
        return ha(l, t, u);
    }
    return t.flags |= 1, l = sa(n, e), l.ref = t.ref, l.return = t, t.child = l;
  }
  function Ir(l, t, a, e, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Ou(n, e) && l.ref === t.ref)
        if (jl = !1, t.pendingProps = e = n, yf(l, u))
          (l.flags & 131072) !== 0 && (jl = !0);
        else
          return t.lanes = l.lanes, ha(l, t, u);
    }
    return ff(
      l,
      t,
      a,
      e,
      u
    );
  }
  function Pr(l, t, a, e) {
    var u = e.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | a : a, l !== null) {
          for (e = t.child = l.child, u = 0; e !== null; )
            u = u | e.lanes | e.childLanes, e = e.sibling;
          e = u & ~n;
        } else e = 0, t.child = null;
        return l0(
          l,
          t,
          n,
          a,
          e
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Xn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? ar(t, n) : Yc(), er(t);
      else
        return e = t.lanes = 536870912, l0(
          l,
          t,
          n !== null ? n.baseLanes | a : a,
          a,
          e
        );
    } else
      n !== null ? (Xn(t, n.cachePool), ar(t, n), xa(), t.memoizedState = null) : (l !== null && Xn(t, null), Yc(), xa());
    return ql(l, t, u, a), t.child;
  }
  function Bu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function l0(l, t, a, e, u) {
    var n = pc();
    return n = n === null ? null : { parent: Rl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: a,
      cachePool: n
    }, l !== null && Xn(t, null), Yc(), er(t), l !== null && ne(l, t, e, !0), t.childLanes = u, null;
  }
  function ei(l, t) {
    return t = ui(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function t0(l, t, a) {
    return re(t, l.child, null, a), l = ei(t, t.pendingProps), l.flags |= 2, Tt(t), t.memoizedState = null, l;
  }
  function $m(l, t, a) {
    var e = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (F) {
        if (e.mode === "hidden")
          return l = ei(t, e), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Bu(null, l);
        if (Gc(t), (l = _l) ? (l = Dd(
          l,
          Rt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Na !== null ? { id: Jt, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Bs(l), a.return = t, t.child = a, Gl = t, _l = null)) : l = null, l === null) throw Da(t);
        return t.lanes = 536870912, null;
      }
      return ei(t, e);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Gc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = t0(
            l,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (jl || ne(l, t, a, !1), u = (a & l.childLanes) !== 0, jl || u) {
        if (Ha.current === null) {
          if (e = Tl, e !== null && (i = Qo(e, a), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, te(l, i), mt(e, l, i), cf;
          Oi();
        }
        t = t0(
          l,
          t,
          a
        );
      } else
        l = n.treeContext, _l = jt(i.nextSibling), Gl = t, F = !0, Aa = null, Rt = !1, l !== null && Qs(t, l), t = ei(t, e), t.flags |= 134221824;
      return t;
    }
    return l = sa(l.child, {
      mode: e.mode,
      children: e.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Ve(l, t) {
    var a = t.ref;
    if (a === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(r(284));
      (l === null || l.ref !== a) && (t.flags |= 4194816);
    }
  }
  function ff(l, t, a, e, u) {
    return ie(t), a = Zc(
      l,
      t,
      a,
      e,
      void 0,
      u
    ), e = Vc(), l !== null && !jl ? (Lc(l, t, u), ha(l, t, u)) : (F && e && xn(t), t.flags |= 1, ql(l, t, a, u), t.child);
  }
  function a0(l, t, a, e, u, n) {
    return ie(t), t.updateQueue = null, a = nr(
      t,
      e,
      a,
      u
    ), ur(l), e = Vc(), l !== null && !jl ? (Lc(l, t, n), ha(l, t, n)) : (F && e && xn(t), t.flags |= 1, ql(l, t, a, n), t.child);
  }
  function e0(l, t, a, e, u) {
    if (ie(t), t.stateNode === null) {
      var n = He, i = a.contextType;
      typeof i == "object" && i !== null && (n = Ll(i)), n = new a(e, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = uf, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = e, n.state = t.memoizedState, n.refs = {}, Hc(t), i = a.contextType, n.context = typeof i == "object" && i !== null ? Ll(i) : He, n.state = t.memoizedState, i = a.getDerivedStateFromProps, typeof i == "function" && (ef(
        t,
        a,
        i,
        e
      ), n.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && uf.enqueueReplaceState(n, n.state, null), Hu(t, e, n, u), Ru(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, f = ve(a, c);
      n.props = f;
      var m = n.context, g = a.contextType;
      i = He, typeof g == "object" && g !== null && (i = Ll(g));
      var E = a.getDerivedStateFromProps;
      g = typeof E == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, g || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || m !== i) && Vr(
        t,
        n,
        e,
        i
      ), Ua = !1;
      var d = t.memoizedState;
      n.state = d, Hu(t, e, n, u), Ru(), m = t.memoizedState, c || d !== m || Ua ? (typeof E == "function" && (ef(
        t,
        a,
        E,
        e
      ), m = t.memoizedState), (f = Ua || Zr(
        t,
        a,
        f,
        e,
        d,
        m,
        i
      )) ? (g || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = e, t.memoizedState = m), n.props = e, n.state = m, n.context = i, e = f) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !1);
    } else {
      n = t.stateNode, jc(l, t), i = t.memoizedProps, g = ve(a, i), n.props = g, E = t.pendingProps, d = n.context, m = a.contextType, f = He, typeof m == "object" && m !== null && (f = Ll(m)), c = a.getDerivedStateFromProps, (m = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== E || d !== f) && Vr(
        t,
        n,
        e,
        f
      ), Ua = !1, d = t.memoizedState, n.state = d, Hu(t, e, n, u), Ru();
      var h = t.memoizedState;
      i !== E || d !== h || Ua || l !== null && l.dependencies !== null && Bn(l.dependencies) ? (typeof c == "function" && (ef(
        t,
        a,
        c,
        e
      ), h = t.memoizedState), (g = Ua || Zr(
        t,
        a,
        g,
        e,
        d,
        h,
        f
      ) || l !== null && l.dependencies !== null && Bn(l.dependencies)) ? (m || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(e, h, f), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        e,
        h,
        f
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), t.memoizedProps = e, t.memoizedState = h), n.props = e, n.state = h, n.context = f, e = g) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), e = !1);
    }
    return n = e, Ve(l, t), e = (t.flags & 128) !== 0, n || e ? (n = t.stateNode, a = e && typeof a.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && e ? (t.child = re(
      t,
      l.child,
      null,
      u
    ), t.child = re(
      t,
      null,
      a,
      u
    )) : ql(l, t, a, u), t.memoizedState = n.state, l = t.child) : l = ha(
      l,
      t,
      u
    ), l;
  }
  function u0(l, t, a, e) {
    return ee(), t.flags |= 256, ql(l, t, a, e), t.child;
  }
  var of = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function sf(l) {
    return { baseLanes: l, cachePool: Js() };
  }
  function rf(l, t, a) {
    return l = l !== null ? l.childLanes & ~a : 0, t && (l |= Ot), l;
  }
  function n0(l, t, a) {
    var e = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (wl.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (F) {
        if (u ? ja(t) : xa(), (l = _l) ? (l = Dd(
          l,
          Rt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Na !== null ? { id: Jt, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Bs(l), a.return = t, t.child = a, Gl = t, _l = null)) : l = null, l === null) throw Da(t);
        return so(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = e.children, e = e.fallback, u ? (xa(), u = t.mode, n = ui(
        { mode: "hidden", children: n },
        u
      ), e = ae(
        e,
        u,
        a,
        null
      ), n.return = t, e.return = t, n.sibling = e, t.child = n, e = t.child, e.memoizedState = sf(a), e.childLanes = rf(
        l,
        i,
        a
      ), t.memoizedState = of, Bu(null, e)) : (ja(t), df(t, n));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var f = c.dehydrated;
      if (f !== null)
        return Fm(
          l,
          t,
          n,
          i,
          e,
          f,
          c,
          a
        );
    }
    return u ? (xa(), u = e.fallback, n = t.mode, c = l.child, f = c.sibling, e = sa(c, {
      mode: "hidden",
      children: e.children
    }), e.subtreeFlags = c.subtreeFlags & 1206910976, f !== null ? u = sa(f, u) : (u = ae(
      u,
      n,
      a,
      null
    ), u.flags |= 2), u.return = t, e.return = t, e.sibling = u, t.child = e, Bu(null, e), e = t.child, u = l.child.memoizedState, u === null ? u = sf(a) : (n = u.cachePool, n !== null ? (c = Rl._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = Js(), u = {
      baseLanes: u.baseLanes | a,
      cachePool: n
    }), e.memoizedState = u, e.childLanes = rf(
      l,
      i,
      a
    ), t.memoizedState = of, Bu(l.child, e)) : (ja(t), a = l.child, l = a.sibling, a = sa(a, {
      mode: "visible",
      children: e.children
    }), a.return = t, a.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = a, t.memoizedState = null, a);
  }
  function df(l, t) {
    return t = ui(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ui(l, t) {
    return l = st(22, l, null, t), l.lanes = 0, l;
  }
  function ni(l, t, a) {
    return re(t, l.child, null, a), l = df(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Fm(l, t, a, e, u, n, i, c) {
    if (a)
      return t.flags & 256 ? (ja(t), t.flags &= -257, ni(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (xa(), t.child = l.child, t.flags |= 128, null) : (xa(), n = u.fallback, i = t.mode, u = ui(
        { mode: "visible", children: u.children },
        i
      ), n = ae(
        n,
        i,
        c,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, re(t, l.child, null, c), u = t.child, u.memoizedState = sf(c), u.childLanes = rf(
        l,
        e,
        c
      ), t.memoizedState = of, Bu(null, u));
    if (ja(t), so(n)) {
      if (e = n.nextSibling && n.nextSibling.dataset, e) var f = e.dgst;
      return e = f, e !== "" && (u = Error(r(419)), u.stack = "", u.digest = e, Au({ value: u, source: null, stack: null })), ni(
        l,
        t,
        c
      );
    }
    if (jl || ne(l, t, c, !1), e = (c & l.childLanes) !== 0, jl || e) {
      if (Ha.current !== null)
        return ni(
          l,
          t,
          c
        );
      if (e = Tl, e !== null && (u = Qo(
        e,
        c
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, te(l, u), mt(e, l, u), cf;
      return oo(n) || Oi(), ni(
        l,
        t,
        c
      );
    }
    return oo(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, _l = jt(n.nextSibling), Gl = t, F = !0, Aa = null, Rt = !1, l !== null && Qs(t, l), t = df(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function i0(l, t, a) {
    l.lanes |= t;
    var e = l.alternate;
    e !== null && (e.lanes |= t), Yn(l.return, t, a);
  }
  function c0(l) {
    for (var t = null; l !== null; ) {
      var a = l.alternate;
      a !== null && wn(a) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ii(l, t, a, e, u, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: e,
      tail: a,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = e, i.tail = a, i.tailMode = u, i.treeForkCount = n);
  }
  function vf(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var a = t.sibling;
      t.sibling = l.child, l.child = t, t = a;
    }
  }
  function mf(l, t, a) {
    var e = t.pendingProps, u = e.revealOrder, n = e.tail;
    e = e.children;
    var i = wl.current;
    if (t.flags & 128)
      return ju(t, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, ju(t, i), u === "backwards" && l !== null ? (vf(l), ql(l, t, e, a), vf(l)) : ql(l, t, e, a), e = F ? Nu : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && i0(l, a, t);
        else if (l.tag === 19)
          i0(l, a, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (u) {
      case "backwards":
        a = c0(t.child), a === null ? (u = t.child, t.child = null) : (u = a.sibling, a.sibling = null, vf(t)), ii(
          t,
          !0,
          u,
          null,
          n,
          e
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && wn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = a, a = u, u = l;
        }
        ii(
          t,
          !0,
          a,
          null,
          n,
          e
        );
        break;
      case "together":
        ii(
          t,
          !1,
          null,
          null,
          void 0,
          e
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        a = c0(t.child), a === null ? (u = t.child, t.child = null) : (u = a.sibling, a.sibling = null), ii(
          t,
          !1,
          u,
          a,
          n,
          e
        );
    }
    return t.child;
  }
  function f0(l, t, a) {
    var e = t.pendingProps;
    return Ma(t, t.type, e.value), ql(l, t, e.children, a), t.child;
  }
  function ha(l, t, a) {
    if (l !== null && (t.dependencies = l.dependencies), Ga |= t.lanes, (a & t.childLanes) === 0)
      if (l !== null) {
        if (ne(
          l,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (l = t.child, a = sa(l, l.pendingProps), t.child = a, a.return = t; l.sibling !== null; )
        l = l.sibling, a = a.sibling = sa(l, l.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function yf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Bn(l)));
  }
  function km(l, t, a) {
    switch (t.tag) {
      case 3:
        rn(t, t.stateNode.containerInfo), Ma(t, Rl, l.memoizedState.cache), ee();
        break;
      case 27:
      case 5:
        Qi(t);
        break;
      case 4:
        rn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ma(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Gc(t), null;
        break;
      case 13:
        var e = t.memoizedState;
        if (e !== null) {
          if (e.dehydrated !== null)
            return ja(t), t.flags |= 128, null;
          e = ne(
            l,
            t,
            a,
            !1
          );
          var u = t.child.childLanes;
          return e || (a & u) !== 0 ? n0(l, t, a) : (ja(t), l = ha(
            l,
            t,
            a
          ), l !== null ? l.sibling : null);
        }
        ja(t);
        break;
      case 19:
        if (t.flags & 128)
          return mf(
            l,
            t,
            a
          );
        if (u = (l.flags & 128) !== 0, e = (a & t.childLanes) !== 0, e || (ne(
          l,
          t,
          a,
          !1
        ), e = (a & t.childLanes) !== 0), u) {
          if (e)
            return mf(
              l,
              t,
              a
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), ju(t, wl.current), e) break;
        return null;
      case 22:
        return t.lanes = 0, Pr(
          l,
          t,
          a,
          t.pendingProps
        );
      case 24:
        Ma(t, Rl, l.memoizedState.cache);
    }
    return ha(l, t, a);
  }
  function o0(l, t, a) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        jl = !0;
      else {
        if (!yf(l, a) && (t.flags & 128) === 0)
          return jl = !1, km(
            l,
            t,
            a
          );
        jl = (l.flags & 131072) !== 0;
      }
    else
      jl = !1, F && (t.flags & 1048576) !== 0 && Xs(t, Nu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var e = t.pendingProps;
          if (l = oe(t.elementType), t.type = l, typeof l == "function")
            Ec(l) ? (e = ve(l, e), t.tag = 1, t = e0(
              null,
              t,
              l,
              e,
              a
            )) : (t.tag = 0, t = ff(
              null,
              t,
              l,
              e,
              a
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === A) {
                t.tag = 11, t = Fr(
                  null,
                  t,
                  l,
                  e,
                  a
                );
                break l;
              } else if (u === bl) {
                t.tag = 14, t = kr(
                  null,
                  t,
                  l,
                  e,
                  a
                );
                break l;
              } else if (u === gl) {
                t.tag = 10, t.type = l, t = f0(
                  null,
                  t,
                  a
                );
                break l;
              }
            }
            throw t = ul(l) || l, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return ff(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return e = t.type, u = ve(
          e,
          t.pendingProps
        ), e0(
          l,
          t,
          e,
          u,
          a
        );
      case 3:
        l: {
          if (rn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(r(387));
          e = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, jc(l, t), Hu(t, e, null, a);
          var i = t.memoizedState;
          if (e = i.cache, Ma(t, Rl, e), e !== n.cache && Mc(
            t,
            [Rl],
            a,
            !0
          ), Ru(), e = i.element, n.isDehydrated)
            if (n = {
              element: e,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = u0(
                l,
                t,
                e,
                a
              );
              break l;
            } else if (e !== u) {
              u = Ct(
                Error(r(424)),
                t
              ), Au(u), t = u0(
                l,
                t,
                e,
                a
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, _l = jt(l.firstChild), Gl = t, F = !0, Aa = null, Rt = !0, a = Ps(
                t,
                null,
                e,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
          else {
            if (ee(), e === u) {
              t = ha(
                l,
                t,
                a
              );
              break l;
            }
            ql(l, t, e, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ve(l, t), l === null ? (a = jd(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : F || (t.stateNode = vd(
          t.type,
          t.pendingProps,
          Ta.current,
          t
        )) : t.memoizedState = jd(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Qi(t), l === null && F && (e = t.stateNode = Ud(
          t.type,
          t.pendingProps,
          Ta.current
        ), Gl = t, Rt = !0, u = _l, Va(t.type) ? (ro = u, _l = jt(e.firstChild)) : _l = u), ql(
          l,
          t,
          t.pendingProps.children,
          a
        ), Ve(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && F && ((u = e = _l) && (e = Ky(
          e,
          t.type,
          t.pendingProps,
          Rt
        ), e !== null ? (t.stateNode = e, Gl = t, _l = jt(e.firstChild), Rt = !1, u = !0) : u = !1), u || Da(t)), Qi(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, e = n.children, ao(u, n) ? e = null : i !== null && ao(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = Zc(
          l,
          t,
          Xm,
          null,
          null,
          a
        ), cu._currentValue = u), Ve(l, t), ql(l, t, e, a), t.child;
      case 6:
        return l === null && F && ((l = a = _l) && (a = wy(
          a,
          t.pendingProps,
          Rt
        ), a !== null ? (t.stateNode = a, Gl = t, _l = null, l = !0) : l = !1), l || Da(t)), null;
      case 13:
        return n0(l, t, a);
      case 4:
        return rn(
          t,
          t.stateNode.containerInfo
        ), e = t.pendingProps, l === null ? t.child = re(
          t,
          null,
          e,
          a
        ) : ql(l, t, e, a), t.child;
      case 11:
        return Fr(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return e = t.pendingProps, Ve(l, t), ql(l, t, e, a), t.child;
      case 8:
        return ql(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return ql(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return f0(l, t, a);
      case 9:
        return u = t.type._context, e = t.pendingProps.children, ie(t), u = Ll(u), e = e(u), t.flags |= 1, ql(l, t, e, a), t.child;
      case 14:
        return kr(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Ir(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return mf(l, t, a);
      case 31:
        return $m(l, t, a);
      case 22:
        return Pr(
          l,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return ie(t), e = Ll(Rl), l === null ? (u = pc(), u === null && (u = Tl, n = Cc(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= a), u = n), t.memoizedState = { parent: e, cache: u }, Hc(t), Ma(t, Rl, u)) : ((l.lanes & a) !== 0 && (jc(l, t), Hu(t, null, null, a), Ru()), u = l.memoizedState, n = t.memoizedState, u.parent !== e ? (u = { parent: e, cache: e }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Ma(t, Rl, e)) : (e = n.cache, Ma(t, Rl, e), e !== u.cache && Mc(
          t,
          [Rl],
          a,
          !0
        ))), ql(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), e = t.pendingProps, e.name != null && e.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : F && xn(t), l !== null && l.memoizedProps.name !== e.name ? t.flags |= 4194816 : Ve(l, t), ql(l, t, e.children, a), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function ga(l) {
    l.flags |= 4;
  }
  function hf(l, t, a, e, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = a === null ? Bd(t, e) : Bd(t, e) && (e.src !== a.src || e.srcSet !== a.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (L0()) l.flags |= 8192;
        else
          throw se = Zn, Rc;
    } else l.flags &= -16777217;
  }
  function s0(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Gd(t))
      if (L0()) l.flags |= 8192;
      else
        throw se = Zn, Rc;
  }
  function ci(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Bo() : 536870912, l.lanes |= t, We |= t);
  }
  function Gu(l, t) {
    if (!F)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = l.tail, e = null; a !== null; )
            a.alternate !== null && (e = a), a = a.sibling;
          e === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : e.sibling = null;
          break;
        default:
          for (t = l.tail, a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? l.tail = null : a.sibling = null;
      }
  }
  function Nl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, a = 0, e = 0;
    if (t)
      for (var u = l.child; u !== null; )
        a |= u.lanes | u.childLanes, e |= u.subtreeFlags & 1206910976, e |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        a |= u.lanes | u.childLanes, e |= u.subtreeFlags, e |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= e, l.childLanes = a, t;
  }
  function Im(l, t, a) {
    var e = t.pendingProps;
    switch (_c(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Nl(t), null;
      case 1:
        return Nl(t), null;
      case 3:
        return a = t.stateNode, e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), va(Rl), Te(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (l === null || l.child === null) && (qe(t) ? ga(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ac())), Nl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (ga(t), n !== null ? (Nl(t), s0(t, n)) : (Nl(t), hf(
          t,
          u,
          null,
          e,
          a
        ))) : n ? n !== l.memoizedState ? (ga(t), Nl(t), s0(t, n)) : (Nl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== e && ga(t), Nl(t), hf(
          t,
          u,
          l,
          e,
          a
        )), null;
      case 27:
        if (dn(t), a = Ta.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== e && ga(t);
        else {
          if (!e) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Nl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Kt.current, qe(t) ? Zs(t) : (l = Ud(u, e, a), t.stateNode = l, ga(t));
        }
        return Nl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (dn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== e && ga(t);
        else {
          if (!e) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Nl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Kt.current, qe(t))
            Zs(t);
          else {
            var i = Fu(
              Ta.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof e.is == "string" ? i.createElement("select", {
                      is: e.is
                    }) : i.createElement("select"), e.multiple ? n.multiple = !0 : e.size && (n.size = e.size);
                    break;
                  default:
                    n = typeof e.is == "string" ? i.createElement(u, { is: e.is }) : i.createElement(u);
                }
            }
            n[Vl] = t, n[ot] = e;
            l: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break l;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break l;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = n;
            l: switch (Wl(n, u, e), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                e = !!e.autoFocus;
                break l;
              case "img":
                e = !0;
                break l;
              default:
                e = !1;
            }
            e && ga(t);
          }
        }
        return Nl(t), t.subtreeFlags &= -33554433, hf(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== e && ga(t);
        else {
          if (typeof e != "string" && t.stateNode === null)
            throw Error(r(166));
          if (l = Ta.current, qe(t)) {
            if (l = t.stateNode, a = t.memoizedProps, e = null, u = Gl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  e = u.memoizedProps;
              }
            l[Vl] = t, l = !!(l.nodeValue === a || e !== null && e.suppressHydrationWarning === !0 || od(l.nodeValue, a)), l || Da(t, !0);
          } else
            l = Fu(l).createTextNode(
              e
            ), l[Vl] = t, t.stateNode = l;
        }
        return Nl(t), null;
      case 31:
        if (a = t.memoizedState, l === null || l.memoizedState !== null) {
          if (e = qe(t), a !== null) {
            if (l === null) {
              if (!e) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(557));
              l[Vl] = t;
            } else
              ee(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Nl(t), l = !1;
          } else
            a = Ac(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = a), l = !0;
          if (!l)
            return t.flags & 256 ? (Tt(t), t) : (Tt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Nl(t), null;
      case 13:
        if (e = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = qe(t), e !== null && e.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(r(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[Vl] = t;
            } else
              ee(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Nl(t), u = !1;
          } else
            u = Ac(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (Tt(t), t) : (Tt(t), null);
        }
        return Tt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = e !== null, l = l !== null && l.memoizedState !== null, a && (e = t.child, u = null, e.alternate !== null && e.alternate.memoizedState !== null && e.alternate.memoizedState.cachePool !== null && (u = e.alternate.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== u && (e.flags |= 2048)), a !== l && a && (t.child.flags |= 8192), ci(t, t.updateQueue), Nl(t), null);
      case 4:
        return Te(), l === null && kf(t.stateNode.containerInfo), t.flags |= 67108864, Nl(t), null;
      case 10:
        return va(t.type), Nl(t), null;
      case 19:
        if (Xc(t), e = t.memoizedState, e === null) return Nl(t), null;
        if (u = (t.flags & 128) !== 0, n = e.rendering, n === null)
          if (u) Gu(e, !1);
          else {
            if (Ul !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = wn(l), n !== null) {
                  for (t.flags |= 128, Gu(e, !1), l = n.updateQueue, t.updateQueue = l, ci(t, l), t.subtreeFlags = 0, l = a, a = t.child; a !== null; )
                    Ys(a, l), a = a.sibling;
                  return ju(
                    t,
                    wl.current & 1 | 2
                  ), F && ra(t, e.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            e.tail !== null && yt() > bi && (t.flags |= 128, u = !0, Gu(e, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = wn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, ci(t, l), Gu(e, !0), e.tail === null && e.tailMode !== "collapsed" && e.tailMode !== "visible" && !n.alternate && !F)
                return Nl(t), null;
            } else
              2 * yt() - e.renderingStartTime > bi && a !== 536870912 && (t.flags |= 128, u = !0, Gu(e, !1), t.lanes = 4194304);
          e.isBackwards ? (n.sibling = t.child, t.child = n) : (l = e.last, l !== null ? l.sibling = n : t.child = n, e.last = n);
        }
        if (e.tail !== null) {
          l = e.tail;
          l: {
            for (a = l; a !== null; ) {
              if (a.alternate !== null) {
                a = !1;
                break l;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return e.rendering = l, e.tail = l.sibling, e.renderingStartTime = yt(), l.sibling = null, n = wl.current, n = u ? n & 1 | 2 : n & 1, e.tailMode === "visible" || e.tailMode === "collapsed" || !a || F ? ju(t, n) : (a = n, Ol(Kl, t), Ol(wl, a), Il === null && (Il = t)), F && ra(t, e.treeForkCount), l;
        }
        return Nl(t), null;
      case 22:
      case 23:
        return Tt(t), Bc(), e = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== e && (t.flags |= 8192) : e && (t.flags |= 8192), e ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Nl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Nl(t), a = t.updateQueue, a !== null && ci(t, a.retryQueue), a = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (t.flags |= 2048), l !== null && Zl(fe), null;
      case 24:
        return a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), va(Rl), Nl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Nl(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function Pm(l, t) {
    switch (_c(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return va(Rl), Te(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return dn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Tt(t), t.alternate === null)
            throw Error(r(340));
          ee();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (Tt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          ee();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Xc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Te(), null;
      case 10:
        return va(t.type), null;
      case 22:
      case 23:
        return Tt(t), Bc(), l !== null && Zl(fe), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return va(Rl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function r0(l, t) {
    switch (_c(t), t.tag) {
      case 3:
        va(Rl), Te();
        break;
      case 26:
      case 27:
      case 5:
        dn(t);
        break;
      case 4:
        Te();
        break;
      case 31:
        t.memoizedState !== null && Tt(t);
        break;
      case 13:
        Tt(t);
        break;
      case 19:
        Xc(t);
        break;
      case 10:
        va(t.type);
        break;
      case 22:
      case 23:
        Tt(t), Bc(), l !== null && Zl(fe);
        break;
      case 24:
        va(Rl);
    }
  }
  function Xu(l, t) {
    try {
      var a = t.updateQueue, e = a !== null ? a.lastEffect : null;
      if (e !== null) {
        var u = e.next;
        a = u;
        do {
          if ((a.tag & l) === l) {
            e = void 0;
            var n = a.create, i = a.inst;
            e = n(), i.destroy = e;
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (c) {
      yl(t, t.return, c);
    }
  }
  function qa(l, t, a) {
    try {
      var e = t.updateQueue, u = e !== null ? e.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        e = n;
        do {
          if ((e.tag & l) === l) {
            var i = e.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, u = t;
              var f = a, m = c;
              try {
                m();
              } catch (g) {
                yl(
                  u,
                  f,
                  g
                );
              }
            }
          }
          e = e.next;
        } while (e !== n);
      }
    } catch (g) {
      yl(t, t.return, g);
    }
  }
  function d0(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var a = l.stateNode;
      try {
        tr(t, a);
      } catch (e) {
        yl(l, l.return, e);
      }
    }
  }
  function v0(l, t, a) {
    a.props = ve(
      l.type,
      l.memoizedProps
    ), a.state = l.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (e) {
      yl(l, t, e);
    }
  }
  function $t(l, t) {
    try {
      var a = l.ref;
      if (a !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var e = l.stateNode;
            break;
          case 30:
            var u = l.stateNode, n = fa(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = Td(n)), e = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new Nt(l);
              S(
                l.child,
                !1,
                Vy,
                i,
                void 0,
                void 0
              ), l.stateNode = i;
            }
            e = l.stateNode;
            break;
          default:
            e = l.stateNode;
        }
        typeof a == "function" ? l.refCleanup = a(e) : a.current = e;
      }
    } catch (c) {
      yl(l, t, c);
    }
  }
  function Jl(l, t) {
    var a = l.ref, e = l.refCleanup;
    if (a !== null)
      if (typeof e == "function")
        try {
          e();
        } catch (u) {
          yl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (u) {
          yl(l, t, u);
        }
      else a.current = null;
  }
  function fi(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var a = 0; a < t.length; a++)
        Ad(
          l.stateNode,
          t[a]
        );
  }
  function m0(l) {
    for (var t = l.return; t !== null && (Sf(t) && Ad(l.stateNode, t.stateNode), !gf(t)); )
      t = t.return;
  }
  function Qu(l) {
    for (var t = l.return; t !== null && (Sf(t) && Ly(l.stateNode, t.stateNode), !gf(t)); )
      t = t.return;
  }
  function gf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function Sf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function bf(l) {
    var t = l.type, a = l.memoizedProps, e = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && e.focus();
          break l;
        case "img":
          a.src ? e.src = a.src : a.srcSet && (e.srcset = a.srcSet);
      }
    } catch (u) {
      yl(l, l.return, u);
    }
  }
  function Tf(l, t, a) {
    try {
      var e = l.stateNode;
      Ny(e, l.type, a, t), e[ot] = t;
    } catch (u) {
      yl(l, l.return, u);
    }
  }
  function y0(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Va(l.type) || l.tag === 4;
  }
  function Ef(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || y0(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Va(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function zf(l, t, a, e) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(u, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(u), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = wt)), fi(l, e), nl = !0;
    else if (u !== 4 && (u === 27 && (fi(l, e), e = null, Va(l.type) && (a = l.stateNode, t = null)), l = l.child, l !== null))
      for (zf(
        l,
        t,
        a,
        e
      ), l = l.sibling; l !== null; )
        zf(
          l,
          t,
          a,
          e
        ), l = l.sibling;
  }
  function oi(l, t, a, e) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? a.insertBefore(u, t) : a.appendChild(u), fi(l, e), nl = !0;
    else if (u !== 4 && (u === 27 && (fi(l, e), e = null, Va(l.type) && (a = l.stateNode)), l = l.child, l !== null))
      for (oi(
        l,
        t,
        a,
        e
      ), l = l.sibling; l !== null; )
        oi(
          l,
          t,
          a,
          e
        ), l = l.sibling;
  }
  function h0(l) {
    var t = l.stateNode, a = l.memoizedProps;
    try {
      for (var e = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Wl(t, e, a), t[Vl] = l, t[ot] = a;
    } catch (n) {
      yl(l, l.return, n);
    }
  }
  var si = !1, Et = null;
  function g0(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (si = !0);
  }
  var Ft = null;
  function S0() {
    var l = Ft;
    return Ft = null, l;
  }
  var rt = 0;
  function Le(l, t, a, e, u) {
    return rt = 0, b0(
      l.child,
      t,
      a,
      e,
      u
    );
  }
  function b0(l, t, a, e, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (e !== null) {
          var c = no(i);
          e.push(c), c.view && (n = !0);
        } else
          n || no(i).view && (n = !0);
        si = !0, Sd(
          i,
          rt === 0 ? t : t + "_" + rt,
          a
        ), rt++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || b0(
        l.child,
        t,
        a,
        e,
        u
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function kt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? bd(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || kt(
        l.child,
        t
      )), l = l.sibling;
  }
  function ri(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (ri(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var a = t.name;
          t = oa(t.default, t.share), t !== "none" && (Le(
            l,
            a,
            t,
            null,
            !1
          ) || kt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Of(l, t) {
    if (l.tag === 30) {
      var a = l.stateNode, e = l.memoizedProps, u = fa(e, a), n = oa(
        e.default,
        a.paired ? e.share : e.enter
      );
      n !== "none" ? Le(l, u, n, null, !1) ? (ri(l), a.paired || t || Ie(l, e.onEnter)) : kt(l.child, !1) : ri(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Of(l, t), l = l.sibling;
    else ri(l);
  }
  function _f(l) {
    if (Et !== null && Et.size !== 0) {
      var t = Et;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var a = l.memoizedProps, e = a.name;
              if (e != null && e !== "auto") {
                var u = t.get(e);
                if (u !== void 0) {
                  var n = oa(
                    a.default,
                    a.share
                  );
                  if (n !== "none" && (Le(
                    l,
                    e,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, Ie(l, a.onShare)) : kt(l.child, !1)), t.delete(e), t.size === 0) break;
                }
              }
            }
            _f(l);
          }
          l = l.sibling;
        }
    }
  }
  function Nf(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, a = fa(t, l.stateNode), e = Et !== null ? Et.get(a) : void 0, u = oa(
        t.default,
        e !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Le(l, a, u, null, !1) ? e !== void 0 ? (u = l.stateNode, e.paired = u, u.paired = e, Et.delete(a), Ie(l, t.onShare)) : Ie(l, t.onExit) : kt(l.child, !1)), Et !== null && _f(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Nf(l), l = l.sibling;
    else
      Et !== null && _f(l);
  }
  function T0(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, a = fa(t, l.stateNode);
        t = oa(t.default, t.update), l.flags &= -5, t !== "none" && Le(
          l,
          a,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && T0(l);
      l = l.sibling;
    }
  }
  function Af(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, kt(l.child, !1));
          }
          Af(l);
        }
        l = l.sibling;
      }
  }
  function di(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, kt(l.child, !1), Af(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        di(l), l = l.sibling;
    else Af(l);
  }
  function E0(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? kt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && E0(l), l = l.sibling;
  }
  function Df(l, t, a, e, u, n, i) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (n !== null && rt < n.length) {
          var m = n[rt], g = no(f);
          (m.view || g.view) && (c = !0);
          var E;
          if (E = (l.flags & 4) === 0)
            if (g.clip) E = !0;
            else {
              E = m.rect;
              var d = g.rect;
              E = E.y !== d.y || E.x !== d.x || E.height !== d.height || E.width !== d.width;
            }
          E && (l.flags |= 4), g.abs ? g = !m.abs : (m = m.rect, g = g.rect, g = m.height !== g.height || m.width !== g.width), g && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && Sd(
          f,
          rt === 0 ? a : a + "_" + rt,
          u
        ), c && (l.flags & 4) !== 0 || (Ft === null && (Ft = []), Ft.push(
          f,
          rt === 0 ? e : e + "_" + rt,
          t.memoizedProps
        )), rt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : Df(
        l,
        t.child,
        a,
        e,
        u,
        n,
        i
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function z0(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var a = l.memoizedProps, e = l.stateNode, u = fa(a, e), n = oa(a.default, a.update), i;
        i = l.memoizedState, l.memoizedState = null, e = l;
        var c = l.child;
        rt = 0, u = Df(
          e,
          c,
          u,
          u,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && u && Ie(l, a.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && z0(l);
      l = l.sibling;
    }
  }
  var Xl = !1, rl = !1, It = !1, Mf = !1, O0 = typeof WeakSet == "function" ? WeakSet : Set, Ql = null, Pt = !1, Zu = !1, vi = !1, Cf = !1;
  function ly(l, t, a) {
    if (l = l.containerInfo, lo = fu, l = Ds(l), mc(l)) {
      if ("selectionStart" in l)
        var e = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          e = (e = l.ownerDocument) && e.defaultView || window;
          var u = e.getSelection && e.getSelection();
          if (u && u.rangeCount !== 0) {
            e = u.anchorNode;
            var n = u.anchorOffset, i = u.focusNode;
            u = u.focusOffset;
            try {
              e.nodeType, i.nodeType;
            } catch {
              e = null;
              break l;
            }
            var c = 0, f = -1, m = -1, g = 0, E = 0, d = l, h = null;
            t: for (; ; ) {
              for (var N; d !== e || n !== 0 && d.nodeType !== 3 || (f = c + n), d !== i || u !== 0 && d.nodeType !== 3 || (m = c + u), d.nodeType === 3 && (c += d.nodeValue.length), (N = d.firstChild) !== null; )
                h = d, d = N;
              for (; ; ) {
                if (d === l) break t;
                if (h === e && ++g === n && (f = c), h === i && ++E === u && (m = c), (N = d.nextSibling) !== null) break;
                d = h, h = d.parentNode;
              }
              d = N;
            }
            e = f === -1 || m === -1 ? null : { start: f, end: m };
          } else e = null;
        }
      e = e || { start: 0, end: 0 };
    } else e = null;
    for (to = { focusedElem: l, selectionRange: e }, fu = !1, a = (a & 335544064) === a, Ql = t, t = a ? 9270 : 1024; Ql !== null; ) {
      if (l = Ql, a && (e = l.deletions, e !== null))
        for (n = 0; n < e.length; n++)
          a && Nf(e[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        a && g0(l), mi(a);
      else {
        if (l.tag === 22) {
          if (e = l.alternate, l.memoizedState !== null) {
            e !== null && e.memoizedState === null && a && Nf(e), mi(a);
            continue;
          } else if (e !== null && e.memoizedState !== null) {
            a && g0(l), mi(a);
            continue;
          }
        }
        e = l.child, (l.subtreeFlags & t) !== 0 && e !== null ? (e.return = l, Ql = e) : (a && T0(l), mi(a));
      }
    }
    Et = null;
  }
  function mi(l) {
    for (; Ql !== null; ) {
      var t = Ql, a = l, e = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && e !== null) {
            a = void 0, u = e.memoizedProps, e = e.memoizedState;
            var n = t.stateNode;
            try {
              var i = ve(
                t.type,
                u
              );
              a = n.getSnapshotBeforeUpdate(
                i,
                e
              ), n.__reactInternalSnapshotBeforeUpdate = a;
            } catch (c) {
              yl(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9)
              fo(e);
            else if (a === 1)
              switch (e.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  fo(e);
                  break;
                default:
                  e.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          a && e !== null && (a = fa(
            e.memoizedProps,
            e.stateNode
          ), u = t.memoizedProps, u = oa(u.default, u.update), u !== "none" && Le(
            e,
            a,
            u,
            e.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(r(163));
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, Ql = e;
        break;
      }
      Ql = t.return;
    }
  }
  function _0(l, t, a) {
    var e = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        la(l, a), e & 4 && Xu(5, a);
        break;
      case 1:
        if (la(l, a), e & 4)
          if (l = a.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              yl(a, a.return, i);
            }
          else {
            var u = ve(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                u,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              yl(
                a,
                a.return,
                i
              );
            }
          }
        e & 64 && d0(a), e & 512 && $t(a, a.return);
        break;
      case 3:
        if (la(l, a), e & 64 && (l = a.updateQueue, l !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            tr(l, t);
          } catch (i) {
            yl(a, a.return, i);
          }
        }
        break;
      case 27:
        t === null && e & 4 && h0(a);
      case 26:
      case 5:
        la(l, a), t === null && e & 4 && bf(a), e & 512 && $t(a, a.return);
        break;
      case 12:
        la(l, a);
        break;
      case 31:
        la(l, a), e & 4 && M0(l, a);
        break;
      case 13:
        la(l, a), e & 4 && C0(l, a), e & 64 && (l = a.memoizedState, l !== null && (l = l.dehydrated, l !== null && (a = dy.bind(
          null,
          a
        ), Jy(l, a))));
        break;
      case 22:
        if (e = a.memoizedState !== null || Xl, !e) {
          var n = t !== null && t.memoizedState !== null || rl;
          t = Xl, u = rl, Xl = e, (rl = n) && !u ? (e = 2, (a.subtreeFlags & 8772) !== 0 && (e |= 1), Xt(
            l,
            a,
            e
          )) : la(l, a), Xl = t, rl = u;
        }
        break;
      case 30:
        la(l, a), e & 512 && $t(a, a.return);
        break;
      case 7:
        e & 512 && $t(a, a.return);
      default:
        la(l, a);
    }
  }
  function Uf(l, t) {
    for (l = l.child; l !== null; )
      N0(l, t), l = l.sibling;
  }
  function N0(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var a = l.stateNode;
          if (t) {
            var e = a.style;
            typeof e.setProperty == "function" ? e.setProperty("display", "none", "important") : e.display = "none";
          } else {
            var u = l.stateNode, n = l.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (f) {
          yl(l, l.return, f);
        }
        pf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, nl = !0;
        } catch (f) {
          yl(l, l.return, f);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? gd(c, !0) : gd(l.stateNode, !1);
        } catch (f) {
          yl(l, l.return, f);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Uf(l, t);
        break;
      default:
        Uf(l, t);
    }
  }
  function pf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var a = l, e = t;
          switch (a.tag) {
            case 4:
              N0(a, e);
              break l;
            case 22:
              a.memoizedState === null && pf(a, e);
              break l;
            default:
              pf(a, e);
          }
        }
        l = l.sibling;
      }
  }
  function A0(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, A0(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && bn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Dl = null, dt = !1;
  function Bt(l, t, a) {
    for (a = a.child; a !== null; )
      D0(l, t, a), a = a.sibling;
  }
  function D0(l, t, a) {
    if (ht && typeof ht.onCommitFiberUnmount == "function")
      try {
        ht.onCommitFiberUnmount(ru, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        rl || Jl(a, t), Bt(
          l,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !rl && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        rl || Jl(a, t), Qu(a);
        var e = Dl, u = dt;
        Va(a.type) && (Dl = a.stateNode, dt = !1), Bt(
          l,
          t,
          a
        ), pd(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), Dl = e, dt = u;
        break;
      case 5:
        rl || Jl(a, t), Qu(a);
      case 6:
        if (a.tag === 6 && Qu(a), e = Dl, u = dt, Dl = null, Bt(
          l,
          t,
          a
        ), Dl = e, dt = u, Dl !== null)
          if (dt)
            try {
              (Dl.nodeType === 9 ? Dl.body : Dl.nodeName === "HTML" ? Dl.ownerDocument.body : Dl).removeChild(a.stateNode), nl = !0;
            } catch (n) {
              yl(
                a,
                t,
                n
              );
            }
          else
            try {
              Dl.removeChild(a.stateNode), nl = !0;
            } catch (n) {
              yl(
                a,
                t,
                n
              );
            }
        break;
      case 18:
        Dl !== null && (dt ? (l = Dl, hd(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          a.stateNode
        ), ou(l)) : hd(Dl, a.stateNode));
        break;
      case 4:
        e = Dl, u = dt, Dl = a.stateNode.containerInfo, dt = !0, Bt(
          l,
          t,
          a
        ), Dl = e, dt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        qa(2, a, t), rl || qa(4, a, t), Bt(
          l,
          t,
          a
        );
        break;
      case 1:
        rl || (Jl(a, t), e = a.stateNode, typeof e.componentWillUnmount == "function" && v0(
          a,
          t,
          e
        )), Bt(
          l,
          t,
          a
        );
        break;
      case 21:
        Bt(
          l,
          t,
          a
        );
        break;
      case 22:
        rl = (e = rl) || a.memoizedState !== null, Bt(
          l,
          t,
          a
        ), rl = e;
        break;
      case 30:
        Jl(a, t), Bt(
          l,
          t,
          a
        );
        break;
      case 7:
        rl || Jl(a, t), Bt(
          l,
          t,
          a
        );
        break;
      default:
        Bt(
          l,
          t,
          a
        );
    }
  }
  function M0(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        ou(l);
      } catch (a) {
        yl(t, t.return, a);
      }
    }
  }
  function C0(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ou(l);
      } catch (a) {
        yl(t, t.return, a);
      }
  }
  function ty(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new O0()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new O0()), t;
      default:
        throw Error(r(435, l.tag));
    }
  }
  function yi(l, t) {
    var a = ty(l);
    t.forEach(function(e) {
      if (!a.has(e)) {
        a.add(e);
        var u = vy.bind(null, l, e);
        e.then(u, u);
      }
    });
  }
  function nt(l, t, a) {
    var e = t.deletions;
    if (e !== null)
      for (var u = 0; u < e.length; u++) {
        var n = e[u], i = l, c = t, f = c;
        l: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (Va(f.type)) {
                Dl = f.stateNode, dt = !1;
                break l;
              }
              break;
            case 5:
              Dl = f.stateNode, dt = !1;
              break l;
            case 3:
            case 4:
              Dl = f.stateNode.containerInfo, dt = !0;
              break l;
          }
          f = f.return;
        }
        if (Dl === null) throw Error(r(160));
        D0(i, c, n), Dl = null, dt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        U0(t, l, a), t = t.sibling;
  }
  var Gt = null;
  function U0(l, t, a) {
    var e = l.alternate, u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (e = l.updateQueue, e = e !== null ? e.events : null, e !== null))
          for (var n = 0; n < e.length; n++) {
            var i = e[n];
            i.ref.impl = i.nextImpl;
          }
        nt(t, l, a), it(l), u & 4 && (qa(3, l, l.return), Xu(3, l), qa(5, l, l.return));
        break;
      case 1:
        nt(t, l, a), it(l), u & 512 && (rl || e === null || Jl(e, e.return)), u & 64 && Xl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (a = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
        break;
      case 26:
        if (n = Gt, nt(t, l, a), it(l), u & 512 && (rl || e === null || Jl(e, e.return)), u & 4)
          if (u = e !== null ? e.memoizedState : null, a = l.memoizedState, e === null)
            if (a === null)
              if (l.stateNode === null)
                if (Xl)
                  l.stateNode = vd(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, a = l.memoizedProps, u = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        e = u.getElementsByTagName("title")[0], (!e || e[mu] || e[Vl] || e.namespaceURI === "http://www.w3.org/2000/svg" || e.hasAttribute("itemprop")) && (e = u.createElement(t), u.head.insertBefore(
                          e,
                          u.querySelector("head > title")
                        )), Wl(e, t, a), e[Vl] = l, Bl(e), t = e;
                        break l;
                      case "link":
                        if (n = Yd(
                          "link",
                          "href",
                          u
                        ).get(t + (a.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (e = n[i], e.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && e.getAttribute("rel") === (a.rel == null ? null : a.rel) && e.getAttribute("title") === (a.title == null ? null : a.title) && e.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        e = u.createElement(t), Wl(e, t, a), u.head.appendChild(e);
                        break;
                      case "meta":
                        if (n = Yd(
                          "meta",
                          "content",
                          u
                        ).get(t + (a.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (e = n[i], e.getAttribute("content") === (a.content == null ? null : "" + a.content) && e.getAttribute("name") === (a.name == null ? null : a.name) && e.getAttribute("property") === (a.property == null ? null : a.property) && e.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && e.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        e = u.createElement(t), Wl(e, t, a), u.head.appendChild(e);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    e[Vl] = l, Bl(e), t = e;
                  }
                  l.stateNode = t;
                }
              else
                Xl || ho(n, l.type, l.stateNode);
            else
              l.stateNode = qd(
                n,
                a,
                l.memoizedProps
              );
          else
            u !== a ? (u === null ? (t = e.stateNode, t === null || rl || t.parentNode.removeChild(t)) : u.count--, a === null ? Xl || ho(n, l.type, l.stateNode) : qd(n, a, l.memoizedProps)) : a === null && l.stateNode !== null && Tf(
              l,
              l.memoizedProps,
              e.memoizedProps
            );
        break;
      case 27:
        nt(t, l, a), it(l), u & 512 && (rl || e === null || Jl(e, e.return)), e !== null && u & 4 && Tf(
          l,
          l.memoizedProps,
          e.memoizedProps
        );
        break;
      case 5:
        if (n = It, It = !1, nt(t, l, a), It = n, it(l), u & 512 && (rl || e === null || Jl(e, e.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Ae(t, ""), nl = !0;
          } catch (g) {
            yl(l, l.return, g);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Tf(
          l,
          t,
          e !== null ? e.memoizedProps : t
        )), u & 1024 && (Mf = !0);
        break;
      case 6:
        if (nt(t, l, a), it(l), u & 4) {
          if (l.stateNode === null)
            throw Error(r(162));
          t = l.memoizedProps, a = l.stateNode;
          try {
            a.nodeValue = t, nl = !0;
          } catch (g) {
            yl(l, l.return, g);
          }
        }
        break;
      case 3:
        if (nl = !1, Ui = null, n = Gt, Gt = ku(t.containerInfo), nt(t, l, a), Gt = n, it(l), u & 4 && e !== null && e.memoizedState.isDehydrated)
          try {
            ou(t.containerInfo);
          } catch (g) {
            yl(l, l.return, g);
          }
        Mf && (Mf = !1, p0(l)), nl = !1;
        break;
      case 4:
        u = It, It = Xl, e = ko(), n = Gt, Gt = ku(
          l.stateNode.containerInfo
        ), nt(t, l, a), it(l), Gt = n, nl && Zu && (vi = !0), nl = e, It = u;
        break;
      case 12:
        nt(t, l, a), it(l);
        break;
      case 31:
        nt(t, l, a), it(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yi(l, t)));
        break;
      case 13:
        nt(t, l, a), it(l), l.child.flags & 8192 && l.memoizedState !== null != (e !== null && e.memoizedState !== null) && (Si = yt()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yi(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = e !== null && e.memoizedState !== null;
        var c = Xl, f = rl, m = It;
        Xl = c || n, It = m || n, rl = f || i, nt(t, l, a), rl = f, It = m, Xl = c, it(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || e === null || i || Xl || rl || (t = i || rl, a = Xl, e = rl, Xl = n || Xl, rl = t, Ya(l, 2), Xl = a, rl = e), !n && It || Uf(l, n)), u & 4 && (t = l.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, yi(l, a))));
        break;
      case 19:
        nt(t, l, a), it(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yi(l, t)));
        break;
      case 30:
        u & 512 && (rl || e === null || Jl(e, e.return)), u = ko(), n = Zu, i = (a & 335544064) === a, c = l.memoizedProps, Zu = i && oa(
          c.default,
          c.update
        ) !== "none", nt(t, l, a), it(l), i && e !== null && nl && (l.flags |= 4), Zu = n, nl = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (rl || e === null || Jl(e, e.return)), e && e.stateNode !== null && (e.stateNode._fragmentFiber = l);
      default:
        nt(t, l, a), it(l);
    }
  }
  function it(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var a, e = l.return; e !== null; ) {
          if (y0(e)) {
            a = e;
            break;
          }
          e = e.return;
        }
        e = null;
        for (var u = l.return; u !== null; ) {
          if (Sf(u)) {
            var n = u.stateNode;
            e === null ? e = [n] : e.push(n);
          }
          if (gf(u)) break;
          u = u.return;
        }
        var i = e;
        if (a == null) throw Error(r(160));
        switch (a.tag) {
          case 27:
            var c = a.stateNode, f = Ef(l);
            oi(
              l,
              f,
              c,
              i
            );
            break;
          case 5:
            var m = a.stateNode;
            a.flags & 32 && (Ae(m, ""), a.flags &= -33);
            var g = Ef(l);
            oi(
              l,
              g,
              m,
              i
            );
            break;
          case 3:
          case 4:
            var E = a.stateNode.containerInfo, d = Ef(l);
            zf(
              l,
              d,
              E,
              i
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (h) {
        yl(l, l.return, h);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function p0(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        p0(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, fu = !0, t.reset(), fu = !1), l = l.sibling;
      }
  }
  function Ke(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        R0(t, l), t = t.sibling;
    else z0(t);
  }
  function R0(l, t) {
    var a = l.alternate;
    if (a === null) Of(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Cf = Pt = !1, S0(), Ke(t, l), !Pt && !vi) {
            if (l = Ft, l !== null)
              for (var e = 0; e < l.length; e += 3) {
                a = l[e];
                var u = l[e + 1];
                bd(a, l[e + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Cf = !0;
          }
          Ft = null;
          break;
        case 5:
          Ke(t, l);
          break;
        case 4:
          e = Pt, Pt = !1, Ke(t, l), Pt && (vi = !0), Pt = e;
          break;
        case 22:
          l.memoizedState === null && (a.memoizedState !== null ? Of(l, !1) : Ke(t, l));
          break;
        case 30:
          e = Pt, u = S0(), Pt = !1, Ke(t, l), Pt && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = fa(n, i), i = fa(a.memoizedProps, i);
          var c = oa(n.default, n.update);
          c === "none" ? t = !1 : (n = a.memoizedState, a.memoizedState = null, a = l.child, rt = 0, t = Df(
            l,
            a,
            t,
            i,
            c,
            n,
            !0
          ), rt !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (Ie(
            l,
            l.memoizedProps.onUpdate
          ), Ft = u) : u !== null && (u.push.apply(u, Ft), Ft = u), Pt = (l.flags & 32) !== 0 ? !0 : e;
          break;
        default:
          Ke(t, l);
      }
  }
  function la(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        _0(l, t.alternate, t), t = t.sibling;
  }
  function Ya(l, t) {
    for (l = l.child; l !== null; ) {
      var a = l, e = t;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          qa(4, a, a.return), Ya(
            a,
            e
          );
          break;
        case 1:
          Jl(a, a.return);
          var u = a.stateNode;
          typeof u.componentWillUnmount == "function" && v0(
            a,
            a.return,
            u
          ), Ya(
            a,
            e
          );
          break;
        case 27:
          (e & 2) !== 0 && pd(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          Jl(a, a.return), a.tag !== 5 && a.tag !== 27 || Qu(a), Ya(
            a,
            e
          );
          break;
        case 6:
          Qu(a);
          break;
        case 26:
          Jl(a, a.return), u = a.stateNode, a.memoizedState !== null || u === null || rl || u.parentNode.removeChild(u), Ya(
            a,
            e
          );
          break;
        case 22:
          a.memoizedState === null && Ya(
            a,
            e
          );
          break;
        case 30:
          Jl(a, a.return), Ya(
            a,
            e
          );
          break;
        case 7:
          Jl(a, a.return);
        default:
          Ya(
            a,
            e
          );
      }
      l = l.sibling;
    }
  }
  function Xt(l, t, a) {
    for (a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child; t !== null; ) {
      var e = t.alternate, u = l, n = t, i = n.flags, c = (a & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Xt(
            u,
            n,
            a
          ), Xu(4, n);
          break;
        case 1:
          if (Xt(
            u,
            n,
            a
          ), e = n, u = e.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (g) {
              yl(e, e.return, g);
            }
          if (e = n, u = e.updateQueue, u !== null) {
            var f = e.stateNode;
            try {
              var m = u.shared.hiddenCallbacks;
              if (m !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < m.length; u++)
                  lr(m[u], f);
            } catch (g) {
              yl(e, e.return, g);
            }
          }
          c && i & 64 && d0(n), $t(n, n.return);
          break;
        case 27:
          (a & 2) !== 0 && h0(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || m0(n), Xt(
            u,
            n,
            a
          ), c && e === null && i & 4 && bf(n), $t(n, n.return);
          break;
        case 6:
          m0(n);
          break;
        case 26:
          f = n.stateNode, n.memoizedState !== null || f === null || Xl || ho(
            ku(f.ownerDocument),
            n.type,
            f
          ), Xt(
            u,
            n,
            a
          ), c && e === null && i & 4 && bf(n), $t(n, n.return);
          break;
        case 12:
          Xt(
            u,
            n,
            a
          );
          break;
        case 31:
          Xt(
            u,
            n,
            a
          ), c && i & 4 && M0(u, n);
          break;
        case 13:
          Xt(
            u,
            n,
            a
          ), c && i & 4 && C0(u, n);
          break;
        case 22:
          n.memoizedState === null && Xt(
            u,
            n,
            a
          ), $t(n, n.return);
          break;
        case 30:
          Xt(
            u,
            n,
            a
          ), $t(n, n.return);
          break;
        case 7:
          $t(n, n.return);
        default:
          Xt(
            u,
            n,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Rf(l, t) {
    var a = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (l != null && l.refCount++, a != null && Du(a));
  }
  function Hf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Du(l));
  }
  function Ht(l, t, a, e) {
    var u = (a & 335544064) === a;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        H0(
          l,
          t,
          a,
          e
        ), t = t.sibling;
    else u && E0(t);
  }
  function H0(l, t, a, e) {
    var u = (a & 335544064) === a;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && di(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ht(
          l,
          t,
          a,
          e
        ), n & 2048 && Xu(9, t);
        break;
      case 1:
        Ht(
          l,
          t,
          a,
          e
        );
        break;
      case 3:
        Ht(
          l,
          t,
          a,
          e
        ), u && Cf && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Du(n)));
        break;
      case 12:
        if (n & 2048) {
          Ht(
            l,
            t,
            a,
            e
          ), n = t.stateNode;
          try {
            var i = t.memoizedProps, c = i.id, f = i.onPostCommit;
            typeof f == "function" && f(
              c,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (m) {
            yl(t, t.return, m);
          }
        } else
          Ht(
            l,
            t,
            a,
            e
          );
        break;
      case 31:
        Ht(
          l,
          t,
          a,
          e
        );
        break;
      case 13:
        Ht(
          l,
          t,
          a,
          e
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, c = t.alternate, t.memoizedState !== null ? (u && c !== null && c.memoizedState === null && di(c), i._visibility & 2 ? Ht(
          l,
          t,
          a,
          e
        ) : Vu(
          l,
          t
        )) : (u && c !== null && c.memoizedState !== null && di(t), i._visibility & 2 ? Ht(
          l,
          t,
          a,
          e
        ) : (i._visibility |= 2, we(
          l,
          t,
          a,
          e,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Rf(c, t);
        break;
      case 24:
        Ht(
          l,
          t,
          a,
          e
        ), n & 2048 && Hf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (kt(n.child, !0), kt(t.child, !0))), Ht(
          l,
          t,
          a,
          e
        );
        break;
      default:
        Ht(
          l,
          t,
          a,
          e
        );
    }
  }
  function we(l, t, a, e, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, c = a, f = e, m = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          we(
            n,
            i,
            c,
            f,
            u
          ), Xu(8, i);
          break;
        case 23:
          break;
        case 22:
          var g = i.stateNode;
          i.memoizedState !== null ? g._visibility & 2 ? we(
            n,
            i,
            c,
            f,
            u
          ) : Vu(
            n,
            i
          ) : (g._visibility |= 2, we(
            n,
            i,
            c,
            f,
            u
          )), u && m & 2048 && Rf(
            i.alternate,
            i
          );
          break;
        case 24:
          we(
            n,
            i,
            c,
            f,
            u
          ), u && m & 2048 && Hf(i.alternate, i);
          break;
        default:
          we(
            n,
            i,
            c,
            f,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Vu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = l, e = t, u = e.flags;
        switch (e.tag) {
          case 22:
            Vu(a, e), u & 2048 && Rf(
              e.alternate,
              e
            );
            break;
          case 24:
            Vu(a, e), u & 2048 && Hf(e.alternate, e);
            break;
          default:
            Vu(a, e);
        }
        t = t.sibling;
      }
  }
  var me = 8192;
  function ye(l, t, a) {
    if (l.subtreeFlags & me)
      for (l = l.child; l !== null; )
        j0(
          l,
          t,
          a
        ), l = l.sibling;
  }
  function j0(l, t, a) {
    switch (l.tag) {
      case 26:
        ye(
          l,
          t,
          a
        ), l.flags & me && (l.memoizedState !== null ? ch(
          a,
          Gt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Qd(a, l)));
        break;
      case 5:
        ye(
          l,
          t,
          a
        ), l.flags & me && (l = l.stateNode, (t & 335544128) === t && Qd(a, l));
        break;
      case 3:
      case 4:
        var e = Gt;
        Gt = ku(l.stateNode.containerInfo), ye(
          l,
          t,
          a
        ), Gt = e;
        break;
      case 22:
        l.memoizedState === null && (e = l.alternate, e !== null && e.memoizedState !== null ? (e = me, me = 16777216, ye(
          l,
          t,
          a
        ), me = e) : ye(
          l,
          t,
          a
        ));
        break;
      case 30:
        if ((l.flags & me) !== 0 && (e = l.memoizedProps.name, e != null && e !== "auto")) {
          var u = l.stateNode;
          u.paired = null, Et === null && (Et = /* @__PURE__ */ new Map()), Et.set(e, u);
        }
        ye(
          l,
          t,
          a
        );
        break;
      default:
        ye(
          l,
          t,
          a
        );
    }
  }
  function x0(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Lu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var e = t[a];
          Ql = e, Y0(
            e,
            l
          );
        }
      x0(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        q0(l), l = l.sibling;
  }
  function q0(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Lu(l), l.flags & 2048 && qa(9, l, l.return);
        break;
      case 3:
        Lu(l);
        break;
      case 12:
        Lu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, hi(l)) : Lu(l);
        break;
      default:
        Lu(l);
    }
  }
  function hi(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var e = t[a];
          Ql = e, Y0(
            e,
            l
          );
        }
      x0(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          qa(8, t, t.return), hi(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, hi(t));
          break;
        default:
          hi(t);
      }
      l = l.sibling;
    }
  }
  function Y0(l, t) {
    for (; Ql !== null; ) {
      var a = Ql;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          qa(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var e = a.memoizedState.cachePool.pool;
            e != null && e.refCount++;
          }
          break;
        case 24:
          Du(a.memoizedState.cache);
      }
      if (e = a.child, e !== null) e.return = a, Ql = e;
      else
        l: for (a = l; Ql !== null; ) {
          e = Ql;
          var u = e.sibling, n = e.return;
          if (A0(e), e === a) {
            Ql = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Ql = u;
            break l;
          }
          Ql = n;
        }
    }
  }
  var ay = {
    getCacheForType: function(l) {
      var t = Ll(Rl), a = t.data.get(l);
      return a === void 0 && (a = l(), t.data.set(l, a)), a;
    },
    cacheSignal: function() {
      return Ll(Rl).controller.signal;
    }
  }, ey = typeof WeakMap == "function" ? WeakMap : Map, fl = 0, Tl = null, k = null, P = 0, ml = 0, zt = null, Ba = !1, Je = !1, jf = !1, Sa = 0, Ul = 0, Ga = 0, he = 0, gi = 0, Ot = 0, We = 0, Ku = null, vt = null, xf = !1, Si = 0, B0 = 0, bi = 1 / 0, Ti = null, Xa = null, Ml = 0, Qt = null, ge = null, ta = 0, qf = 0, Yf = null, G0 = null, $e = null, Fe = null, ke = null, wu = 0, Ei = null;
  function _t() {
    return (fl & 2) !== 0 && P !== 0 ? P & -P : H.T !== null ? Jf() : Zo();
  }
  function X0() {
    if (Ot === 0)
      if ((P & 536870912) === 0 || F) {
        var l = yn;
        yn <<= 1, (yn & 3932160) === 0 && (yn = 262144), Ot = l;
      } else Ot = 536870912;
    return l = Kl.current, l !== null && (l.flags |= 32), Ot;
  }
  function Ie(l, t) {
    if (t != null) {
      var a = l.stateNode, e = a.ref;
      e === null && (e = a.ref = Td(
        fa(l.memoizedProps, a)
      )), Fe === null && (Fe = []), Fe.push(t.bind(null, e));
    }
  }
  function mt(l, t, a) {
    (l === Tl && (ml === 2 || ml === 9) || l.cancelPendingCommit !== null) && (Pe(l, 0), Qa(
      l,
      P,
      Ot,
      !1
    )), vu(l, a), ((fl & 2) === 0 || l !== Tl) && (l === Tl && ((fl & 2) === 0 && (he |= a), Ul === 4 && Qa(
      l,
      P,
      Ot,
      !1
    )), aa(l));
  }
  function Q0(l, t, a) {
    if ((fl & 6) !== 0) throw Error(r(327));
    var e = !a && (t & 127) === 0 && (t & l.expiredLanes) === 0 || du(l, t), u = e ? iy(l, t) : Gf(l, t, !0), n = e;
    do {
      if (u === 0) {
        Je && !e && Qa(l, t, 0, !1);
        break;
      } else {
        if (a = l.current.alternate, n && !uy(a)) {
          u = Gf(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var c = l;
              u = Ku;
              var f = c.current.memoizedState.isDehydrated;
              if (f && (Pe(c, i).flags |= 256), i = Gf(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (jf && !f) {
                  c.errorRecoveryDisabledLanes |= n, he |= n, u = 4;
                  break l;
                }
                n = vt, vt = u, n !== null && (vt === null ? vt = n : vt.push.apply(
                  vt,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Pe(l, 0), Qa(l, t, 0, !0);
          break;
        }
        l: {
          switch (e = l, n = u, n) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Qa(
                e,
                t,
                Ot,
                !Ba
              );
              break l;
            case 2:
              vt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (u = Si + 300 - yt(), 10 < u)) {
            if (Qa(
              e,
              t,
              Ot,
              !Ba
            ), gn(e, 0, !0) !== 0) break l;
            ta = t, e.timeoutHandle = uo(
              Z0.bind(
                null,
                e,
                a,
                vt,
                Ti,
                xf,
                t,
                Ot,
                he,
                We,
                Ba,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          Z0(
            e,
            a,
            vt,
            Ti,
            xf,
            t,
            Ot,
            he,
            We,
            Ba,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    aa(l);
  }
  function Z0(l, t, a, e, u, n, i, c, f, m, g, E, d, h) {
    l.timeoutHandle = -1;
    var N = t.subtreeFlags, U = (n & 335544064) === n;
    if (E = null, (U || N & 8192 || (N & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: wt
    }, Et = null, j0(
      t,
      n,
      E
    ), U && (N = E, U = l.containerInfo, U = (U.nodeType === 9 ? U : U.ownerDocument).__reactViewTransition, U != null && (N.count++, N.waitingForViewTransition = !0, N = ln.bind(N), U.finished.then(N, N))), N = (n & 62914560) === n ? Si - yt() : (n & 4194048) === n ? B0 - yt() : 0, N = fh(
      E,
      N
    ), N !== null)) {
      ta = n, l.cancelPendingCommit = N(
        F0.bind(
          null,
          l,
          t,
          n,
          a,
          e,
          u,
          i,
          c,
          f,
          m,
          g,
          E,
          null,
          d,
          h
        )
      ), Qa(l, n, i, !m);
      return;
    }
    F0(
      l,
      t,
      n,
      a,
      e,
      u,
      i,
      c,
      f,
      m,
      g,
      E
    );
  }
  function uy(l) {
    for (var t = l; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var e = 0; e < a.length; e++) {
          var u = a[e], n = u.getSnapshot;
          u = u.value;
          try {
            if (!bt(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Qa(l, t, a, e) {
    t = Yo(l, t), t &= ~gi, t &= ~he, l.suspendedLanes |= t, l.pingedLanes &= ~t, e && (l.warmLanes |= t), e = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - gt(u), i = 1 << n;
      e[n] = -1, u &= ~i;
    }
    a !== 0 && Go(l, a, t);
  }
  function zi() {
    return (fl & 6) === 0 ? (Ju(0), !1) : !0;
  }
  function Bf() {
    if (k !== null) {
      if (ml === 0)
        var l = k.return;
      else
        l = k, da = ue = null, Kc(l), Ge = null, Uu = 0, l = k;
      for (; l !== null; )
        r0(l.alternate, l), l = l.return;
      k = null;
    }
  }
  function Pe(l, t) {
    var a = l.timeoutHandle;
    return a !== -1 && (l.timeoutHandle = -1, My(a)), a = l.cancelPendingCommit, a !== null && (l.cancelPendingCommit = null, a()), ta = 0, Bf(), Tl = l, k = a = sa(l.current, null), P = t, ml = 0, zt = null, Ba = !1, Je = du(l, t), jf = !1, We = Ot = gi = he = Ga = Ul = 0, vt = Ku = null, xf = !1, Sa = Yo(l, t), Un(), a;
  }
  function V0(l, t) {
    J = null, H.H = ti, t === Be || t === Qn ? (t = Fs(), ml = 3) : t === Rc ? (t = Fs(), ml = 4) : ml = t === cf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, zt = t, k === null && (Ul = 1, ai(
      l,
      Ct(t, l.current)
    ));
  }
  function L0() {
    var l = Kl.current;
    return l === null ? !0 : (P & 4194048) === P ? Il === null : (P & 62914560) === P || (P & 536870912) !== 0 ? l === Il : !1;
  }
  function K0() {
    var l = H.H;
    return H.H = ti, l === null ? ti : l;
  }
  function w0() {
    var l = H.A;
    return H.A = ay, l;
  }
  function Oi() {
    Ul = 4, Ba || (P & 4194048) !== P && Kl.current !== null || (Je = !0), (Ga & 134217727) === 0 && (he & 134217727) === 0 || Tl === null || Qa(
      Tl,
      P,
      Ot,
      !1
    );
  }
  function Gf(l, t, a) {
    var e = fl;
    fl |= 2;
    var u = K0(), n = w0();
    (Tl !== l || P !== t) && (Ti = null, Pe(l, t)), t = !1;
    var i = Ul;
    l: do
      try {
        if (ml !== 0 && k !== null) {
          var c = k, f = zt;
          switch (ml) {
            case 8:
              Bf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Kl.current === null && (t = !0);
              var m = ml;
              if (ml = 0, zt = null, lu(l, c, f, m), a && Je) {
                i = 0;
                break l;
              }
              break;
            default:
              m = ml, ml = 0, zt = null, lu(l, c, f, m);
          }
        }
        ny(), i = Ul;
        break;
      } catch (g) {
        V0(l, g);
      }
    while (!0);
    return t && l.shellSuspendCounter++, da = ue = null, fl = e, H.H = u, H.A = n, k === null && (Tl = null, P = 0, Un()), i;
  }
  function ny() {
    for (; k !== null; ) J0(k);
  }
  function iy(l, t) {
    var a = fl;
    fl |= 2;
    var e = K0(), u = w0();
    Tl !== l || P !== t ? (Ti = null, bi = yt() + 500, Pe(l, t)) : Je = du(
      l,
      t
    );
    l: do
      try {
        if (ml !== 0 && k !== null) {
          t = k;
          var n = zt;
          t: switch (ml) {
            case 1:
              ml = 0, zt = null, lu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Ws(n)) {
                ml = 0, zt = null, W0(t);
                break;
              }
              t = function() {
                ml !== 2 && ml !== 9 || Tl !== l || (ml = 7), aa(l);
              }, n.then(t, t);
              break l;
            case 3:
              ml = 7;
              break l;
            case 4:
              ml = 5;
              break l;
            case 7:
              Ws(n) ? (ml = 0, zt = null, W0(t)) : (ml = 0, zt = null, lu(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (k.tag) {
                case 26:
                  i = k.memoizedState;
                case 5:
                case 27:
                  var c = k;
                  if (i ? Gd(i) : c.stateNode.complete) {
                    ml = 0, zt = null;
                    var f = c.sibling;
                    if (f !== null) k = f;
                    else {
                      var m = c.return;
                      m !== null ? (k = m, _i(m)) : k = null;
                    }
                    break t;
                  }
              }
              ml = 0, zt = null, lu(l, t, n, 5);
              break;
            case 6:
              ml = 0, zt = null, lu(l, t, n, 6);
              break;
            case 8:
              Bf(), Ul = 6;
              break l;
            default:
              throw Error(r(462));
          }
        }
        cy();
        break;
      } catch (g) {
        V0(l, g);
      }
    while (!0);
    return da = ue = null, H.H = e, H.A = u, fl = a, k !== null ? 0 : (Tl = null, P = 0, Un(), Ul);
  }
  function cy() {
    for (; k !== null && !_v(); )
      J0(k);
  }
  function J0(l) {
    var t = o0(l.alternate, l, Sa);
    l.memoizedProps = l.pendingProps, t === null ? _i(l) : k = t;
  }
  function W0(l) {
    var t = l, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = a0(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          P
        );
        break;
      case 11:
        t = a0(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          P
        );
        break;
      case 5:
        Kc(t);
        var e = t;
        e === Gl && (F ? (qn(e), e.tag === 5 && e.stateNode != null && (_l = e.stateNode)) : (qn(e), F = !0));
      default:
        r0(a, t), t = k = Ys(t, Sa), t = o0(a, t, Sa);
    }
    l.memoizedProps = l.pendingProps, t === null ? _i(l) : k = t;
  }
  function lu(l, t, a, e) {
    da = ue = null, Kc(t), Ge = null, Uu = 0;
    var u = t.return;
    try {
      if (Wm(
        l,
        u,
        t,
        a,
        P
      )) {
        Ul = 1, ai(
          l,
          Ct(a, l.current)
        ), k = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw k = u, n;
      Ul = 1, ai(
        l,
        Ct(a, l.current)
      ), k = null;
      return;
    }
    t.flags & 32768 ? (F || e === 1 ? l = !0 : Je || (P & 536870912) !== 0 ? l = !1 : (Ba = l = !0, (e === 2 || e === 9 || e === 3 || e === 6) && (e = Kl.current, e !== null && e.tag === 13 && (e.flags |= 16384))), $0(t, l)) : _i(t);
  }
  function _i(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        $0(
          t,
          Ba
        );
        return;
      }
      l = t.return;
      var a = Im(
        t.alternate,
        t,
        Sa
      );
      if (a !== null) {
        k = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        k = t;
        return;
      }
      k = t = l;
    } while (t !== null);
    Ul === 0 && (Ul = 5);
  }
  function $0(l, t) {
    do {
      var a = Pm(l.alternate, l);
      if (a !== null) {
        a.flags &= 32767, k = a;
        return;
      }
      if (a = l.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (l = l.sibling, l !== null)) {
        k = l;
        return;
      }
      k = l = a;
    } while (l !== null);
    Ul = 6, k = null;
  }
  function F0(l, t, a, e, u, n, i, c, f, m, g, E) {
    l.cancelPendingCommit = null;
    do
      Ni();
    while (Ml !== 0);
    if ((fl & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === l.current) throw Error(r(177));
      l === Tl && (k = Tl = null, P = 0), ge = t, Qt = l, ta = a, Yf = u, G0 = e, fy(
        l,
        t,
        a,
        i,
        c,
        f,
        E
      );
    }
  }
  function fy(l, t, a, e, u, n, i) {
    var c = t.lanes | t.childLanes;
    if (qf = c, c |= bc, jv(
      l,
      a,
      c,
      e,
      u,
      n
    ), Fe = null, (a & 335544064) === a ? (ke = qm(l), e = 10262) : (ke = null, e = 10256), (t.subtreeFlags & e) !== 0 || (t.flags & e) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, my(vn, function() {
      return Vf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), si = !1, e = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || e) {
      e = H.T, H.T = null, u = Z.p, Z.p = 2, n = fl, fl |= 4;
      try {
        ly(l, t, a);
      } finally {
        fl = n, Z.p = u, H.T = e;
      }
    }
    Ml = 1, si ? $e = jy(
      i,
      l.containerInfo,
      ke,
      Xf,
      Qf,
      sy,
      Zf,
      Vf,
      oy
    ) : (Xf(), Qf(), Zf());
  }
  function oy(l) {
    if (Ml !== 0) {
      var t = Qt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function sy() {
    Ml === 3 && (Ml = 0, R0(ge, Qt), Ml = 4);
  }
  function Xf() {
    if (Ml === 1) {
      Ml = 0;
      var l = Qt, t = ge, a = ta, e = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || e) {
        e = H.T, H.T = null;
        var u = Z.p;
        Z.p = 2;
        var n = fl;
        fl |= 4;
        try {
          Zu = vi = !1, U0(t, l, a), a = to;
          var i = Ds(l.containerInfo), c = a.focusedElem, f = a.selectionRange;
          if (i !== c && c && c.ownerDocument && As(
            c.ownerDocument.documentElement,
            c
          )) {
            if (f !== null && mc(c)) {
              var m = f.start, g = f.end;
              if (g === void 0 && (g = m), "selectionStart" in c)
                c.selectionStart = m, c.selectionEnd = Math.min(
                  g,
                  c.value.length
                );
              else {
                var E = c.ownerDocument || document, d = E && E.defaultView || window;
                if (d.getSelection) {
                  var h = d.getSelection(), N = c.textContent.length, U = Math.min(f.start, N), W = f.end === void 0 ? U : Math.min(f.end, N);
                  !h.extend && U > W && (i = W, W = U, U = i);
                  var v = Ns(
                    c,
                    U
                  ), o = Ns(
                    c,
                    W
                  );
                  if (v && o && (h.rangeCount !== 1 || h.anchorNode !== v.node || h.anchorOffset !== v.offset || h.focusNode !== o.node || h.focusOffset !== o.offset)) {
                    var y = E.createRange();
                    y.setStart(v.node, v.offset), h.removeAllRanges(), U > W ? (h.addRange(y), h.extend(o.node, o.offset)) : (y.setEnd(o.node, o.offset), h.addRange(y));
                  }
                }
              }
            }
            for (E = [], h = c; h = h.parentNode; )
              h.nodeType === 1 && E.push({
                element: h,
                left: h.scrollLeft,
                top: h.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < E.length; c++) {
              var T = E[c];
              T.element.scrollLeft = T.left, T.element.scrollTop = T.top;
            }
          }
          fu = !!lo, to = lo = null;
        } finally {
          fl = n, Z.p = u, H.T = e;
        }
      }
      l.current = t, Ml = 2;
    }
  }
  function Qf() {
    if (Ml === 2) {
      Ml = 0;
      var l = Qt, t = ge, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = H.T, H.T = null;
        var e = Z.p;
        Z.p = 2;
        var u = fl;
        fl |= 4;
        try {
          _0(l, t.alternate, t);
        } finally {
          fl = u, Z.p = e, H.T = a;
        }
      }
      Ml = 3;
    }
  }
  function Zf() {
    if (Ml === 4 || Ml === 3) {
      Ml = 0;
      var l = $e;
      $e = null, Nv();
      var t = Qt, a = ge, e = ta, u = G0, n = (e & 335544064) === e ? 10262 : 10256;
      if ((a.subtreeFlags & n) !== 0 || (a.flags & n) !== 0 ? Ml = 5 : (Ml = 0, ge = Qt = null, k0(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Xa = null), Fi(e), a = a.stateNode, ht && typeof ht.onCommitFiberRoot == "function")
        try {
          ht.onCommitFiberRoot(
            ru,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        a = H.T, n = Z.p, Z.p = 2, H.T = null;
        try {
          for (var i = t.onRecoverableError, c = 0; c < u.length; c++) {
            var f = u[c];
            i(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          H.T = a, Z.p = n;
        }
      }
      if (u = Fe, i = ke, ke = null, u !== null && (Fe = null, i === null && (i = []), l !== null))
        for (f = 0; f < u.length; f++)
          a = (0, u[f])(
            i
          ), a !== void 0 && l.finished.finally(a);
      (ta & 3) !== 0 && Ni(), aa(t), n = t.pendingLanes, (e & 261930) !== 0 && (n & 42) !== 0 ? t === Ei ? wu++ : (wu = 0, Ei = t) : (wu = 0, Ei = null), Ju(0);
    }
  }
  function k0(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Du(t)));
  }
  function Ni() {
    return $e !== null && ($e.skipTransition(), $e = null), Xf(), Qf(), Zf(), Vf();
  }
  function Vf() {
    if (Ml !== 5) return !1;
    var l = Qt, t = qf;
    qf = 0;
    var a = Fi(ta), e = H.T, u = Z.p;
    try {
      Z.p = 32 > a ? 32 : a, H.T = null, a = Yf, Yf = null;
      var n = Qt, i = ta;
      if (Ml = 0, ge = Qt = null, ta = 0, (fl & 6) !== 0) throw Error(r(331));
      var c = fl;
      if (fl |= 4, q0(n.current), H0(
        n,
        n.current,
        i,
        a
      ), fl = c, Ju(0, !1), ht && typeof ht.onPostCommitFiberRoot == "function")
        try {
          ht.onPostCommitFiberRoot(ru, n);
        } catch {
        }
      return !0;
    } finally {
      Z.p = u, H.T = e, k0(l, t);
    }
  }
  function I0(l, t, a) {
    t = Ct(a, t), t = nf(l.stateNode, t, 2), l = Ra(l, t, 2), l !== null && (vu(l, 2), aa(l));
  }
  function yl(l, t, a) {
    if (l.tag === 3)
      I0(l, l, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          I0(
            t,
            l,
            a
          );
          break;
        } else if (t.tag === 1) {
          var e = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof e.componentDidCatch == "function" && (Xa === null || !Xa.has(e))) {
            l = Ct(a, l), a = Wr(2), e = Ra(t, a, 2), e !== null && ($r(
              a,
              e,
              t,
              l
            ), vu(e, 2), aa(e));
            break;
          }
        }
        t = t.return;
      }
  }
  function Lf(l, t, a) {
    var e = l.pingCache;
    if (e === null) {
      e = l.pingCache = new ey();
      var u = /* @__PURE__ */ new Set();
      e.set(t, u);
    } else
      u = e.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), e.set(t, u));
    u.has(a) || (jf = !0, u.add(a), l = ry.bind(null, l, t, a), t.then(l, l));
  }
  function ry(l, t, a) {
    var e = l.pingCache;
    e !== null && e.delete(t), l.pingedLanes |= l.suspendedLanes & a, l.warmLanes &= ~a, Tl === l && (P & a) === a && ((Ul === 4 || Ul === 3 && (P & 62914560) === P && 300 > yt() - Si) && (fl & 2) === 0 ? Pe(l, 0) : gi |= a, We === P && (We = 0)), aa(l);
  }
  function P0(l, t) {
    t === 0 && (t = Bo()), l = te(l, t), l !== null && (vu(l, t), aa(l));
  }
  function dy(l) {
    var t = l.memoizedState, a = 0;
    t !== null && (a = t.retryLane), P0(l, a);
  }
  function vy(l, t) {
    var a = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var e = l.stateNode, u = l.memoizedState;
        u !== null && (a = u.retryLane);
        break;
      case 19:
        e = l.stateNode;
        break;
      case 22:
        e = l.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    e !== null && e.delete(t), P0(l, a);
  }
  function my(l, t) {
    return wi(l, t);
  }
  var tu = null, au = null, Kf = !1, Ai = !1, wf = !1, Za = 0;
  function aa(l) {
    l !== au && l.next === null && (au === null ? tu = au = l : au = au.next = l), Ai = !0, Kf || (Kf = !0, hy());
  }
  function Ju(l, t) {
    if (!wf && Ai) {
      wf = !0;
      do
        for (var a = !1, e = tu; e !== null; ) {
          if (l !== 0) {
            var u = e.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = e.suspendedLanes, c = e.pingedLanes;
              n = (1 << 31 - gt(42 | l) + 1) - 1, n &= u & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (a = !0, ed(e, n));
          } else
            n = P, n = gn(
              e,
              e === Tl ? n : 0,
              e.cancelPendingCommit !== null || e.timeoutHandle !== -1
            ), (n & 3) === 0 || du(e, n) || (a = !0, ed(e, n));
          e = e.next;
        }
      while (a);
      wf = !1;
    }
  }
  function yy() {
    ld();
  }
  function ld() {
    Ai = Kf = !1;
    var l = 0;
    Za !== 0 && Dy() && (l = Za);
    for (var t = yt(), a = null, e = tu; e !== null; ) {
      var u = e.next, n = td(e, t);
      n === 0 ? (e.next = null, a === null ? tu = u : a.next = u, u === null && (au = a)) : (a = e, (l !== 0 || (n & 3) !== 0) && (Ai = !0)), e = u;
    }
    Ml !== 0 && Ml !== 5 || Ju(l), Za !== 0 && (Za = 0);
  }
  function td(l, t) {
    for (var a = l.suspendedLanes, e = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - gt(n), c = 1 << i, f = u[i];
      f === -1 ? ((c & a) === 0 || (c & e) !== 0) && (u[i] = Hv(c, t)) : f <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = Tl, a = P, a = gn(
      l,
      l === t ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), e = l.callbackNode, a === 0 || l === t && (ml === 2 || ml === 9) || l.cancelPendingCommit !== null)
      return e !== null && e !== null && Ji(e), l.callbackNode = null, l.callbackPriority = 0;
    if ((a & 3) === 0 || du(l, a)) {
      if (t = a & -a, t === l.callbackPriority) return t;
      switch (e !== null && Ji(e), Fi(a)) {
        case 2:
        case 8:
          a = xo;
          break;
        case 32:
          a = vn;
          break;
        case 268435456:
          a = qo;
          break;
        default:
          a = vn;
      }
      return e = ad.bind(null, l), a = wi(a, e), l.callbackPriority = t, l.callbackNode = a, t;
    }
    return e !== null && e !== null && Ji(e), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function ad(l, t) {
    if (Ml !== 0 && Ml !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var a = l.callbackNode;
    if (Ni() && l.callbackNode !== a)
      return null;
    var e = P;
    return e = gn(
      l,
      l === Tl ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), e === 0 ? null : (Q0(l, e, t), td(l, yt()), l.callbackNode != null && l.callbackNode === a ? ad.bind(null, l) : null);
  }
  function ed(l, t) {
    if (Ni()) return null;
    Q0(l, t, !0);
  }
  function hy() {
    Cy(function() {
      (fl & 6) !== 0 ? wi(
        jo,
        yy
      ) : ld();
    });
  }
  function Jf() {
    if (Za === 0) {
      var l = ce;
      l === 0 && (l = mn, mn <<= 1, (mn & 261888) === 0 && (mn = 256)), Za = l;
    }
    return Za;
  }
  function ud(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : zn(l);
  }
  function gy(l, t, a, e, u) {
    if (t === "submit" && a && a.stateNode === u) {
      var n = ud(
        (u[ot] || null).action
      ), i = e.submitter;
      i && (t = (t = i[ot] || null) ? ud(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var c = new An(
        "action",
        "action",
        null,
        e,
        u
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (e.defaultPrevented) {
                if (Za !== 0) {
                  var f = new FormData(u, i);
                  lf(
                    a,
                    {
                      pending: !0,
                      data: f,
                      method: u.method,
                      action: n
                    },
                    null,
                    f
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), f = new FormData(u, i), lf(
                  a,
                  {
                    pending: !0,
                    data: f,
                    method: u.method,
                    action: n
                  },
                  n,
                  f
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Wf = 0; Wf < Sc.length; Wf++) {
    var $f = Sc[Wf], Sy = $f.toLowerCase(), by = $f[0].toUpperCase() + $f.slice(1);
    Yt(
      Sy,
      "on" + by
    );
  }
  Yt(Us, "onAnimationEnd"), Yt(ps, "onAnimationIteration"), Yt(Rs, "onAnimationStart"), Yt("dblclick", "onDoubleClick"), Yt("focusin", "onFocus"), Yt("focusout", "onBlur"), Yt(Mm, "onTransitionRun"), Yt(Cm, "onTransitionStart"), Yt(Um, "onTransitionCancel"), Yt(Hs, "onTransitionEnd"), _e("onMouseEnter", ["mouseout", "mouseover"]), _e("onMouseLeave", ["mouseout", "mouseover"]), _e("onPointerEnter", ["pointerout", "pointerover"]), _e("onPointerLeave", ["pointerout", "pointerover"]), Ia(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ia(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ia("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ia(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ia(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ia(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Wu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Ty = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wu)
  );
  function nd(l, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < l.length; a++) {
      var e = l[a], u = e.event;
      e = e.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = e.length - 1; 0 <= i; i--) {
            var c = e[i], f = c.instance, m = c.currentTarget;
            if (c = c.listener, f !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = m;
            try {
              n(u);
            } catch (g) {
              Cn(g);
            }
            u.currentTarget = null, n = f;
          }
        else
          for (i = 0; i < e.length; i++) {
            if (c = e[i], f = c.instance, m = c.currentTarget, c = c.listener, f !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = m;
            try {
              n(u);
            } catch (g) {
              Cn(g);
            }
            u.currentTarget = null, n = f;
          }
      }
    }
  }
  function I(l, t) {
    var a = t[Lo];
    a === void 0 && (a = t[Lo] = /* @__PURE__ */ new Set());
    var e = l + "__bubble";
    a.has(e) || (id(t, l, 2, !1), a.add(e));
  }
  function Ff(l, t, a) {
    var e = 0;
    t && (e |= 4), id(
      a,
      l,
      e,
      t
    );
  }
  var Di = "_reactListening" + Math.random().toString(36).slice(2);
  function kf(l) {
    if (!l[Di]) {
      l[Di] = !0, Jo.forEach(function(a) {
        a !== "selectionchange" && (Ty.has(a) || Ff(a, !1, l), Ff(a, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Di] || (t[Di] = !0, Ff("selectionchange", !1, t));
    }
  }
  function id(l, t, a, e) {
    switch ($d(t)) {
      case 2:
        var u = dh;
        break;
      case 8:
        u = vh;
        break;
      default:
        u = So;
    }
    a = u.bind(
      null,
      t,
      a,
      l
    ), u = void 0, !uc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), e ? u !== void 0 ? l.addEventListener(t, a, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, a, !0) : u !== void 0 ? l.addEventListener(t, a, {
      passive: u
    }) : l.addEventListener(t, a, !1);
  }
  function If(l, t, a, e, u) {
    var n = e;
    if ((t & 1) === 0 && (t & 2) === 0 && e !== null)
      l: for (; ; ) {
        if (e === null) return;
        var i = e.tag;
        if (i === 3 || i === 4) {
          var c = e.stateNode.containerInfo;
          if (c === u) break;
          if (i === 4)
            for (i = e.return; i !== null; ) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = ka(c), i === null) return;
            if (f = i.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              e = n = i;
              continue l;
            }
            c = c.parentNode;
          }
        }
        e = e.return;
      }
    is(function() {
      var m = n, g = ac(a), E = [];
      l: {
        var d = js.get(l);
        if (d !== void 0) {
          var h = An, N = l;
          switch (l) {
            case "keypress":
              if (_n(a) === 0) break l;
            case "keydown":
            case "keyup":
              h = um;
              break;
            case "focusin":
              N = "focus", h = fc;
              break;
            case "focusout":
              N = "blur", h = fc;
              break;
            case "beforeblur":
            case "afterblur":
              h = fc;
              break;
            case "click":
              if (a.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              h = os;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              h = wv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              h = om;
              break;
            case Us:
            case ps:
            case Rs:
              h = $v;
              break;
            case Hs:
              h = rm;
              break;
            case "scroll":
            case "scrollend":
              h = Lv;
              break;
            case "wheel":
              h = vm;
              break;
            case "copy":
            case "cut":
            case "paste":
              h = kv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              h = rs;
              break;
            case "submit":
              h = cm;
              break;
            case "toggle":
            case "beforetoggle":
              h = ym;
          }
          var U = (t & 4) !== 0, W = !U && (l === "scroll" || l === "scrollend"), v = U ? d !== null ? d + "Capture" : null : d;
          U = [];
          for (var o = m, y; o !== null; ) {
            var T = o;
            if (y = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || y === null || v === null || (T = hu(o, v), T != null && U.push(
              $u(o, T, y)
            )), W) break;
            o = o.return;
          }
          0 < U.length && (d = new h(
            d,
            N,
            null,
            a,
            g
          ), E.push({ event: d, listeners: U }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (h = l === "mouseover" || l === "pointerover", d = l === "mouseout" || l === "pointerout", h && a !== tc && (N = a.relatedTarget || a.fromElement) && (ka(N) || N[Ee]))
            break l;
          (d || h) && (N = g.window === g ? g : (h = g.ownerDocument) ? h.defaultView || h.parentWindow : window, d ? (h = a.relatedTarget || a.toElement, d = m, h = h ? ka(h) : null, h !== null && (W = K(h), U = h.tag, h !== W || U !== 5 && U !== 27 && U !== 6) && (h = null)) : (d = null, h = m), d !== h && (U = os, T = "onMouseLeave", v = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (U = rs, T = "onPointerLeave", v = "onPointerEnter", o = "pointer"), W = d == null ? N : yu(d), y = h == null ? N : yu(h), N = new U(
            T,
            o + "leave",
            d,
            a,
            g
          ), N.target = W, N.relatedTarget = y, T = null, ka(g) === m && (U = new U(
            v,
            o + "enter",
            h,
            a,
            g
          ), U.target = y, U.relatedTarget = W, T = U), W = T, U = d && h ? zl(
            d,
            h,
            Ey
          ) : null, d !== null && cd(
            E,
            N,
            d,
            U,
            !1
          ), h !== null && W !== null && cd(
            E,
            W,
            h,
            U,
            !0
          )));
        }
        l: {
          if (d = m ? yu(m) : window, h = d.nodeName && d.nodeName.toLowerCase(), h === "select" || h === "input" && d.type === "file")
            var C = bs;
          else if (gs(d))
            if (Ts)
              C = Nm;
            else {
              C = Om;
              var ll = zm;
            }
          else
            h = d.nodeName, !h || h.toLowerCase() !== "input" || d.type !== "checkbox" && d.type !== "radio" ? m && lc(m.elementType) && (C = bs) : C = _m;
          if (C && (C = C(l, m))) {
            Ss(
              E,
              C,
              a,
              g
            );
            break l;
          }
          ll && ll(l, d, m);
        }
        switch (ll = m ? yu(m) : window, l) {
          case "focusin":
            (gs(ll) || ll.contentEditable === "true") && (Ue = ll, yc = m, _u = null);
            break;
          case "focusout":
            _u = yc = Ue = null;
            break;
          case "mousedown":
            hc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            hc = !1, Ms(E, a, g);
            break;
          case "selectionchange":
            if (Dm) break;
          case "keydown":
          case "keyup":
            Ms(E, a, g);
        }
        var j;
        if (sc)
          l: {
            switch (l) {
              case "compositionstart":
                var G = "onCompositionStart";
                break l;
              case "compositionend":
                G = "onCompositionEnd";
                break l;
              case "compositionupdate":
                G = "onCompositionUpdate";
                break l;
            }
            G = void 0;
          }
        else
          Ce ? ys(l, a) && (G = "onCompositionEnd") : l === "keydown" && a.keyCode === 229 && (G = "onCompositionStart");
        G && (ds && a.locale !== "ko" && (Ce || G !== "onCompositionStart" ? G === "onCompositionEnd" && Ce && (j = cs()) : (Oa = g, nc = "value" in Oa ? Oa.value : Oa.textContent, Ce = !0)), ll = Mi(m, G), 0 < ll.length && (G = new ss(
          G,
          l,
          null,
          a,
          g
        ), E.push({ event: G, listeners: ll }), j ? G.data = j : (j = hs(a), j !== null && (G.data = j)))), (j = gm ? Sm(l, a) : bm(l, a)) && (G = Mi(m, "onBeforeInput"), 0 < G.length && (ll = new ss(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          g
        ), E.push({
          event: ll,
          listeners: G
        }), ll.data = j)), gy(
          E,
          l,
          m,
          a,
          g
        );
      }
      nd(E, t);
    });
  }
  function $u(l, t, a) {
    return {
      instance: l,
      listener: t,
      currentTarget: a
    };
  }
  function Mi(l, t) {
    for (var a = t + "Capture", e = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = hu(l, a), u != null && e.unshift(
        $u(l, u, n)
      ), u = hu(l, t), u != null && e.push(
        $u(l, u, n)
      )), l.tag === 3) return e;
      l = l.return;
    }
    return [];
  }
  function Ey(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function cd(l, t, a, e, u) {
    for (var n = t._reactName, i = []; a !== null && a !== e; ) {
      var c = a, f = c.alternate, m = c.stateNode;
      if (c = c.tag, f !== null && f === e) break;
      c !== 5 && c !== 26 && c !== 27 || m === null || (f = m, u ? (m = hu(a, n), m != null && i.unshift(
        $u(a, m, f)
      )) : u || (m = hu(a, n), m != null && i.push(
        $u(a, m, f)
      ))), a = a.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var zy = /\r\n?/g, Oy = /\u0000|\uFFFD/g;
  function fd(l) {
    return (typeof l == "string" ? l : "" + l).replace(zy, `
`).replace(Oy, "");
  }
  function od(l, t) {
    return t = fd(t), fd(l) === t;
  }
  function hl(l, t, a, e, u, n) {
    switch (a) {
      case "children":
        if (typeof e == "string")
          t === "body" || t === "textarea" && e === "" || Ae(l, e);
        else if (typeof e == "number" || typeof e == "bigint")
          t !== "body" && Ae(l, "" + e);
        else return;
        break;
      case "className":
        En(l, "class", e);
        break;
      case "tabIndex":
        En(l, "tabindex", e);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        En(l, a, e);
        break;
      case "style":
        us(l, e, n);
        return;
      case "data":
        if (t !== "object") {
          En(l, "data", e);
          break;
        }
      case "src":
      case "href":
        if (e === "" && (t !== "a" || a !== "href")) {
          l.removeAttribute(a);
          break;
        }
        if (e == null || typeof e == "function" || typeof e == "symbol" || typeof e == "boolean") {
          l.removeAttribute(a);
          break;
        }
        e = zn(e), l.setAttribute(a, e);
        break;
      case "action":
      case "formAction":
        if (typeof e == "function") {
          l.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (a === "formAction" ? (t !== "input" && hl(l, t, "name", u.name, u, null), hl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), hl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), hl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (hl(l, t, "encType", u.encType, u, null), hl(l, t, "method", u.method, u, null), hl(l, t, "target", u.target, u, null)));
        if (e == null || typeof e == "symbol" || typeof e == "boolean") {
          l.removeAttribute(a);
          break;
        }
        e = zn(e), l.setAttribute(a, e);
        break;
      case "onClick":
        e != null && (l.onclick = wt);
        return;
      case "onScroll":
        e != null && I("scroll", l);
        return;
      case "onScrollEnd":
        e != null && I("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e))
            throw Error(r(61));
          if (a = e.__html, a != null) {
            if (u.children != null) throw Error(r(60));
            n?.__html !== a && (l.innerHTML = a);
          }
        }
        break;
      case "multiple":
        l.multiple = e && typeof e != "function" && typeof e != "symbol";
        break;
      case "muted":
        l.muted = e && typeof e != "function" && typeof e != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (e == null || typeof e == "function" || typeof e == "boolean" || typeof e == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        a = zn(e), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        e != null && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(a, e) : l.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        e && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(a, "") : l.removeAttribute(a);
        break;
      case "capture":
      case "download":
        e === !0 ? l.setAttribute(a, "") : e !== !1 && e != null && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(a, e) : l.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        e != null && typeof e != "function" && typeof e != "symbol" && !isNaN(e) && 1 <= e ? l.setAttribute(a, e) : l.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        e == null || typeof e == "function" || typeof e == "symbol" || isNaN(e) ? l.removeAttribute(a) : l.setAttribute(a, e);
        break;
      case "popover":
        I("beforetoggle", l), I("toggle", l), Tn(l, "popover", e);
        break;
      case "xlinkActuate":
        ia(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          e
        );
        break;
      case "xlinkArcrole":
        ia(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          e
        );
        break;
      case "xlinkRole":
        ia(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          e
        );
        break;
      case "xlinkShow":
        ia(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          e
        );
        break;
      case "xlinkTitle":
        ia(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          e
        );
        break;
      case "xlinkType":
        ia(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          e
        );
        break;
      case "xmlBase":
        ia(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          e
        );
        break;
      case "xmlLang":
        ia(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          e
        );
        break;
      case "xmlSpace":
        ia(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          e
        );
        break;
      case "is":
        Tn(l, "is", e);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = Zv.get(a) || a, Tn(l, a, e);
        else return;
    }
    nl = !0;
  }
  function Pf(l, t, a, e, u, n) {
    switch (a) {
      case "style":
        us(l, e, n);
        return;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e))
            throw Error(r(61));
          if (a = e.__html, a != null) {
            if (u.children != null) throw Error(r(60));
            n?.__html !== a && (l.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof e == "string") Ae(l, e);
        else if (typeof e == "number" || typeof e == "bigint")
          Ae(l, "" + e);
        else return;
        break;
      case "onScroll":
        e != null && I("scroll", l);
        return;
      case "onScrollEnd":
        e != null && I("scrollend", l);
        return;
      case "onClick":
        e != null && (l.onclick = wt);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Wo.hasOwnProperty(a))
          l: {
            if (a[0] === "o" && a[1] === "n" && (u = a.endsWith("Capture"), n = a.slice(2, u ? a.length - 7 : void 0), t = l[ot] || null, t = t != null ? t[a] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof e == "function")) {
              typeof t != "function" && t !== null && (a in l ? l[a] = null : l.hasAttribute(a) && l.removeAttribute(a)), l.addEventListener(n, e, u);
              break l;
            }
            nl = !0, a in l ? l[a] = e : e === !0 ? l.setAttribute(a, "") : Tn(l, a, e);
          }
        return;
    }
    nl = !0;
  }
  function Wl(l, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        I("error", l), I("load", l);
        var e = !1, u = !1, n;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var i = a[n];
            if (i != null)
              switch (n) {
                case "src":
                  e = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  hl(l, t, n, i, a, null);
              }
          }
        u && hl(l, t, "srcSet", a.srcSet, a, null), e && hl(l, t, "src", a.src, a, null);
        return;
      case "input":
        I("invalid", l);
        var c = n = i = u = null, f = null, m = null;
        for (e in a)
          if (a.hasOwnProperty(e)) {
            var g = a[e];
            if (g != null)
              switch (e) {
                case "name":
                  u = g;
                  break;
                case "type":
                  i = g;
                  break;
                case "checked":
                  f = g;
                  break;
                case "defaultChecked":
                  m = g;
                  break;
                case "value":
                  n = g;
                  break;
                case "defaultValue":
                  c = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null)
                    throw Error(r(137, t));
                  break;
                default:
                  hl(l, t, e, g, a, null);
              }
          }
        ls(
          l,
          n,
          c,
          f,
          m,
          i,
          u,
          !1
        );
        return;
      case "select":
        I("invalid", l), e = i = n = null;
        for (u in a)
          if (a.hasOwnProperty(u) && (c = a[u], c != null))
            switch (u) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                e = c;
              default:
                hl(l, t, u, c, a, null);
            }
        t = n, a = i, l.multiple = !!e, t != null ? Ne(l, !!e, t, !1) : a != null && Ne(l, !!e, a, !0);
        return;
      case "textarea":
        I("invalid", l), n = u = e = null;
        for (i in a)
          if (a.hasOwnProperty(i) && (c = a[i], c != null))
            switch (i) {
              case "value":
                e = c;
                break;
              case "defaultValue":
                u = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(r(91));
                break;
              default:
                hl(l, t, i, c, a, null);
            }
        as(l, e, u, n);
        return;
      case "option":
        for (f in a)
          a.hasOwnProperty(f) && (e = a[f], e != null) && (f === "selected" ? l.selected = e && typeof e != "function" && typeof e != "symbol" : hl(l, t, f, e, a, null));
        return;
      case "dialog":
        I("beforetoggle", l), I("toggle", l), I("cancel", l), I("close", l);
        break;
      case "iframe":
      case "object":
        I("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Wu.length; e++)
          I(Wu[e], l);
        break;
      case "image":
        I("error", l), I("load", l);
        break;
      case "details":
        I("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        I("error", l), I("load", l);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (m in a)
          if (a.hasOwnProperty(m) && (e = a[m], e != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                hl(l, t, m, e, a, null);
            }
        return;
      default:
        if (lc(t)) {
          for (g in a)
            a.hasOwnProperty(g) && (e = a[g], e !== void 0 && Pf(
              l,
              t,
              g,
              e,
              a,
              void 0
            ));
          return;
        }
    }
    for (c in a)
      a.hasOwnProperty(c) && (e = a[c], e != null && hl(l, t, c, e, a, null));
  }
  var _y = {};
  function Ny(l, t, a, e) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, n = null, i = null, c = null, f = null, m = null, g = null;
        for (h in a) {
          var E = a[h];
          if (a.hasOwnProperty(h) && E != null)
            switch (h) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = E;
              default:
                e.hasOwnProperty(h) || hl(l, t, h, null, e, E);
            }
        }
        for (var d in e) {
          var h = e[d];
          if (E = a[d], e.hasOwnProperty(d) && (h != null || E != null))
            switch (d) {
              case "type":
                h !== E && (nl = !0), n = h;
                break;
              case "name":
                h !== E && (nl = !0), u = h;
                break;
              case "checked":
                h !== E && (nl = !0), m = h;
                break;
              case "defaultChecked":
                h !== E && (nl = !0), g = h;
                break;
              case "value":
                h !== E && (nl = !0), i = h;
                break;
              case "defaultValue":
                h !== E && (nl = !0), c = h;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(r(137, t));
                break;
              default:
                h !== E && hl(
                  l,
                  t,
                  d,
                  h,
                  e,
                  E
                );
            }
        }
        Ii(
          l,
          i,
          c,
          f,
          m,
          g,
          n,
          u
        );
        return;
      case "select":
        h = i = c = d = null;
        for (n in a)
          if (f = a[n], a.hasOwnProperty(n) && f != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                h = f;
              default:
                e.hasOwnProperty(n) || hl(
                  l,
                  t,
                  n,
                  null,
                  e,
                  f
                );
            }
        for (u in e)
          if (n = e[u], f = a[u], e.hasOwnProperty(u) && (n != null || f != null))
            switch (u) {
              case "value":
                n !== f && (nl = !0), d = n;
                break;
              case "defaultValue":
                n !== f && (nl = !0), c = n;
                break;
              case "multiple":
                n !== f && (nl = !0), i = n;
              default:
                n !== f && hl(
                  l,
                  t,
                  u,
                  n,
                  e,
                  f
                );
            }
        t = c, a = i, e = h, d != null ? Ne(l, !!a, d, !1) : !!e != !!a && (t != null ? Ne(l, !!a, t, !0) : Ne(l, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        h = d = null;
        for (c in a)
          if (u = a[c], a.hasOwnProperty(c) && u != null && !e.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                hl(l, t, c, null, e, u);
            }
        for (i in e)
          if (u = e[i], n = a[i], e.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (nl = !0), d = u;
                break;
              case "defaultValue":
                u !== n && (nl = !0), h = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== n && hl(l, t, i, u, e, n);
            }
        ts(l, d, h);
        return;
      case "option":
        for (var N in a)
          d = a[N], a.hasOwnProperty(N) && d != null && !e.hasOwnProperty(N) && (N === "selected" ? l.selected = !1 : hl(
            l,
            t,
            N,
            null,
            e,
            d
          ));
        for (f in e)
          d = e[f], h = a[f], e.hasOwnProperty(f) && d !== h && (d != null || h != null) && (f === "selected" ? (d !== h && (nl = !0), l.selected = d && typeof d != "function" && typeof d != "symbol") : hl(
            l,
            t,
            f,
            d,
            e,
            h
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var U in a)
          d = a[U], a.hasOwnProperty(U) && d != null && !e.hasOwnProperty(U) && hl(l, t, U, null, e, d);
        for (m in e)
          if (d = e[m], h = a[m], e.hasOwnProperty(m) && d !== h && (d != null || h != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (d != null)
                  throw Error(r(137, t));
                break;
              default:
                hl(
                  l,
                  t,
                  m,
                  d,
                  e,
                  h
                );
            }
        return;
      default:
        if (lc(t)) {
          for (var W in a)
            d = a[W], a.hasOwnProperty(W) && d !== void 0 && !e.hasOwnProperty(W) && Pf(
              l,
              t,
              W,
              void 0,
              e,
              d
            );
          for (g in e)
            d = e[g], h = a[g], !e.hasOwnProperty(g) || d === h || d === void 0 && h === void 0 || Pf(
              l,
              t,
              g,
              d,
              e,
              h
            );
          return;
        }
    }
    for (var v in a)
      d = a[v], a.hasOwnProperty(v) && d != null && !e.hasOwnProperty(v) && hl(l, t, v, null, e, d);
    for (E in e)
      d = e[E], h = a[E], !e.hasOwnProperty(E) || d === h || d == null && h == null || hl(l, t, E, d, e, h);
  }
  function sd(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Ay() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, a = performance.getEntriesByType("resource"), e = 0; e < a.length; e++) {
        var u = a[e], n = u.transferSize, i = u.initiatorType, c = u.duration;
        if (n && c && sd(i)) {
          for (i = 0, c = u.responseEnd, e += 1; e < a.length; e++) {
            var f = a[e], m = f.startTime;
            if (m > c) break;
            var g = f.transferSize, E = f.initiatorType;
            g && sd(E) && (f = f.responseEnd, i += g * (f < c ? 1 : (c - m) / (f - m)));
          }
          if (--e, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var lo = null, to = null;
  function Fu(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function rd(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function dd(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function vd(l, t, a, e) {
    return a = Fu(
      a
    ).createElement(l), a[Vl] = e, a[ot] = t, Wl(a, l, t), Bl(a), a;
  }
  function ao(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var eo = null;
  function Dy() {
    var l = window.event;
    return l && l.type === "popstate" ? l === eo ? !1 : (eo = l, !0) : (eo = null, !1);
  }
  var uo = typeof setTimeout == "function" ? setTimeout : void 0, My = typeof clearTimeout == "function" ? clearTimeout : void 0, md = typeof Promise == "function" ? Promise : void 0, yd = typeof requestAnimationFrame == "function" ? requestAnimationFrame : uo, Cy = typeof queueMicrotask == "function" ? queueMicrotask : typeof md < "u" ? function(l) {
    return md.resolve(null).then(l).catch(Uy);
  } : uo;
  function Uy(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Va(l) {
    return l === "head";
  }
  function hd(l, t) {
    var a = t, e = 0;
    do {
      var u = a.nextSibling;
      if (l.removeChild(a), u && u.nodeType === 8)
        if (a = u.data, a === "/$" || a === "/&") {
          if (e === 0) {
            l.removeChild(u), ou(t);
            return;
          }
          e--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          e++;
        else if (a === "html")
          vo(
            l.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = l.ownerDocument.head, vo(a);
          for (var n = a.firstChild; n; ) {
            var i = n.nextSibling, c = n.nodeName;
            n[mu] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || a.removeChild(n), n = i;
          }
        } else
          a === "body" && vo(l.ownerDocument.body);
      a = u;
    } while (a);
    ou(t);
  }
  function gd(l, t) {
    var a = l;
    l = 0;
    do {
      var e = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), e && e.nodeType === 8)
        if (a = e.data, a === "/$") {
          if (l === 0) break;
          l--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || l++;
      a = e;
    } while (a);
  }
  function Sd(l, t, a) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, a != null && (l.style.viewTransitionClass = a), a = getComputedStyle(l), a.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var e = 1;
      else
        for (var u = e = 0; u < t.length; u++) {
          var n = t[u];
          0 < n.width && 0 < n.height && e++;
        }
      e === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + a.paddingTop, l.marginBottom = "-" + a.paddingBottom);
    }
  }
  function bd(l, t) {
    l = l.style, t = t.style;
    var a = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (a = t.display, l.display = a == null || typeof a == "boolean" ? "" : a, a = t.margin, a != null ? l.margin = a : (a = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = a == null || typeof a == "boolean" ? "" : a, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function py(l, t, a) {
    return a = a.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= a.innerHeight && l.left <= a.innerWidth
    };
  }
  function no(l) {
    var t = l.getBoundingClientRect(), a = getComputedStyle(l);
    return py(t, a, l);
  }
  function Ry(l) {
    return l.documentElement.clientHeight;
  }
  function Hy(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function jy(l, t, a, e, u, n, i, c, f) {
    var m = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var g = m.startViewTransition({
        update: function() {
          var d = m.defaultView, h = d.navigation && d.navigation.transition, N = m.fonts.status;
          e();
          var U = [];
          if (N === "loaded" && (Ry(m), m.fonts.status === "loading" && U.push(m.fonts.ready)), N = U.length, l !== null)
            for (var W = l.suspenseyImages, v = 0, o = 0; o < W.length; o++) {
              var y = W[o];
              if (!y.complete) {
                var T = y.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < d.innerHeight && T.left < d.innerWidth) {
                  if (v += Xd(y), v > pi) {
                    U.length = N;
                    break;
                  }
                  y = new Promise(
                    Hy.bind(y)
                  ), U.push(y);
                }
              }
            }
          if (0 < U.length)
            return d = Promise.race([
              Promise.all(U),
              new Promise(function(C) {
                return setTimeout(C, 500);
              })
            ]).then(u, u), (h ? Promise.allSettled([h.finished, d]) : d).then(n, n);
          if (u(), h)
            return h.finished.then(
              n,
              n
            );
          n();
        },
        types: a
      });
      m.__reactViewTransition = g;
      var E = [];
      return g.ready.then(
        function() {
          for (var d = m.documentElement.getAnimations({
            subtree: !0
          }), h = 0; h < d.length; h++) {
            var N = d[h], U = N.effect, W = U.pseudoElement;
            if (W != null && W.startsWith("::view-transition")) {
              E.push(N), N = U.getKeyframes();
              for (var v = W = void 0, o = !0, y = 0; y < N.length; y++) {
                var T = N[y], C = T.width;
                if (W === void 0) W = C;
                else if (W !== C) {
                  o = !1;
                  break;
                }
                if (C = T.height, v === void 0) v = C;
                else if (v !== C) {
                  o = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              o && W !== void 0 && v !== void 0 && (U.setKeyframes(N), o = getComputedStyle(
                U.target,
                U.pseudoElement
              ), o.width !== W || o.height !== v) && (o = N[0], o.width = W, o.height = v, o = N[N.length - 1], o.width = W, o.height = v, U.setKeyframes(N));
            }
          }
          i();
        },
        function(d) {
          m.__reactViewTransition === g && (m.__reactViewTransition = null);
          try {
            typeof d == "object" && d !== null && d.name === "InvalidStateError" && (d.message === "View transition was skipped because document visibility state is hidden." || d.message === "Skipping view transition because document visibility state has become hidden." || d.message === "Skipping view transition because viewport size changed." || d.message === "Transition was aborted because of invalid state") && (d = null), d !== null && f(d);
          } finally {
            e(), u(), i();
          }
        }
      ), g.finished.finally(function() {
        for (var d = 0; d < E.length; d++)
          E[d].cancel();
        m.__reactViewTransition === g && (m.__reactViewTransition = null), c();
      }), g;
    } catch {
      return e(), u(), i(), null;
    }
  }
  function Se(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  Se.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : $({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, Se.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, a = l.getAnimations({ subtree: !0 }), e = [], u = 0; u < a.length; u++) {
      var n = a[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && e.push(a[u]);
    }
    return e;
  }, Se.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Td(l) {
    return {
      name: l,
      group: new Se("group", l),
      imagePair: new Se("image-pair", l),
      old: new Se("old", l),
      new: new Se("new", l)
    };
  }
  function Nt(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  Nt.prototype.addEventListener = function(l, t, a) {
    var e = null, u = null;
    if (!(a != null && typeof a != "boolean" && (e = a.signal || null, e !== null && e.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (zd(n, l, t, a) === -1) {
        var i = this, c = t;
        a != null && typeof a != "boolean" && a.once === !0 && (c = function(f) {
          i.removeEventListener(
            l,
            t,
            a
          ), typeof t == "function" ? t.call(this, f) : t.handleEvent(f);
        }), e !== null && (u = i.removeEventListener.bind(
          i,
          l,
          t,
          a
        ), e.addEventListener("abort", u, { once: !0 }), u = e.removeEventListener.bind(e, "abort", u)), e = eu(a), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: a,
          attachedListener: c,
          cleanup: u
        }), S(
          this._fragmentFiber.child,
          !1,
          xy,
          l,
          c,
          e
        );
      }
      this._eventListeners = n;
    }
  };
  function xy(l, t, a, e) {
    return il(l).addEventListener(
      t,
      a,
      e
    ), !1;
  }
  Nt.prototype.removeEventListener = function(l, t, a) {
    var e = this._eventListeners;
    if (e !== null && (t = zd(
      e,
      l,
      t,
      a
    ), t !== -1)) {
      var u = e[t];
      a = u.attachedListener;
      var n = u.cleanup;
      u = eu(u.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        qy,
        l,
        a,
        u
      ), e.splice(t, 1), n !== null && n();
    }
  };
  function qy(l, t, a, e) {
    return il(l).removeEventListener(
      t,
      a,
      e
    ), !1;
  }
  function eu(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Ed(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function zd(l, t, a, e) {
    if (l.length === 0) return -1;
    e = Ed(e);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === a && Ed(n.optionsOrUseCapture) === e)
        return u;
    }
    return -1;
  }
  Nt.prototype.dispatchEvent = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = il(t);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !l.bubbles) {
      var e = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (a)
        for (var u = 0; u < a.length; u++) {
          var n = a[u];
          e.addEventListener(
            n.type,
            n.attachedListener,
            eu(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(e), l = e.dispatchEvent(l), a)
        for (u = 0; u < a.length; u++)
          n = a[u], e.removeEventListener(
            n.type,
            n.attachedListener,
            eu(n.optionsOrUseCapture)
          );
      return t.removeChild(e), l;
    }
    return t.dispatchEvent(l);
  }, Nt.prototype.focus = function(l) {
    S(
      this._fragmentFiber.child,
      !0,
      Od,
      l,
      void 0,
      void 0
    );
  };
  function Od(l, t) {
    return l.tag === 6 ? !1 : (l = il(l), Wy(l, t));
  }
  Nt.prototype.focusLast = function(l) {
    var t = [];
    S(
      this._fragmentFiber.child,
      !0,
      io,
      t,
      void 0,
      void 0
    );
    for (var a = t.length - 1; 0 <= a && !Od(t[a], l); a--) ;
  };
  function io(l, t) {
    return t.push(l), !1;
  }
  Nt.prototype.blur = function() {
    var l = R(
      this._fragmentFiber
    );
    l !== null && (l = il(l), l = Fu(l).activeElement, l !== null && S(
      this._fragmentFiber.child,
      !1,
      Yy,
      l,
      void 0,
      void 0
    ));
  };
  function Yy(l, t) {
    return l.tag === 6 ? !1 : (l = il(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  Nt.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), S(
      this._fragmentFiber.child,
      !1,
      By,
      l,
      void 0,
      void 0
    );
  };
  function By(l, t) {
    return l.tag === 6 || (l = il(l), t.observe(l)), !1;
  }
  Nt.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), S(
        this._fragmentFiber.child,
        !1,
        Gy,
        l,
        void 0,
        void 0
      );
      for (var a = t = 0; a < Zt.length; a++) {
        var e = Zt[a];
        e.fragmentInstance === this && e.observer === l ? l.unobserve(e.instance) : Zt[t++] = e;
      }
      Zt.length = t;
    }
  };
  function Gy(l, t) {
    return l.tag === 6 || (l = il(l), t.unobserve(l)), !1;
  }
  var Zt = [], co = !1;
  function Xy(l, t, a) {
    Zt.push({
      fragmentInstance: l,
      observer: t,
      instance: a
    }), co || (co = !0, $y(function() {
      co = !1;
      var e = Zt;
      Zt = [];
      for (var u = 0; u < e.length; u++) {
        var n = e[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Nt.prototype.getClientRects = function() {
    var l = [];
    return S(
      this._fragmentFiber.child,
      !1,
      Qy,
      l,
      void 0,
      void 0
    ), l;
  };
  function Qy(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var a = l.ownerDocument.createRange();
      a.selectNodeContents(l), t.push.apply(t, a.getClientRects());
    } else
      l = il(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  Nt.prototype.getRootNode = function(l) {
    var t = R(
      this._fragmentFiber
    );
    return t === null ? this : il(t).getRootNode(l);
  }, Nt.prototype.compareDocumentPosition = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    S(
      this._fragmentFiber.child,
      !1,
      io,
      a,
      void 0,
      void 0
    );
    var e = il(t);
    if (a.length === 0) {
      if (a = e, Al(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (a = t);
      }
      t = this._fragmentFiber;
      var u = e = a.compareDocumentPosition(l);
      return a === l ? u = Node.DOCUMENT_POSITION_CONTAINS : e & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = Pl(t)[1], a === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = il(a).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = il(a[0]), u = il(a[a.length - 1]);
    var n = Al(this._fragmentFiber) ? t.parentElement : e;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    e = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), c = u.compareDocumentPosition(l), f = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = e && n && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = e && t === l || n && u === l || f || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !e && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Zy(
      t,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Zy(l, t, a, e, u) {
    var n = ka(u);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              a = !0;
              break l;
            }
            n = n.return;
          }
          a = !1;
        }
      return a;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      l: {
        for (n = t, t = R(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === a) && (t = zl(
      a,
      n,
      at
    ), t === null ? t = !1 : (S(
      t,
      !0,
      Vt,
      n,
      a
    ), n = lt, lt = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === e) && (t = zl(
      e,
      n,
      at
    ), t === null ? t = !1 : (S(
      t,
      !0,
      tt,
      n,
      e
    ), n = lt, kl = lt = null, t = n !== null)), t) : !1;
  }
  function _d(l, t) {
    var a = l.ownerDocument.createRange();
    a.selectNodeContents(l), l = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  Nt.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(r(566));
    var t = [];
    S(
      this._fragmentFiber.child,
      !1,
      io,
      t,
      void 0,
      void 0
    );
    var a = l !== !1;
    if (t.length === 0) {
      var e = Pl(
        this._fragmentFiber
      );
      if (e = a ? e[1] || e[0] || R(this._fragmentFiber) : e[0] || e[1], e === null) return;
      if (e.tag === 6) {
        l = il(e), _d(l, a);
        return;
      }
      if (e = il(e), e.nodeType !== 9) {
        if (e.nodeType === 11) {
          a = "host" in e ? e.host : null, a !== null && a.scrollIntoView(l);
          return;
        }
        e.scrollIntoView(l);
      }
    }
    for (e = a ? t.length - 1 : 0; e !== (a ? -1 : t.length); ) {
      var u = t[e];
      u.tag === 6 ? (u = il(u), _d(u, a)) : il(u).scrollIntoView(l), e += a ? -1 : 1;
    }
  };
  function Vy(l, t) {
    return l = il(l), Nd(l, t), !1;
  }
  function Nd(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Ad(l, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var u = a[e];
        l.addEventListener(
          u.type,
          u.attachedListener,
          eu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(n) {
      for (var i = 0, c = 0; c < Zt.length; c++) {
        var f = Zt[c];
        (f.fragmentInstance !== t || f.observer !== n || f.instance !== l) && (Zt[i++] = f);
      }
      Zt.length = i, n.observe(l);
    }), Nd(l, t));
  }
  function Ly(l, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var u = a[e];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          eu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(n) {
      typeof n.rootMargin == "string" ? Xy(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function fo(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          fo(a), bn(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(a);
    }
  }
  function Ky(l, t, a, e) {
    for (; l.nodeType === 1; ) {
      var u = a;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!e && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (e) {
        if (!l[mu])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = jt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function wy(l, t, a) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !a || (l = jt(l.nextSibling), l === null)) return null;
    return l;
  }
  function Dd(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = jt(l.nextSibling), l === null)) return null;
    return l;
  }
  function oo(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function so(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Jy(l, t) {
    var a = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var e = function() {
        t(), a.removeEventListener("DOMContentLoaded", e);
      };
      a.addEventListener("DOMContentLoaded", e), l._reactRetry = e;
    }
  }
  function jt(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var ro = null;
  function Md(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var a = l.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return jt(l.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Cd(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var a = l.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return l;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function Wy(l, t) {
    function a() {
      e = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var e = !1;
    try {
      l.ownerDocument.addEventListener("focus", a, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", a, !0);
    }
    return e;
  }
  function $y(l) {
    yd(function() {
      yd(function(t) {
        return l(t);
      });
    });
  }
  function Ud(l, t, a) {
    switch (t = Fu(a), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(r(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(r(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(r(454));
        return l;
      default:
        throw Error(r(451));
    }
  }
  function pd(l, t, a) {
    for (var e in a) {
      var u = a[e];
      a.hasOwnProperty(e) && u != null && hl(l, t, e, null, _y, u);
    }
    a.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === wt && (l.onclick = null), bn(l);
  }
  function vo(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    bn(l);
  }
  var xt = /* @__PURE__ */ new Map(), Rd = /* @__PURE__ */ new Set();
  function ku(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var ba = Z.d;
  Z.d = {
    f: Fy,
    r: ky,
    D: Iy,
    C: Py,
    L: lh,
    m: th,
    X: eh,
    S: ah,
    M: uh
  };
  function Fy() {
    var l = ba.f(), t = zi();
    return l || t;
  }
  function ky(l) {
    var t = ze(l);
    t !== null && t.tag === 5 && t.type === "form" ? jr(t) : ba.r(l);
  }
  var uu = typeof document > "u" ? null : document;
  function Hd(l, t, a) {
    var e = uu;
    if (e && typeof t == "string" && t) {
      var u = Dt(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof a == "string" && (u += '[crossorigin="' + a + '"]'), Rd.has(u) || (Rd.add(u), l = { rel: l, crossOrigin: a, href: t }, e.querySelector(u) === null && (t = e.createElement("link"), Wl(t, "link", l), Bl(t), e.head.appendChild(t)));
    }
  }
  function Iy(l) {
    ba.D(l), Hd("dns-prefetch", l, null);
  }
  function Py(l, t) {
    ba.C(l, t), Hd("preconnect", l, t);
  }
  function lh(l, t, a) {
    ba.L(l, t, a);
    var e = uu;
    if (e && l && t) {
      var u = 'link[rel="preload"][as="' + Dt(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (u += '[imagesrcset="' + Dt(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (u += '[imagesizes="' + Dt(
        a.imageSizes
      ) + '"]')) : u += '[href="' + Dt(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = nu(l);
          break;
        case "script":
          n = iu(l);
      }
      if (!(xt.has(n) || (l = $(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : l,
          as: t
        },
        a
      ), xt.set(n, l), e.querySelector(u) !== null || t === "style" && e.querySelector(Iu(n)) || t === "script" && e.querySelector(Pu(n))))) {
        var i = e.createElement("link");
        Wl(i, "link", l), t === "style" && (i[Sn] = !0, i.onload = i.onerror = function() {
          wo(i);
        }), Bl(i), e.head.appendChild(i);
      }
    }
  }
  function th(l, t) {
    ba.m(l, t);
    var a = uu;
    if (a && l) {
      var e = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + Dt(e) + '"][href="' + Dt(l) + '"]', n = u;
      switch (e) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = iu(l);
      }
      if (!xt.has(n) && (l = $({ rel: "modulepreload", href: l }, t), xt.set(n, l), a.querySelector(u) === null)) {
        switch (e) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Pu(n)))
              return;
        }
        e = a.createElement("link"), Wl(e, "link", l), Bl(e), a.head.appendChild(e);
      }
    }
  }
  function ah(l, t, a) {
    ba.S(l, t, a);
    var e = uu;
    if (e && l) {
      var u = Oe(e).hoistableStyles, n = nu(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = e.querySelector(
          Iu(n)
        ))
          c.loading = 5;
        else {
          l = $(
            { rel: "stylesheet", href: l, "data-precedence": t },
            a
          ), (a = xt.get(n)) && mo(l, a);
          var f = i = e.createElement("link");
          Bl(f), Wl(f, "link", l), f._p = new Promise(function(m, g) {
            f.onload = m, f.onerror = g;
          }), f.addEventListener("load", function() {
            c.loading |= 1;
          }), f.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Ci(i, t, e);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, u.set(n, i);
      }
    }
  }
  function eh(l, t) {
    ba.X(l, t);
    var a = uu;
    if (a && l) {
      var e = Oe(a).hoistableScripts, u = iu(l), n = e.get(u);
      n || (n = a.querySelector(Pu(u)), n || (l = $({ src: l, async: !0 }, t), (t = xt.get(u)) && yo(l, t), n = a.createElement("script"), Bl(n), Wl(n, "link", l), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(u, n));
    }
  }
  function uh(l, t) {
    ba.M(l, t);
    var a = uu;
    if (a && l) {
      var e = Oe(a).hoistableScripts, u = iu(l), n = e.get(u);
      n || (n = a.querySelector(Pu(u)), n || (l = $({ src: l, async: !0, type: "module" }, t), (t = xt.get(u)) && yo(l, t), n = a.createElement("script"), Bl(n), Wl(n, "link", l), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(u, n));
    }
  }
  function jd(l, t, a, e) {
    var u = (u = Ta.current) ? ku(u) : null;
    if (!u) throw Error(r(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = nu(a.href), t = Oe(
          u
        ).hoistableStyles, e = t.get(a), e || (e = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, e)), e) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          l = nu(a.href);
          var n = Oe(
            u
          ).hoistableStyles, i = n.get(l);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = u.querySelector(
            Iu(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = xt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, xt.set(l, n)), nh(
            u,
            l,
            n,
            i.state
          ))), t && e === null)
            throw Error(r(528, ""));
          return i;
        }
        if (t && e !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (a = iu(a), t = Oe(
          u
        ).hoistableScripts, e = t.get(a), e || (e = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, e)), e) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, l));
    }
  }
  function nu(l) {
    return 'href="' + Dt(l) + '"';
  }
  function Iu(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function xd(l) {
    return $({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function nh(l, t, a, e) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Sn] !== !0) {
        e.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[Sn] = !0, t.onload = t.onerror = wo.bind(null, t), Wl(t, "link", a), Bl(t), l.head.appendChild(t);
    e.preload = t, t.addEventListener("load", function() {
      return e.loading |= 1;
    }), t.addEventListener("error", function() {
      return e.loading |= 2;
    });
  }
  function iu(l) {
    return '[src="' + Dt(l) + '"]';
  }
  function Pu(l) {
    return "script[async]" + l;
  }
  function qd(l, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var e = l.querySelector(
            'style[data-href~="' + Dt(a.href) + '"]'
          );
          if (e)
            return t.instance = e, Bl(e), e;
          var u = $({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return e = (l.ownerDocument || l).createElement(
            "style"
          ), Bl(e), Wl(e, "style", u), Ci(e, a.precedence, l), t.instance = e;
        case "stylesheet":
          u = nu(a.href);
          var n = l.querySelector(
            Iu(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Bl(n), n;
          e = xd(a), (u = xt.get(u)) && mo(e, u), n = (l.ownerDocument || l).createElement("link"), Bl(n);
          var i = n;
          return i._p = new Promise(function(c, f) {
            i.onload = c, i.onerror = f;
          }), Wl(n, "link", e), t.state.loading |= 4, Ci(n, a.precedence, l), t.instance = n;
        case "script":
          return n = iu(a.src), (u = l.querySelector(
            Pu(n)
          )) ? (t.instance = u, Bl(u), u) : (e = a, (u = xt.get(n)) && (e = $({}, a), yo(e, u)), l = l.ownerDocument || l, u = l.createElement("script"), Bl(u), Wl(u, "link", e), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (e = t.instance, t.state.loading |= 4, Ci(e, a.precedence, l));
    return t.instance;
  }
  function Ci(l, t, a) {
    for (var e = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = e.length ? e[e.length - 1] : null, n = u, i = 0; i < e.length; i++) {
      var c = e[i];
      if (c.dataset.precedence === t) n = c;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(l, t.firstChild));
  }
  function mo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function yo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Ui = null;
  function Yd(l, t, a) {
    if (Ui === null) {
      var e = /* @__PURE__ */ new Map(), u = Ui = /* @__PURE__ */ new Map();
      u.set(a, e);
    } else
      u = Ui, e = u.get(a), e || (e = /* @__PURE__ */ new Map(), u.set(a, e));
    if (e.has(l)) return e;
    for (e.set(l, null), a = a.getElementsByTagName(l), u = 0; u < a.length; u++) {
      var n = a[u];
      if (!(n[mu] || n[Vl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var c = e.get(i);
        c ? c.push(n) : e.set(i, [n]);
      }
    }
    return e;
  }
  function ho(l, t, a) {
    l = l.ownerDocument || l, l.head.insertBefore(
      a,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function ih(l, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Bd(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Gd(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Xd(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Qd(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Xd(t), l.suspenseyImages.push(t)), l = oh.bind(l), t.decode().then(l, l));
  }
  function ch(l, t, a, e) {
    if (a.type === "stylesheet" && (typeof e.media != "string" || matchMedia(e.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var u = nu(e.href), n = t.querySelector(
          Iu(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), a.state.loading |= 4, a.instance = n, Bl(n);
          return;
        }
        n = t.ownerDocument || t, e = xd(e), (u = xt.get(u)) && mo(e, u), n = n.createElement("link"), Bl(n);
        var i = n;
        i._p = new Promise(function(c, f) {
          i.onload = c, i.onerror = f;
        }), Wl(n, "link", e), a.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (l.count++, a = ln.bind(l), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var pi = 0;
  function fh(l, t) {
    return l.stylesheets && l.count === 0 && Hi(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(a) {
      var e = setTimeout(function() {
        if (l.stylesheets && Hi(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && pi === 0 && (pi = 62500 * Ay());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Hi(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > pi ? 50 : 800) + t
      );
      return l.unsuspend = a, function() {
        l.unsuspend = null, clearTimeout(e), clearTimeout(u);
      };
    } : null;
  }
  function Zd(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Hi(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ln() {
    this.count--, Zd(this);
  }
  function oh() {
    this.imgCount--, Zd(this);
  }
  var Ri = null;
  function Hi(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Ri = /* @__PURE__ */ new Map(), t.forEach(sh, l), Ri = null, ln.call(l));
  }
  function sh(l, t) {
    if (!(t.state.loading & 4)) {
      var a = Ri.get(l);
      if (a) var e = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Ri.set(l, a);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (a.set(i.dataset.precedence, i), e = i);
        }
        e && a.set(null, e);
      }
      u = t.instance, i = u.getAttribute("data-precedence"), n = a.get(i) || e, n === e && a.set(null, u), a.set(i, u), this.count++, e = ln.bind(this), u.addEventListener("load", e), u.addEventListener("error", e), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var cu = {
    $$typeof: gl,
    Provider: null,
    Consumer: null,
    _currentValue: ua,
    _currentValue2: ua,
    _threadCount: 0
  };
  function rh(l, t, a, e, u, n, i, c, f) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Wi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Wi(0), this.hiddenUpdates = Wi(null), this.identifierPrefix = e, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Vd(l, t, a, e, u, n, i, c, f, m, g, E) {
    return l = new rh(
      l,
      t,
      a,
      i,
      f,
      m,
      g,
      E,
      c
    ), t = 1, n === !0 && (t |= 24), n = st(3, null, null, t), l.current = n, n.stateNode = l, t = Cc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: e,
      isDehydrated: a,
      cache: t
    }, Hc(n), l;
  }
  function Ld(l) {
    return l ? (l = He, l) : He;
  }
  function Kd(l, t, a, e, u, n) {
    u = Ld(u), e.context === null ? e.context = u : e.pendingContext = u, e = pa(t), e.payload = { element: a }, n = n === void 0 ? null : n, n !== null && (e.callback = n), a = Ra(l, e, t), a !== null && (mt(a, l, t), pu(a, l, t));
  }
  function wd(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var a = l.retryLane;
      l.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function go(l, t) {
    wd(l, t), (l = l.alternate) && wd(l, t);
  }
  function Jd(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = te(l, 67108864);
      t !== null && mt(t, l, 67108864), go(l, 67108864);
    }
  }
  function Wd(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = _t();
      t = $i(t);
      var a = te(l, t);
      a !== null && mt(a, l, t), go(l, t);
    }
  }
  var fu = !0;
  function dh(l, t, a, e) {
    var u = H.T;
    H.T = null;
    var n = Z.p;
    try {
      Z.p = 2, So(l, t, a, e);
    } finally {
      Z.p = n, H.T = u;
    }
  }
  function vh(l, t, a, e) {
    var u = H.T;
    H.T = null;
    var n = Z.p;
    try {
      Z.p = 8, So(l, t, a, e);
    } finally {
      Z.p = n, H.T = u;
    }
  }
  function So(l, t, a, e) {
    if (fu) {
      var u = bo(e);
      if (u === null)
        If(
          l,
          t,
          e,
          ji,
          a
        ), Fd(l, e);
      else if (yh(
        u,
        l,
        t,
        a,
        e
      ))
        e.stopPropagation();
      else if (Fd(l, e), t & 4 && -1 < mh.indexOf(l)) {
        for (; u !== null; ) {
          var n = ze(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = Fa(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var f = 1 << 31 - gt(i);
                      c.entanglements[1] |= f, i &= ~f;
                    }
                    aa(n), (fl & 6) === 0 && (bi = yt() + 500, Ju(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = te(n, 2), c !== null && mt(c, n, 2), zi(), go(n, 2);
            }
          if (n = bo(e), n === null && If(
            l,
            t,
            e,
            ji,
            a
          ), n === u) break;
          u = n;
        }
        u !== null && e.stopPropagation();
      } else
        If(
          l,
          t,
          e,
          null,
          a
        );
    }
  }
  function bo(l) {
    return l = ac(l), To(l);
  }
  var ji = null;
  function To(l) {
    if (ji = null, l = ka(l), l !== null) {
      var t = K(l);
      if (t === null) l = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (l = w(t), l !== null) return l;
          l = null;
        } else if (a === 31) {
          if (l = Q(t), l !== null) return l;
          l = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return ji = l, null;
  }
  function $d(l) {
    switch (l) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Av()) {
          case jo:
            return 2;
          case xo:
            return 8;
          case vn:
          case Dv:
            return 32;
          case qo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Eo = !1, La = null, Ka = null, wa = null, tn = /* @__PURE__ */ new Map(), an = /* @__PURE__ */ new Map(), Ja = [], mh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Fd(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        La = null;
        break;
      case "dragenter":
      case "dragleave":
        Ka = null;
        break;
      case "mouseover":
      case "mouseout":
        wa = null;
        break;
      case "pointerover":
      case "pointerout":
        tn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        an.delete(t.pointerId);
    }
  }
  function en(l, t, a, e, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: e,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = ze(t), t !== null && Jd(t)), l) : (l.eventSystemFlags |= e, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function yh(l, t, a, e, u) {
    switch (t) {
      case "focusin":
        return La = en(
          La,
          l,
          t,
          a,
          e,
          u
        ), !0;
      case "dragenter":
        return Ka = en(
          Ka,
          l,
          t,
          a,
          e,
          u
        ), !0;
      case "mouseover":
        return wa = en(
          wa,
          l,
          t,
          a,
          e,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return tn.set(
          n,
          en(
            tn.get(n) || null,
            l,
            t,
            a,
            e,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, an.set(
          n,
          en(
            an.get(n) || null,
            l,
            t,
            a,
            e,
            u
          )
        ), !0;
    }
    return !1;
  }
  function kd(l) {
    var t = ka(l.target);
    if (t !== null) {
      var a = K(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = w(a), t !== null) {
            l.blockedOn = t, Vo(l.priority, function() {
              Wd(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Q(a), t !== null) {
            l.blockedOn = t, Vo(l.priority, function() {
              Wd(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function xi(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var a = bo(l.nativeEvent);
      if (a === null) {
        a = l.nativeEvent;
        var e = new a.constructor(
          a.type,
          a
        );
        tc = e, a.target.dispatchEvent(e), tc = null;
      } else
        return t = ze(a), t !== null && Jd(t), l.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Id(l, t, a) {
    xi(l) && a.delete(t);
  }
  function hh() {
    Eo = !1, La !== null && xi(La) && (La = null), Ka !== null && xi(Ka) && (Ka = null), wa !== null && xi(wa) && (wa = null), tn.forEach(Id), an.forEach(Id);
  }
  function qi(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Eo || (Eo = !0, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      hh
    )));
  }
  var Yi = null;
  function Pd(l) {
    Yi !== l && (Yi = l, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      function() {
        Yi === l && (Yi = null);
        for (var t = 0; t < l.length; t += 3) {
          var a = l[t], e = l[t + 1], u = l[t + 2];
          if (typeof e != "function") {
            if (To(e || a) === null)
              continue;
            break;
          }
          var n = ze(a);
          n !== null && (l.splice(t, 3), t -= 3, lf(
            n,
            {
              pending: !0,
              data: u,
              method: a.method,
              action: e
            },
            e,
            u
          ));
        }
      }
    ));
  }
  function ou(l) {
    function t(f) {
      return qi(f, l);
    }
    La !== null && qi(La, l), Ka !== null && qi(Ka, l), wa !== null && qi(wa, l), tn.forEach(t), an.forEach(t);
    for (var a = 0; a < Ja.length; a++) {
      var e = Ja[a];
      e.blockedOn === l && (e.blockedOn = null);
    }
    for (; 0 < Ja.length && (a = Ja[0], a.blockedOn === null); )
      kd(a), a.blockedOn === null && Ja.shift();
    if (a = (l.ownerDocument || l).$$reactFormReplay, a != null)
      for (e = 0; e < a.length; e += 3) {
        var u = a[e], n = a[e + 1], i = u[ot] || null;
        if (typeof n == "function")
          i || Pd(a);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[ot] || null)
              c = i.formAction;
            else if (To(u) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? a[e + 1] = c : (a.splice(e, 3), e -= 3), Pd(a);
        }
      }
  }
  function lv() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return u = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), e || setTimeout(a, 20);
    }
    function a() {
      if (!e && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var e = !1, u = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        e = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function zo(l) {
    this._internalRoot = l;
  }
  Bi.prototype.render = zo.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var a = t.current, e = _t();
    Kd(a, e, l, t, null, null);
  }, Bi.prototype.unmount = zo.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Kd(l.current, 2, null, l, null, null), zi(), t[Ee] = null;
    }
  };
  function Bi(l) {
    this._internalRoot = l;
  }
  Bi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Zo();
      l = { blockedOn: null, target: l, priority: t };
      for (var a = 0; a < Ja.length && t !== 0 && t < Ja[a].priority; a++) ;
      Ja.splice(a, 0, l), a === 0 && kd(l);
    }
  };
  var tv = D.version;
  if (tv !== "19.3.1")
    throw Error(
      r(
        527,
        tv,
        "19.3.1"
      )
    );
  Z.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(r(188)) : (l = Object.keys(l).join(","), Error(r(268, l)));
    return l = El(t), l = l !== null ? M(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var gh = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: H,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gi.isDisabled && Gi.supportsFiber)
      try {
        ru = Gi.inject(
          gh
        ), ht = Gi;
      } catch {
      }
  }
  return nn.createRoot = function(l, t) {
    if (!p(l)) throw Error(r(299));
    var a = !1, e = "", u = Lr, n = Kr, i = wr;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (e = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Vd(
      l,
      1,
      !1,
      null,
      null,
      a,
      e,
      null,
      u,
      n,
      i,
      lv
    ), l[Ee] = t.current, kf(l), new zo(t);
  }, nn.hydrateRoot = function(l, t, a) {
    if (!p(l)) throw Error(r(299));
    var e = !1, u = "", n = Lr, i = Kr, c = wr, f = null;
    return a != null && (a.unstable_strictMode === !0 && (e = !0), a.identifierPrefix !== void 0 && (u = a.identifierPrefix), a.onUncaughtError !== void 0 && (n = a.onUncaughtError), a.onCaughtError !== void 0 && (i = a.onCaughtError), a.onRecoverableError !== void 0 && (c = a.onRecoverableError), a.formState !== void 0 && (f = a.formState)), t = Vd(
      l,
      1,
      !0,
      t,
      a ?? null,
      e,
      u,
      f,
      n,
      i,
      c,
      lv
    ), t.context = Ld(null), a = t.current, e = _t(), e = $i(e), u = pa(e), u.callback = null, Ra(a, u, e), a = e, t.current.lanes = a, vu(t, a), aa(t), l[Ee] = t.current, kf(l), new Bi(t);
  }, nn.version = "19.3.1", nn;
}
var rv;
function Dh() {
  if (rv) return No.exports;
  rv = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (D) {
        console.error(D);
      }
  }
  return b(), No.exports = Ah(), No.exports;
}
var Mh = Dh();
const Ch = (b) => b.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), gv = (...b) => b.filter((D, _, r) => !!D && D.trim() !== "" && r.indexOf(D) === _).join(" ").trim();
var Uh = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const ph = ol.forwardRef(
  ({
    color: b = "currentColor",
    size: D = 24,
    strokeWidth: _ = 2,
    absoluteStrokeWidth: r,
    className: p = "",
    children: K,
    iconNode: w,
    ...Q
  }, L) => ol.createElement(
    "svg",
    {
      ref: L,
      ...Uh,
      width: D,
      height: D,
      stroke: b,
      strokeWidth: r ? Number(_) * 24 / Number(D) : _,
      className: gv("lucide", p),
      ...Q
    },
    [
      ...w.map(([El, M]) => ol.createElement(El, M)),
      ...Array.isArray(K) ? K : [K]
    ]
  )
);
const on = (b, D) => {
  const _ = ol.forwardRef(
    ({ className: r, ...p }, K) => ol.createElement(ph, {
      ref: K,
      iconNode: D,
      className: gv(`lucide-${Ch(b)}`, r),
      ...p
    })
  );
  return _.displayName = `${b}`, _;
};
const Rh = on("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const Hh = on("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const jh = on("CircleX", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
]);
const xh = on("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
const qh = on("Wallet", [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
]), Fl = {
  university: {
    name: "Westbridge University",
    lettermark: "./assets/block-i.svg"
  },
  student: {
    name: "MULLARKEY, MAXWELL",
    givenName: "Maxwell",
    academicStatus: "Undergraduate",
    portrait: "./assets/alex-morgan.jpg",
    portraitAlt: "Sample student portrait",
    cards: [
      { label: "Illini ID", reference: "670010477", expires: "2028-08-31" },
      { label: "University Library Card", reference: "DEMO-L00124", expires: "2028-08-31" }
    ]
  },
  copy: {
    walletTitle: "Wallet",
    closeWallet: "Close wallet",
    openWallet: "Open wallet",
    cardSelector: "Select a wallet card",
    cardUnavailable: "No card details available.",
    expires: "Expires",
    disclaimer: "This ID must be presented to university officials upon request.",
    contact: "Lost or stolen card?",
    contactUrl: "?view=student-services",
    servicesTitle: "Student services",
    servicesCode: "./assets/student-services-qr.svg",
    servicesCodeAlt: "QR code for the Westbridge Student Services page",
    servicesDescription: "This is a sample Student Services page. For a lost or stolen card, contact your university’s card office.",
    dashboardGreeting: "Welcome,"
  }
}, Co = [
  {
    label: "Default sample card",
    name: Fl.student.name,
    reference: Fl.student.cards[0].reference
  },
  { label: "Alex Morgan", name: "MORGAN, ALEX", reference: "SAMPLE-001" },
  { label: "Jordan Chen", name: "CHEN, JORDAN", reference: "SAMPLE-002" }
], Sv = "https://westbridge-wallet-presets.genuineflamingo3.chatgpt.site/presets", dv = "westbridge-shared-presets:v1";
class fn extends Error {
  constructor(D, _) {
    super(D), this.retryable = _;
  }
  retryable;
}
async function vv(b, D) {
  const _ = new AbortController(), r = D.signal, p = () => _.abort();
  r?.aborted ? p() : r?.addEventListener("abort", p, { once: !0 });
  const K = window.setTimeout(p, 7e3);
  try {
    const w = await fetch(b, { ...D, cache: "no-store", signal: _.signal }), Q = await w.clone().json().catch(() => null);
    if (!w.ok || Q === null) {
      const L = w.status === 408 || w.status === 429 || w.status >= 500 || w.ok;
      throw new fn(Q?.error ?? "The shared preset library is unavailable.", L);
    }
    return { response: w, value: Q };
  } catch (w) {
    throw w instanceof fn ? w : new fn("The shared preset library is unavailable. Try again when online.", !0);
  } finally {
    window.clearTimeout(K), r?.removeEventListener("abort", p);
  }
}
async function bv(b, D) {
  try {
    return await vv(b, D);
  } catch (_) {
    if (!(_ instanceof fn) || !_.retryable || D.signal?.aborted || !navigator.onLine) throw _;
    return await new Promise((r) => window.setTimeout(r, 250)), vv(b, D);
  }
}
async function mv(b = "", D) {
  const _ = Sv + b;
  try {
    const { response: r, value: p } = await bv(_, { signal: D });
    try {
      await (await caches.open(dv)).put(_, r);
    } catch {
    }
    return { value: p, cached: !1 };
  } catch (r) {
    if (!(r instanceof fn) || !r.retryable || D?.aborted) throw r;
    try {
      const p = await caches.match(_, { cacheName: dv });
      if (p) return { value: await p.json(), cached: !0 };
    } catch {
    }
    throw r;
  }
}
async function Yh(b) {
  const { value: D } = await bv(Sv, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(b)
  });
  return D;
}
const Tv = "westbridge-wallet:profile:v1", Ev = 36e4, Bh = {
  name: Fl.student.name,
  reference: Fl.student.cards[0].reference
};
function Gh() {
  try {
    const b = localStorage.getItem(Tv);
    if (b) {
      const D = JSON.parse(b);
      if (typeof D?.name == "string" && D.name.trim() && typeof D.reference == "string" && D.reference.trim()) {
        const _ = typeof D.portrait == "string" && (D.portrait.startsWith("data:image/jpeg;base64,") || Co.some((r) => r.portrait === D.portrait)) ? D.portrait : void 0;
        return { name: D.name, reference: D.reference, portrait: _ };
      }
    }
  } catch {
  }
  return Bh;
}
function Xh(b) {
  localStorage.setItem(Tv, JSON.stringify(b));
}
async function yv(b) {
  const D = URL.createObjectURL(b);
  try {
    const _ = new Image();
    _.src = D, await _.decode();
    const r = Math.min(1, 640 / Math.max(_.naturalWidth, _.naturalHeight)), p = document.createElement("canvas");
    p.width = Math.max(1, Math.round(_.naturalWidth * r)), p.height = Math.max(1, Math.round(_.naturalHeight * r));
    const K = p.getContext("2d");
    if (!K) throw new Error("Image processing unavailable");
    K.fillStyle = "#fff", K.fillRect(0, 0, p.width, p.height), K.drawImage(_, 0, 0, p.width, p.height);
    for (const w of [0.85, 0.72, 0.58, 0.44, 0.3]) {
      const Q = p.toDataURL("image/jpeg", w);
      if (Q.length <= Ev && Q.startsWith("data:image/jpeg;base64,")) return Q;
    }
    throw new Error("Could not resize the photo.");
  } finally {
    URL.revokeObjectURL(D);
  }
}
function Qh({ profile: b, onSave: D }) {
  const [_, r] = ol.useState(b), [p, K] = ol.useState(!1), [w, Q] = ol.useState(""), [L, El] = ol.useState([]), [M, S] = ol.useState(""), [R, Al] = ol.useState("loading"), [Pl, Yl] = ol.useState(0), [il, lt] = ol.useState(!1), [kl, Vt] = ol.useState(""), [tt, at] = ol.useState(!1), zl = p || tt;
  ol.useEffect(() => {
    const B = new AbortController(), dl = () => Yl((vl) => vl + 1);
    return window.addEventListener("online", dl), Al("loading"), mv("", B.signal).then(({ value: vl, cached: gl }) => {
      if (!B.signal.aborted) {
        if (!Array.isArray(vl)) throw new Error("Invalid preset list.");
        El(vl), Al(gl ? "cached" : "ready");
      }
    }).catch(() => {
      B.signal.aborted || Al("unavailable");
    }), () => {
      B.abort(), window.removeEventListener("online", dl);
    };
  }, [Pl]);
  async function $(B) {
    const dl = B.currentTarget.files?.[0];
    if (dl) {
      B.currentTarget.value = "", Q(""), K(!0);
      try {
        const vl = await yv(dl);
        r((gl) => ({ ...gl, portrait: vl }));
      } catch {
        Q("This photo could not be opened. Try a JPEG or PNG.");
      } finally {
        K(!1);
      }
    }
  }
  function tl() {
    const B = _.name.trim(), dl = _.reference.trim();
    if (!B || !dl) {
      Q("Enter a name and UIN.");
      return;
    }
    return { name: B, reference: dl, portrait: _.portrait };
  }
  function At(B) {
    B.preventDefault();
    const dl = tl();
    if (!(zl || !dl))
      try {
        D(dl), Q("Card saved on this device.");
      } catch {
        Q("This browser could not save the card. Check that site storage is available.");
      }
  }
  async function ct() {
    if (!(zl || !M)) {
      at(!0);
      try {
        const [B, dl] = M.split(":"), { value: vl, cached: gl } = B === "sample" ? { value: Co[Number(dl)], cached: !1 } : await mv("/" + encodeURIComponent(dl));
        if (!vl?.name || !vl.reference) throw new Error("Could not read the preset details.");
        r({ name: vl.name, reference: vl.reference, portrait: vl.portrait }), Q(gl ? "Saved copy loaded. Tap Save changes to use it in your wallet." : "Preset loaded. Tap Save changes to use it in your wallet.");
      } catch (B) {
        Q(B instanceof Error ? B.message : "Could not load the preset.");
      } finally {
        at(!1);
      }
    }
  }
  async function ft() {
    const B = tl();
    if (!B || zl) return;
    const dl = kl.trim();
    if (!dl) {
      Q("Enter a preset name.");
      return;
    }
    at(!0);
    try {
      let vl = B.portrait;
      if (!vl?.startsWith("data:image/jpeg;base64,") || vl.length > Ev) {
        const A = await fetch(vl ?? Fl.student.portrait);
        if (!A.ok) throw new Error("Could not read the card photo.");
        vl = await yv(await A.blob());
      }
      const gl = await Yh({ ...B, portrait: vl, label: dl });
      El((A) => [...A.filter((Y) => Y.id !== gl.id), gl].sort((Y, X) => Y.label.localeCompare(X.label))), S("shared:" + gl.id), Yl((A) => A + 1), lt(!1), Vt(""), Q("Preset published. Anyone who opens the wallet can load it.");
    } catch (vl) {
      Q(vl instanceof Error ? vl.message : "Could not publish the preset.");
    } finally {
      at(!1);
    }
  }
  return /* @__PURE__ */ z.jsxs("form", { className: "card-editor", "aria-labelledby": "edit-card-title", onSubmit: At, children: [
    /* @__PURE__ */ z.jsx("h2", { id: "edit-card-title", children: "Edit student card" }),
    /* @__PURE__ */ z.jsxs("div", { className: "preset-picker", children: [
      /* @__PURE__ */ z.jsxs("label", { children: [
        /* @__PURE__ */ z.jsx("span", { children: "Student preset" }),
        /* @__PURE__ */ z.jsxs("select", { value: M, disabled: zl, onChange: (B) => S(B.target.value), children: [
          /* @__PURE__ */ z.jsx("option", { value: "", children: "Choose a preset" }),
          /* @__PURE__ */ z.jsx("optgroup", { label: "Sample presets", children: Co.map((B, dl) => /* @__PURE__ */ z.jsx("option", { value: `sample:${dl}`, children: B.label }, dl)) }),
          L.length > 0 && /* @__PURE__ */ z.jsx("optgroup", { label: "Shared presets", children: L.map((B) => /* @__PURE__ */ z.jsx("option", { value: "shared:" + B.id, children: B.label }, B.id)) })
        ] })
      ] }),
      /* @__PURE__ */ z.jsx("button", { className: "preset-button", type: "button", disabled: !M || zl, onClick: ct, children: "Load preset" })
    ] }),
    /* @__PURE__ */ z.jsxs("div", { className: "preset-library-status", children: [
      /* @__PURE__ */ z.jsx(
        "button",
        {
          className: "card-photo-reset",
          type: "button",
          disabled: R === "loading" || zl,
          onClick: () => Yl((B) => B + 1),
          children: R === "loading" ? "Checking shared presets…" : "Refresh shared presets"
        }
      ),
      R === "cached" && /* @__PURE__ */ z.jsx("p", { className: "preset-note", children: "Showing the saved list. Previously loaded presets can open offline." }),
      R === "unavailable" && /* @__PURE__ */ z.jsx("p", { className: "preset-note", children: "Shared presets are unavailable right now. Try refreshing when online." })
    ] }),
    /* @__PURE__ */ z.jsxs("label", { children: [
      /* @__PURE__ */ z.jsx("span", { children: "Name on card" }),
      /* @__PURE__ */ z.jsx(
        "input",
        {
          required: !0,
          maxLength: 80,
          value: _.name,
          disabled: tt,
          onChange: (B) => r({ ..._, name: B.target.value })
        }
      )
    ] }),
    /* @__PURE__ */ z.jsxs("label", { children: [
      /* @__PURE__ */ z.jsx("span", { children: "UIN" }),
      /* @__PURE__ */ z.jsx(
        "input",
        {
          required: !0,
          inputMode: "numeric",
          maxLength: 32,
          value: _.reference,
          disabled: tt,
          onChange: (B) => r({ ..._, reference: B.target.value })
        }
      )
    ] }),
    /* @__PURE__ */ z.jsxs("div", { className: "card-editor-photo", children: [
      /* @__PURE__ */ z.jsx("img", { src: _.portrait ?? Fl.student.portrait, alt: "Card photo preview", width: 56, height: 56 }),
      /* @__PURE__ */ z.jsxs("label", { children: [
        /* @__PURE__ */ z.jsx("span", { children: "Card photo" }),
        /* @__PURE__ */ z.jsx("input", { type: "file", accept: "image/*", disabled: zl, onChange: $ })
      ] })
    ] }),
    _.portrait && /* @__PURE__ */ z.jsx(
      "button",
      {
        className: "card-photo-reset",
        type: "button",
        disabled: zl,
        onClick: () => r({ ..._, portrait: void 0 }),
        children: "Use sample photo"
      }
    ),
    /* @__PURE__ */ z.jsxs("div", { className: "preset-actions", children: [
      /* @__PURE__ */ z.jsx("button", { className: "open-button", type: "submit", disabled: zl, children: "Save changes" }),
      /* @__PURE__ */ z.jsx(
        "button",
        {
          className: "preset-button",
          type: "button",
          disabled: zl,
          "aria-expanded": il,
          onClick: () => {
            lt(!il), Q("");
          },
          children: il ? "Cancel publishing" : "Save as preset"
        }
      )
    ] }),
    il && /* @__PURE__ */ z.jsxs("div", { className: "preset-publisher", children: [
      /* @__PURE__ */ z.jsx("p", { className: "preset-note", children: "Anyone can see the name, UIN, and photo on a published preset. Use fictional sample data." }),
      /* @__PURE__ */ z.jsxs("label", { children: [
        /* @__PURE__ */ z.jsx("span", { children: "Preset name" }),
        /* @__PURE__ */ z.jsx("input", { maxLength: 60, value: kl, disabled: zl, onChange: (B) => Vt(B.target.value) })
      ] }),
      /* @__PURE__ */ z.jsx("button", { className: "open-button", type: "button", disabled: zl, onClick: ft, children: "Publish preset" })
    ] }),
    /* @__PURE__ */ z.jsx("span", { role: "status", children: p ? "Preparing photo…" : tt ? "Working…" : w })
  ] });
}
const [Uo, hv] = Fl.student.cards, cn = [
  { label: "Bus Pass" },
  { label: Uo.label, card: Uo },
  { label: "Meal Plan" },
  { label: "My Digital Business Card" },
  { label: hv.label, card: hv }
];
function zv() {
  return /* @__PURE__ */ z.jsx("span", { className: "university-emblem", "aria-hidden": "true", children: /* @__PURE__ */ z.jsx("img", { src: Fl.university.lettermark, alt: "" }) });
}
function Zh({ onClose: b }) {
  const { copy: D } = Fl;
  return /* @__PURE__ */ z.jsxs("header", { className: "wallet-header", children: [
    /* @__PURE__ */ z.jsx("h1", { id: "wallet-title", tabIndex: -1, children: D.walletTitle }),
    /* @__PURE__ */ z.jsx("button", { className: "close-button", type: "button", "aria-label": D.closeWallet, onClick: b, children: /* @__PURE__ */ z.jsx(jh, { size: 26, strokeWidth: 2.1, "aria-hidden": "true" }) })
  ] });
}
function Vh({ cardIndex: b, onChange: D }) {
  const { copy: _ } = Fl, [r, p] = ol.useState(!1), K = ol.useRef(null), w = ol.useRef([]), Q = ol.useId();
  ol.useLayoutEffect(() => {
    r && w.current[b]?.focus();
  }, [r, b]);
  function L() {
    p(!1), K.current?.focus({ preventScroll: !0 });
  }
  function El(M) {
    if (M.key === "Escape" || M.key === "Tab") {
      M.key === "Escape" && M.preventDefault(), L();
      return;
    }
    const S = w.current.indexOf(document.activeElement), R = cn.length - 1, Al = {
      ArrowDown: Math.min(S + 1, R),
      ArrowUp: Math.max(S - 1, 0),
      Home: 0,
      End: R
    }[M.key];
    Al !== void 0 && (M.preventDefault(), w.current[Al]?.focus());
  }
  return /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
    r && /* @__PURE__ */ z.jsx("div", { className: "card-selector-scrim", onClick: L, "aria-hidden": "true" }),
    /* @__PURE__ */ z.jsxs("div", { className: "card-selector", children: [
      /* @__PURE__ */ z.jsxs(
        "button",
        {
          className: "card-trigger",
          type: "button",
          ref: K,
          "aria-label": `${_.cardSelector}: ${cn[b].label}`,
          "aria-haspopup": "listbox",
          "aria-expanded": r,
          "aria-controls": r ? Q : void 0,
          onClick: () => p(!r),
          onKeyDown: (M) => {
            M.key === "ArrowDown" || M.key === "ArrowUp" ? (M.preventDefault(), p(!0), w.current[b]?.focus()) : r && M.key === "Escape" && (M.preventDefault(), L());
          },
          children: [
            /* @__PURE__ */ z.jsx("span", { children: cn[b].label }),
            /* @__PURE__ */ z.jsx(Hh, { size: 19, strokeWidth: 2, "aria-hidden": "true" })
          ]
        }
      ),
      r && /* @__PURE__ */ z.jsx("ul", { className: "card-options", id: Q, role: "listbox", "aria-label": _.cardSelector, onKeyDown: El, children: cn.map(({ label: M }, S) => /* @__PURE__ */ z.jsx("li", { role: "presentation", children: /* @__PURE__ */ z.jsxs(
        "button",
        {
          type: "button",
          role: "option",
          "aria-selected": S === b,
          tabIndex: -1,
          ref: (R) => {
            w.current[S] = R;
          },
          onClick: () => {
            D(S), L();
          },
          children: [
            /* @__PURE__ */ z.jsx("span", { children: M }),
            S === b && /* @__PURE__ */ z.jsx(Rh, { size: 20, strokeWidth: 2, "aria-hidden": "true" })
          ]
        }
      ) }, M)) })
    ] })
  ] });
}
function Lh() {
  return /* @__PURE__ */ z.jsx("div", { className: "diagonal-background", "aria-hidden": "true" });
}
function Kh({ customPortrait: b }) {
  const { portrait: D, portraitAlt: _ } = Fl.student;
  return /* @__PURE__ */ z.jsxs("div", { className: "portrait", children: [
    /* @__PURE__ */ z.jsx("div", { className: "portrait-ring", children: /* @__PURE__ */ z.jsx("img", { src: b ?? D, alt: b ? "Custom student portrait" : _, width: "640", height: "640" }) }),
    /* @__PURE__ */ z.jsx(zv, {})
  ] });
}
function wh({ name: b }) {
  const { academicStatus: D } = Fl.student;
  return /* @__PURE__ */ z.jsxs("div", { className: "student-information", children: [
    /* @__PURE__ */ z.jsx("h2", { children: b }),
    /* @__PURE__ */ z.jsx("p", { children: D })
  ] });
}
function Jh() {
  const { copy: b } = Fl;
  return /* @__PURE__ */ z.jsx("img", { className: "services-code", src: b.servicesCode, alt: b.servicesCodeAlt, width: "136", height: "136" });
}
const Wh = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }), $h = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });
function Fh() {
  const [b, D] = ol.useState(() => /* @__PURE__ */ new Date());
  return ol.useEffect(() => {
    let _;
    function r() {
      const p = /* @__PURE__ */ new Date();
      D(p), _ = window.setTimeout(r, 6e4 - p.getTime() % 6e4);
    }
    return r(), () => window.clearTimeout(_);
  }, []), /* @__PURE__ */ z.jsxs("time", { className: "display-timestamp", dateTime: b.toISOString(), children: [
    Wh.format(b),
    " ",
    $h.format(b)
  ] });
}
function kh({ reference: b, expires: D }) {
  const { copy: _ } = Fl;
  return /* @__PURE__ */ z.jsxs("div", { className: "reference-details", children: [
    /* @__PURE__ */ z.jsx(Fh, {}),
    /* @__PURE__ */ z.jsxs("div", { "aria-live": "polite", children: [
      /* @__PURE__ */ z.jsx("p", { className: "reference-number", children: b }),
      /* @__PURE__ */ z.jsxs("p", { className: "expiration", children: [
        _.expires,
        " ",
        /* @__PURE__ */ z.jsx("time", { dateTime: D, children: D })
      ] })
    ] })
  ] });
}
function Ih() {
  const { copy: b } = Fl;
  return /* @__PURE__ */ z.jsxs("footer", { className: "wallet-footer", children: [
    /* @__PURE__ */ z.jsx("p", { children: b.disclaimer }),
    /* @__PURE__ */ z.jsxs("a", { href: b.contactUrl, target: "_blank", rel: "noopener noreferrer", children: [
      /* @__PURE__ */ z.jsx(xh, { size: 15, strokeWidth: 1.8, "aria-hidden": "true" }),
      /* @__PURE__ */ z.jsx("span", { children: b.contact })
    ] })
  ] });
}
function Ph({ open: b, onClose: D, profile: _ }) {
  const r = ol.useRef(null), p = ol.useRef(null), [K, w] = ol.useState(1), Q = cn[K].card;
  return ol.useLayoutEffect(() => {
    const L = r.current;
    L && (b && !L.open ? (L.showModal(), p.current && (p.current.scrollTop = 0), L.querySelector("#wallet-title")?.focus({ preventScroll: !0 })) : !b && L.open && L.close());
  }, [b]), /* @__PURE__ */ z.jsxs(
    "dialog",
    {
      className: "wallet-modal",
      "aria-labelledby": "wallet-title",
      ref: r,
      onCancel: (L) => {
        L.preventDefault(), D();
      },
      children: [
        /* @__PURE__ */ z.jsx(Zh, { onClose: D }),
        /* @__PURE__ */ z.jsxs("div", { className: "wallet-content", ref: p, tabIndex: 0, role: "region", "aria-labelledby": "wallet-title", children: [
          Q && /* @__PURE__ */ z.jsx(Lh, {}),
          b && /* @__PURE__ */ z.jsx(Vh, { cardIndex: K, onChange: w }),
          Q ? /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
            /* @__PURE__ */ z.jsx(Kh, { customPortrait: _.portrait }),
            /* @__PURE__ */ z.jsx(wh, { name: _.name }),
            /* @__PURE__ */ z.jsx(Jh, {}),
            /* @__PURE__ */ z.jsx(kh, { reference: Q === Uo ? _.reference : Q.reference, expires: Q.expires }),
            /* @__PURE__ */ z.jsx(Ih, {})
          ] }) : /* @__PURE__ */ z.jsx("p", { className: "card-placeholder", children: Fl.copy.cardUnavailable })
        ] })
      ]
    }
  );
}
function l1() {
  const [b, D] = ol.useState(!0), [_, r] = ol.useState(Gh), p = ol.useRef(null), { university: K, student: w, copy: Q } = Fl, L = new URLSearchParams(window.location.search).get("view") === "student-services", El = _.name === w.name ? w.givenName : _.name;
  return ol.useLayoutEffect(() => {
    b || p.current?.focus({ preventScroll: !0 });
  }, [b]), /* @__PURE__ */ z.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ z.jsxs("main", { className: "dashboard", children: [
      /* @__PURE__ */ z.jsxs("div", { className: "dashboard-brand", children: [
        /* @__PURE__ */ z.jsx(zv, {}),
        /* @__PURE__ */ z.jsx("span", { children: K.name })
      ] }),
      L ? /* @__PURE__ */ z.jsxs("div", { className: "dashboard-content", children: [
        /* @__PURE__ */ z.jsx("h1", { children: Q.servicesTitle }),
        /* @__PURE__ */ z.jsx("p", { children: Q.servicesDescription })
      ] }) : /* @__PURE__ */ z.jsxs("div", { className: "dashboard-content", children: [
        /* @__PURE__ */ z.jsxs("h1", { children: [
          Q.dashboardGreeting,
          " ",
          El
        ] }),
        /* @__PURE__ */ z.jsxs("button", { ref: p, className: "open-button", type: "button", onClick: () => D(!0), children: [
          /* @__PURE__ */ z.jsx(qh, { size: 20, "aria-hidden": "true" }),
          Q.openWallet
        ] }),
        !b && /* @__PURE__ */ z.jsx(Qh, { profile: _, onSave: (M) => {
          Xh(M), r(M);
        } })
      ] })
    ] }),
    !L && /* @__PURE__ */ z.jsx(Ph, { open: b, onClose: () => D(!1), profile: _ })
  ] });
}
Mh.createRoot(document.getElementById("root")).render(/* @__PURE__ */ z.jsx(l1, {}));
"serviceWorker" in navigator && window.addEventListener("load", async () => {
  try {
    await navigator.serviceWorker.register("./sw.js");
  } catch (b) {
    console.warn("Service worker registration failed:", b);
  }
});
