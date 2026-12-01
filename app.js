var b0 = { exports: {} }, en = {};
var Pd;
function o1() {
  if (Pd) return en;
  Pd = 1;
  var b = /* @__PURE__ */ Symbol.for("react.transitional.element"), p = /* @__PURE__ */ Symbol.for("react.fragment");
  function x(y, L, F) {
    var fl = null;
    if (F !== void 0 && (fl = "" + F), L.key !== void 0 && (fl = "" + L.key), "key" in L) {
      F = {};
      for (var yl in L)
        yl !== "key" && (F[yl] = L[yl]);
    } else F = L;
    return L = F.ref, {
      $$typeof: b,
      type: y,
      key: fl,
      ref: L !== void 0 ? L : null,
      props: F
    };
  }
  return en.Fragment = p, en.jsx = x, en.jsxs = x, en;
}
var lm;
function v1() {
  return lm || (lm = 1, b0.exports = o1()), b0.exports;
}
var D = v1(), z0 = { exports: {} }, X = {};
var tm;
function s1() {
  if (tm) return X;
  tm = 1;
  var b = /* @__PURE__ */ Symbol.for("react.transitional.element"), p = /* @__PURE__ */ Symbol.for("react.portal"), x = /* @__PURE__ */ Symbol.for("react.fragment"), y = /* @__PURE__ */ Symbol.for("react.strict_mode"), L = /* @__PURE__ */ Symbol.for("react.profiler"), F = /* @__PURE__ */ Symbol.for("react.consumer"), fl = /* @__PURE__ */ Symbol.for("react.context"), yl = /* @__PURE__ */ Symbol.for("react.forward_ref"), sl = /* @__PURE__ */ Symbol.for("react.suspense"), _l = /* @__PURE__ */ Symbol.for("react.memo"), N = /* @__PURE__ */ Symbol.for("react.lazy"), S = /* @__PURE__ */ Symbol.for("react.activity"), q = /* @__PURE__ */ Symbol.for("react.view_transition"), Ol = Symbol.iterator;
  function at(v) {
    return v === null || typeof v != "object" ? null : (v = Ol && v[Ol] || v["@@iterator"], typeof v == "function" ? v : null);
  }
  var Fl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, rl = Object.assign, St = {};
  function et(v, z, R) {
    this.props = v, this.context = z, this.refs = St, this.updater = R || Fl;
  }
  et.prototype.isReactComponent = {}, et.prototype.setState = function(v, z) {
    if (typeof v != "object" && typeof v != "function" && v != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, v, z, "setState");
  }, et.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function wu() {
  }
  wu.prototype = et.prototype;
  function xt(v, z, R) {
    this.props = v, this.context = z, this.refs = St, this.updater = R || Fl;
  }
  var Gt = xt.prototype = new wu();
  Gt.constructor = xt, rl(Gt, et.prototype), Gt.isPureReactComponent = !0;
  var nt = Array.isArray;
  function K() {
  }
  var tl = { H: null, A: null, T: null, S: null }, Xt = Object.prototype.hasOwnProperty;
  function Tt(v, z, R) {
    var H = R.ref;
    return {
      $$typeof: b,
      type: v,
      key: z,
      ref: H !== void 0 ? H : null,
      props: R
    };
  }
  function Et(v, z) {
    return Tt(v.type, z, v.props);
  }
  function ft(v) {
    return typeof v == "object" && v !== null && v.$$typeof === b;
  }
  function gu(v) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(R) {
      return z[R];
    });
  }
  var Wu = /\/+/g;
  function Hl(v, z) {
    return typeof v == "object" && v !== null && v.key != null ? gu("" + v.key) : z.toString(36);
  }
  function O(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (typeof v.status == "string" ? v.then(K, K) : (v.status = "pending", v.then(
          function(z) {
            v.status === "pending" && (v.status = "fulfilled", v.value = z);
          },
          function(z) {
            v.status === "pending" && (v.status = "rejected", v.reason = z);
          }
        )), v.status) {
          case "fulfilled":
            return v.value;
          case "rejected":
            throw v.reason;
        }
    }
    throw v;
  }
  function Y(v, z, R, H, I) {
    var P = typeof v;
    (P === "undefined" || P === "boolean") && (v = null);
    var ul = !1;
    if (v === null) ul = !0;
    else
      switch (P) {
        case "bigint":
        case "string":
        case "number":
          ul = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case b:
            case p:
              ul = !0;
              break;
            case N:
              return ul = v._init, Y(
                ul(v._payload),
                z,
                R,
                H,
                I
              );
          }
      }
    if (ul)
      return I = I(v), ul = H === "" ? "." + Hl(v, 0) : H, nt(I) ? (R = "", ul != null && (R = ul.replace(Wu, "$&/") + "/"), Y(I, z, R, "", function(tu) {
        return tu;
      })) : I != null && (ft(I) && (I = Et(
        I,
        R + (I.key == null || v && v.key === I.key ? "" : ("" + I.key).replace(
          Wu,
          "$&/"
        ) + "/") + ul
      )), z.push(I)), 1;
    ul = 0;
    var U = H === "" ? "." : H + ":";
    if (nt(v))
      for (var G = 0; G < v.length; G++)
        H = v[G], P = U + Hl(H, G), ul += Y(
          H,
          z,
          R,
          P,
          I
        );
    else if (G = at(v), typeof G == "function")
      for (v = G.call(v), G = 0; !(H = v.next()).done; )
        H = H.value, P = U + Hl(H, G++), ul += Y(
          H,
          z,
          R,
          P,
          I
        );
    else if (P === "object") {
      if (typeof v.then == "function")
        return Y(
          O(v),
          z,
          R,
          H,
          I
        );
      throw z = String(v), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ul;
  }
  function B(v, z, R) {
    if (v == null) return v;
    var H = [], I = 0;
    return Y(v, H, "", "", function(P) {
      return z.call(R, P, I++);
    }), H;
  }
  function dl(v) {
    if (v._status === -1) {
      var z = v._result, R = z();
      R.then(
        function(H) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = H, R.status === void 0 && (R.status = "fulfilled", R.value = H));
        },
        function(H) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = H, R.status === void 0 && (R.status = "rejected", R.reason = H));
        }
      ), v._status === -1 && (v._status = 0, v._result = R);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var el = typeof reportError == "function" ? reportError : function(v) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof v == "object" && v !== null && typeof v.message == "string" ? String(v.message) : String(v),
        error: v
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", v);
      return;
    }
    console.error(v);
  };
  function Ct(v) {
    var z = tl.T, R = {};
    R.types = z !== null ? z.types : null, tl.T = R;
    try {
      var H = v(), I = tl.S;
      I !== null && I(R, H), typeof H == "object" && H !== null && typeof H.then == "function" && H.then(K, el);
    } catch (P) {
      el(P);
    } finally {
      z !== null && R.types !== null && (z.types = R.types), tl.T = z;
    }
  }
  function lu(v) {
    var z = tl.T;
    if (z !== null) {
      var R = z.types;
      R === null ? z.types = [v] : R.indexOf(v) === -1 && R.push(v);
    } else Ct(lu.bind(null, v));
  }
  var $u = {
    map: B,
    forEach: function(v, z, R) {
      B(
        v,
        function() {
          z.apply(this, arguments);
        },
        R
      );
    },
    count: function(v) {
      var z = 0;
      return B(v, function() {
        z++;
      }), z;
    },
    toArray: function(v) {
      return B(v, function(z) {
        return z;
      }) || [];
    },
    only: function(v) {
      if (!ft(v))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return v;
    }
  };
  return X.Activity = S, X.Children = $u, X.Component = et, X.Fragment = x, X.Profiler = L, X.PureComponent = xt, X.StrictMode = y, X.Suspense = sl, X.ViewTransition = q, X.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = tl, X.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return tl.H.useMemoCache(v);
    }
  }, X.addTransitionType = lu, X.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, X.cacheSignal = function() {
    return null;
  }, X.cloneElement = function(v, z, R) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var H = rl({}, v.props), I = v.key;
    if (z != null)
      for (P in z.key !== void 0 && (I = "" + z.key), z)
        !Xt.call(z, P) || P === "key" || P === "__self" || P === "__source" || P === "ref" && z.ref === void 0 || (H[P] = z[P]);
    var P = arguments.length - 2;
    if (P === 1) H.children = R;
    else if (1 < P) {
      for (var ul = Array(P), U = 0; U < P; U++)
        ul[U] = arguments[U + 2];
      H.children = ul;
    }
    return Tt(v.type, I, H);
  }, X.createContext = function(v) {
    return v = {
      $$typeof: fl,
      _currentValue: v,
      _currentValue2: v,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, v.Provider = v, v.Consumer = {
      $$typeof: F,
      _context: v
    }, v;
  }, X.createElement = function(v, z, R) {
    var H, I = {}, P = null;
    if (z != null)
      for (H in z.key !== void 0 && (P = "" + z.key), z)
        Xt.call(z, H) && H !== "key" && H !== "__self" && H !== "__source" && (I[H] = z[H]);
    var ul = arguments.length - 2;
    if (ul === 1) I.children = R;
    else if (1 < ul) {
      for (var U = Array(ul), G = 0; G < ul; G++)
        U[G] = arguments[G + 2];
      I.children = U;
    }
    if (v && v.defaultProps)
      for (H in ul = v.defaultProps, ul)
        I[H] === void 0 && (I[H] = ul[H]);
    return Tt(v, P, I);
  }, X.createRef = function() {
    return { current: null };
  }, X.forwardRef = function(v) {
    return { $$typeof: yl, render: v };
  }, X.isValidElement = ft, X.lazy = function(v) {
    return {
      $$typeof: N,
      _payload: { _status: -1, _result: v },
      _init: dl
    };
  }, X.memo = function(v, z) {
    return {
      $$typeof: _l,
      type: v,
      compare: z === void 0 ? null : z
    };
  }, X.startTransition = Ct, X.unstable_useCacheRefresh = function() {
    return tl.H.useCacheRefresh();
  }, X.use = function(v) {
    return tl.H.use(v);
  }, X.useActionState = function(v, z, R) {
    return tl.H.useActionState(v, z, R);
  }, X.useCallback = function(v, z) {
    return tl.H.useCallback(v, z);
  }, X.useContext = function(v) {
    return tl.H.useContext(v);
  }, X.useDebugValue = function() {
  }, X.useDeferredValue = function(v, z) {
    return tl.H.useDeferredValue(v, z);
  }, X.useEffect = function(v, z) {
    return tl.H.useEffect(v, z);
  }, X.useEffectEvent = function(v) {
    return tl.H.useEffectEvent(v);
  }, X.useId = function() {
    return tl.H.useId();
  }, X.useImperativeHandle = function(v, z, R) {
    return tl.H.useImperativeHandle(v, z, R);
  }, X.useInsertionEffect = function(v, z) {
    return tl.H.useInsertionEffect(v, z);
  }, X.useLayoutEffect = function(v, z) {
    return tl.H.useLayoutEffect(v, z);
  }, X.useMemo = function(v, z) {
    return tl.H.useMemo(v, z);
  }, X.useOptimistic = function(v, z) {
    return tl.H.useOptimistic(v, z);
  }, X.useReducer = function(v, z, R) {
    return tl.H.useReducer(v, z, R);
  }, X.useRef = function(v) {
    return tl.H.useRef(v);
  }, X.useState = function(v) {
    return tl.H.useState(v);
  }, X.useSyncExternalStore = function(v, z, R) {
    return tl.H.useSyncExternalStore(
      v,
      z,
      R
    );
  }, X.useTransition = function() {
    return tl.H.useTransition();
  }, X.version = "19.3.1", X;
}
var um;
function D0() {
  return um || (um = 1, z0.exports = s1()), z0.exports;
}
var Rl = D0(), _0 = { exports: {} }, nn = {}, O0 = { exports: {} }, A0 = {};
var am;
function d1() {
  return am || (am = 1, (function(b) {
    function p(O, Y) {
      var B = O.length;
      O.push(Y);
      l: for (; 0 < B; ) {
        var dl = B - 1 >>> 1, el = O[dl];
        if (0 < L(el, Y))
          O[dl] = Y, O[B] = el, B = dl;
        else break l;
      }
    }
    function x(O) {
      return O.length === 0 ? null : O[0];
    }
    function y(O) {
      if (O.length === 0) return null;
      var Y = O[0], B = O.pop();
      if (B !== Y) {
        O[0] = B;
        l: for (var dl = 0, el = O.length, Ct = el >>> 1; dl < Ct; ) {
          var lu = 2 * (dl + 1) - 1, $u = O[lu], v = lu + 1, z = O[v];
          if (0 > L($u, B))
            v < el && 0 > L(z, $u) ? (O[dl] = z, O[v] = B, dl = v) : (O[dl] = $u, O[lu] = B, dl = lu);
          else if (v < el && 0 > L(z, B))
            O[dl] = z, O[v] = B, dl = v;
          else break l;
        }
      }
      return Y;
    }
    function L(O, Y) {
      var B = O.sortIndex - Y.sortIndex;
      return B !== 0 ? B : O.id - Y.id;
    }
    if (b.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var F = performance;
      b.unstable_now = function() {
        return F.now();
      };
    } else {
      var fl = Date, yl = fl.now();
      b.unstable_now = function() {
        return fl.now() - yl;
      };
    }
    var sl = [], _l = [], N = 1, S = null, q = 3, Ol = !1, at = !1, Fl = !1, rl = !1, St = typeof setTimeout == "function" ? setTimeout : null, et = typeof clearTimeout == "function" ? clearTimeout : null, wu = typeof setImmediate < "u" ? setImmediate : null;
    function xt(O) {
      for (var Y = x(_l); Y !== null; ) {
        if (Y.callback === null) y(_l);
        else if (Y.startTime <= O)
          y(_l), Y.sortIndex = Y.expirationTime, p(sl, Y);
        else break;
        Y = x(_l);
      }
    }
    function Gt(O) {
      if (Fl = !1, xt(O), !at)
        if (x(sl) !== null)
          at = !0, nt || (nt = !0, ft());
        else {
          var Y = x(_l);
          Y !== null && Hl(Gt, Y.startTime - O);
        }
    }
    var nt = !1, K = -1, tl = 5, Xt = -1;
    function Tt() {
      return rl ? !0 : !(b.unstable_now() - Xt < tl);
    }
    function Et() {
      if (rl = !1, nt) {
        var O = b.unstable_now();
        Xt = O;
        var Y = !0;
        try {
          l: {
            at = !1, Fl && (Fl = !1, et(K), K = -1), Ol = !0;
            var B = q;
            try {
              t: {
                for (xt(O), S = x(sl); S !== null && !(S.expirationTime > O && Tt()); ) {
                  var dl = S.callback;
                  if (typeof dl == "function") {
                    S.callback = null, q = S.priorityLevel;
                    var el = dl(
                      S.expirationTime <= O
                    );
                    if (O = b.unstable_now(), typeof el == "function") {
                      S.callback = el, xt(O), Y = !0;
                      break t;
                    }
                    S === x(sl) && y(sl), xt(O);
                  } else y(sl);
                  S = x(sl);
                }
                if (S !== null) Y = !0;
                else {
                  var Ct = x(_l);
                  Ct !== null && Hl(
                    Gt,
                    Ct.startTime - O
                  ), Y = !1;
                }
              }
              break l;
            } finally {
              S = null, q = B, Ol = !1;
            }
            Y = void 0;
          }
        } finally {
          Y ? ft() : nt = !1;
        }
      }
    }
    var ft;
    if (typeof wu == "function")
      ft = function() {
        wu(Et);
      };
    else if (typeof MessageChannel < "u") {
      var gu = new MessageChannel(), Wu = gu.port2;
      gu.port1.onmessage = Et, ft = function() {
        Wu.postMessage(null);
      };
    } else
      ft = function() {
        St(Et, 0);
      };
    function Hl(O, Y) {
      K = St(function() {
        O(b.unstable_now());
      }, Y);
    }
    b.unstable_IdlePriority = 5, b.unstable_ImmediatePriority = 1, b.unstable_LowPriority = 4, b.unstable_NormalPriority = 3, b.unstable_Profiling = null, b.unstable_UserBlockingPriority = 2, b.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, b.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : tl = 0 < O ? Math.floor(1e3 / O) : 5;
    }, b.unstable_getCurrentPriorityLevel = function() {
      return q;
    }, b.unstable_next = function(O) {
      switch (q) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = q;
      }
      var B = q;
      q = Y;
      try {
        return O();
      } finally {
        q = B;
      }
    }, b.unstable_requestPaint = function() {
      rl = !0;
    }, b.unstable_runWithPriority = function(O, Y) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var B = q;
      q = O;
      try {
        return Y();
      } finally {
        q = B;
      }
    }, b.unstable_scheduleCallback = function(O, Y, B) {
      var dl = b.unstable_now();
      switch (typeof B == "object" && B !== null ? (B = B.delay, B = typeof B == "number" && 0 < B ? dl + B : dl) : B = dl, O) {
        case 1:
          var el = -1;
          break;
        case 2:
          el = 250;
          break;
        case 5:
          el = 1073741823;
          break;
        case 4:
          el = 1e4;
          break;
        default:
          el = 5e3;
      }
      return el = B + el, O = {
        id: N++,
        callback: Y,
        priorityLevel: O,
        startTime: B,
        expirationTime: el,
        sortIndex: -1
      }, B > dl ? (O.sortIndex = B, p(_l, O), x(sl) === null && O === x(_l) && (Fl ? (et(K), K = -1) : Fl = !0, Hl(Gt, B - dl))) : (O.sortIndex = el, p(sl, O), at || Ol || (at = !0, nt || (nt = !0, ft()))), O;
    }, b.unstable_shouldYield = Tt, b.unstable_wrapCallback = function(O) {
      var Y = q;
      return function() {
        var B = q;
        q = Y;
        try {
          return O.apply(this, arguments);
        } finally {
          q = B;
        }
      };
    };
  })(A0)), A0;
}
var em;
function m1() {
  return em || (em = 1, O0.exports = d1()), O0.exports;
}
var N0 = { exports: {} }, Ll = {};
var nm;
function y1() {
  if (nm) return Ll;
  nm = 1;
  var b = D0();
  function p(N) {
    var S = "https://react.dev/errors/" + N;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var q = 2; q < arguments.length; q++)
        S += "&args[]=" + encodeURIComponent(arguments[q]);
    }
    return "Minified React error #" + N + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function x() {
  }
  var y = {
    d: {
      f: x,
      r: function() {
        throw Error(p(522));
      },
      D: x,
      C: x,
      L: x,
      m: x,
      X: x,
      S: x,
      M: x
    },
    p: 0,
    findDOMNode: null
  }, L = /* @__PURE__ */ Symbol.for("react.portal"), F = /* @__PURE__ */ Symbol.for("react.recoverable"), fl = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function yl(N, S, q) {
    var Ol = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: L,
      key: Ol == null ? null : Ol === fl ? fl : "" + Ol,
      children: N,
      containerInfo: S,
      implementation: q
    };
  }
  var sl = b.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function _l(N, S) {
    if (N === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return Ll.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = y, Ll.browser = function(N) {
    return { $$typeof: F, _reason: N };
  }, Ll.createPortal = function(N, S) {
    var q = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(p(299));
    return yl(N, S, null, q);
  }, Ll.flushSync = function(N) {
    var S = sl.T, q = y.p;
    try {
      if (sl.T = null, y.p = 2, N) return N();
    } finally {
      sl.T = S, y.p = q, y.d.f();
    }
  }, Ll.preconnect = function(N, S) {
    typeof N == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, y.d.C(N, S));
  }, Ll.prefetchDNS = function(N) {
    typeof N == "string" && y.d.D(N);
  }, Ll.preinit = function(N, S) {
    if (typeof N == "string" && S && typeof S.as == "string") {
      var q = S.as, Ol = _l(q, S.crossOrigin), at = typeof S.integrity == "string" ? S.integrity : void 0, Fl = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      q === "style" ? y.d.S(
        N,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: Ol,
          integrity: at,
          fetchPriority: Fl
        }
      ) : q === "script" && y.d.X(N, {
        crossOrigin: Ol,
        integrity: at,
        fetchPriority: Fl,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, Ll.preinitModule = function(N, S) {
    if (typeof N == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var q = _l(
            S.as,
            S.crossOrigin
          );
          y.d.M(N, {
            crossOrigin: q,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && y.d.M(N);
  }, Ll.preload = function(N, S) {
    if (typeof N == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var q = S.as, Ol = _l(q, S.crossOrigin);
      y.d.L(N, q, {
        crossOrigin: Ol,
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
  }, Ll.preloadModule = function(N, S) {
    if (typeof N == "string")
      if (S) {
        var q = _l(S.as, S.crossOrigin);
        y.d.m(N, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: q,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else y.d.m(N);
  }, Ll.requestFormReset = function(N) {
    y.d.r(N);
  }, Ll.unstable_batchedUpdates = function(N, S) {
    return N(S);
  }, Ll.useFormState = function(N, S, q) {
    return sl.H.useFormState(N, S, q);
  }, Ll.useFormStatus = function() {
    return sl.H.useHostTransitionStatus();
  }, Ll.version = "19.3.1", Ll;
}
var fm;
function r1() {
  if (fm) return N0.exports;
  fm = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (p) {
        console.error(p);
      }
  }
  return b(), N0.exports = y1(), N0.exports;
}
var im;
function h1() {
  if (im) return nn;
  im = 1;
  var b = m1(), p = D0(), x = r1();
  function y(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var u = 2; u < arguments.length; u++)
        t += "&args[]=" + encodeURIComponent(arguments[u]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function L(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function F(l) {
    for (var t = l, u = t; u && !u.alternate; )
      t = u, (t.flags & 4098) !== 0 && (l = t.return), u = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function fl(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function yl(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function sl(l) {
    if (F(l) !== l)
      throw Error(y(188));
  }
  function _l(l) {
    var t = l.alternate;
    if (!t) {
      if (t = F(l), t === null) throw Error(y(188));
      return t !== l ? null : l;
    }
    for (var u = l, a = t; ; ) {
      var e = u.return;
      if (e === null) break;
      var n = e.alternate;
      if (n === null) {
        if (a = e.return, a !== null) {
          u = a;
          continue;
        }
        break;
      }
      if (e.child === n.child) {
        for (n = e.child; n; ) {
          if (n === u) return sl(e), l;
          if (n === a) return sl(e), t;
          n = n.sibling;
        }
        throw Error(y(188));
      }
      if (u.return !== a.return) u = e, a = n;
      else {
        for (var f = !1, i = e.child; i; ) {
          if (i === u) {
            f = !0, u = e, a = n;
            break;
          }
          if (i === a) {
            f = !0, a = e, u = n;
            break;
          }
          i = i.sibling;
        }
        if (!f) {
          for (i = n.child; i; ) {
            if (i === u) {
              f = !0, u = n, a = e;
              break;
            }
            if (i === a) {
              f = !0, a = n, u = e;
              break;
            }
            i = i.sibling;
          }
          if (!f) throw Error(y(189));
        }
      }
      if (u.alternate !== a) throw Error(y(190));
    }
    if (u.tag !== 3) throw Error(y(188));
    return u.stateNode.current === u ? l : t;
  }
  function N(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = N(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function S(l, t, u, a, e, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && u(l, a, e, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && S(
        l.child,
        t,
        u,
        a,
        e,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function q(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function Ol(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function at(l) {
    var t = [null, null], u = q(l);
    return u === null || Fl(
      t,
      l,
      u.child,
      { foundSelf: !1 }
    ), t;
  }
  function Fl(l, t, u, a) {
    for (; u !== null; ) {
      if (u === t) a.foundSelf = !0;
      else if (u.tag === 5 || u.tag === 27 || u.tag === 6) {
        if (a.foundSelf) return l[1] = u, !0;
        l[0] = u;
      } else if ((u.tag !== 22 || u.memoizedState === null) && Fl(
        l,
        t,
        u.child,
        a
      ))
        return !0;
      u = u.sibling;
    }
    return !1;
  }
  function rl(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(y(559));
    }
  }
  var St = null, et = null;
  function wu(l, t, u) {
    return l === u ? !0 : l === t ? (St = l, !0) : !1;
  }
  function xt(l, t, u) {
    return l === u ? (et = l, !1) : l === t ? (et !== null && (St = l), !0) : !1;
  }
  function Gt(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function nt(l, t, u) {
    for (var a = 0, e = l; e; e = u(e)) a++;
    e = 0;
    for (var n = t; n; n = u(n)) e++;
    for (; 0 < a - e; ) l = u(l), a--;
    for (; 0 < e - a; ) t = u(t), e--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = u(l), t = u(t);
    }
    return null;
  }
  var K = Object.assign, tl = /* @__PURE__ */ Symbol.for("react.element"), Xt = /* @__PURE__ */ Symbol.for("react.transitional.element"), Tt = /* @__PURE__ */ Symbol.for("react.portal"), Et = /* @__PURE__ */ Symbol.for("react.fragment"), ft = /* @__PURE__ */ Symbol.for("react.strict_mode"), gu = /* @__PURE__ */ Symbol.for("react.profiler"), Wu = /* @__PURE__ */ Symbol.for("react.consumer"), Hl = /* @__PURE__ */ Symbol.for("react.context"), O = /* @__PURE__ */ Symbol.for("react.forward_ref"), Y = /* @__PURE__ */ Symbol.for("react.suspense"), B = /* @__PURE__ */ Symbol.for("react.suspense_list"), dl = /* @__PURE__ */ Symbol.for("react.memo"), el = /* @__PURE__ */ Symbol.for("react.lazy"), Ct = /* @__PURE__ */ Symbol.for("react.activity"), lu = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), $u = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), v = /* @__PURE__ */ Symbol.for("react.view_transition"), z = /* @__PURE__ */ Symbol.for("react.recoverable"), R = Symbol.iterator;
  function H(l) {
    return l === null || typeof l != "object" ? null : (l = R && l[R] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var I = /* @__PURE__ */ Symbol.for("react.client.reference");
  function P(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === I ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Et:
        return "Fragment";
      case gu:
        return "Profiler";
      case ft:
        return "StrictMode";
      case Y:
        return "Suspense";
      case B:
        return "SuspenseList";
      case Ct:
        return "Activity";
      case v:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Tt:
          return "Portal";
        case Hl:
          return l.displayName || "Context";
        case Wu:
          return (l._context.displayName || "Context") + ".Consumer";
        case O:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case dl:
          return t = l.displayName || null, t !== null ? t : P(l.type) || "Memo";
        case el:
          t = l._payload, l = l._init;
          try {
            return P(l(t));
          } catch {
          }
      }
    return null;
  }
  var ul = Array.isArray, U = p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, G = x.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, tu = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xf = [], Ta = -1;
  function Qt(l) {
    return { current: l };
  }
  function pl(l) {
    0 > Ta || (l.current = Xf[Ta], Xf[Ta] = null, Ta--);
  }
  function hl(l, t) {
    Ta++, Xf[Ta] = l.current, l.current = t;
  }
  var Zt = Qt(null), ve = Qt(null), Su = Qt(null), on = Qt(null);
  function vn(l, t) {
    switch (hl(Su, t), hl(ve, l), hl(Zt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? cd(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = cd(t), l = od(t, l);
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
    pl(Zt), hl(Zt, l);
  }
  function Ea() {
    pl(Zt), pl(ve), pl(Su);
  }
  function Qf(l) {
    var t = l.memoizedState;
    t !== null && (ie._currentValue = t.memoizedState, hl(on, l)), t = Zt.current;
    var u = od(t, l.type);
    t !== u && (hl(ve, l), hl(Zt, u));
  }
  function sn(l) {
    ve.current === l && (pl(Zt), pl(ve)), on.current === l && (pl(on), ie._currentValue = tu);
  }
  var Zf, M0;
  function Tu(l) {
    if (Zf === void 0)
      try {
        throw Error();
      } catch (u) {
        var t = u.stack.trim().match(/\n( *(at )?)/);
        Zf = t && t[1] || "", M0 = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zf + l + M0;
  }
  var Vf = !1;
  function Lf(l, t) {
    if (!l || Vf) return "";
    Vf = !0;
    var u = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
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
                } catch (_) {
                  var s = _;
                }
                Reflect.construct(l, [], E);
              } else {
                try {
                  E.call();
                } catch (_) {
                  s = _;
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
              } catch (_) {
                s = _;
              }
              (E = l()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (_) {
            if (_ && s && typeof _.stack == "string")
              return [_.stack, s.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var e = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      e && e.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), f = n[0], i = n[1];
      if (f && i) {
        var c = f.split(`
`), m = i.split(`
`);
        for (e = a = 0; a < c.length && !c[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; e < m.length && !m[e].includes(
          "DetermineComponentFrameRoot"
        ); )
          e++;
        if (a === c.length || e === m.length)
          for (a = c.length - 1, e = m.length - 1; 1 <= a && 0 <= e && c[a] !== m[e]; )
            e--;
        for (; 1 <= a && 0 <= e; a--, e--)
          if (c[a] !== m[e]) {
            if (a !== 1 || e !== 1)
              do
                if (a--, e--, 0 > e || c[a] !== m[e]) {
                  var g = `
` + c[a].replace(" at new ", " at ");
                  return l.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", l.displayName)), g;
                }
              while (1 <= a && 0 <= e);
            break;
          }
      }
    } finally {
      Vf = !1, Error.prepareStackTrace = u;
    }
    return (u = l ? l.displayName || l.name : "") ? Tu(u) : "";
  }
  function mm(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Tu(l.type);
      case 16:
        return Tu("Lazy");
      case 13:
        return l.child !== t && t !== null ? Tu("Suspense Fallback") : Tu("Suspense");
      case 19:
        return Tu("SuspenseList");
      case 0:
      case 15:
        return Lf(l.type, !1);
      case 11:
        return Lf(l.type.render, !1);
      case 1:
        return Lf(l.type, !0);
      case 31:
        return Tu("Activity");
      case 30:
        return Tu("ViewTransition");
      default:
        return "";
    }
  }
  function U0(l) {
    try {
      var t = "", u = null;
      do
        t += mm(l, u), u = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Kf = Object.prototype.hasOwnProperty, Jf = b.unstable_scheduleCallback, wf = b.unstable_cancelCallback, ym = b.unstable_shouldYield, rm = b.unstable_requestPaint, it = b.unstable_now, hm = b.unstable_getCurrentPriorityLevel, C0 = b.unstable_ImmediatePriority, R0 = b.unstable_UserBlockingPriority, dn = b.unstable_NormalPriority, gm = b.unstable_LowPriority, H0 = b.unstable_IdlePriority, Sm = b.log, Tm = b.unstable_setDisableYieldValue, se = null, ct = null;
  function Eu(l) {
    if (typeof Sm == "function" && Tm(l), ct && typeof ct.setStrictMode == "function")
      try {
        ct.setStrictMode(se, l);
      } catch {
      }
  }
  var ot = Math.clz32 ? Math.clz32 : zm, Em = Math.log, bm = Math.LN2;
  function zm(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (Em(l) / bm | 0) | 0;
  }
  var mn = 256, yn = 262144, rn = 4194304;
  function Fu(l) {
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
  function hn(l, t, u) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var e = 0, n = l.suspendedLanes, f = l.pingedLanes;
    l = l.warmLanes;
    var i = a & 134217727;
    return i !== 0 ? (a = i & ~n, a !== 0 ? e = Fu(a) : (f &= i, f !== 0 ? e = Fu(f) : u || (u = i & ~l, u !== 0 && (e = Fu(u))))) : (i = a & ~n, i !== 0 ? e = Fu(i) : f !== 0 ? e = Fu(f) : u || (u = a & ~l, u !== 0 && (e = Fu(u)))), e === 0 ? 0 : t !== 0 && t !== e && (t & n) === 0 && (n = e & -e, u = t & -t, n >= u || n === 32 && (u & 4194048) !== 0) ? t : e;
  }
  function de(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function q0(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var u = l.entangledLanes;
    if (u !== 0)
      for (l = l.entanglements, u &= t; 0 < u; ) {
        var a = 31 - ot(u), e = 1 << a;
        t |= l[a], u &= ~e;
      }
    return t;
  }
  function _m(l, t) {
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
  function j0() {
    var l = rn;
    return rn <<= 1, (rn & 62914560) === 0 && (rn = 4194304), l;
  }
  function Wf(l) {
    for (var t = [], u = 0; 31 > u; u++) t.push(l);
    return t;
  }
  function me(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Om(l, t, u, a, e, n) {
    var f = l.pendingLanes;
    l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0;
    var i = l.entanglements, c = l.expirationTimes, m = l.hiddenUpdates;
    for (u = f & ~u; 0 < u; ) {
      var g = 31 - ot(u), E = 1 << g;
      i[g] = 0, c[g] = -1;
      var s = m[g];
      if (s !== null)
        for (m[g] = null, g = 0; g < s.length; g++) {
          var h = s[g];
          h !== null && (h.lane &= -536870913);
        }
      u &= ~E;
    }
    a !== 0 && Y0(l, a, 0), n !== 0 && e === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(f & ~t));
  }
  function Y0(l, t, u) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - ot(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | u & 261930;
  }
  function B0(l, t) {
    var u = l.entangledLanes |= t;
    for (l = l.entanglements; u; ) {
      var a = 31 - ot(u), e = 1 << a;
      e & t | l[a] & t && (l[a] |= t), u &= ~e;
    }
  }
  function p0(l, t) {
    var u = t & -t;
    return u = (u & 42) !== 0 ? 1 : $f(u), (u & (l.suspendedLanes | t)) !== 0 ? 0 : u;
  }
  function $f(l) {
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
  function Ff(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function x0() {
    var l = G.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Jd(l.type));
  }
  function G0(l, t) {
    var u = G.p;
    try {
      return G.p = l, t();
    } finally {
      G.p = u;
    }
  }
  var uu = Math.random().toString(36).slice(2), xl = "__reactFiber$" + uu, kl = "__reactProps$" + uu, ba = "__reactContainer$" + uu, X0 = "__reactEvents$" + uu, Am = "__reactListeners$" + uu, Nm = "__reactHandles$" + uu, Q0 = "__reactResources$" + uu, ye = "__reactMarker$" + uu, gn = "__reactLoad$" + uu;
  function Sn(l) {
    delete l[xl], delete l[kl], delete l[Am], delete l[Nm];
  }
  function ku(l) {
    var t;
    if (t = l[xl]) return t;
    for (var u = l.parentNode; u; ) {
      if (t = u[ba] || u[xl]) {
        if (u = t.alternate, t.child !== null || u !== null && u.child !== null)
          for (l = Nd(l); l !== null; ) {
            if (u = l[xl]) return u;
            l = Nd(l);
          }
        return t;
      }
      l = u, u = l.parentNode;
    }
    return null;
  }
  function za(l) {
    if (l = l[xl] || l[ba]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function re(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(y(33));
  }
  function _a(l) {
    var t = l[Q0];
    return t || (t = l[Q0] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ql(l) {
    l[ye] = !0;
  }
  function Z0(l) {
    l[gn] = void 0;
  }
  var V0 = /* @__PURE__ */ new Set(), L0 = {};
  function Iu(l, t) {
    Oa(l, t), Oa(l + "Capture", t);
  }
  function Oa(l, t) {
    for (L0[l] = t, l = 0; l < t.length; l++)
      V0.add(t[l]);
  }
  var Dm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), K0 = {}, J0 = {};
  function Mm(l) {
    return Kf.call(J0, l) ? !0 : Kf.call(K0, l) ? !1 : Dm.test(l) ? J0[l] = !0 : (K0[l] = !0, !1);
  }
  var ll = !1;
  function w0() {
    var l = ll;
    return ll = !1, l;
  }
  function Tn(l, t, u) {
    if (Mm(t))
      if (u === null) l.removeAttribute(t);
      else {
        switch (typeof u) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, u);
      }
  }
  function En(l, t, u) {
    if (u === null) l.removeAttribute(t);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, u);
    }
  }
  function au(l, t, u, a) {
    if (a === null) l.removeAttribute(u);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(u);
          return;
      }
      l.setAttributeNS(t, u, a);
    }
  }
  function vt(l) {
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
  function W0(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Um(l, t, u) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var e = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return e.call(this);
        },
        set: function(f) {
          u = "" + f, n.call(this, f);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return u;
        },
        setValue: function(f) {
          u = "" + f;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function kf(l) {
    if (!l._valueTracker) {
      var t = W0(l) ? "checked" : "value";
      l._valueTracker = Um(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function $0(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var u = t.getValue(), a = "";
    return l && (a = W0(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== u ? (t.setValue(l), !0) : !1;
  }
  var Cm = /[\n"\\]/g;
  function bt(l) {
    return l.replace(
      Cm,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function If(l, t, u, a, e, n, f, i) {
    l.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.type = f : l.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + vt(t)) : l.value !== "" + vt(t) && (l.value = "" + vt(t)) : f !== "submit" && f !== "reset" || l.removeAttribute("value"), t != null ? f === "number" && l.value == t ? Pf(l, vt(l.value)) : Pf(l, vt(t)) : u != null ? Pf(l, vt(u)) : a != null && l.removeAttribute("value"), e == null && n != null && (l.defaultChecked = !!n), e != null && (l.checked = e && typeof e != "function" && typeof e != "symbol"), i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.name = "" + vt(i) : l.removeAttribute("name");
  }
  function F0(l, t, u, a, e, n, f, i) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || u != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        kf(l);
        return;
      }
      u = u != null ? "" + vt(u) : "", t = t != null ? "" + vt(t) : u, i || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? e, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = i ? l.checked : !!a, l.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (l.name = f), kf(l);
  }
  function Pf(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Aa(l, t, u, a) {
    if (l = l.options, t) {
      t = {};
      for (var e = 0; e < u.length; e++)
        t["$" + u[e]] = !0;
      for (u = 0; u < l.length; u++)
        e = t.hasOwnProperty("$" + l[u].value), l[u].selected !== e && (l[u].selected = e), e && a && (l[u].defaultSelected = !0);
    } else {
      for (u = "" + vt(u), t = null, e = 0; e < l.length; e++) {
        if (l[e].value === u) {
          l[e].selected = !0, a && (l[e].defaultSelected = !0);
          return;
        }
        t !== null || l[e].disabled || (t = l[e]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function k0(l, t, u) {
    if (t != null && (t = "" + vt(t), t !== l.value && (l.value = t), u == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = u != null ? "" + vt(u) : "";
  }
  function I0(l, t, u, a) {
    if (t == null) {
      if (a != null) {
        if (u != null) throw Error(y(92));
        if (ul(a)) {
          if (1 < a.length) throw Error(y(93));
          a = a[0];
        }
        u = a;
      }
      u == null && (u = ""), t = u;
    }
    u = vt(t), l.defaultValue = u, a = l.textContent, a === u && a !== "" && a !== null && (l.value = a), kf(l);
  }
  function Na(l, t) {
    if (t) {
      var u = l.firstChild;
      if (u && u === l.lastChild && u.nodeType === 3) {
        u.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Rm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function P0(l, t, u) {
    var a = t.indexOf("--") === 0;
    u == null || typeof u == "boolean" || u === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, u) : typeof u != "number" || u === 0 || Rm.has(t) ? t === "float" ? l.cssFloat = u : l[t] = ("" + u).trim() : l[t] = u + "px";
  }
  function lo(l, t, u) {
    if (t != null && typeof t != "object")
      throw Error(y(62));
    if (l = l.style, u != null) {
      for (var a in u)
        !u.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", ll = !0);
      for (var e in t)
        a = t[e], t.hasOwnProperty(e) && u[e] !== a && (P0(l, e, a), ll = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && P0(l, n, t[n]);
  }
  function li(l) {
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
  var Hm = /* @__PURE__ */ new Map([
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
  ]), qm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function bn(l) {
    return qm.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Vt() {
  }
  var ti = null;
  function ui(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Da = null, Ma = null;
  function to(l) {
    var t = za(l);
    if (t && (l = t.stateNode)) {
      var u = l[kl] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (If(
            l,
            u.value,
            u.defaultValue,
            u.defaultValue,
            u.checked,
            u.defaultChecked,
            u.type,
            u.name
          ), t = u.name, u.type === "radio" && t != null) {
            for (u = l; u.parentNode; ) u = u.parentNode;
            for (u = u.querySelectorAll(
              'input[name="' + bt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < u.length; t++) {
              var a = u[t];
              if (a !== l && a.form === l.form) {
                var e = a[kl] || null;
                if (!e) throw Error(y(90));
                If(
                  a,
                  e.value,
                  e.defaultValue,
                  e.defaultValue,
                  e.checked,
                  e.defaultChecked,
                  e.type,
                  e.name
                );
              }
            }
            for (t = 0; t < u.length; t++)
              a = u[t], a.form === l.form && $0(a);
          }
          break l;
        case "textarea":
          k0(l, u.value, u.defaultValue);
          break l;
        case "select":
          t = u.value, t != null && Aa(l, !!u.multiple, t, !1);
      }
    }
  }
  var ai = !1;
  function uo(l, t, u) {
    if (ai) return l(t, u);
    ai = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (ai = !1, (Da !== null || Ma !== null) && (zf(), Da && (t = Da, l = Ma, Ma = Da = null, to(t), l)))
        for (t = 0; t < l.length; t++) to(l[t]);
    }
  }
  function he(l, t) {
    var u = l.stateNode;
    if (u === null) return null;
    var a = u[kl] || null;
    if (a === null) return null;
    u = a[t];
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
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (u && typeof u != "function")
      throw Error(
        y(231, t, typeof u)
      );
    return u;
  }
  var eu = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ei = !1;
  if (eu)
    try {
      var ge = {};
      Object.defineProperty(ge, "passive", {
        get: function() {
          ei = !0;
        }
      }), window.addEventListener("test", ge, ge), window.removeEventListener("test", ge, ge);
    } catch {
      ei = !1;
    }
  var bu = null, ni = null, zn = null;
  function ao() {
    if (zn) return zn;
    var l, t = ni, u = t.length, a, e = "value" in bu ? bu.value : bu.textContent, n = e.length;
    for (l = 0; l < u && t[l] === e[l]; l++) ;
    var f = u - l;
    for (a = 1; a <= f && t[u - a] === e[n - a]; a++) ;
    return zn = e.slice(l, 1 < a ? 1 - a : void 0);
  }
  function _n(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function On() {
    return !0;
  }
  function eo() {
    return !1;
  }
  function Jl(l) {
    function t(u, a, e, n, f) {
      this._reactName = u, this._targetInst = e, this.type = a, this.nativeEvent = n, this.target = f, this.currentTarget = null;
      for (var i in l)
        l.hasOwnProperty(i) && (u = l[i], this[i] = u ? u(n) : n[i]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? On : eo, this.isPropagationStopped = eo, this;
    }
    return K(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var u = this.nativeEvent;
        u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = On);
      },
      stopPropagation: function() {
        var u = this.nativeEvent;
        u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = On);
      },
      persist: function() {
      },
      isPersistent: On
    }), t;
  }
  var zu = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, An = Jl(zu), Se = K({}, zu, { view: 0, detail: 0 }), jm = Jl(Se), fi, ii, Te, Nn = K({}, Se, {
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
    getModifierState: oi,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Te && (Te && l.type === "mousemove" ? (fi = l.screenX - Te.screenX, ii = l.screenY - Te.screenY) : ii = fi = 0, Te = l), fi);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : ii;
    }
  }), no = Jl(Nn), Ym = K({}, Nn, { dataTransfer: 0 }), Bm = Jl(Ym), pm = K({}, Se, { relatedTarget: 0 }), ci = Jl(pm), xm = K({}, zu, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Gm = Jl(xm), Xm = K({}, zu, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Qm = Jl(Xm), Zm = K({}, zu, { data: 0 }), fo = Jl(Zm), Vm = {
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
  }, Lm = {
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
  }, Km = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Jm(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Km[l]) ? !!t[l] : !1;
  }
  function oi() {
    return Jm;
  }
  var wm = K({}, Se, {
    key: function(l) {
      if (l.key) {
        var t = Vm[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = _n(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Lm[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: oi,
    charCode: function(l) {
      return l.type === "keypress" ? _n(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? _n(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), Wm = Jl(wm), $m = K({}, Nn, {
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
  }), io = Jl($m), Fm = K({}, zu, { submitter: 0 }), km = Jl(Fm), Im = K({}, Se, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: oi
  }), Pm = Jl(Im), ly = K({}, zu, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ty = Jl(ly), uy = K({}, Nn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ay = Jl(uy), ey = K({}, zu, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ny = Jl(ey), fy = [9, 13, 27, 32], vi = eu && "CompositionEvent" in window, Ee = null;
  eu && "documentMode" in document && (Ee = document.documentMode);
  var iy = eu && "TextEvent" in window && !Ee, co = eu && (!vi || Ee && 8 < Ee && 11 >= Ee), oo = " ", vo = !1;
  function so(l, t) {
    switch (l) {
      case "keyup":
        return fy.indexOf(t.keyCode) !== -1;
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
  function mo(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Ua = !1;
  function cy(l, t) {
    switch (l) {
      case "compositionend":
        return mo(t);
      case "keypress":
        return t.which !== 32 ? null : (vo = !0, oo);
      case "textInput":
        return l = t.data, l === oo && vo ? null : l;
      default:
        return null;
    }
  }
  function oy(l, t) {
    if (Ua)
      return l === "compositionend" || !vi && so(l, t) ? (l = ao(), zn = ni = bu = null, Ua = !1, l) : null;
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
        return co && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var vy = {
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
  function yo(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!vy[l.type] : t === "textarea";
  }
  function ro(l, t, u, a) {
    Da ? Ma ? Ma.push(a) : Ma = [a] : Da = a, t = Mf(t, "onChange"), 0 < t.length && (u = new An(
      "onChange",
      "change",
      null,
      u,
      a
    ), l.push({ event: u, listeners: t }));
  }
  var be = null, ze = null;
  function sy(l) {
    ud(l, 0);
  }
  function Dn(l) {
    var t = re(l);
    if ($0(t)) return l;
  }
  function ho(l, t) {
    if (l === "change") return t;
  }
  var go = !1;
  if (eu) {
    var si;
    if (eu) {
      var di = "oninput" in document;
      if (!di) {
        var So = document.createElement("div");
        So.setAttribute("oninput", "return;"), di = typeof So.oninput == "function";
      }
      si = di;
    } else si = !1;
    go = si && (!document.documentMode || 9 < document.documentMode);
  }
  function To() {
    be && (be.detachEvent("onpropertychange", Eo), ze = be = null);
  }
  function Eo(l) {
    if (l.propertyName === "value" && Dn(ze)) {
      var t = [];
      ro(
        t,
        ze,
        l,
        ui(l)
      ), uo(sy, t);
    }
  }
  function dy(l, t, u) {
    l === "focusin" ? (To(), be = t, ze = u, be.attachEvent("onpropertychange", Eo)) : l === "focusout" && To();
  }
  function my(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Dn(ze);
  }
  function yy(l, t) {
    if (l === "click") return Dn(t);
  }
  function ry(l, t) {
    if (l === "input" || l === "change")
      return Dn(t);
  }
  function hy(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var st = typeof Object.is == "function" ? Object.is : hy;
  function _e(l, t) {
    if (st(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var u = Object.keys(l), a = Object.keys(t);
    if (u.length !== a.length) return !1;
    for (a = 0; a < u.length; a++) {
      var e = u[a];
      if (!Kf.call(t, e) || !st(l[e], t[e]))
        return !1;
    }
    return !0;
  }
  function mi(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function bo(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function zo(l, t) {
    var u = bo(l);
    l = 0;
    for (var a; u; ) {
      if (u.nodeType === 3) {
        if (a = l + u.textContent.length, l <= t && a >= t)
          return { node: u, offset: t - l };
        l = a;
      }
      l: {
        for (; u; ) {
          if (u.nextSibling) {
            u = u.nextSibling;
            break l;
          }
          u = u.parentNode;
        }
        u = void 0;
      }
      u = bo(u);
    }
  }
  function _o(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? _o(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Oo(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = mi(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var u = typeof t.contentWindow.location.href == "string";
      } catch {
        u = !1;
      }
      if (u) l = t.contentWindow;
      else break;
      t = mi(l.document);
    }
    return t;
  }
  function yi(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var gy = eu && "documentMode" in document && 11 >= document.documentMode, Ca = null, ri = null, Oe = null, hi = !1;
  function Ao(l, t, u) {
    var a = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    hi || Ca == null || Ca !== mi(a) || (a = Ca, "selectionStart" in a && yi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Oe && _e(Oe, a) || (Oe = a, a = Mf(ri, "onSelect"), 0 < a.length && (t = new An(
      "onSelect",
      "select",
      null,
      t,
      u
    ), l.push({ event: t, listeners: a }), t.target = Ca)));
  }
  function Pu(l, t) {
    var u = {};
    return u[l.toLowerCase()] = t.toLowerCase(), u["Webkit" + l] = "webkit" + t, u["Moz" + l] = "moz" + t, u;
  }
  var Ra = {
    animationend: Pu("Animation", "AnimationEnd"),
    animationiteration: Pu("Animation", "AnimationIteration"),
    animationstart: Pu("Animation", "AnimationStart"),
    transitionrun: Pu("Transition", "TransitionRun"),
    transitionstart: Pu("Transition", "TransitionStart"),
    transitioncancel: Pu("Transition", "TransitionCancel"),
    transitionend: Pu("Transition", "TransitionEnd")
  }, gi = {}, No = {};
  eu && (No = document.createElement("div").style, "AnimationEvent" in window || (delete Ra.animationend.animation, delete Ra.animationiteration.animation, delete Ra.animationstart.animation), "TransitionEvent" in window || delete Ra.transitionend.transition);
  function la(l) {
    if (gi[l]) return gi[l];
    if (!Ra[l]) return l;
    var t = Ra[l], u;
    for (u in t)
      if (t.hasOwnProperty(u) && u in No)
        return gi[l] = t[u];
    return l;
  }
  var Do = la("animationend"), Mo = la("animationiteration"), Uo = la("animationstart"), Sy = la("transitionrun"), Ty = la("transitionstart"), Ey = la("transitioncancel"), Co = la("transitionend"), Ro = /* @__PURE__ */ new Map(), Si = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Si.push("scrollEnd");
  function Rt(l, t) {
    Ro.set(l, t), Iu(t, [l]);
  }
  var by = 0;
  function nu(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Yt.identifierPrefix;
    var u = by++;
    return l = "_" + l + "t_" + u.toString(32) + "_", t.autoName = l;
  }
  function Ho(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, u = ka;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = l[u[a]];
        if (e != null) {
          if (e === "none") return "none";
          t = t == null ? e : t + (" " + e);
        }
      }
    return t ?? l.default;
  }
  function fu(l, t) {
    return l = Ho(l), t = Ho(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Mn = typeof reportError == "function" ? reportError : function(l) {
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
  }, zt = [], Ha = 0, Ti = 0;
  function Un() {
    for (var l = Ha, t = Ti = Ha = 0; t < l; ) {
      var u = zt[t];
      zt[t++] = null;
      var a = zt[t];
      zt[t++] = null;
      var e = zt[t];
      zt[t++] = null;
      var n = zt[t];
      if (zt[t++] = null, a !== null && e !== null) {
        var f = a.pending;
        f === null ? e.next = e : (e.next = f.next, f.next = e), a.pending = e;
      }
      n !== 0 && qo(u, e, n);
    }
  }
  function Cn(l, t, u, a) {
    zt[Ha++] = l, zt[Ha++] = t, zt[Ha++] = u, zt[Ha++] = a, Ti |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Ei(l, t, u, a) {
    return Cn(l, t, u, a), Rn(l);
  }
  function ta(l, t) {
    return Cn(l, null, null, t), Rn(l);
  }
  function qo(l, t, u) {
    l.lanes |= u;
    var a = l.alternate;
    a !== null && (a.lanes |= u);
    for (var e = !1, n = l.return; n !== null; )
      n.childLanes |= u, a = n.alternate, a !== null && (a.childLanes |= u), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (e = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, e && t !== null && (e = 31 - ot(u), l = n.hiddenUpdates, a = l[e], a === null ? l[e] = [t] : a.push(t), t.lane = u | 536870912), n) : null;
  }
  function Rn(l) {
    if (50 < Je)
      throw Je = 0, bf = null, Error(y(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var qa = {};
  function zy(l, t, u, a) {
    this.tag = l, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Il(l, t, u, a) {
    return new zy(l, t, u, a);
  }
  function bi(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function iu(l, t) {
    var u = l.alternate;
    return u === null ? (u = Il(
      l.tag,
      t,
      l.key,
      l.mode
    ), u.elementType = l.elementType, u.type = l.type, u.stateNode = l.stateNode, u.alternate = l, l.alternate = u) : (u.pendingProps = t, u.type = l.type, u.flags = 0, u.subtreeFlags = 0, u.deletions = null), u.flags = l.flags & 1206910976, u.childLanes = l.childLanes, u.lanes = l.lanes, u.child = l.child, u.memoizedProps = l.memoizedProps, u.memoizedState = l.memoizedState, u.updateQueue = l.updateQueue, t = l.dependencies, u.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, u.sibling = l.sibling, u.index = l.index, u.ref = l.ref, u.refCleanup = l.refCleanup, u;
  }
  function jo(l, t) {
    l.flags &= 1206910978;
    var u = l.alternate;
    return u === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = u.childLanes, l.lanes = u.lanes, l.child = u.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = u.memoizedProps, l.memoizedState = u.memoizedState, l.updateQueue = u.updateQueue, l.type = u.type, t = u.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Hn(l, t, u, a, e, n) {
    var f = 0;
    if (a = l, typeof a == "function") bi(a) && (f = 1);
    else if (typeof a == "string")
      f = Fr(
        l,
        u,
        Zt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Ct:
          return l = Il(31, u, t, e), l.elementType = Ct, l.lanes = n, l;
        case Et:
          return ua(u.children, e, n, t);
        case ft:
          f = 8, e |= 24;
          break;
        case gu:
          return l = Il(12, u, t, e | 2), l.elementType = gu, l.lanes = n, l;
        case Y:
          return l = Il(13, u, t, e), l.elementType = Y, l.lanes = n, l;
        case B:
          return l = Il(19, u, t, e), l.elementType = B, l.lanes = n, l;
        case lu:
        case v:
          return l = e | 32, l = Il(30, u, t, l), l.elementType = v, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Hl:
                f = 10;
                break l;
              case Wu:
                f = 9;
                break l;
              case O:
                f = 11;
                break l;
              case dl:
                f = 14;
                break l;
              case el:
                f = 16, a = null;
                break l;
            }
          f = 29, u = Error(
            y(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = Il(f, u, t, e), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ua(l, t, u, a) {
    return l = Il(7, l, a, t), l.lanes = u, l;
  }
  function zi(l, t, u) {
    return l = Il(6, l, null, t), l.lanes = u, l;
  }
  function Yo(l) {
    var t = Il(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function _i(l, t, u) {
    return t = Il(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = u, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Bo = /* @__PURE__ */ new WeakMap();
  function _t(l, t) {
    if (typeof l == "object" && l !== null) {
      var u = Bo.get(l);
      return u !== void 0 ? u : (t = {
        value: l,
        source: t,
        stack: U0(t)
      }, Bo.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: U0(t)
    };
  }
  var ja = [], Ya = 0, qn = null, Ae = 0, Ot = [], At = 0, _u = null, Lt = 1, Kt = "";
  function cu(l, t) {
    ja[Ya++] = Ae, ja[Ya++] = qn, qn = l, Ae = t;
  }
  function po(l, t, u) {
    Ot[At++] = Lt, Ot[At++] = Kt, Ot[At++] = _u, _u = l;
    var a = Lt;
    l = Kt;
    var e = 32 - ot(a) - 1;
    a &= ~(1 << e), u += 1;
    var n = 32 - ot(t) + e;
    if (30 < n) {
      var f = e - e % 5;
      n = (a & (1 << f) - 1).toString(32), a >>= f, e -= f, Lt = 1 << 32 - ot(t) + e | u << e | a, Kt = n + l;
    } else
      Lt = 1 << n | u << e | a, Kt = l;
  }
  function jn(l) {
    l.return !== null && (cu(l, 1), po(l, 1, 0));
  }
  function Oi(l) {
    for (; l === qn; )
      qn = ja[--Ya], ja[Ya] = null, Ae = ja[--Ya], ja[Ya] = null;
    for (; l === _u; )
      _u = Ot[--At], Ot[At] = null, Kt = Ot[--At], Ot[At] = null, Lt = Ot[--At], Ot[At] = null;
  }
  function xo(l, t) {
    Ot[At++] = Lt, Ot[At++] = Kt, Ot[At++] = _u, Lt = t.id, Kt = t.overflow, _u = l;
  }
  var jl = null, gl = null, V = !1, Ou = null, Nt = !1, Ai = Error(y(519));
  function Au(l) {
    var t = Error(
      y(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ne(_t(t, l)), Ai;
  }
  function Go(l) {
    var t = l.stateNode, u = l.type, a = l.memoizedProps;
    switch (t[xl] = l, t[kl] = a, u) {
      case "dialog":
        w("cancel", t), w("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        w("load", t);
        break;
      case "video":
      case "audio":
        for (u = 0; u < We.length; u++)
          w(We[u], t);
        break;
      case "source":
        w("error", t);
        break;
      case "img":
      case "image":
      case "link":
        w("error", t), w("load", t);
        break;
      case "details":
        w("toggle", t);
        break;
      case "input":
        w("invalid", t), F0(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        w("invalid", t);
        break;
      case "textarea":
        w("invalid", t), I0(t, a.value, a.defaultValue, a.children);
    }
    u = a.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || t.textContent === "" + u || a.suppressHydrationWarning === !0 || fd(t.textContent, u) ? (a.popover != null && (w("beforetoggle", t), w("toggle", t)), a.onScroll != null && w("scroll", t), a.onScrollEnd != null && w("scrollend", t), a.onClick != null && (t.onclick = Vt), t = !0) : t = !1, t || Au(l, !0);
  }
  function Yn(l) {
    for (jl = l.return; jl; )
      switch (jl.tag) {
        case 5:
        case 31:
        case 13:
          Nt = !1;
          return;
        case 27:
        case 3:
          Nt = !0;
          return;
        default:
          jl = jl.return;
      }
  }
  function Ba(l) {
    if (l !== jl) return !1;
    if (!V) return Yn(l), V = !0, !1;
    var t = l.tag, u;
    if ((u = t !== 3 && t !== 27) && ((u = t === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || t0(l.type, l.memoizedProps)), u = !u), u && gl && Au(l), Yn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(y(317));
      gl = Ad(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(y(317));
      gl = Ad(l);
    } else
      t === 27 ? (t = gl, Qu(l.type) ? (l = v0, v0 = null, gl = l) : gl = t) : gl = jl ? Mt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function aa() {
    gl = jl = null, V = !1;
  }
  function Ni() {
    var l = Ou;
    return l !== null && (tt === null ? tt = l : tt.push.apply(
      tt,
      l
    ), Ou = null), l;
  }
  function Ne(l) {
    Ou === null ? Ou = [l] : Ou.push(l);
  }
  var Di = Qt(null), ea = null, ou = null;
  function Nu(l, t, u) {
    hl(Di, t._currentValue), t._currentValue = u;
  }
  function vu(l) {
    l._currentValue = Di.current, pl(Di);
  }
  function Bn(l, t, u) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === u) break;
      l = l.return;
    }
  }
  function Mi(l, t, u, a) {
    var e = l.child;
    for (e !== null && (e.return = l); e !== null; ) {
      var n = e.dependencies;
      if (n !== null) {
        var f = e.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var i = n;
          n = e;
          for (var c = 0; c < t.length; c++)
            if (i.context === t[c]) {
              n.lanes |= u, i = n.alternate, i !== null && (i.lanes |= u), Bn(
                n.return,
                u,
                l
              ), a || (f = null);
              break l;
            }
          n = i.next;
        }
      } else if (e.tag === 18) {
        if (f = e.return, f === null) throw Error(y(341));
        f.lanes |= u, n = f.alternate, n !== null && (n.lanes |= u), Bn(f, u, l), f = null;
      } else
        e.tag === 13 && e.memoizedState !== null && e.memoizedState.dehydrated === null ? (e.lanes |= u, f = e.alternate, f !== null && (f.lanes |= u), Bn(
          e.return,
          u,
          l
        ), f = e.child, f = f !== null ? f.sibling : null) : f = e.child;
      if (f !== null) f.return = e;
      else
        for (f = e; f !== null; ) {
          if (f === l) {
            f = null;
            break;
          }
          if (e = f.sibling, e !== null) {
            e.return = f.return, f = e;
            break;
          }
          f = f.return;
        }
      e = f;
    }
  }
  function na(l, t, u, a) {
    l = null;
    for (var e = t, n = !1; e !== null; ) {
      if (!n) {
        if ((e.flags & 524288) !== 0) n = !0;
        else if ((e.flags & 262144) !== 0) break;
      }
      if (e.tag === 10) {
        var f = e.alternate;
        if (f === null) throw Error(y(387));
        if (f = f.memoizedProps, f !== null) {
          var i = e.type;
          st(e.pendingProps.value, f.value) || (l !== null ? l.push(i) : l = [i]);
        }
      } else if (e === on.current) {
        if (f = e.alternate, f === null) throw Error(y(387));
        f.memoizedState.memoizedState !== e.memoizedState.memoizedState && (l !== null ? l.push(ie) : l = [ie]);
      }
      e = e.return;
    }
    return l !== null && Mi(
      t,
      l,
      u,
      a
    ), t.flags |= 262144, l !== null;
  }
  function pn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!st(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function fa(l) {
    ea = l, ou = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Gl(l) {
    return Xo(ea, l);
  }
  function xn(l, t) {
    return ea === null && fa(l), Xo(l, t);
  }
  function Xo(l, t) {
    var u = t._currentValue;
    if (t = { context: t, memoizedValue: u, next: null }, ou === null) {
      if (l === null) throw Error(y(308));
      ou = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else ou = ou.next = t;
    return u;
  }
  var _y = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(u, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(u) {
        return u();
      });
    };
  }, Oy = b.unstable_scheduleCallback, Ay = b.unstable_NormalPriority, Nl = {
    $$typeof: Hl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ui() {
    return {
      controller: new _y(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function De(l) {
    l.refCount--, l.refCount === 0 && Oy(Ay, function() {
      l.controller.abort();
    });
  }
  function Qo(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var u = l.transitionTypes;
      for (u === null && (u = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        u.indexOf(a) === -1 && u.push(a);
      }
    }
  }
  var Me = null;
  function Ny(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Ue = null, Ci = 0, ia = 0, pa = null;
  function Dy(l, t) {
    if (Ue === null) {
      var u = Ue = [];
      Ci = 0, ia = Jc(), pa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          u.push(a);
        }
      };
    }
    return Ci++, t.then(Zo, Zo), t;
  }
  function Zo() {
    if (--Ci === 0 && (Me = null, Ue !== null)) {
      pa !== null && (pa.status = "fulfilled");
      var l = Ue;
      Ue = null, ia = 0, pa = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function My(l, t) {
    var u = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(e) {
        u.push(e);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var e = 0; e < u.length; e++) (0, u[e])(t);
      },
      function(e) {
        for (a.status = "rejected", a.reason = e, e = 0; e < u.length; e++)
          (0, u[e])(void 0);
      }
    ), a;
  }
  var Vo = U.S;
  U.S = function(l, t) {
    if (Ys = it(), typeof t == "object" && t !== null && typeof t.then == "function" && Dy(l, t), Me !== null)
      for (var u = te; u !== null; )
        Qo(u, Me), u = u.next;
    if (u = l.types, u !== null) {
      for (var a = te; a !== null; )
        Qo(a, u), a = a.next;
      if (ia !== 0) {
        a = Me, a === null && (a = Me = []);
        for (var e = 0; e < u.length; e++) {
          var n = u[e];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Vo !== null && Vo(l, t);
  };
  var ca = Qt(null);
  function Ri() {
    var l = ca.current;
    return l !== null ? l : ml.pooledCache;
  }
  function Gn(l, t) {
    t === null ? hl(ca, ca.current) : hl(ca, t.pool);
  }
  function Lo() {
    var l = Ri();
    return l === null ? null : { parent: Nl._currentValue, pool: l };
  }
  var xa = Error(y(460)), Hi = Error(y(474)), Xn = Error(y(542)), Qn = { then: function() {
  } };
  function Ko(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Jo(l, t, u) {
    switch (u = l[u], u === void 0 ? l.push(t) : u !== t && (t.then(Vt, Vt), t = u), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Wo(l), l === void 0 && !("reason" in t) ? Error(y(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Vt, Vt);
        else {
          if (l = ml, l !== null && 100 < l.shellSuspendCounter)
            throw Error(y(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var e = t;
                e.status = "fulfilled", e.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var e = t;
                e.status = "rejected", e.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, Wo(l), l;
        }
        throw va = t, xa;
    }
  }
  function oa(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (u) {
      throw u !== null && typeof u == "object" && typeof u.then == "function" ? (va = u, xa) : u;
    }
  }
  var va = null;
  function wo() {
    if (va === null) throw Error(y(459));
    var l = va;
    return va = null, l;
  }
  function Wo(l) {
    if (l === xa || l === Xn)
      throw Error(y(483));
  }
  var Ga = null, Ce = 0;
  function Zn(l) {
    var t = Ce;
    return Ce += 1, Ga === null && (Ga = []), Jo(Ga, l, t);
  }
  function Du(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Vn(l, t) {
    throw t.$$typeof === tl ? Error(y(525)) : (l = Object.prototype.toString.call(t), Error(
      y(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function $o(l) {
    function t(d, o) {
      if (l) {
        var r = d.deletions;
        r === null ? (d.deletions = [o], d.flags |= 16) : r.push(o);
      }
    }
    function u(d, o) {
      if (!l) return null;
      for (; o !== null; )
        t(d, o), o = o.sibling;
      return null;
    }
    function a(d) {
      for (var o = /* @__PURE__ */ new Map(); d !== null; )
        d.key === null ? o.set(d.index, d) : o.set(d.key, d), d = d.sibling;
      return o;
    }
    function e(d, o) {
      return d = iu(d, o), d.index = 0, d.sibling = null, d;
    }
    function n(d, o, r) {
      return d.index = r, l ? (r = d.alternate, r !== null ? (r = r.index, r < o ? (d.flags |= 2, o) : r) : (d.flags |= 134217730, o)) : (d.flags |= 1048576, o);
    }
    function f(d) {
      return l && d.alternate === null && (d.flags |= 134217730), d;
    }
    function i(d, o, r, T) {
      return o === null || o.tag !== 6 ? (o = zi(r, d.mode, T), o.return = d, o) : (o = e(o, r), o.return = d, o);
    }
    function c(d, o, r, T) {
      var A = r.type;
      return A === Et ? (d = g(
        d,
        o,
        r.props.children,
        T,
        r.key
      ), Du(d, r), d) : o !== null && (o.elementType === A || typeof A == "object" && A !== null && A.$$typeof === el && oa(A) === o.type) ? (o = e(o, r.props), Du(o, r), o.return = d, o) : (o = Hn(
        r.type,
        r.key,
        r.props,
        null,
        d.mode,
        T
      ), Du(o, r), o.return = d, o);
    }
    function m(d, o, r, T) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== r.containerInfo || o.stateNode.implementation !== r.implementation ? (o = _i(r, d.mode, T), o.return = d, o) : (o = e(o, r.children || []), o.return = d, o);
    }
    function g(d, o, r, T, A) {
      return o === null || o.tag !== 7 ? (o = ua(
        r,
        d.mode,
        T,
        A
      ), o.return = d, o) : (o = e(o, r), o.return = d, o);
    }
    function E(d, o, r) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = zi(
          "" + o,
          d.mode,
          r
        ), o.return = d, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case Xt:
            return r = Hn(
              o.type,
              o.key,
              o.props,
              null,
              d.mode,
              r
            ), Du(r, o), r.return = d, r;
          case Tt:
            return o = _i(
              o,
              d.mode,
              r
            ), o.return = d, o;
          case el:
            return o = oa(o), E(d, o, r);
        }
        if (ul(o) || H(o))
          return o = ua(
            o,
            d.mode,
            r,
            null
          ), o.return = d, o;
        if (typeof o.then == "function")
          return E(d, Zn(o), r);
        if (o.$$typeof === Hl)
          return E(
            d,
            xn(d, o),
            r
          );
        Vn(d, o);
      }
      return null;
    }
    function s(d, o, r, T) {
      var A = o !== null ? o.key : null;
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return A !== null ? null : i(d, o, "" + r, T);
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case Xt:
            return r.key === A ? c(d, o, r, T) : null;
          case Tt:
            return r.key === A ? m(d, o, r, T) : null;
          case el:
            return r = oa(r), s(d, o, r, T);
        }
        if (ul(r) || H(r))
          return A !== null ? null : g(d, o, r, T, null);
        if (typeof r.then == "function")
          return s(
            d,
            o,
            Zn(r),
            T
          );
        if (r.$$typeof === Hl)
          return s(
            d,
            o,
            xn(d, r),
            T
          );
        Vn(d, r);
      }
      return null;
    }
    function h(d, o, r, T, A) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return d = d.get(r) || null, i(o, d, "" + T, A);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Xt:
            return d = d.get(
              T.key === null ? r : T.key
            ) || null, c(o, d, T, A);
          case Tt:
            return d = d.get(
              T.key === null ? r : T.key
            ) || null, m(o, d, T, A);
          case el:
            return T = oa(T), h(
              d,
              o,
              r,
              T,
              A
            );
        }
        if (ul(T) || H(T))
          return d = d.get(r) || null, g(o, d, T, A, null);
        if (typeof T.then == "function")
          return h(
            d,
            o,
            r,
            Zn(T),
            A
          );
        if (T.$$typeof === Hl)
          return h(
            d,
            o,
            r,
            xn(o, T),
            A
          );
        Vn(o, T);
      }
      return null;
    }
    function _(d, o, r, T) {
      for (var A = null, $ = null, C = o, j = o = 0, Ul = null; C !== null && j < r.length; j++) {
        C.index > j ? (Ul = C, C = null) : Ul = C.sibling;
        var k = s(
          d,
          C,
          r[j],
          T
        );
        if (k === null) {
          C === null && (C = Ul);
          break;
        }
        l && C && k.alternate === null && t(d, C), o = n(k, o, j), $ === null ? A = k : $.sibling = k, $ = k, C = Ul;
      }
      if (j === r.length)
        return u(d, C), V && cu(d, j), A;
      if (C === null) {
        for (; j < r.length; j++)
          C = E(d, r[j], T), C !== null && (o = n(
            C,
            o,
            j
          ), $ === null ? A = C : $.sibling = C, $ = C);
        return V && cu(d, j), A;
      }
      for (C = a(C); j < r.length; j++)
        Ul = h(
          C,
          d,
          j,
          r[j],
          T
        ), Ul !== null && (l && (k = Ul.alternate, k !== null && C.delete(k.key === null ? j : k.key)), o = n(
          Ul,
          o,
          j
        ), $ === null ? A = Ul : $.sibling = Ul, $ = Ul);
      return l && C.forEach(function(Ju) {
        return t(d, Ju);
      }), V && cu(d, j), A;
    }
    function M(d, o, r, T) {
      if (r == null) throw Error(y(151));
      for (var A = null, $ = null, C = o, j = o = 0, Ul = null, k = r.next(); C !== null && !k.done; j++, k = r.next()) {
        C.index > j ? (Ul = C, C = null) : Ul = C.sibling;
        var Ju = s(d, C, k.value, T);
        if (Ju === null) {
          C === null && (C = Ul);
          break;
        }
        l && C && Ju.alternate === null && t(d, C), o = n(Ju, o, j), $ === null ? A = Ju : $.sibling = Ju, $ = Ju, C = Ul;
      }
      if (k.done)
        return u(d, C), V && cu(d, j), A;
      if (C === null) {
        for (; !k.done; j++, k = r.next())
          k = E(d, k.value, T), k !== null && (o = n(k, o, j), $ === null ? A = k : $.sibling = k, $ = k);
        return V && cu(d, j), A;
      }
      for (C = a(C); !k.done; j++, k = r.next())
        k = h(C, d, j, k.value, T), k !== null && (l && (Ul = k.alternate, Ul !== null && C.delete(
          Ul.key === null ? j : Ul.key
        )), o = n(k, o, j), $ === null ? A = k : $.sibling = k, $ = k);
      return l && C.forEach(function(c1) {
        return t(d, c1);
      }), V && cu(d, j), A;
    }
    function Z(d, o, r, T) {
      if (typeof r == "object" && r !== null && r.type === Et && r.key === null && r.props.ref === void 0 && (r = r.props.children), typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case Xt:
            l: {
              for (var A = r.key; o !== null; ) {
                if (o.key === A) {
                  if (A = r.type, A === Et) {
                    if (o.tag === 7) {
                      u(
                        d,
                        o.sibling
                      ), T = e(
                        o,
                        r.props.children
                      ), Du(T, r), T.return = d, d = T;
                      break l;
                    }
                  } else if (o.elementType === A || typeof A == "object" && A !== null && A.$$typeof === el && oa(A) === o.type) {
                    u(
                      d,
                      o.sibling
                    ), T = e(o, r.props), Du(T, r), T.return = d, d = T;
                    break l;
                  }
                  u(d, o);
                  break;
                } else t(d, o);
                o = o.sibling;
              }
              r.type === Et ? (T = ua(
                r.props.children,
                d.mode,
                T,
                r.key
              ), Du(T, r), T.return = d, d = T) : (T = Hn(
                r.type,
                r.key,
                r.props,
                null,
                d.mode,
                T
              ), Du(T, r), T.return = d, d = T);
            }
            return f(d);
          case Tt:
            l: {
              for (A = r.key; o !== null; ) {
                if (o.key === A)
                  if (o.tag === 4 && o.stateNode.containerInfo === r.containerInfo && o.stateNode.implementation === r.implementation) {
                    u(
                      d,
                      o.sibling
                    ), T = e(o, r.children || []), T.return = d, d = T;
                    break l;
                  } else {
                    u(d, o);
                    break;
                  }
                else t(d, o);
                o = o.sibling;
              }
              T = _i(r, d.mode, T), T.return = d, d = T;
            }
            return f(d);
          case el:
            return r = oa(r), Z(
              d,
              o,
              r,
              T
            );
        }
        if (ul(r))
          return _(
            d,
            o,
            r,
            T
          );
        if (H(r)) {
          if (A = H(r), typeof A != "function") throw Error(y(150));
          return r = A.call(r), M(
            d,
            o,
            r,
            T
          );
        }
        if (typeof r.then == "function")
          return Z(
            d,
            o,
            Zn(r),
            T
          );
        if (r.$$typeof === Hl)
          return Z(
            d,
            o,
            xn(d, r),
            T
          );
        Vn(d, r);
      }
      return typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint" ? (r = "" + r, o !== null && o.tag === 6 ? (u(d, o.sibling), T = e(o, r), T.return = d, d = T) : (u(d, o), T = zi(r, d.mode, T), T.return = d, d = T), f(d)) : u(d, o);
    }
    return function(d, o, r, T) {
      try {
        Ce = 0;
        var A = Z(
          d,
          o,
          r,
          T
        );
        return Ga = null, A;
      } catch (C) {
        if (C === xa || C === Xn) throw C;
        var $ = Il(29, C, null, d.mode);
        return $.lanes = T, $.return = d, $;
      }
    };
  }
  var sa = $o(!0), Fo = $o(!1), Mu = !1;
  function qi(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ji(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Uu(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Cu(l, t, u) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (al & 2) !== 0) {
      var e = a.pending;
      return e === null ? t.next = t : (t.next = e.next, e.next = t), a.pending = t, t = Rn(l), qo(l, null, u), t;
    }
    return Cn(l, a, t, u), Rn(l);
  }
  function Re(l, t, u) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (u & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, B0(l, u);
    }
  }
  function Yi(l, t) {
    var u = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, u === a)) {
      var e = null, n = null;
      if (u = u.firstBaseUpdate, u !== null) {
        do {
          var f = {
            lane: u.lane,
            tag: u.tag,
            payload: u.payload,
            callback: null,
            next: null
          };
          n === null ? e = n = f : n = n.next = f, u = u.next;
        } while (u !== null);
        n === null ? e = n = t : n = n.next = t;
      } else e = n = t;
      u = {
        baseState: a.baseState,
        firstBaseUpdate: e,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = u;
      return;
    }
    l = u.lastBaseUpdate, l === null ? u.firstBaseUpdate = t : l.next = t, u.lastBaseUpdate = t;
  }
  var Bi = !1;
  function He() {
    if (Bi) {
      var l = pa;
      if (l !== null) throw l;
    }
  }
  function qe(l, t, u, a) {
    Bi = !1;
    var e = l.updateQueue;
    Mu = !1;
    var n = e.firstBaseUpdate, f = e.lastBaseUpdate, i = e.shared.pending;
    if (i !== null) {
      e.shared.pending = null;
      var c = i, m = c.next;
      c.next = null, f === null ? n = m : f.next = m, f = c;
      var g = l.alternate;
      g !== null && (g = g.updateQueue, i = g.lastBaseUpdate, i !== f && (i === null ? g.firstBaseUpdate = m : i.next = m, g.lastBaseUpdate = c));
    }
    if (n !== null) {
      var E = e.baseState;
      f = 0, g = m = c = null, i = n;
      do {
        var s = i.lane & -536870913, h = s !== i.lane;
        if (h ? (W & s) === s : (a & s) === s) {
          s !== 0 && s === ia && (Bi = !0), g !== null && (g = g.next = {
            lane: 0,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          });
          l: {
            var _ = l, M = i;
            s = t;
            var Z = u;
            switch (M.tag) {
              case 1:
                if (_ = M.payload, typeof _ == "function") {
                  E = _.call(Z, E, s);
                  break l;
                }
                E = _;
                break l;
              case 3:
                _.flags = _.flags & -65537 | 128;
              case 0:
                if (_ = M.payload, s = typeof _ == "function" ? _.call(Z, E, s) : _, s == null) break l;
                E = K({}, E, s);
                break l;
              case 2:
                Mu = !0;
            }
          }
          s = i.callback, s !== null && (l.flags |= 64, h && (l.flags |= 8192), h = e.callbacks, h === null ? e.callbacks = [s] : h.push(s));
        } else
          h = {
            lane: s,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null
          }, g === null ? (m = g = h, c = E) : g = g.next = h, f |= s;
        if (i = i.next, i === null) {
          if (i = e.shared.pending, i === null)
            break;
          h = i, i = h.next, h.next = null, e.lastBaseUpdate = h, e.shared.pending = null;
        }
      } while (!0);
      g === null && (c = E), e.baseState = c, e.firstBaseUpdate = m, e.lastBaseUpdate = g, n === null && (e.shared.lanes = 0), pu |= f, l.lanes = f, l.memoizedState = E;
    }
  }
  function ko(l, t) {
    if (typeof l != "function")
      throw Error(y(191, l));
    l.call(t);
  }
  function Io(l, t) {
    var u = l.callbacks;
    if (u !== null)
      for (l.callbacks = null, l = 0; l < u.length; l++)
        ko(u[l], t);
  }
  var Ru = Qt(null), Ln = Qt(0);
  function Po(l, t) {
    l = ru, hl(Ln, l), hl(Ru, t), ru = l | t.baseLanes;
  }
  function pi() {
    hl(Ln, ru), hl(Ru, Ru.current);
  }
  function xi() {
    ru = Ln.current, pl(Ru), pl(Ln);
  }
  var Xl = Qt(null), Kl = null;
  function Hu(l) {
    var t = l.alternate;
    hl(Ql, Ql.current & 1), hl(Xl, l), Kl === null && (t === null || Ru.current !== null || t.memoizedState !== null) && (Kl = l);
  }
  function Gi(l) {
    hl(Ql, Ql.current), hl(Xl, l), Kl === null && (Kl = l);
  }
  function lv(l) {
    l.tag === 22 ? (hl(Ql, Ql.current), hl(Xl, l), Kl === null && (Kl = l)) : qu();
  }
  function qu() {
    hl(Ql, Ql.current), hl(Xl, Xl.current);
  }
  function dt(l) {
    pl(Xl), Kl === l && (Kl = null), pl(Ql);
  }
  var Ql = Qt(0);
  function je(l, t) {
    hl(Xl, Xl.current), hl(Ql, t);
  }
  function Xi(l) {
    pl(Ql), pl(Xl), Kl === l && (Kl = null);
  }
  function Kn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var u = t.memoizedState;
        if (u !== null && (u = u.dehydrated, u === null || c0(u) || o0(u)))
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
  var su = 0, Q = null, vl = null, Dl = null, Jn = !1, Xa = !1, da = !1, wn = 0, Ye = 0, Qa = null, Uy = 0;
  function bl() {
    throw Error(y(321));
  }
  function Qi(l, t) {
    if (t === null) return !1;
    for (var u = 0; u < t.length && u < l.length; u++)
      if (!st(l[u], t[u])) return !1;
    return !0;
  }
  function Zi(l, t, u, a, e, n) {
    return su = n, Q = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, U.H = l === null || l.memoizedState === null ? pv : xv, da = !1, n = u(a, e), da = !1, Xa && (n = uv(
      t,
      u,
      a,
      e
    )), tv(l), n;
  }
  function tv(l) {
    U.H = lf;
    var t = vl !== null && vl.next !== null;
    if (su = 0, Dl = vl = Q = null, Jn = !1, Ye = 0, Qa = null, t) throw Error(y(300));
    l === null || Ml || (l = l.dependencies, l !== null && pn(l) && (Ml = !0));
  }
  function uv(l, t, u, a) {
    Q = l;
    var e = 0;
    do {
      if (Xa && (Qa = null), Ye = 0, Xa = !1, 25 <= e) throw Error(y(301));
      if (e += 1, Dl = vl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      U.H = py, n = t(u, a);
    } while (Xa);
    return n;
  }
  function Cy() {
    var l = U.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Be(t) : t, l = l.useState()[0], (vl !== null ? vl.memoizedState : null) !== l && (Q.flags |= 1024), t;
  }
  function Vi() {
    var l = wn !== 0;
    return wn = 0, l;
  }
  function Li(l, t, u) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~u;
  }
  function Ki(l) {
    if (Jn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Jn = !1;
    }
    su = 0, Dl = vl = Q = null, Xa = !1, Ye = wn = 0, Qa = null;
  }
  function wl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Dl === null ? Q.memoizedState = Dl = l : Dl = Dl.next = l, Dl;
  }
  function Al() {
    if (vl === null) {
      var l = Q.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = vl.next;
    var t = Dl === null ? Q.memoizedState : Dl.next;
    if (t !== null)
      Dl = t, vl = l;
    else {
      if (l === null)
        throw Q.alternate === null ? Error(y(467)) : Error(y(310));
      vl = l, l = {
        memoizedState: vl.memoizedState,
        baseState: vl.baseState,
        baseQueue: vl.baseQueue,
        queue: vl.queue,
        next: null
      }, Dl === null ? Q.memoizedState = Dl = l : Dl = Dl.next = l;
    }
    return Dl;
  }
  function Wn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Be(l) {
    var t = Ye;
    return Ye += 1, Qa === null && (Qa = []), l = Jo(Qa, l, t), t = Q, (Dl === null ? t.memoizedState : Dl.next) === null && (t = t.alternate, U.H = t === null || t.memoizedState === null ? pv : xv), l;
  }
  function $n(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Be(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === Hl) return Gl(l);
    }
    throw Error(y(438, String(l)));
  }
  function Ji(l) {
    var t = null, u = Q.updateQueue;
    if (u !== null && (t = u.memoCache), t == null) {
      var a = Q.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(e) {
          return e.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), u === null && (u = Wn(), Q.updateQueue = u), u.memoCache = t, u = t.data[t.index], u === void 0)
      for (u = t.data[t.index] = Array(l), a = 0; a < l; a++)
        u[a] = $u;
    return t.index++, u;
  }
  function du(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Fn(l) {
    var t = Al();
    return wi(t, vl, l);
  }
  function wi(l, t, u) {
    var a = l.queue;
    if (a === null) throw Error(y(311));
    a.lastRenderedReducer = u;
    var e = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (e !== null) {
        var f = e.next;
        e.next = n.next, n.next = f;
      }
      t.baseQueue = e = n, a.pending = null;
    }
    if (n = l.baseState, e === null) l.memoizedState = n;
    else {
      t = e.next;
      var i = f = null, c = null, m = t, g = !1;
      do {
        var E = m.lane & -536870913;
        if (E !== m.lane ? (W & E) === E : (su & E) === E) {
          var s = m.revertLane;
          if (s === 0)
            c !== null && (c = c.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }), E === ia && (g = !0);
          else if ((su & s) === s) {
            m = m.next, s === ia && (g = !0);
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
            }, c === null ? (i = c = E, f = n) : c = c.next = E, Q.lanes |= s, pu |= s;
          E = m.action, da && u(n, E), n = m.hasEagerState ? m.eagerState : u(n, E);
        } else
          s = {
            lane: E,
            revertLane: m.revertLane,
            gesture: m.gesture,
            action: m.action,
            hasEagerState: m.hasEagerState,
            eagerState: m.eagerState,
            next: null
          }, c === null ? (i = c = s, f = n) : c = c.next = s, Q.lanes |= E, pu |= E;
        m = m.next;
      } while (m !== null && m !== t);
      if (c === null ? f = n : c.next = i, !st(n, l.memoizedState) && (Ml = !0, g && (u = pa, u !== null)))
        throw u;
      l.memoizedState = n, l.baseState = f, l.baseQueue = c, a.lastRenderedState = n;
    }
    return e === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function Wi(l) {
    var t = Al(), u = t.queue;
    if (u === null) throw Error(y(311));
    u.lastRenderedReducer = l;
    var a = u.dispatch, e = u.pending, n = t.memoizedState;
    if (e !== null) {
      u.pending = null;
      var f = e = e.next;
      do
        n = l(n, f.action), f = f.next;
      while (f !== e);
      st(n, t.memoizedState) || (Ml = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), u.lastRenderedState = n;
    }
    return [n, a];
  }
  function av(l, t, u) {
    var a = Q, e = Al(), n = V;
    if (n) {
      if (u === void 0) throw Error(y(407));
      u = u();
    } else u = t();
    var f = !st(
      (vl || e).memoizedState,
      u
    );
    if (f && (e.memoizedState = u, Ml = !0), e = e.queue, ki(fv.bind(null, a, e, l), [
      l
    ]), l = e.getSnapshot !== t || f || Dl !== null && (Dl.memoizedState.tag & 1) !== 0, Za(
      l ? 9 : 8,
      { destroy: void 0 },
      nv.bind(null, a, e, u, t),
      null
    ), l) {
      if (a.flags |= 2048, ml === null) throw Error(y(349));
      n || (su & 127) !== 0 || ev(a, t, u);
    }
    return u;
  }
  function ev(l, t, u) {
    l.flags |= 16384, l = { getSnapshot: t, value: u }, t = Q.updateQueue, t === null ? (t = Wn(), Q.updateQueue = t, t.stores = [l]) : (u = t.stores, u === null ? t.stores = [l] : u.push(l));
  }
  function nv(l, t, u, a) {
    t.value = u, t.getSnapshot = a, iv(t) && cv(l);
  }
  function fv(l, t, u) {
    return u(function() {
      iv(t) && cv(l);
    });
  }
  function iv(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var u = t();
      return !st(l, u);
    } catch {
      return !0;
    }
  }
  function cv(l) {
    var t = ta(l, 2);
    t !== null && ut(t, l, 2);
  }
  function $i(l) {
    var t = wl();
    if (typeof l == "function") {
      var u = l;
      if (l = u(), da) {
        Eu(!0);
        try {
          u();
        } finally {
          Eu(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: du,
      lastRenderedState: l
    }, t;
  }
  function ov(l, t, u, a) {
    return l.baseState = u, wi(
      l,
      vl,
      typeof a == "function" ? a : du
    );
  }
  function Ry(l, t, u, a, e) {
    if (Pn(l)) throw Error(y(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: e,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          n.listeners.push(f);
        }
      };
      U.T !== null ? u(!0) : n.isTransition = !1, a(n), u = t.pending, u === null ? (n.next = t.pending = n, vv(t, n)) : (n.next = u.next, t.pending = u.next = n);
    }
  }
  function vv(l, t) {
    var u = t.action, a = t.payload, e = l.state;
    if (t.isTransition) {
      var n = U.T, f = {};
      f.types = n !== null ? n.types : null, U.T = f;
      try {
        var i = u(e, a), c = U.S;
        c !== null && c(f, i), sv(l, t, i);
      } catch (m) {
        Fi(l, t, m);
      } finally {
        n !== null && f.types !== null && (n.types = f.types), U.T = n;
      }
    } else
      try {
        n = u(e, a), sv(l, t, n);
      } catch (m) {
        Fi(l, t, m);
      }
  }
  function sv(l, t, u) {
    u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(
      function(a) {
        dv(l, t, a);
      },
      function(a) {
        return Fi(l, t, a);
      }
    ) : dv(l, t, u);
  }
  function dv(l, t, u) {
    t.status = "fulfilled", t.value = u, mv(t), l.state = u, t = l.pending, t !== null && (u = t.next, u === t ? l.pending = null : (u = u.next, t.next = u, vv(l, u)));
  }
  function Fi(l, t, u) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = u, mv(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function mv(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function yv(l, t) {
    return t;
  }
  function rv(l, t) {
    if (V) {
      var u = ml.formState;
      if (u !== null) {
        l: {
          var a = Q;
          if (V) {
            if (gl) {
              t: {
                for (var e = gl, n = Nt; e.nodeType !== 8; ) {
                  if (!n) {
                    e = null;
                    break t;
                  }
                  if (e = Mt(
                    e.nextSibling
                  ), e === null) {
                    e = null;
                    break t;
                  }
                }
                n = e.data, e = n === "F!" || n === "F" ? e : null;
              }
              if (e) {
                gl = Mt(
                  e.nextSibling
                ), a = e.data === "F!";
                break l;
              }
            }
            Au(a);
          }
          a = !1;
        }
        a && (t = u[0]);
      }
    }
    return u = wl(), u.memoizedState = u.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: yv,
      lastRenderedState: t
    }, u.queue = a, u = jv.bind(
      null,
      Q,
      a
    ), a.dispatch = u, a = $i(!1), n = uc.bind(
      null,
      Q,
      !1,
      a.queue
    ), a = wl(), e = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = e, u = Ry.bind(
      null,
      Q,
      e,
      n,
      u
    ), e.dispatch = u, a.memoizedState = l, [t, u, !1];
  }
  function hv(l) {
    var t = Al();
    return gv(t, vl, l);
  }
  function gv(l, t, u) {
    if (t = wi(
      l,
      t,
      yv
    )[0], l = Fn(du)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Be(t);
      } catch (f) {
        throw f === xa ? Xn : f;
      }
    else a = t;
    t = Al();
    var e = t.queue, n = e.dispatch;
    return u !== t.memoizedState && (Q.flags |= 2048, Za(
      9,
      { destroy: void 0 },
      Hy.bind(null, e, u),
      null
    )), [a, n, l];
  }
  function Hy(l, t) {
    l.action = t;
  }
  function Sv(l) {
    var t = Al(), u = vl;
    if (u !== null)
      return gv(t, u, l);
    Al(), t = t.memoizedState, u = Al();
    var a = u.queue.dispatch;
    return u.memoizedState = l, [t, a, !1];
  }
  function Za(l, t, u, a) {
    return l = { tag: l, create: u, deps: a, inst: t, next: null }, t = Q.updateQueue, t === null && (t = Wn(), Q.updateQueue = t), u = t.lastEffect, u === null ? t.lastEffect = l.next = l : (a = u.next, u.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Tv() {
    return Al().memoizedState;
  }
  function kn(l, t, u, a) {
    var e = wl();
    Q.flags |= l, e.memoizedState = Za(
      1 | t,
      { destroy: void 0 },
      u,
      a === void 0 ? null : a
    );
  }
  function In(l, t, u, a) {
    var e = Al();
    a = a === void 0 ? null : a;
    var n = e.memoizedState.inst;
    vl !== null && a !== null && Qi(a, vl.memoizedState.deps) ? e.memoizedState = Za(t, n, u, a) : (Q.flags |= l, e.memoizedState = Za(
      1 | t,
      n,
      u,
      a
    ));
  }
  function Ev(l, t) {
    kn(8390656, 8, l, t);
  }
  function ki(l, t) {
    In(2048, 8, l, t);
  }
  function qy(l) {
    Q.flags |= 4;
    var t = Q.updateQueue;
    if (t === null)
      t = Wn(), Q.updateQueue = t, t.events = [l];
    else {
      var u = t.events;
      u === null ? t.events = [l] : u.push(l);
    }
  }
  function bv(l) {
    var t = Al().memoizedState;
    return qy({ ref: t, nextImpl: l }), function() {
      if ((al & 2) !== 0) throw Error(y(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function zv(l, t) {
    return In(4, 2, l, t);
  }
  function _v(l, t) {
    return In(4, 4, l, t);
  }
  function Ov(l, t) {
    if (typeof t == "function") {
      l = l();
      var u = t(l);
      return function() {
        typeof u == "function" ? u() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function Av(l, t, u) {
    u = u != null ? u.concat([l]) : null, In(4, 4, Ov.bind(null, t, l), u);
  }
  function Ii() {
  }
  function Nv(l, t) {
    var u = Al();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    return t !== null && Qi(t, a[1]) ? a[0] : (u.memoizedState = [l, t], l);
  }
  function Dv(l, t) {
    var u = Al();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    if (t !== null && Qi(t, a[1]))
      return a[0];
    if (a = l(), da) {
      Eu(!0);
      try {
        l();
      } finally {
        Eu(!1);
      }
    }
    return u.memoizedState = [a, t], a;
  }
  function Pi(l, t, u) {
    return u === void 0 || (su & 1073741824) !== 0 && (W & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = u, l = ps(), Q.lanes |= l, pu |= l, u);
  }
  function Mv(l, t, u, a) {
    return st(u, t) ? u : Ru.current !== null ? (l = Pi(l, u, a), st(l, t) || (Ml = !0), l) : (su & 106) === 0 || (su & 1073741824) !== 0 && (W & 261930) === 0 ? (Ml = !0, l.memoizedState = u) : (l = ps(), Q.lanes |= l, pu |= l, t);
  }
  function Uv(l, t, u, a, e) {
    var n = G.p;
    G.p = n !== 0 && 8 > n ? n : 8;
    var f = U.T, i = {};
    i.types = f !== null ? f.types : null, U.T = i, uc(l, !1, t, u);
    try {
      var c = e(), m = U.S;
      if (m !== null && m(i, c), c !== null && typeof c == "object" && typeof c.then == "function") {
        var g = My(
          c,
          a
        );
        pe(
          l,
          t,
          g,
          ht(l)
        );
      } else
        pe(
          l,
          t,
          a,
          ht(l)
        );
    } catch (E) {
      pe(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: E },
        ht()
      );
    } finally {
      G.p = n, f !== null && i.types !== null && (f.types = i.types), U.T = f;
    }
  }
  function jy() {
  }
  function lc(l, t, u, a) {
    if (l.tag !== 5) throw Error(y(476));
    var e = Cv(l).queue;
    Uv(
      l,
      e,
      t,
      tu,
      u === null ? jy : function() {
        return Rv(l), u(a);
      }
    );
  }
  function Cv(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: tu,
      baseState: tu,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: du,
        lastRenderedState: tu
      },
      next: null
    };
    var u = {};
    return t.next = {
      memoizedState: u,
      baseState: u,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: du,
        lastRenderedState: u
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Rv(l) {
    var t = Cv(l);
    t.next === null && (t = l.alternate.memoizedState), pe(
      l,
      t.next.queue,
      {},
      ht()
    );
  }
  function tc() {
    return Gl(ie);
  }
  function Hv() {
    return Al().memoizedState;
  }
  function qv() {
    return Al().memoizedState;
  }
  function Yy(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var u = ht();
          l = Uu(u);
          var a = Cu(t, l, u);
          a !== null && (ut(a, t, u), Re(a, t, u)), t = { cache: Ui() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function By(l, t, u) {
    var a = ht();
    u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l) ? Yv(t, u) : (u = Ei(l, t, u, a), u !== null && (ut(u, l, a), Bv(u, t, a)));
  }
  function jv(l, t, u) {
    var a = ht();
    pe(l, t, u, a);
  }
  function pe(l, t, u, a) {
    var e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Pn(l)) Yv(t, e);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var f = t.lastRenderedState, i = n(f, u);
          if (e.hasEagerState = !0, e.eagerState = i, st(i, f))
            return Cn(l, t, e, 0), ml === null && Un(), !1;
        } catch {
        }
      if (u = Ei(l, t, e, a), u !== null)
        return ut(u, l, a), Bv(u, t, a), !0;
    }
    return !1;
  }
  function uc(l, t, u, a) {
    if (a = {
      lane: 2,
      revertLane: Jc(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l)) {
      if (t) throw Error(y(479));
    } else
      t = Ei(
        l,
        u,
        a,
        2
      ), t !== null && ut(t, l, 2);
  }
  function Pn(l) {
    var t = l.alternate;
    return l === Q || t !== null && t === Q;
  }
  function Yv(l, t) {
    Xa = Jn = !0;
    var u = l.pending;
    u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t;
  }
  function Bv(l, t, u) {
    if ((u & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, B0(l, u);
    }
  }
  var lf = {
    readContext: Gl,
    use: $n,
    useCallback: bl,
    useContext: bl,
    useEffect: bl,
    useImperativeHandle: bl,
    useLayoutEffect: bl,
    useInsertionEffect: bl,
    useMemo: bl,
    useReducer: bl,
    useRef: bl,
    useState: bl,
    useDebugValue: bl,
    useDeferredValue: bl,
    useTransition: bl,
    useSyncExternalStore: bl,
    useId: bl,
    useHostTransitionStatus: bl,
    useFormState: bl,
    useActionState: bl,
    useOptimistic: bl,
    useMemoCache: bl,
    useCacheRefresh: bl,
    useEffectEvent: bl
  }, pv = {
    readContext: Gl,
    use: $n,
    useCallback: function(l, t) {
      return wl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Gl,
    useEffect: Ev,
    useImperativeHandle: function(l, t, u) {
      u = u != null ? u.concat([l]) : null, kn(
        4194308,
        4,
        Ov.bind(null, t, l),
        u
      );
    },
    useLayoutEffect: function(l, t) {
      return kn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      kn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var u = wl();
      t = t === void 0 ? null : t;
      var a = l();
      if (da) {
        Eu(!0);
        try {
          l();
        } finally {
          Eu(!1);
        }
      }
      return u.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, u) {
      var a = wl();
      if (u !== void 0) {
        var e = u(t);
        if (da) {
          Eu(!0);
          try {
            u(t);
          } finally {
            Eu(!1);
          }
        }
      } else e = t;
      return a.memoizedState = a.baseState = e, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: e
      }, a.queue = l, l = l.dispatch = By.bind(
        null,
        Q,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = wl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = $i(l);
      var t = l.queue, u = jv.bind(null, Q, t);
      return t.dispatch = u, [l.memoizedState, u];
    },
    useDebugValue: Ii,
    useDeferredValue: function(l, t) {
      var u = wl();
      return Pi(u, l, t);
    },
    useTransition: function() {
      var l = $i(!1);
      return l = Uv.bind(
        null,
        Q,
        l.queue,
        !0,
        !1
      ), wl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, u) {
      var a = Q, e = wl();
      if (V) {
        if (u === void 0)
          throw Error(y(407));
        u = u();
      } else {
        if (u = t(), ml === null)
          throw Error(y(349));
        (W & 127) !== 0 || ev(a, t, u);
      }
      e.memoizedState = u;
      var n = { value: u, getSnapshot: t };
      return e.queue = n, Ev(fv.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Za(
        9,
        { destroy: void 0 },
        nv.bind(
          null,
          a,
          n,
          u,
          t
        ),
        null
      ), u;
    },
    useId: function() {
      var l = wl(), t = ml.identifierPrefix;
      if (V) {
        var u = Kt, a = Lt;
        u = (a & ~(1 << 32 - ot(a) - 1)).toString(32) + u, t = "_" + t + "R_" + u, u = wn++, 0 < u && (t += "H" + u.toString(32)), t += "_";
      } else
        u = Uy++, t = "_" + t + "r_" + u.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: tc,
    useFormState: rv,
    useActionState: rv,
    useOptimistic: function(l) {
      var t = wl();
      t.memoizedState = t.baseState = l;
      var u = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = u, t = uc.bind(
        null,
        Q,
        !0,
        u
      ), u.dispatch = t, [l, t];
    },
    useMemoCache: Ji,
    useCacheRefresh: function() {
      return wl().memoizedState = Yy.bind(
        null,
        Q
      );
    },
    useEffectEvent: function(l) {
      var t = wl(), u = { impl: l };
      return t.memoizedState = u, function() {
        if ((al & 2) !== 0)
          throw Error(y(440));
        return u.impl.apply(void 0, arguments);
      };
    }
  }, xv = {
    readContext: Gl,
    use: $n,
    useCallback: Nv,
    useContext: Gl,
    useEffect: ki,
    useImperativeHandle: Av,
    useInsertionEffect: zv,
    useLayoutEffect: _v,
    useMemo: Dv,
    useReducer: Fn,
    useRef: Tv,
    useState: function() {
      return Fn(du);
    },
    useDebugValue: Ii,
    useDeferredValue: function(l, t) {
      var u = Al();
      return Mv(
        u,
        vl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Fn(du)[0], t = Al().memoizedState;
      return [
        typeof l == "boolean" ? l : Be(l),
        t
      ];
    },
    useSyncExternalStore: av,
    useId: Hv,
    useHostTransitionStatus: tc,
    useFormState: hv,
    useActionState: hv,
    useOptimistic: function(l, t) {
      var u = Al();
      return ov(u, vl, l, t);
    },
    useMemoCache: Ji,
    useCacheRefresh: qv,
    useEffectEvent: bv
  }, py = {
    readContext: Gl,
    use: $n,
    useCallback: Nv,
    useContext: Gl,
    useEffect: ki,
    useImperativeHandle: Av,
    useInsertionEffect: zv,
    useLayoutEffect: _v,
    useMemo: Dv,
    useReducer: Wi,
    useRef: Tv,
    useState: function() {
      return Wi(du);
    },
    useDebugValue: Ii,
    useDeferredValue: function(l, t) {
      var u = Al();
      return vl === null ? Pi(u, l, t) : Mv(
        u,
        vl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Wi(du)[0], t = Al().memoizedState;
      return [
        typeof l == "boolean" ? l : Be(l),
        t
      ];
    },
    useSyncExternalStore: av,
    useId: Hv,
    useHostTransitionStatus: tc,
    useFormState: Sv,
    useActionState: Sv,
    useOptimistic: function(l, t) {
      var u = Al();
      return vl !== null ? ov(u, vl, l, t) : (u.baseState = l, [l, u.queue.dispatch]);
    },
    useMemoCache: Ji,
    useCacheRefresh: qv,
    useEffectEvent: bv
  };
  function ac(l, t, u, a) {
    t = l.memoizedState, u = u(a, t), u = u == null ? t : K({}, t, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u);
  }
  var ec = {
    enqueueSetState: function(l, t, u) {
      l = l._reactInternals;
      var a = ht(), e = Uu(a);
      e.payload = t, u != null && (e.callback = u), t = Cu(l, e, a), t !== null && (ut(t, l, a), Re(t, l, a));
    },
    enqueueReplaceState: function(l, t, u) {
      l = l._reactInternals;
      var a = ht(), e = Uu(a);
      e.tag = 1, e.payload = t, u != null && (e.callback = u), t = Cu(l, e, a), t !== null && (ut(t, l, a), Re(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var u = ht(), a = Uu(u);
      a.tag = 2, t != null && (a.callback = t), t = Cu(l, a, u), t !== null && (ut(t, l, u), Re(t, l, u));
    }
  };
  function Gv(l, t, u, a, e, n, f) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, f) : t.prototype && t.prototype.isPureReactComponent ? !_e(u, a) || !_e(e, n) : !0;
  }
  function Xv(l, t, u, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(u, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(u, a), t.state !== l && ec.enqueueReplaceState(t, t.state, null);
  }
  function ma(l, t) {
    var u = t;
    if ("ref" in t) {
      u = {};
      for (var a in t)
        a !== "ref" && (u[a] = t[a]);
    }
    if (l = l.defaultProps) {
      u === t && (u = K({}, u));
      for (var e in l)
        u[e] === void 0 && (u[e] = l[e]);
    }
    return u;
  }
  function Qv(l) {
    Mn(l);
  }
  function Zv(l) {
    console.error(l);
  }
  function Vv(l) {
    Mn(l);
  }
  function tf(l, t) {
    try {
      var u = l.onUncaughtError;
      u(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Lv(l, t, u) {
    try {
      var a = l.onCaughtError;
      a(u.value, {
        componentStack: u.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function nc(l, t, u) {
    return u = Uu(u), u.tag = 3, u.payload = { element: null }, u.callback = function() {
      tf(l, t);
    }, u;
  }
  function Kv(l) {
    return l = Uu(l), l.tag = 3, l;
  }
  function Jv(l, t, u, a) {
    var e = u.type.getDerivedStateFromError;
    if (typeof e == "function") {
      var n = a.value;
      l.payload = function() {
        return e(n);
      }, l.callback = function() {
        Lv(t, u, a);
      };
    }
    var f = u.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (l.callback = function() {
      Lv(t, u, a), typeof e != "function" && (xu === null ? xu = /* @__PURE__ */ new Set([this]) : xu.add(this));
      var i = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: i !== null ? i : ""
      });
    });
  }
  function xy(l, t, u, a, e) {
    if (u.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = u.alternate, t !== null && na(
        t,
        u,
        e,
        !0
      ), u = Xl.current, u !== null) {
        switch (u.tag) {
          case 31:
          case 13:
          case 19:
            return Kl === null ? _f() : u.alternate === null && zl === 0 && (zl = 3), u.flags &= -257, u.flags |= 65536, u.lanes = e, a === Qn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? u.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Vc(l, a, e)), !1;
          case 22:
            return u.flags |= 65536, a === Qn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, u.updateQueue = t) : (u = t.retryQueue, u === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : u.add(a)), Vc(l, a, e)), !1;
        }
        throw Error(y(435, u.tag));
      }
      return Vc(l, a, e), _f(), !1;
    }
    if (V)
      return t = Xl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = e, a !== Ai && (l = Error(y(422), { cause: a }), Ne(_t(l, u)))) : (a !== Ai && (t = Error(y(423), {
        cause: a
      }), Ne(
        _t(t, u)
      )), l = l.current.alternate, l.flags |= 65536, e &= -e, l.lanes |= e, a = _t(a, u), e = nc(
        l.stateNode,
        a,
        e
      ), Yi(l, e), zl !== 4 && (zl = 2)), !1;
    var n = Error(y(520), { cause: a });
    if (n = _t(n, u), Ke === null ? Ke = [n] : Ke.push(n), zl !== 4 && (zl = 2), t === null) return !0;
    a = _t(a, u), u = t;
    do {
      switch (u.tag) {
        case 3:
          return u.flags |= 65536, l = e & -e, u.lanes |= l, l = nc(u.stateNode, a, l), Yi(u, l), !1;
        case 1:
          if (t = u.type, n = u.stateNode, (u.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (xu === null || !xu.has(n))))
            return u.flags |= 65536, e &= -e, u.lanes |= e, e = Kv(e), Jv(
              e,
              l,
              u,
              a
            ), Yi(u, e), !1;
          break;
        case 22:
          if (u.memoizedState !== null)
            return u.flags |= 65536, !1;
      }
      u = u.return;
    } while (u !== null);
    return !1;
  }
  var fc = Error(y(461)), Ml = !1;
  function Cl(l, t, u, a) {
    t.child = l === null ? Fo(t, null, u, a) : sa(
      t,
      l.child,
      u,
      a
    );
  }
  function wv(l, t, u, a, e) {
    u = u.render;
    var n = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var i in a)
        i !== "ref" && (f[i] = a[i]);
    } else f = a;
    return fa(t), a = Zi(
      l,
      t,
      u,
      f,
      n,
      e
    ), i = Vi(), l !== null && !Ml ? (Li(l, t, e), mu(l, t, e)) : (V && i && jn(t), t.flags |= 1, Cl(l, t, a, e), t.child);
  }
  function Wv(l, t, u, a, e) {
    if (l === null) {
      var n = u.type;
      return typeof n == "function" && !bi(n) && n.defaultProps === void 0 && u.compare === null ? (t.tag = 15, t.type = n, $v(
        l,
        t,
        n,
        a,
        e
      )) : (l = Hn(
        u.type,
        null,
        a,
        t,
        t.mode,
        e
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !yc(l, e)) {
      var f = n.memoizedProps;
      if (u = u.compare, u = u !== null ? u : _e, u(f, a) && l.ref === t.ref)
        return mu(l, t, e);
    }
    return t.flags |= 1, l = iu(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function $v(l, t, u, a, e) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (_e(n, a) && l.ref === t.ref)
        if (Ml = !1, t.pendingProps = a = n, yc(l, e))
          (l.flags & 131072) !== 0 && (Ml = !0);
        else
          return t.lanes = l.lanes, mu(l, t, e);
    }
    return ic(
      l,
      t,
      u,
      a,
      e
    );
  }
  function Fv(l, t, u, a) {
    var e = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | u : u, l !== null) {
          for (a = t.child = l.child, e = 0; a !== null; )
            e = e | a.lanes | a.childLanes, a = a.sibling;
          a = e & ~n;
        } else a = 0, t.child = null;
        return kv(
          l,
          t,
          n,
          u,
          a
        );
      }
      if ((u & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Gn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? Po(t, n) : pi(), lv(t);
      else
        return a = t.lanes = 536870912, kv(
          l,
          t,
          n !== null ? n.baseLanes | u : u,
          u,
          a
        );
    } else
      n !== null ? (Gn(t, n.cachePool), Po(t, n), qu(), t.memoizedState = null) : (l !== null && Gn(t, null), pi(), qu());
    return Cl(l, t, e, u), t.child;
  }
  function xe(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function kv(l, t, u, a, e) {
    var n = Ri();
    return n = n === null ? null : { parent: Nl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: u,
      cachePool: n
    }, l !== null && Gn(t, null), pi(), lv(t), l !== null && na(l, t, a, !0), t.childLanes = e, null;
  }
  function uf(l, t) {
    return t = af(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Iv(l, t, u) {
    return sa(t, l.child, null, u), l = uf(t, t.pendingProps), l.flags |= 2, dt(t), t.memoizedState = null, l;
  }
  function Gy(l, t, u) {
    var a = t.pendingProps, e = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (V) {
        if (a.mode === "hidden")
          return l = uf(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, xe(null, l);
        if (Gi(t), (l = gl) ? (l = Od(
          l,
          Nt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: _u !== null ? { id: Lt, overflow: Kt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Yo(l), u.return = t, t.child = u, jl = t, gl = null)) : l = null, l === null) throw Au(t);
        return t.lanes = 536870912, null;
      }
      return uf(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var f = n.dehydrated;
      if (Gi(t), e)
        if (t.flags & 256)
          t.flags &= -257, t = Iv(
            l,
            t,
            u
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(y(558));
      else if (Ml || na(l, t, u, !1), e = (u & l.childLanes) !== 0, Ml || e) {
        if (Ru.current === null) {
          if (a = ml, a !== null && (f = p0(a, u), f !== 0 && f !== n.retryLane))
            throw n.retryLane = f, ta(l, f), ut(a, l, f), fc;
          _f();
        }
        t = Iv(
          l,
          t,
          u
        );
      } else
        l = n.treeContext, gl = Mt(f.nextSibling), jl = t, V = !0, Ou = null, Nt = !1, l !== null && xo(t, l), t = uf(t, a), t.flags |= 134221824;
      return t;
    }
    return l = iu(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Va(l, t) {
    var u = t.ref;
    if (u === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof u != "function" && typeof u != "object")
        throw Error(y(284));
      (l === null || l.ref !== u) && (t.flags |= 4194816);
    }
  }
  function ic(l, t, u, a, e) {
    return fa(t), u = Zi(
      l,
      t,
      u,
      a,
      void 0,
      e
    ), a = Vi(), l !== null && !Ml ? (Li(l, t, e), mu(l, t, e)) : (V && a && jn(t), t.flags |= 1, Cl(l, t, u, e), t.child);
  }
  function Pv(l, t, u, a, e, n) {
    return fa(t), t.updateQueue = null, u = uv(
      t,
      a,
      u,
      e
    ), tv(l), a = Vi(), l !== null && !Ml ? (Li(l, t, n), mu(l, t, n)) : (V && a && jn(t), t.flags |= 1, Cl(l, t, u, n), t.child);
  }
  function ls(l, t, u, a, e) {
    if (fa(t), t.stateNode === null) {
      var n = qa, f = u.contextType;
      typeof f == "object" && f !== null && (n = Gl(f)), n = new u(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ec, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, qi(t), f = u.contextType, n.context = typeof f == "object" && f !== null ? Gl(f) : qa, n.state = t.memoizedState, f = u.getDerivedStateFromProps, typeof f == "function" && (ac(
        t,
        u,
        f,
        a
      ), n.state = t.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (f = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), f !== n.state && ec.enqueueReplaceState(n, n.state, null), qe(t, a, n, e), He(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var i = t.memoizedProps, c = ma(u, i);
      n.props = c;
      var m = n.context, g = u.contextType;
      f = qa, typeof g == "object" && g !== null && (f = Gl(g));
      var E = u.getDerivedStateFromProps;
      g = typeof E == "function" || typeof n.getSnapshotBeforeUpdate == "function", i = t.pendingProps !== i, g || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i || m !== f) && Xv(
        t,
        n,
        a,
        f
      ), Mu = !1;
      var s = t.memoizedState;
      n.state = s, qe(t, a, n, e), He(), m = t.memoizedState, i || s !== m || Mu ? (typeof E == "function" && (ac(
        t,
        u,
        E,
        a
      ), m = t.memoizedState), (c = Mu || Gv(
        t,
        u,
        c,
        a,
        s,
        m,
        f
      )) ? (g || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = m), n.props = a, n.state = m, n.context = f, a = c) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, ji(l, t), f = t.memoizedProps, g = ma(u, f), n.props = g, E = t.pendingProps, s = n.context, m = u.contextType, c = qa, typeof m == "object" && m !== null && (c = Gl(m)), i = u.getDerivedStateFromProps, (m = typeof i == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f !== E || s !== c) && Xv(
        t,
        n,
        a,
        c
      ), Mu = !1, s = t.memoizedState, n.state = s, qe(t, a, n, e), He();
      var h = t.memoizedState;
      f !== E || s !== h || Mu || l !== null && l.dependencies !== null && pn(l.dependencies) ? (typeof i == "function" && (ac(
        t,
        u,
        i,
        a
      ), h = t.memoizedState), (g = Mu || Gv(
        t,
        u,
        g,
        a,
        s,
        h,
        c
      ) || l !== null && l.dependencies !== null && pn(l.dependencies)) ? (m || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, h, c), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        h,
        c
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = h), n.props = a, n.state = h, n.context = c, a = g) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Va(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, u = a && typeof u.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = sa(
      t,
      l.child,
      null,
      e
    ), t.child = sa(
      t,
      null,
      u,
      e
    )) : Cl(l, t, u, e), t.memoizedState = n.state, l = t.child) : l = mu(
      l,
      t,
      e
    ), l;
  }
  function ts(l, t, u, a) {
    return aa(), t.flags |= 256, Cl(l, t, u, a), t.child;
  }
  var cc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function oc(l) {
    return { baseLanes: l, cachePool: Lo() };
  }
  function vc(l, t, u) {
    return l = l !== null ? l.childLanes & ~u : 0, t && (l |= rt), l;
  }
  function us(l, t, u) {
    var a = t.pendingProps, e = !1, n = (t.flags & 128) !== 0, f;
    if ((f = n) || (f = l !== null && l.memoizedState === null ? !1 : (Ql.current & 2) !== 0), f && (e = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (V) {
        if (e ? Hu(t) : qu(), (l = gl) ? (l = Od(
          l,
          Nt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: _u !== null ? { id: Lt, overflow: Kt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Yo(l), u.return = t, t.child = u, jl = t, gl = null)) : l = null, l === null) throw Au(t);
        return o0(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, e ? (qu(), e = t.mode, n = af(
        { mode: "hidden", children: n },
        e
      ), a = ua(
        a,
        e,
        u,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = oc(u), a.childLanes = vc(
        l,
        f,
        u
      ), t.memoizedState = cc, xe(null, a)) : (Hu(t), sc(t, n));
    }
    var i = l.memoizedState;
    if (i !== null) {
      var c = i.dehydrated;
      if (c !== null)
        return Xy(
          l,
          t,
          n,
          f,
          a,
          c,
          i,
          u
        );
    }
    return e ? (qu(), e = a.fallback, n = t.mode, i = l.child, c = i.sibling, a = iu(i, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = i.subtreeFlags & 1206910976, c !== null ? e = iu(c, e) : (e = ua(
      e,
      n,
      u,
      null
    ), e.flags |= 2), e.return = t, a.return = t, a.sibling = e, t.child = a, xe(null, a), a = t.child, e = l.child.memoizedState, e === null ? e = oc(u) : (n = e.cachePool, n !== null ? (i = Nl._currentValue, n = n.parent !== i ? { parent: i, pool: i } : n) : n = Lo(), e = {
      baseLanes: e.baseLanes | u,
      cachePool: n
    }), a.memoizedState = e, a.childLanes = vc(
      l,
      f,
      u
    ), t.memoizedState = cc, xe(l.child, a)) : (Hu(t), u = l.child, l = u.sibling, u = iu(u, {
      mode: "visible",
      children: a.children
    }), u.return = t, u.sibling = null, l !== null && (f = t.deletions, f === null ? (t.deletions = [l], t.flags |= 16) : f.push(l)), t.child = u, t.memoizedState = null, u);
  }
  function sc(l, t) {
    return t = af(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function af(l, t) {
    return l = Il(22, l, null, t), l.lanes = 0, l;
  }
  function ef(l, t, u) {
    return sa(t, l.child, null, u), l = sc(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Xy(l, t, u, a, e, n, f, i) {
    if (u)
      return t.flags & 256 ? (Hu(t), t.flags &= -257, ef(
        l,
        t,
        i
      )) : t.memoizedState !== null ? (qu(), t.child = l.child, t.flags |= 128, null) : (qu(), n = e.fallback, f = t.mode, e = af(
        { mode: "visible", children: e.children },
        f
      ), n = ua(
        n,
        f,
        i,
        null
      ), n.flags |= 2, e.return = t, n.return = t, e.sibling = n, t.child = e, sa(t, l.child, null, i), e = t.child, e.memoizedState = oc(i), e.childLanes = vc(
        l,
        a,
        i
      ), t.memoizedState = cc, xe(null, e));
    if (Hu(t), o0(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var c = a.dgst;
      return a = c, a !== "" && (e = Error(y(419)), e.stack = "", e.digest = a, Ne({ value: e, source: null, stack: null })), ef(
        l,
        t,
        i
      );
    }
    if (Ml || na(l, t, i, !1), a = (i & l.childLanes) !== 0, Ml || a) {
      if (Ru.current !== null)
        return ef(
          l,
          t,
          i
        );
      if (a = ml, a !== null && (e = p0(
        a,
        i
      ), e !== 0 && e !== f.retryLane))
        throw f.retryLane = e, ta(l, e), ut(a, l, e), fc;
      return c0(n) || _f(), ef(
        l,
        t,
        i
      );
    }
    return c0(n) ? (t.flags |= 192, t.child = l.child, null) : (l = f.treeContext, gl = Mt(n.nextSibling), jl = t, V = !0, Ou = null, Nt = !1, l !== null && xo(t, l), t = sc(
      t,
      e.children
    ), t.flags |= 134221824, t);
  }
  function as(l, t, u) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Bn(l.return, t, u);
  }
  function es(l) {
    for (var t = null; l !== null; ) {
      var u = l.alternate;
      u !== null && Kn(u) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function nf(l, t, u, a, e, n) {
    var f = l.memoizedState;
    f === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: u,
      tailMode: e,
      treeForkCount: n
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = u, f.tailMode = e, f.treeForkCount = n);
  }
  function dc(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var u = t.sibling;
      t.sibling = l.child, l.child = t, t = u;
    }
  }
  function mc(l, t, u) {
    var a = t.pendingProps, e = a.revealOrder, n = a.tail;
    a = a.children;
    var f = Ql.current;
    if (t.flags & 128)
      return je(t, f), null;
    var i = (f & 2) !== 0;
    if (i ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, je(t, f), e === "backwards" && l !== null ? (dc(l), Cl(l, t, a, u), dc(l)) : Cl(l, t, a, u), a = V ? Ae : 0, !i && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && as(l, u, t);
        else if (l.tag === 19)
          as(l, u, t);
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
    switch (e) {
      case "backwards":
        u = es(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null, dc(t)), nf(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (u = null, e = t.child, t.child = null; e !== null; ) {
          if (l = e.alternate, l !== null && Kn(l) === null) {
            t.child = e;
            break;
          }
          l = e.sibling, e.sibling = u, u = e, e = l;
        }
        nf(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "together":
        nf(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        u = es(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null), nf(
          t,
          !1,
          e,
          u,
          n,
          a
        );
    }
    return t.child;
  }
  function ns(l, t, u) {
    var a = t.pendingProps;
    return Nu(t, t.type, a.value), Cl(l, t, a.children, u), t.child;
  }
  function mu(l, t, u) {
    if (l !== null && (t.dependencies = l.dependencies), pu |= t.lanes, (u & t.childLanes) === 0)
      if (l !== null) {
        if (na(
          l,
          t,
          u,
          !1
        ), (u & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(y(153));
    if (t.child !== null) {
      for (l = t.child, u = iu(l, l.pendingProps), t.child = u, u.return = t; l.sibling !== null; )
        l = l.sibling, u = u.sibling = iu(l, l.pendingProps), u.return = t;
      u.sibling = null;
    }
    return t.child;
  }
  function yc(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && pn(l)));
  }
  function Qy(l, t, u) {
    switch (t.tag) {
      case 3:
        vn(t, t.stateNode.containerInfo), Nu(t, Nl, l.memoizedState.cache), aa();
        break;
      case 27:
      case 5:
        Qf(t);
        break;
      case 4:
        vn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Nu(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Gi(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Hu(t), t.flags |= 128, null;
          a = na(
            l,
            t,
            u,
            !1
          );
          var e = t.child.childLanes;
          return a || (u & e) !== 0 ? us(l, t, u) : (Hu(t), l = mu(
            l,
            t,
            u
          ), l !== null ? l.sibling : null);
        }
        Hu(t);
        break;
      case 19:
        if (t.flags & 128)
          return mc(
            l,
            t,
            u
          );
        if (e = (l.flags & 128) !== 0, a = (u & t.childLanes) !== 0, a || (na(
          l,
          t,
          u,
          !1
        ), a = (u & t.childLanes) !== 0), e) {
          if (a)
            return mc(
              l,
              t,
              u
            );
          t.flags |= 128;
        }
        if (e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null, e.lastEffect = null), je(t, Ql.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Fv(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        Nu(t, Nl, l.memoizedState.cache);
    }
    return mu(l, t, u);
  }
  function fs(l, t, u) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ml = !0;
      else {
        if (!yc(l, u) && (t.flags & 128) === 0)
          return Ml = !1, Qy(
            l,
            t,
            u
          );
        Ml = (l.flags & 131072) !== 0;
      }
    else
      Ml = !1, V && (t.flags & 1048576) !== 0 && po(t, Ae, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = oa(t.elementType), t.type = l, typeof l == "function")
            bi(l) ? (a = ma(l, a), t.tag = 1, t = ls(
              null,
              t,
              l,
              a,
              u
            )) : (t.tag = 0, t = ic(
              null,
              t,
              l,
              a,
              u
            ));
          else {
            if (l != null) {
              var e = l.$$typeof;
              if (e === O) {
                t.tag = 11, t = wv(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === dl) {
                t.tag = 14, t = Wv(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === Hl) {
                t.tag = 10, t.type = l, t = ns(
                  null,
                  t,
                  u
                );
                break l;
              }
            }
            throw t = P(l) || l, Error(y(306, t, ""));
          }
        }
        return t;
      case 0:
        return ic(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 1:
        return a = t.type, e = ma(
          a,
          t.pendingProps
        ), ls(
          l,
          t,
          a,
          e,
          u
        );
      case 3:
        l: {
          if (vn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(y(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          e = n.element, ji(l, t), qe(t, a, null, u);
          var f = t.memoizedState;
          if (a = f.cache, Nu(t, Nl, a), a !== n.cache && Mi(
            t,
            [Nl],
            u,
            !0
          ), He(), a = f.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = ts(
                l,
                t,
                a,
                u
              );
              break l;
            } else if (a !== e) {
              e = _t(
                Error(y(424)),
                t
              ), Ne(e), t = ts(
                l,
                t,
                a,
                u
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, gl = Mt(l.firstChild), jl = t, V = !0, Ou = null, Nt = !0, u = Fo(
                t,
                null,
                a,
                u
              ), t.child = u; u; )
                u.flags = u.flags & -3 | 134221824, u = u.sibling;
          else {
            if (aa(), a === e) {
              t = mu(
                l,
                t,
                u
              );
              break l;
            }
            Cl(l, t, a, u);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Va(l, t), l === null ? (u = Rd(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = u : V || (t.stateNode = vd(
          t.type,
          t.pendingProps,
          Su.current,
          t
        )) : t.memoizedState = Rd(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Qf(t), l === null && V && (a = t.stateNode = Dd(
          t.type,
          t.pendingProps,
          Su.current
        ), jl = t, Nt = !0, e = gl, Qu(t.type) ? (v0 = e, gl = Mt(a.firstChild)) : gl = e), Cl(
          l,
          t,
          t.pendingProps.children,
          u
        ), Va(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && V && ((e = a = gl) && (a = Yr(
          a,
          t.type,
          t.pendingProps,
          Nt
        ), a !== null ? (t.stateNode = a, jl = t, gl = Mt(a.firstChild), Nt = !1, e = !0) : e = !1), e || Au(t)), Qf(t), e = t.type, n = t.pendingProps, f = l !== null ? l.memoizedProps : null, a = n.children, t0(e, n) ? a = null : f !== null && t0(e, f) && (t.flags |= 32), t.memoizedState !== null && (e = Zi(
          l,
          t,
          Cy,
          null,
          null,
          u
        ), ie._currentValue = e), Va(l, t), Cl(l, t, a, u), t.child;
      case 6:
        return l === null && V && ((l = u = gl) && (u = Br(
          u,
          t.pendingProps,
          Nt
        ), u !== null ? (t.stateNode = u, jl = t, gl = null, l = !0) : l = !1), l || Au(t)), null;
      case 13:
        return us(l, t, u);
      case 4:
        return vn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = sa(
          t,
          null,
          a,
          u
        ) : Cl(l, t, a, u), t.child;
      case 11:
        return wv(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 7:
        return a = t.pendingProps, Va(l, t), Cl(l, t, a, u), t.child;
      case 8:
        return Cl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 12:
        return Cl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 10:
        return ns(l, t, u);
      case 9:
        return e = t.type._context, a = t.pendingProps.children, fa(t), e = Gl(e), a = a(e), t.flags |= 1, Cl(l, t, a, u), t.child;
      case 14:
        return Wv(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 15:
        return $v(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 19:
        return mc(l, t, u);
      case 31:
        return Gy(l, t, u);
      case 22:
        return Fv(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        return fa(t), a = Gl(Nl), l === null ? (e = Ri(), e === null && (e = ml, n = Ui(), e.pooledCache = n, n.refCount++, n !== null && (e.pooledCacheLanes |= u), e = n), t.memoizedState = { parent: a, cache: e }, qi(t), Nu(t, Nl, e)) : ((l.lanes & u) !== 0 && (ji(l, t), qe(t, null, null, u), He()), e = l.memoizedState, n = t.memoizedState, e.parent !== a ? (e = { parent: a, cache: a }, t.memoizedState = e, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = e), Nu(t, Nl, a)) : (a = n.cache, Nu(t, Nl, a), a !== e.cache && Mi(
          t,
          [Nl],
          u,
          !0
        ))), Cl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : V && jn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Va(l, t), Cl(l, t, a.children, u), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(y(156, t.tag));
  }
  function yu(l) {
    l.flags |= 4;
  }
  function rc(l, t, u, a, e) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = u === null ? Yd(t, a) : Yd(t, a) && (a.src !== u.src || a.srcSet !== u.srcSet)), n) {
      if (l.flags |= 16777216, (e & 335544128) === e)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Qs()) l.flags |= 8192;
        else
          throw va = Qn, Hi;
    } else l.flags &= -16777217;
  }
  function is(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Bd(t))
      if (Qs()) l.flags |= 8192;
      else
        throw va = Qn, Hi;
  }
  function ff(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? j0() : 536870912, l.lanes |= t, Wa |= t);
  }
  function Ge(l, t) {
    if (!V)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var u = l.tail, a = null; u !== null; )
            u.alternate !== null && (a = u), u = u.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, u = null; t !== null; )
            t.alternate !== null && (u = t), t = t.sibling;
          u === null ? l.tail = null : u.sibling = null;
      }
  }
  function Sl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, u = 0, a = 0;
    if (t)
      for (var e = l.child; e !== null; )
        u |= e.lanes | e.childLanes, a |= e.subtreeFlags & 1206910976, a |= e.flags & 1206910976, e.return = l, e = e.sibling;
    else
      for (e = l.child; e !== null; )
        u |= e.lanes | e.childLanes, a |= e.subtreeFlags, a |= e.flags, e.return = l, e = e.sibling;
    return l.subtreeFlags |= a, l.childLanes = u, t;
  }
  function Zy(l, t, u) {
    var a = t.pendingProps;
    switch (Oi(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Sl(t), null;
      case 1:
        return Sl(t), null;
      case 3:
        return u = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), vu(Nl), Ea(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (Ba(t) ? yu(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ni())), Sl(t), null;
      case 26:
        var e = t.type, n = t.memoizedState;
        return l === null ? (yu(t), n !== null ? (Sl(t), is(t, n)) : (Sl(t), rc(
          t,
          e,
          null,
          a,
          u
        ))) : n ? n !== l.memoizedState ? (yu(t), Sl(t), is(t, n)) : (Sl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && yu(t), Sl(t), rc(
          t,
          e,
          l,
          a,
          u
        )), null;
      case 27:
        if (sn(t), u = Su.current, e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && yu(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(y(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Zt.current, Ba(t) ? Go(t) : (l = Dd(e, a, u), t.stateNode = l, yu(t));
        }
        return Sl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (sn(t), e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && yu(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(y(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Zt.current, Ba(t))
            Go(t);
          else {
            var f = Fe(
              Su.current
            );
            switch (n) {
              case 1:
                n = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  e
                );
                break;
              case 2:
                n = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  e
                );
                break;
              default:
                switch (e) {
                  case "svg":
                    n = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      e
                    );
                    break;
                  case "math":
                    n = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      e
                    );
                    break;
                  case "script":
                    n = f.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? f.createElement(e, { is: a.is }) : f.createElement(e);
                }
            }
            n[xl] = t, n[kl] = a;
            l: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                n.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break l;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break l;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = n;
            l: switch (Vl(n, e, a), e) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && yu(t);
          }
        }
        return Sl(t), t.subtreeFlags &= -33554433, rc(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          u
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && yu(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(y(166));
          if (l = Su.current, Ba(t)) {
            if (l = t.stateNode, u = t.memoizedProps, a = null, e = jl, e !== null)
              switch (e.tag) {
                case 27:
                case 5:
                  a = e.memoizedProps;
              }
            l[xl] = t, l = !!(l.nodeValue === u || a !== null && a.suppressHydrationWarning === !0 || fd(l.nodeValue, u)), l || Au(t, !0);
          } else
            l = Fe(l).createTextNode(
              a
            ), l[xl] = t, t.stateNode = l;
        }
        return Sl(t), null;
      case 31:
        if (u = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ba(t), u !== null) {
            if (l === null) {
              if (!a) throw Error(y(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(y(557));
              l[xl] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), l = !1;
          } else
            u = Ni(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), l = !0;
          if (!l)
            return t.flags & 256 ? (dt(t), t) : (dt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(y(558));
        }
        return Sl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (e = Ba(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!e) throw Error(y(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(y(317));
              e[xl] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), e = !1;
          } else
            e = Ni(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), e = !0;
          if (!e)
            return t.flags & 256 ? (dt(t), t) : (dt(t), null);
        }
        return dt(t), (t.flags & 128) !== 0 ? (t.lanes = u, t) : (u = a !== null, l = l !== null && l.memoizedState !== null, u && (a = t.child, e = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (e = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== e && (a.flags |= 2048)), u !== l && u && (t.child.flags |= 8192), ff(t, t.updateQueue), Sl(t), null);
      case 4:
        return Ea(), l === null && Fc(t.stateNode.containerInfo), t.flags |= 67108864, Sl(t), null;
      case 10:
        return vu(t.type), Sl(t), null;
      case 19:
        if (Xi(t), a = t.memoizedState, a === null) return Sl(t), null;
        if (e = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (e) Ge(a, !1);
          else {
            if (zl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Kn(l), n !== null) {
                  for (t.flags |= 128, Ge(a, !1), l = n.updateQueue, t.updateQueue = l, ff(t, l), t.subtreeFlags = 0, l = u, u = t.child; u !== null; )
                    jo(u, l), u = u.sibling;
                  return je(
                    t,
                    Ql.current & 1 | 2
                  ), V && cu(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && it() > Tf && (t.flags |= 128, e = !0, Ge(a, !1), t.lanes = 4194304);
          }
        else {
          if (!e)
            if (l = Kn(n), l !== null) {
              if (t.flags |= 128, e = !0, l = l.updateQueue, t.updateQueue = l, ff(t, l), Ge(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !V)
                return Sl(t), null;
            } else
              2 * it() - a.renderingStartTime > Tf && u !== 536870912 && (t.flags |= 128, e = !0, Ge(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (u = l; u !== null; ) {
              if (u.alternate !== null) {
                u = !1;
                break l;
              }
              u = u.sibling;
            }
            u = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = it(), l.sibling = null, n = Ql.current, n = e ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !u || V ? je(t, n) : (u = n, hl(Xl, t), hl(Ql, u), Kl === null && (Kl = t)), V && cu(t, a.treeForkCount), l;
        }
        return Sl(t), null;
      case 22:
      case 23:
        return dt(t), xi(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (u & 536870912) !== 0 && (t.flags & 128) === 0 && (Sl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Sl(t), u = t.updateQueue, u !== null && ff(t, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== u && (t.flags |= 2048), l !== null && pl(ca), null;
      case 24:
        return u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), vu(Nl), Sl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Sl(t), null;
    }
    throw Error(y(156, t.tag));
  }
  function Vy(l, t) {
    switch (Oi(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return vu(Nl), Ea(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return sn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (dt(t), t.alternate === null)
            throw Error(y(340));
          aa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (dt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(y(340));
          aa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Xi(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ea(), null;
      case 10:
        return vu(t.type), null;
      case 22:
      case 23:
        return dt(t), xi(), l !== null && pl(ca), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return vu(Nl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function cs(l, t) {
    switch (Oi(t), t.tag) {
      case 3:
        vu(Nl), Ea();
        break;
      case 26:
      case 27:
      case 5:
        sn(t);
        break;
      case 4:
        Ea();
        break;
      case 31:
        t.memoizedState !== null && dt(t);
        break;
      case 13:
        dt(t);
        break;
      case 19:
        Xi(t);
        break;
      case 10:
        vu(t.type);
        break;
      case 22:
      case 23:
        dt(t), xi(), l !== null && pl(ca);
        break;
      case 24:
        vu(Nl);
    }
  }
  function Xe(l, t) {
    try {
      var u = t.updateQueue, a = u !== null ? u.lastEffect : null;
      if (a !== null) {
        var e = a.next;
        u = e;
        do {
          if ((u.tag & l) === l) {
            a = void 0;
            var n = u.create, f = u.inst;
            a = n(), f.destroy = a;
          }
          u = u.next;
        } while (u !== e);
      }
    } catch (i) {
      cl(t, t.return, i);
    }
  }
  function ju(l, t, u) {
    try {
      var a = t.updateQueue, e = a !== null ? a.lastEffect : null;
      if (e !== null) {
        var n = e.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var f = a.inst, i = f.destroy;
            if (i !== void 0) {
              f.destroy = void 0, e = t;
              var c = u, m = i;
              try {
                m();
              } catch (g) {
                cl(
                  e,
                  c,
                  g
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (g) {
      cl(t, t.return, g);
    }
  }
  function os(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var u = l.stateNode;
      try {
        Io(t, u);
      } catch (a) {
        cl(l, l.return, a);
      }
    }
  }
  function vs(l, t, u) {
    u.props = ma(
      l.type,
      l.memoizedProps
    ), u.state = l.memoizedState;
    try {
      u.componentWillUnmount();
    } catch (a) {
      cl(l, t, a);
    }
  }
  function Jt(l, t) {
    try {
      var u = l.ref;
      if (u !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var e = l.stateNode, n = nu(l.memoizedProps, e);
            (e.ref === null || e.ref.name !== n) && (e.ref = gd(n)), a = e.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var f = new gt(l);
              S(
                l.child,
                !1,
                qr,
                f,
                void 0,
                void 0
              ), l.stateNode = f;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof u == "function" ? l.refCleanup = u(a) : u.current = a;
      }
    } catch (i) {
      cl(l, t, i);
    }
  }
  function Zl(l, t) {
    var u = l.ref, a = l.refCleanup;
    if (u !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (e) {
          cl(l, t, e);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof u == "function")
        try {
          u(null);
        } catch (e) {
          cl(l, t, e);
        }
      else u.current = null;
  }
  function cf(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var u = 0; u < t.length; u++)
        _d(
          l.stateNode,
          t[u]
        );
  }
  function ss(l) {
    for (var t = l.return; t !== null && (gc(t) && _d(l.stateNode, t.stateNode), !hc(t)); )
      t = t.return;
  }
  function Qe(l) {
    for (var t = l.return; t !== null && (gc(t) && jr(l.stateNode, t.stateNode), !hc(t)); )
      t = t.return;
  }
  function hc(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function gc(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function Sc(l) {
    var t = l.type, u = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          u.autoFocus && a.focus();
          break l;
        case "img":
          u.src ? a.src = u.src : u.srcSet && (a.srcset = u.srcSet);
      }
    } catch (e) {
      cl(l, l.return, e);
    }
  }
  function Tc(l, t, u) {
    try {
      var a = l.stateNode;
      rr(a, l.type, u, t), a[kl] = t;
    } catch (e) {
      cl(l, l.return, e);
    }
  }
  function ds(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Qu(l.type) || l.tag === 4;
  }
  function Ec(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || ds(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Qu(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function bc(l, t, u, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(e, t) : (t = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, t.appendChild(e), u = u._reactRootContainer, u != null || t.onclick !== null || (t.onclick = Vt)), cf(l, a), ll = !0;
    else if (e !== 4 && (e === 27 && (cf(l, a), a = null, Qu(l.type) && (u = l.stateNode, t = null)), l = l.child, l !== null))
      for (bc(
        l,
        t,
        u,
        a
      ), l = l.sibling; l !== null; )
        bc(
          l,
          t,
          u,
          a
        ), l = l.sibling;
  }
  function of(l, t, u, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? u.insertBefore(e, t) : u.appendChild(e), cf(l, a), ll = !0;
    else if (e !== 4 && (e === 27 && (cf(l, a), a = null, Qu(l.type) && (u = l.stateNode)), l = l.child, l !== null))
      for (of(
        l,
        t,
        u,
        a
      ), l = l.sibling; l !== null; )
        of(
          l,
          t,
          u,
          a
        ), l = l.sibling;
  }
  function ms(l) {
    var t = l.stateNode, u = l.memoizedProps;
    try {
      for (var a = l.type, e = t.attributes; e.length; )
        t.removeAttributeNode(e[0]);
      Vl(t, a, u), t[xl] = l, t[kl] = u;
    } catch (n) {
      cl(l, l.return, n);
    }
  }
  var vf = !1, mt = null;
  function ys(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (vf = !0);
  }
  var wt = null;
  function rs() {
    var l = wt;
    return wt = null, l;
  }
  var Pl = 0;
  function La(l, t, u, a, e) {
    return Pl = 0, hs(
      l.child,
      t,
      u,
      a,
      e
    );
  }
  function hs(l, t, u, a, e) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var f = l.stateNode;
        if (a !== null) {
          var i = e0(f);
          a.push(i), i.view && (n = !0);
        } else
          n || e0(f).view && (n = !0);
        vf = !0, rd(
          f,
          Pl === 0 ? t : t + "_" + Pl,
          u
        ), Pl++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && e || hs(
        l.child,
        t,
        u,
        a,
        e
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function Wt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? hd(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Wt(
        l.child,
        t
      )), l = l.sibling;
  }
  function sf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (sf(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(y(544));
          var u = t.name;
          t = fu(t.default, t.share), t !== "none" && (La(
            l,
            u,
            t,
            null,
            !1
          ) || Wt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function zc(l, t) {
    if (l.tag === 30) {
      var u = l.stateNode, a = l.memoizedProps, e = nu(a, u), n = fu(
        a.default,
        u.paired ? a.share : a.enter
      );
      n !== "none" ? La(l, e, n, null, !1) ? (sf(l), u.paired || t || Ia(l, a.onEnter)) : Wt(l.child, !1) : sf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        zc(l, t), l = l.sibling;
    else sf(l);
  }
  function _c(l) {
    if (mt !== null && mt.size !== 0) {
      var t = mt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var u = l.memoizedProps, a = u.name;
              if (a != null && a !== "auto") {
                var e = t.get(a);
                if (e !== void 0) {
                  var n = fu(
                    u.default,
                    u.share
                  );
                  if (n !== "none" && (La(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, e.paired = n, n.paired = e, Ia(l, u.onShare)) : Wt(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            _c(l);
          }
          l = l.sibling;
        }
    }
  }
  function Oc(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, u = nu(t, l.stateNode), a = mt !== null ? mt.get(u) : void 0, e = fu(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      e !== "none" && (La(l, u, e, null, !1) ? a !== void 0 ? (e = l.stateNode, a.paired = e, e.paired = a, mt.delete(u), Ia(l, t.onShare)) : Ia(l, t.onExit) : Wt(l.child, !1)), mt !== null && _c(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Oc(l), l = l.sibling;
    else
      mt !== null && _c(l);
  }
  function gs(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, u = nu(t, l.stateNode);
        t = fu(t.default, t.update), l.flags &= -5, t !== "none" && La(
          l,
          u,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && gs(l);
      l = l.sibling;
    }
  }
  function Ac(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, Wt(l.child, !1));
          }
          Ac(l);
        }
        l = l.sibling;
      }
  }
  function df(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, Wt(l.child, !1), Ac(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        df(l), l = l.sibling;
    else Ac(l);
  }
  function Ss(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? Wt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Ss(l), l = l.sibling;
  }
  function Nc(l, t, u, a, e, n, f) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (n !== null && Pl < n.length) {
          var m = n[Pl], g = e0(c);
          (m.view || g.view) && (i = !0);
          var E;
          if (E = (l.flags & 4) === 0)
            if (g.clip) E = !0;
            else {
              E = m.rect;
              var s = g.rect;
              E = E.y !== s.y || E.x !== s.x || E.height !== s.height || E.width !== s.width;
            }
          E && (l.flags |= 4), g.abs ? g = !m.abs : (m = m.rect, g = g.rect, g = m.height !== g.height || m.width !== g.width), g && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && rd(
          c,
          Pl === 0 ? u : u + "_" + Pl,
          e
        ), i && (l.flags & 4) !== 0 || (wt === null && (wt = []), wt.push(
          c,
          Pl === 0 ? a : a + "_" + Pl,
          t.memoizedProps
        )), Pl++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? l.flags |= t.flags & 32 : Nc(
        l,
        t.child,
        u,
        a,
        e,
        n,
        f
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function Ts(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var u = l.memoizedProps, a = l.stateNode, e = nu(u, a), n = fu(u.default, u.update), f;
        f = l.memoizedState, l.memoizedState = null, a = l;
        var i = l.child;
        Pl = 0, e = Nc(
          a,
          i,
          e,
          e,
          n,
          f,
          !1
        ), (l.flags & 4) !== 0 && e && Ia(l, u.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Ts(l);
      l = l.sibling;
    }
  }
  var Yl = !1, nl = !1, $t = !1, Dc = !1, Es = typeof WeakSet == "function" ? WeakSet : Set, Bl = null, Ft = !1, Ze = !1, mf = !1, Mc = !1;
  function Ly(l, t, u) {
    if (l = l.containerInfo, Pc = ce, l = Oo(l), yi(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var e = a.getSelection && a.getSelection();
          if (e && e.rangeCount !== 0) {
            a = e.anchorNode;
            var n = e.anchorOffset, f = e.focusNode;
            e = e.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break l;
            }
            var i = 0, c = -1, m = -1, g = 0, E = 0, s = l, h = null;
            t: for (; ; ) {
              for (var _; s !== a || n !== 0 && s.nodeType !== 3 || (c = i + n), s !== f || e !== 0 && s.nodeType !== 3 || (m = i + e), s.nodeType === 3 && (i += s.nodeValue.length), (_ = s.firstChild) !== null; )
                h = s, s = _;
              for (; ; ) {
                if (s === l) break t;
                if (h === a && ++g === n && (c = i), h === f && ++E === e && (m = i), (_ = s.nextSibling) !== null) break;
                s = h, h = s.parentNode;
              }
              s = _;
            }
            a = c === -1 || m === -1 ? null : { start: c, end: m };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (l0 = { focusedElem: l, selectionRange: a }, ce = !1, u = (u & 335544064) === u, Bl = t, t = u ? 9270 : 1024; Bl !== null; ) {
      if (l = Bl, u && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          u && Oc(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        u && ys(l), yf(u);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && u && Oc(a), yf(u);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            u && ys(l), yf(u);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Bl = a) : (u && gs(l), yf(u));
      }
    }
    mt = null;
  }
  function yf(l) {
    for (; Bl !== null; ) {
      var t = Bl, u = l, a = t.alternate, e = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((e & 1024) !== 0 && a !== null) {
            u = void 0, e = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var f = ma(
                t.type,
                e
              );
              u = n.getSnapshotBeforeUpdate(
                f,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = u;
            } catch (i) {
              cl(t, t.return, i);
            }
          }
          break;
        case 3:
          if ((e & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, u = a.nodeType, u === 9)
              i0(a);
            else if (u === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  i0(a);
                  break;
                default:
                  a.textContent = "";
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
          u && a !== null && (u = nu(
            a.memoizedProps,
            a.stateNode
          ), e = t.memoizedProps, e = fu(e.default, e.update), e !== "none" && La(
            a,
            u,
            e,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((e & 1024) !== 0) throw Error(y(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Bl = a;
        break;
      }
      Bl = t.return;
    }
  }
  function bs(l, t, u) {
    var a = u.flags;
    switch (u.tag) {
      case 0:
      case 11:
      case 15:
        kt(l, u), a & 4 && Xe(5, u);
        break;
      case 1:
        if (kt(l, u), a & 4)
          if (l = u.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (f) {
              cl(u, u.return, f);
            }
          else {
            var e = ma(
              u.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                e,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              cl(
                u,
                u.return,
                f
              );
            }
          }
        a & 64 && os(u), a & 512 && Jt(u, u.return);
        break;
      case 3:
        if (kt(l, u), a & 64 && (l = u.updateQueue, l !== null)) {
          if (t = null, u.child !== null)
            switch (u.child.tag) {
              case 27:
              case 5:
                t = u.child.stateNode;
                break;
              case 1:
                t = u.child.stateNode;
            }
          try {
            Io(l, t);
          } catch (f) {
            cl(u, u.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && ms(u);
      case 26:
      case 5:
        kt(l, u), t === null && a & 4 && Sc(u), a & 512 && Jt(u, u.return);
        break;
      case 12:
        kt(l, u);
        break;
      case 31:
        kt(l, u), a & 4 && As(l, u);
        break;
      case 13:
        kt(l, u), a & 4 && Ns(l, u), a & 64 && (l = u.memoizedState, l !== null && (l = l.dehydrated, l !== null && (u = ur.bind(
          null,
          u
        ), pr(l, u))));
        break;
      case 22:
        if (a = u.memoizedState !== null || Yl, !a) {
          var n = t !== null && t.memoizedState !== null || nl;
          t = Yl, e = nl, Yl = a, (nl = n) && !e ? (a = 2, (u.subtreeFlags & 8772) !== 0 && (a |= 1), jt(
            l,
            u,
            a
          )) : kt(l, u), Yl = t, nl = e;
        }
        break;
      case 30:
        kt(l, u), a & 512 && Jt(u, u.return);
        break;
      case 7:
        a & 512 && Jt(u, u.return);
      default:
        kt(l, u);
    }
  }
  function Uc(l, t) {
    for (l = l.child; l !== null; )
      zs(l, t), l = l.sibling;
  }
  function zs(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var u = l.stateNode;
          if (t) {
            var a = u.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var e = l.stateNode, n = l.memoizedProps.style, f = n != null && n.hasOwnProperty("display") ? n.display : null;
            e.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (c) {
          cl(l, l.return, c);
        }
        Cc(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, ll = !0;
        } catch (c) {
          cl(l, l.return, c);
        }
        break;
      case 18:
        try {
          var i = l.stateNode;
          t ? yd(i, !0) : yd(l.stateNode, !1);
        } catch (c) {
          cl(l, l.return, c);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Uc(l, t);
        break;
      default:
        Uc(l, t);
    }
  }
  function Cc(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var u = l, a = t;
          switch (u.tag) {
            case 4:
              zs(u, a);
              break l;
            case 22:
              u.memoizedState === null && Cc(u, a);
              break l;
            default:
              Cc(u, a);
          }
        }
        l = l.sibling;
      }
  }
  function _s(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, _s(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Sn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Tl = null, lt = !1;
  function Ht(l, t, u) {
    for (u = u.child; u !== null; )
      Os(l, t, u), u = u.sibling;
  }
  function Os(l, t, u) {
    if (ct && typeof ct.onCommitFiberUnmount == "function")
      try {
        ct.onCommitFiberUnmount(se, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        nl || Zl(u, t), Ht(
          l,
          t,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && !nl && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        nl || Zl(u, t), Qe(u);
        var a = Tl, e = lt;
        Qu(u.type) && (Tl = u.stateNode, lt = !1), Ht(
          l,
          t,
          u
        ), Md(
          u.stateNode,
          u.type,
          u.memoizedProps
        ), Tl = a, lt = e;
        break;
      case 5:
        nl || Zl(u, t), Qe(u);
      case 6:
        if (u.tag === 6 && Qe(u), a = Tl, e = lt, Tl = null, Ht(
          l,
          t,
          u
        ), Tl = a, lt = e, Tl !== null)
          if (lt)
            try {
              (Tl.nodeType === 9 ? Tl.body : Tl.nodeName === "HTML" ? Tl.ownerDocument.body : Tl).removeChild(u.stateNode), ll = !0;
            } catch (n) {
              cl(
                u,
                t,
                n
              );
            }
          else
            try {
              Tl.removeChild(u.stateNode), ll = !0;
            } catch (n) {
              cl(
                u,
                t,
                n
              );
            }
        break;
      case 18:
        Tl !== null && (lt ? (l = Tl, md(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          u.stateNode
        ), oe(l)) : md(Tl, u.stateNode));
        break;
      case 4:
        a = Tl, e = lt, Tl = u.stateNode.containerInfo, lt = !0, Ht(
          l,
          t,
          u
        ), Tl = a, lt = e;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ju(2, u, t), nl || ju(4, u, t), Ht(
          l,
          t,
          u
        );
        break;
      case 1:
        nl || (Zl(u, t), a = u.stateNode, typeof a.componentWillUnmount == "function" && vs(
          u,
          t,
          a
        )), Ht(
          l,
          t,
          u
        );
        break;
      case 21:
        Ht(
          l,
          t,
          u
        );
        break;
      case 22:
        nl = (a = nl) || u.memoizedState !== null, Ht(
          l,
          t,
          u
        ), nl = a;
        break;
      case 30:
        Zl(u, t), Ht(
          l,
          t,
          u
        );
        break;
      case 7:
        nl || Zl(u, t), Ht(
          l,
          t,
          u
        );
        break;
      default:
        Ht(
          l,
          t,
          u
        );
    }
  }
  function As(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        oe(l);
      } catch (u) {
        cl(t, t.return, u);
      }
    }
  }
  function Ns(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        oe(l);
      } catch (u) {
        cl(t, t.return, u);
      }
  }
  function Ky(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Es()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Es()), t;
      default:
        throw Error(y(435, l.tag));
    }
  }
  function rf(l, t) {
    var u = Ky(l);
    t.forEach(function(a) {
      if (!u.has(a)) {
        u.add(a);
        var e = ar.bind(null, l, a);
        a.then(e, e);
      }
    });
  }
  function Wl(l, t, u) {
    var a = t.deletions;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var n = a[e], f = l, i = t, c = i;
        l: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Qu(c.type)) {
                Tl = c.stateNode, lt = !1;
                break l;
              }
              break;
            case 5:
              Tl = c.stateNode, lt = !1;
              break l;
            case 3:
            case 4:
              Tl = c.stateNode.containerInfo, lt = !0;
              break l;
          }
          c = c.return;
        }
        if (Tl === null) throw Error(y(160));
        Os(f, i, n), Tl = null, lt = !1, f = n.alternate, f !== null && (f.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Ds(t, l, u), t = t.sibling;
  }
  var qt = null;
  function Ds(l, t, u) {
    var a = l.alternate, e = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (e & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var f = a[n];
            f.ref.impl = f.nextImpl;
          }
        Wl(t, l, u), $l(l), e & 4 && (ju(3, l, l.return), Xe(3, l), ju(5, l, l.return));
        break;
      case 1:
        Wl(t, l, u), $l(l), e & 512 && (nl || a === null || Zl(a, a.return)), e & 64 && Yl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? t : u.concat(t))));
        break;
      case 26:
        if (n = qt, Wl(t, l, u), $l(l), e & 512 && (nl || a === null || Zl(a, a.return)), e & 4)
          if (e = a !== null ? a.memoizedState : null, u = l.memoizedState, a === null)
            if (u === null)
              if (l.stateNode === null)
                if (Yl)
                  l.stateNode = vd(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, u = l.memoizedProps, e = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = e.getElementsByTagName("title")[0], (!a || a[ye] || a[xl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = e.createElement(t), e.head.insertBefore(
                          a,
                          e.querySelector("head > title")
                        )), Vl(a, t, u), a[xl] = l, ql(a), t = a;
                        break l;
                      case "link":
                        if (n = jd(
                          "link",
                          "href",
                          e
                        ).get(t + (u.href || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (a = n[f], a.getAttribute("href") === (u.href == null || u.href === "" ? null : u.href) && a.getAttribute("rel") === (u.rel == null ? null : u.rel) && a.getAttribute("title") === (u.title == null ? null : u.title) && a.getAttribute("crossorigin") === (u.crossOrigin == null ? null : u.crossOrigin)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        a = e.createElement(t), Vl(a, t, u), e.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = jd(
                          "meta",
                          "content",
                          e
                        ).get(t + (u.content || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (a = n[f], a.getAttribute("content") === (u.content == null ? null : "" + u.content) && a.getAttribute("name") === (u.name == null ? null : u.name) && a.getAttribute("property") === (u.property == null ? null : u.property) && a.getAttribute("http-equiv") === (u.httpEquiv == null ? null : u.httpEquiv) && a.getAttribute("charset") === (u.charSet == null ? null : u.charSet)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        a = e.createElement(t), Vl(a, t, u), e.head.appendChild(a);
                        break;
                      default:
                        throw Error(y(468, t));
                    }
                    a[xl] = l, ql(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Yl || y0(n, l.type, l.stateNode);
            else
              l.stateNode = qd(
                n,
                u,
                l.memoizedProps
              );
          else
            e !== u ? (e === null ? (t = a.stateNode, t === null || nl || t.parentNode.removeChild(t)) : e.count--, u === null ? Yl || y0(n, l.type, l.stateNode) : qd(n, u, l.memoizedProps)) : u === null && l.stateNode !== null && Tc(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Wl(t, l, u), $l(l), e & 512 && (nl || a === null || Zl(a, a.return)), a !== null && e & 4 && Tc(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = $t, $t = !1, Wl(t, l, u), $t = n, $l(l), e & 512 && (nl || a === null || Zl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Na(t, ""), ll = !0;
          } catch (g) {
            cl(l, l.return, g);
          }
        }
        e & 4 && l.stateNode != null && (t = l.memoizedProps, Tc(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), e & 1024 && (Dc = !0);
        break;
      case 6:
        if (Wl(t, l, u), $l(l), e & 4) {
          if (l.stateNode === null)
            throw Error(y(162));
          t = l.memoizedProps, u = l.stateNode;
          try {
            u.nodeValue = t, ll = !0;
          } catch (g) {
            cl(l, l.return, g);
          }
        }
        break;
      case 3:
        if (ll = !1, Cf = null, n = qt, qt = ke(t.containerInfo), Wl(t, l, u), qt = n, $l(l), e & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            oe(t.containerInfo);
          } catch (g) {
            cl(l, l.return, g);
          }
        Dc && (Dc = !1, Ms(l)), ll = !1;
        break;
      case 4:
        e = $t, $t = Yl, a = w0(), n = qt, qt = ke(
          l.stateNode.containerInfo
        ), Wl(t, l, u), $l(l), qt = n, ll && Ze && (mf = !0), ll = a, $t = e;
        break;
      case 12:
        Wl(t, l, u), $l(l);
        break;
      case 31:
        Wl(t, l, u), $l(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, rf(l, t)));
        break;
      case 13:
        Wl(t, l, u), $l(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Sf = it()), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, rf(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var i = Yl, c = nl, m = $t;
        Yl = i || n, $t = m || n, nl = c || f, Wl(t, l, u), nl = c, $t = m, Yl = i, $l(l), e & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || f || Yl || nl || (t = f || nl, u = Yl, a = nl, Yl = n || Yl, nl = t, Yu(l, 2), Yl = u, nl = a), !n && $t || Uc(l, n)), e & 4 && (t = l.updateQueue, t !== null && (u = t.retryQueue, u !== null && (t.retryQueue = null, rf(l, u))));
        break;
      case 19:
        Wl(t, l, u), $l(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, rf(l, t)));
        break;
      case 30:
        e & 512 && (nl || a === null || Zl(a, a.return)), e = w0(), n = Ze, f = (u & 335544064) === u, i = l.memoizedProps, Ze = f && fu(
          i.default,
          i.update
        ) !== "none", Wl(t, l, u), $l(l), f && a !== null && ll && (l.flags |= 4), Ze = n, ll = e;
        break;
      case 21:
        break;
      case 7:
        e & 512 && (nl || a === null || Zl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        Wl(t, l, u), $l(l);
    }
  }
  function $l(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var u, a = l.return; a !== null; ) {
          if (ds(a)) {
            u = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var e = l.return; e !== null; ) {
          if (gc(e)) {
            var n = e.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (hc(e)) break;
          e = e.return;
        }
        var f = a;
        if (u == null) throw Error(y(160));
        switch (u.tag) {
          case 27:
            var i = u.stateNode, c = Ec(l);
            of(
              l,
              c,
              i,
              f
            );
            break;
          case 5:
            var m = u.stateNode;
            u.flags & 32 && (Na(m, ""), u.flags &= -33);
            var g = Ec(l);
            of(
              l,
              g,
              m,
              f
            );
            break;
          case 3:
          case 4:
            var E = u.stateNode.containerInfo, s = Ec(l);
            bc(
              l,
              s,
              E,
              f
            );
            break;
          default:
            throw Error(y(161));
        }
      } catch (h) {
        cl(l, l.return, h);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Ms(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Ms(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ce = !0, t.reset(), ce = !1), l = l.sibling;
      }
  }
  function Ka(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Us(t, l), t = t.sibling;
    else Ts(t);
  }
  function Us(l, t) {
    var u = l.alternate;
    if (u === null) zc(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Mc = Ft = !1, rs(), Ka(t, l), !Ft && !mf) {
            if (l = wt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                u = l[a];
                var e = l[a + 1];
                hd(u, l[a + 2]), u = u.ownerDocument.documentElement, u !== null && u.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + e + ")"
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
            )), Mc = !0;
          }
          wt = null;
          break;
        case 5:
          Ka(t, l);
          break;
        case 4:
          a = Ft, Ft = !1, Ka(t, l), Ft && (mf = !0), Ft = a;
          break;
        case 22:
          l.memoizedState === null && (u.memoizedState !== null ? zc(l, !1) : Ka(t, l));
          break;
        case 30:
          a = Ft, e = rs(), Ft = !1, Ka(t, l), Ft && (l.flags |= 4);
          var n = l.memoizedProps, f = l.stateNode;
          t = nu(n, f), f = nu(u.memoizedProps, f);
          var i = fu(n.default, n.update);
          i === "none" ? t = !1 : (n = u.memoizedState, u.memoizedState = null, u = l.child, Pl = 0, t = Nc(
            l,
            u,
            t,
            f,
            i,
            n,
            !0
          ), Pl !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (Ia(
            l,
            l.memoizedProps.onUpdate
          ), wt = e) : e !== null && (e.push.apply(e, wt), wt = e), Ft = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ka(t, l);
      }
  }
  function kt(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        bs(l, t.alternate, t), t = t.sibling;
  }
  function Yu(l, t) {
    for (l = l.child; l !== null; ) {
      var u = l, a = t;
      switch (u.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ju(4, u, u.return), Yu(
            u,
            a
          );
          break;
        case 1:
          Zl(u, u.return);
          var e = u.stateNode;
          typeof e.componentWillUnmount == "function" && vs(
            u,
            u.return,
            e
          ), Yu(
            u,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Md(
            u.stateNode,
            u.type,
            u.memoizedProps
          );
        case 5:
          Zl(u, u.return), u.tag !== 5 && u.tag !== 27 || Qe(u), Yu(
            u,
            a
          );
          break;
        case 6:
          Qe(u);
          break;
        case 26:
          Zl(u, u.return), e = u.stateNode, u.memoizedState !== null || e === null || nl || e.parentNode.removeChild(e), Yu(
            u,
            a
          );
          break;
        case 22:
          u.memoizedState === null && Yu(
            u,
            a
          );
          break;
        case 30:
          Zl(u, u.return), Yu(
            u,
            a
          );
          break;
        case 7:
          Zl(u, u.return);
        default:
          Yu(
            u,
            a
          );
      }
      l = l.sibling;
    }
  }
  function jt(l, t, u) {
    for (u = (t.subtreeFlags & 8772) !== 0 ? u : u & -2, t = t.child; t !== null; ) {
      var a = t.alternate, e = l, n = t, f = n.flags, i = (u & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          jt(
            e,
            n,
            u
          ), Xe(4, n);
          break;
        case 1:
          if (jt(
            e,
            n,
            u
          ), a = n, e = a.stateNode, typeof e.componentDidMount == "function")
            try {
              e.componentDidMount();
            } catch (g) {
              cl(a, a.return, g);
            }
          if (a = n, e = a.updateQueue, e !== null) {
            var c = a.stateNode;
            try {
              var m = e.shared.hiddenCallbacks;
              if (m !== null)
                for (e.shared.hiddenCallbacks = null, e = 0; e < m.length; e++)
                  ko(m[e], c);
            } catch (g) {
              cl(a, a.return, g);
            }
          }
          i && f & 64 && os(n), Jt(n, n.return);
          break;
        case 27:
          (u & 2) !== 0 && ms(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || ss(n), jt(
            e,
            n,
            u
          ), i && a === null && f & 4 && Sc(n), Jt(n, n.return);
          break;
        case 6:
          ss(n);
          break;
        case 26:
          c = n.stateNode, n.memoizedState !== null || c === null || Yl || y0(
            ke(c.ownerDocument),
            n.type,
            c
          ), jt(
            e,
            n,
            u
          ), i && a === null && f & 4 && Sc(n), Jt(n, n.return);
          break;
        case 12:
          jt(
            e,
            n,
            u
          );
          break;
        case 31:
          jt(
            e,
            n,
            u
          ), i && f & 4 && As(e, n);
          break;
        case 13:
          jt(
            e,
            n,
            u
          ), i && f & 4 && Ns(e, n);
          break;
        case 22:
          n.memoizedState === null && jt(
            e,
            n,
            u
          ), Jt(n, n.return);
          break;
        case 30:
          jt(
            e,
            n,
            u
          ), Jt(n, n.return);
          break;
        case 7:
          Jt(n, n.return);
        default:
          jt(
            e,
            n,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Rc(l, t) {
    var u = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== u && (l != null && l.refCount++, u != null && De(u));
  }
  function Hc(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && De(l));
  }
  function Dt(l, t, u, a) {
    var e = (u & 335544064) === u;
    if (t.subtreeFlags & (e ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Cs(
          l,
          t,
          u,
          a
        ), t = t.sibling;
    else e && Ss(t);
  }
  function Cs(l, t, u, a) {
    var e = (u & 335544064) === u;
    e && t.alternate === null && t.return !== null && t.return.alternate !== null && df(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Dt(
          l,
          t,
          u,
          a
        ), n & 2048 && Xe(9, t);
        break;
      case 1:
        Dt(
          l,
          t,
          u,
          a
        );
        break;
      case 3:
        Dt(
          l,
          t,
          u,
          a
        ), e && Mc && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && De(n)));
        break;
      case 12:
        if (n & 2048) {
          Dt(
            l,
            t,
            u,
            a
          ), n = t.stateNode;
          try {
            var f = t.memoizedProps, i = f.id, c = f.onPostCommit;
            typeof c == "function" && c(
              i,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (m) {
            cl(t, t.return, m);
          }
        } else
          Dt(
            l,
            t,
            u,
            a
          );
        break;
      case 31:
        Dt(
          l,
          t,
          u,
          a
        );
        break;
      case 13:
        Dt(
          l,
          t,
          u,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, i = t.alternate, t.memoizedState !== null ? (e && i !== null && i.memoizedState === null && df(i), f._visibility & 2 ? Dt(
          l,
          t,
          u,
          a
        ) : Ve(
          l,
          t
        )) : (e && i !== null && i.memoizedState !== null && df(t), f._visibility & 2 ? Dt(
          l,
          t,
          u,
          a
        ) : (f._visibility |= 2, Ja(
          l,
          t,
          u,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Rc(i, t);
        break;
      case 24:
        Dt(
          l,
          t,
          u,
          a
        ), n & 2048 && Hc(t.alternate, t);
        break;
      case 30:
        e && (n = t.alternate, n !== null && (Wt(n.child, !0), Wt(t.child, !0))), Dt(
          l,
          t,
          u,
          a
        );
        break;
      default:
        Dt(
          l,
          t,
          u,
          a
        );
    }
  }
  function Ja(l, t, u, a, e) {
    for (e = e && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, f = t, i = u, c = a, m = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Ja(
            n,
            f,
            i,
            c,
            e
          ), Xe(8, f);
          break;
        case 23:
          break;
        case 22:
          var g = f.stateNode;
          f.memoizedState !== null ? g._visibility & 2 ? Ja(
            n,
            f,
            i,
            c,
            e
          ) : Ve(
            n,
            f
          ) : (g._visibility |= 2, Ja(
            n,
            f,
            i,
            c,
            e
          )), e && m & 2048 && Rc(
            f.alternate,
            f
          );
          break;
        case 24:
          Ja(
            n,
            f,
            i,
            c,
            e
          ), e && m & 2048 && Hc(f.alternate, f);
          break;
        default:
          Ja(
            n,
            f,
            i,
            c,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Ve(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var u = l, a = t, e = a.flags;
        switch (a.tag) {
          case 22:
            Ve(u, a), e & 2048 && Rc(
              a.alternate,
              a
            );
            break;
          case 24:
            Ve(u, a), e & 2048 && Hc(a.alternate, a);
            break;
          default:
            Ve(u, a);
        }
        t = t.sibling;
      }
  }
  var ya = 8192;
  function ra(l, t, u) {
    if (l.subtreeFlags & ya)
      for (l = l.child; l !== null; )
        Rs(
          l,
          t,
          u
        ), l = l.sibling;
  }
  function Rs(l, t, u) {
    switch (l.tag) {
      case 26:
        ra(
          l,
          t,
          u
        ), l.flags & ya && (l.memoizedState !== null ? kr(
          u,
          qt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && xd(u, l)));
        break;
      case 5:
        ra(
          l,
          t,
          u
        ), l.flags & ya && (l = l.stateNode, (t & 335544128) === t && xd(u, l));
        break;
      case 3:
      case 4:
        var a = qt;
        qt = ke(l.stateNode.containerInfo), ra(
          l,
          t,
          u
        ), qt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ya, ya = 16777216, ra(
          l,
          t,
          u
        ), ya = a) : ra(
          l,
          t,
          u
        ));
        break;
      case 30:
        if ((l.flags & ya) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var e = l.stateNode;
          e.paired = null, mt === null && (mt = /* @__PURE__ */ new Map()), mt.set(a, e);
        }
        ra(
          l,
          t,
          u
        );
        break;
      default:
        ra(
          l,
          t,
          u
        );
    }
  }
  function Hs(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Le(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var a = t[u];
          Bl = a, js(
            a,
            l
          );
        }
      Hs(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        qs(l), l = l.sibling;
  }
  function qs(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Le(l), l.flags & 2048 && ju(9, l, l.return);
        break;
      case 3:
        Le(l);
        break;
      case 12:
        Le(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, hf(l)) : Le(l);
        break;
      default:
        Le(l);
    }
  }
  function hf(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var a = t[u];
          Bl = a, js(
            a,
            l
          );
        }
      Hs(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          ju(8, t, t.return), hf(t);
          break;
        case 22:
          u = t.stateNode, u._visibility & 2 && (u._visibility &= -3, hf(t));
          break;
        default:
          hf(t);
      }
      l = l.sibling;
    }
  }
  function js(l, t) {
    for (; Bl !== null; ) {
      var u = Bl;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          ju(8, u, t);
          break;
        case 23:
        case 22:
          if (u.memoizedState !== null && u.memoizedState.cachePool !== null) {
            var a = u.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          De(u.memoizedState.cache);
      }
      if (a = u.child, a !== null) a.return = u, Bl = a;
      else
        l: for (u = l; Bl !== null; ) {
          a = Bl;
          var e = a.sibling, n = a.return;
          if (_s(a), a === u) {
            Bl = null;
            break l;
          }
          if (e !== null) {
            e.return = n, Bl = e;
            break l;
          }
          Bl = n;
        }
    }
  }
  var Jy = {
    getCacheForType: function(l) {
      var t = Gl(Nl), u = t.data.get(l);
      return u === void 0 && (u = l(), t.data.set(l, u)), u;
    },
    cacheSignal: function() {
      return Gl(Nl).controller.signal;
    }
  }, wy = typeof WeakMap == "function" ? WeakMap : Map, al = 0, ml = null, J = null, W = 0, il = 0, yt = null, Bu = !1, wa = !1, qc = !1, ru = 0, zl = 0, pu = 0, ha = 0, gf = 0, rt = 0, Wa = 0, Ke = null, tt = null, jc = !1, Sf = 0, Ys = 0, Tf = 1 / 0, Ef = null, xu = null, El = 0, Yt = null, ga = null, It = 0, Yc = 0, Bc = null, Bs = null, $a = null, Fa = null, ka = null, Je = 0, bf = null;
  function ht() {
    return (al & 2) !== 0 && W !== 0 ? W & -W : U.T !== null ? Jc() : x0();
  }
  function ps() {
    if (rt === 0)
      if ((W & 536870912) === 0 || V) {
        var l = yn;
        yn <<= 1, (yn & 3932160) === 0 && (yn = 262144), rt = l;
      } else rt = 536870912;
    return l = Xl.current, l !== null && (l.flags |= 32), rt;
  }
  function Ia(l, t) {
    if (t != null) {
      var u = l.stateNode, a = u.ref;
      a === null && (a = u.ref = gd(
        nu(l.memoizedProps, u)
      )), Fa === null && (Fa = []), Fa.push(t.bind(null, a));
    }
  }
  function ut(l, t, u) {
    (l === ml && (il === 2 || il === 9) || l.cancelPendingCommit !== null) && (Pa(l, 0), Gu(
      l,
      W,
      rt,
      !1
    )), me(l, u), ((al & 2) === 0 || l !== ml) && (l === ml && ((al & 2) === 0 && (ha |= u), zl === 4 && Gu(
      l,
      W,
      rt,
      !1
    )), Pt(l));
  }
  function xs(l, t, u) {
    if ((al & 6) !== 0) throw Error(y(327));
    var a = !u && (t & 127) === 0 && (t & l.expiredLanes) === 0 || de(l, t), e = a ? Fy(l, t) : xc(l, t, !0), n = a;
    do {
      if (e === 0) {
        wa && !a && Gu(l, t, 0, !1);
        break;
      } else {
        if (u = l.current.alternate, n && !Wy(u)) {
          e = xc(l, t, !1), n = !1;
          continue;
        }
        if (e === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var f = 0;
          else
            f = l.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            l: {
              var i = l;
              e = Ke;
              var c = i.current.memoizedState.isDehydrated;
              if (c && (Pa(i, f).flags |= 256), f = xc(
                i,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (qc && !c) {
                  i.errorRecoveryDisabledLanes |= n, ha |= n, e = 4;
                  break l;
                }
                n = tt, tt = e, n !== null && (tt === null ? tt = n : tt.push.apply(
                  tt,
                  n
                ));
              }
              e = f;
            }
            if (n = !1, e !== 2) continue;
          }
        }
        if (e === 1) {
          Pa(l, 0), Gu(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = e, n) {
            case 0:
            case 1:
              throw Error(y(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Gu(
                a,
                t,
                rt,
                !Bu
              );
              break l;
            case 2:
              tt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(y(329));
          }
          if ((t & 62914560) === t && (e = Sf + 300 - it(), 10 < e)) {
            if (Gu(
              a,
              t,
              rt,
              !Bu
            ), hn(a, 0, !0) !== 0) break l;
            It = t, a.timeoutHandle = a0(
              Gs.bind(
                null,
                a,
                u,
                tt,
                Ef,
                jc,
                t,
                rt,
                ha,
                Wa,
                Bu,
                n,
                "Throttled",
                -0,
                0
              ),
              e
            );
            break l;
          }
          Gs(
            a,
            u,
            tt,
            Ef,
            jc,
            t,
            rt,
            ha,
            Wa,
            Bu,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Pt(l);
  }
  function Gs(l, t, u, a, e, n, f, i, c, m, g, E, s, h) {
    l.timeoutHandle = -1;
    var _ = t.subtreeFlags, M = (n & 335544064) === n;
    if (E = null, (M || _ & 8192 || (_ & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Vt
    }, mt = null, Rs(
      t,
      n,
      E
    ), M && (_ = E, M = l.containerInfo, M = (M.nodeType === 9 ? M : M.ownerDocument).__reactViewTransition, M != null && (_.count++, _.waitingForViewTransition = !0, _ = ln.bind(_), M.finished.then(_, _))), _ = (n & 62914560) === n ? Sf - it() : (n & 4194048) === n ? Ys - it() : 0, _ = Ir(
      E,
      _
    ), _ !== null)) {
      It = n, l.cancelPendingCommit = _(
        ws.bind(
          null,
          l,
          t,
          n,
          u,
          a,
          e,
          f,
          i,
          c,
          m,
          g,
          E,
          null,
          s,
          h
        )
      ), Gu(l, n, f, !m);
      return;
    }
    ws(
      l,
      t,
      n,
      u,
      a,
      e,
      f,
      i,
      c,
      m,
      g,
      E
    );
  }
  function Wy(l) {
    for (var t = l; ; ) {
      var u = t.tag;
      if ((u === 0 || u === 11 || u === 15) && t.flags & 16384 && (u = t.updateQueue, u !== null && (u = u.stores, u !== null)))
        for (var a = 0; a < u.length; a++) {
          var e = u[a], n = e.getSnapshot;
          e = e.value;
          try {
            if (!st(n(), e)) return !1;
          } catch {
            return !1;
          }
        }
      if (u = t.child, t.subtreeFlags & 16384 && u !== null)
        u.return = t, t = u;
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
  function Gu(l, t, u, a) {
    t = q0(l, t), t &= ~gf, t &= ~ha, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var e = t; 0 < e; ) {
      var n = 31 - ot(e), f = 1 << n;
      a[n] = -1, e &= ~f;
    }
    u !== 0 && Y0(l, u, t);
  }
  function zf() {
    return (al & 6) === 0 ? (we(0), !1) : !0;
  }
  function pc() {
    if (J !== null) {
      if (il === 0)
        var l = J.return;
      else
        l = J, ou = ea = null, Ki(l), Ga = null, Ce = 0, l = J;
      for (; l !== null; )
        cs(l.alternate, l), l = l.return;
      J = null;
    }
  }
  function Pa(l, t) {
    var u = l.timeoutHandle;
    return u !== -1 && (l.timeoutHandle = -1, Sr(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), It = 0, pc(), ml = l, J = u = iu(l.current, null), W = t, il = 0, yt = null, Bu = !1, wa = de(l, t), qc = !1, Wa = rt = gf = ha = pu = zl = 0, tt = Ke = null, jc = !1, ru = q0(l, t), Un(), u;
  }
  function Xs(l, t) {
    Q = null, U.H = lf, t === xa || t === Xn ? (t = wo(), il = 3) : t === Hi ? (t = wo(), il = 4) : il = t === fc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, yt = t, J === null && (zl = 1, tf(
      l,
      _t(t, l.current)
    ));
  }
  function Qs() {
    var l = Xl.current;
    return l === null ? !0 : (W & 4194048) === W ? Kl === null : (W & 62914560) === W || (W & 536870912) !== 0 ? l === Kl : !1;
  }
  function Zs() {
    var l = U.H;
    return U.H = lf, l === null ? lf : l;
  }
  function Vs() {
    var l = U.A;
    return U.A = Jy, l;
  }
  function _f() {
    zl = 4, Bu || (W & 4194048) !== W && Xl.current !== null || (wa = !0), (pu & 134217727) === 0 && (ha & 134217727) === 0 || ml === null || Gu(
      ml,
      W,
      rt,
      !1
    );
  }
  function xc(l, t, u) {
    var a = al;
    al |= 2;
    var e = Zs(), n = Vs();
    (ml !== l || W !== t) && (Ef = null, Pa(l, t)), t = !1;
    var f = zl;
    l: do
      try {
        if (il !== 0 && J !== null) {
          var i = J, c = yt;
          switch (il) {
            case 8:
              pc(), f = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Xl.current === null && (t = !0);
              var m = il;
              if (il = 0, yt = null, le(l, i, c, m), u && wa) {
                f = 0;
                break l;
              }
              break;
            default:
              m = il, il = 0, yt = null, le(l, i, c, m);
          }
        }
        $y(), f = zl;
        break;
      } catch (g) {
        Xs(l, g);
      }
    while (!0);
    return t && l.shellSuspendCounter++, ou = ea = null, al = a, U.H = e, U.A = n, J === null && (ml = null, W = 0, Un()), f;
  }
  function $y() {
    for (; J !== null; ) Ls(J);
  }
  function Fy(l, t) {
    var u = al;
    al |= 2;
    var a = Zs(), e = Vs();
    ml !== l || W !== t ? (Ef = null, Tf = it() + 500, Pa(l, t)) : wa = de(
      l,
      t
    );
    l: do
      try {
        if (il !== 0 && J !== null) {
          t = J;
          var n = yt;
          t: switch (il) {
            case 1:
              il = 0, yt = null, le(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Ko(n)) {
                il = 0, yt = null, Ks(t);
                break;
              }
              t = function() {
                il !== 2 && il !== 9 || ml !== l || (il = 7), Pt(l);
              }, n.then(t, t);
              break l;
            case 3:
              il = 7;
              break l;
            case 4:
              il = 5;
              break l;
            case 7:
              Ko(n) ? (il = 0, yt = null, Ks(t)) : (il = 0, yt = null, le(l, t, n, 7));
              break;
            case 5:
              var f = null;
              switch (J.tag) {
                case 26:
                  f = J.memoizedState;
                case 5:
                case 27:
                  var i = J;
                  if (f ? Bd(f) : i.stateNode.complete) {
                    il = 0, yt = null;
                    var c = i.sibling;
                    if (c !== null) J = c;
                    else {
                      var m = i.return;
                      m !== null ? (J = m, Of(m)) : J = null;
                    }
                    break t;
                  }
              }
              il = 0, yt = null, le(l, t, n, 5);
              break;
            case 6:
              il = 0, yt = null, le(l, t, n, 6);
              break;
            case 8:
              pc(), zl = 6;
              break l;
            default:
              throw Error(y(462));
          }
        }
        ky();
        break;
      } catch (g) {
        Xs(l, g);
      }
    while (!0);
    return ou = ea = null, U.H = a, U.A = e, al = u, J !== null ? 0 : (ml = null, W = 0, Un(), zl);
  }
  function ky() {
    for (; J !== null && !ym(); )
      Ls(J);
  }
  function Ls(l) {
    var t = fs(l.alternate, l, ru);
    l.memoizedProps = l.pendingProps, t === null ? Of(l) : J = t;
  }
  function Ks(l) {
    var t = l, u = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Pv(
          u,
          t,
          t.pendingProps,
          t.type,
          void 0,
          W
        );
        break;
      case 11:
        t = Pv(
          u,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          W
        );
        break;
      case 5:
        Ki(t);
        var a = t;
        a === jl && (V ? (Yn(a), a.tag === 5 && a.stateNode != null && (gl = a.stateNode)) : (Yn(a), V = !0));
      default:
        cs(u, t), t = J = jo(t, ru), t = fs(u, t, ru);
    }
    l.memoizedProps = l.pendingProps, t === null ? Of(l) : J = t;
  }
  function le(l, t, u, a) {
    ou = ea = null, Ki(t), Ga = null, Ce = 0;
    var e = t.return;
    try {
      if (xy(
        l,
        e,
        t,
        u,
        W
      )) {
        zl = 1, tf(
          l,
          _t(u, l.current)
        ), J = null;
        return;
      }
    } catch (n) {
      if (e !== null) throw J = e, n;
      zl = 1, tf(
        l,
        _t(u, l.current)
      ), J = null;
      return;
    }
    t.flags & 32768 ? (V || a === 1 ? l = !0 : wa || (W & 536870912) !== 0 ? l = !1 : (Bu = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Xl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Js(t, l)) : Of(t);
  }
  function Of(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Js(
          t,
          Bu
        );
        return;
      }
      l = t.return;
      var u = Zy(
        t.alternate,
        t,
        ru
      );
      if (u !== null) {
        J = u;
        return;
      }
      if (t = t.sibling, t !== null) {
        J = t;
        return;
      }
      J = t = l;
    } while (t !== null);
    zl === 0 && (zl = 5);
  }
  function Js(l, t) {
    do {
      var u = Vy(l.alternate, l);
      if (u !== null) {
        u.flags &= 32767, J = u;
        return;
      }
      if (u = l.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !t && (l = l.sibling, l !== null)) {
        J = l;
        return;
      }
      J = l = u;
    } while (l !== null);
    zl = 6, J = null;
  }
  function ws(l, t, u, a, e, n, f, i, c, m, g, E) {
    l.cancelPendingCommit = null;
    do
      Af();
    while (El !== 0);
    if ((al & 6) !== 0) throw Error(y(327));
    if (t !== null) {
      if (t === l.current) throw Error(y(177));
      l === ml && (J = ml = null, W = 0), ga = t, Yt = l, It = u, Bc = e, Bs = a, Iy(
        l,
        t,
        u,
        f,
        i,
        c,
        E
      );
    }
  }
  function Iy(l, t, u, a, e, n, f) {
    var i = t.lanes | t.childLanes;
    if (Yc = i, i |= Ti, Om(
      l,
      u,
      i,
      a,
      e,
      n
    ), Fa = null, (u & 335544064) === u ? (ka = Ny(l), a = 10262) : (ka = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, er(dn, function() {
      return Zc(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), vf = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = U.T, U.T = null, e = G.p, G.p = 2, n = al, al |= 4;
      try {
        Ly(l, t, u);
      } finally {
        al = n, G.p = e, U.T = a;
      }
    }
    El = 1, vf ? $a = Or(
      f,
      l.containerInfo,
      ka,
      Gc,
      Xc,
      lr,
      Qc,
      Zc,
      Py
    ) : (Gc(), Xc(), Qc());
  }
  function Py(l) {
    if (El !== 0) {
      var t = Yt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function lr() {
    El === 3 && (El = 0, Us(ga, Yt), El = 4);
  }
  function Gc() {
    if (El === 1) {
      El = 0;
      var l = Yt, t = ga, u = It, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = U.T, U.T = null;
        var e = G.p;
        G.p = 2;
        var n = al;
        al |= 4;
        try {
          Ze = mf = !1, Ds(t, l, u), u = l0;
          var f = Oo(l.containerInfo), i = u.focusedElem, c = u.selectionRange;
          if (f !== i && i && i.ownerDocument && _o(
            i.ownerDocument.documentElement,
            i
          )) {
            if (c !== null && yi(i)) {
              var m = c.start, g = c.end;
              if (g === void 0 && (g = m), "selectionStart" in i)
                i.selectionStart = m, i.selectionEnd = Math.min(
                  g,
                  i.value.length
                );
              else {
                var E = i.ownerDocument || document, s = E && E.defaultView || window;
                if (s.getSelection) {
                  var h = s.getSelection(), _ = i.textContent.length, M = Math.min(c.start, _), Z = c.end === void 0 ? M : Math.min(c.end, _);
                  !h.extend && M > Z && (f = Z, Z = M, M = f);
                  var d = zo(
                    i,
                    M
                  ), o = zo(
                    i,
                    Z
                  );
                  if (d && o && (h.rangeCount !== 1 || h.anchorNode !== d.node || h.anchorOffset !== d.offset || h.focusNode !== o.node || h.focusOffset !== o.offset)) {
                    var r = E.createRange();
                    r.setStart(d.node, d.offset), h.removeAllRanges(), M > Z ? (h.addRange(r), h.extend(o.node, o.offset)) : (r.setEnd(o.node, o.offset), h.addRange(r));
                  }
                }
              }
            }
            for (E = [], h = i; h = h.parentNode; )
              h.nodeType === 1 && E.push({
                element: h,
                left: h.scrollLeft,
                top: h.scrollTop
              });
            for (typeof i.focus == "function" && i.focus(), i = 0; i < E.length; i++) {
              var T = E[i];
              T.element.scrollLeft = T.left, T.element.scrollTop = T.top;
            }
          }
          ce = !!Pc, l0 = Pc = null;
        } finally {
          al = n, G.p = e, U.T = a;
        }
      }
      l.current = t, El = 2;
    }
  }
  function Xc() {
    if (El === 2) {
      El = 0;
      var l = Yt, t = ga, u = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || u) {
        u = U.T, U.T = null;
        var a = G.p;
        G.p = 2;
        var e = al;
        al |= 4;
        try {
          bs(l, t.alternate, t);
        } finally {
          al = e, G.p = a, U.T = u;
        }
      }
      El = 3;
    }
  }
  function Qc() {
    if (El === 4 || El === 3) {
      El = 0;
      var l = $a;
      $a = null, rm();
      var t = Yt, u = ga, a = It, e = Bs, n = (a & 335544064) === a ? 10262 : 10256;
      if ((u.subtreeFlags & n) !== 0 || (u.flags & n) !== 0 ? El = 5 : (El = 0, ga = Yt = null, Ws(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (xu = null), Ff(a), u = u.stateNode, ct && typeof ct.onCommitFiberRoot == "function")
        try {
          ct.onCommitFiberRoot(
            se,
            u,
            void 0,
            (u.current.flags & 128) === 128
          );
        } catch {
        }
      if (e !== null) {
        u = U.T, n = G.p, G.p = 2, U.T = null;
        try {
          for (var f = t.onRecoverableError, i = 0; i < e.length; i++) {
            var c = e[i];
            f(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          U.T = u, G.p = n;
        }
      }
      if (e = Fa, f = ka, ka = null, e !== null && (Fa = null, f === null && (f = []), l !== null))
        for (c = 0; c < e.length; c++)
          u = (0, e[c])(
            f
          ), u !== void 0 && l.finished.finally(u);
      (It & 3) !== 0 && Af(), Pt(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === bf ? Je++ : (Je = 0, bf = t) : (Je = 0, bf = null), we(0);
    }
  }
  function Ws(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, De(t)));
  }
  function Af() {
    return $a !== null && ($a.skipTransition(), $a = null), Gc(), Xc(), Qc(), Zc();
  }
  function Zc() {
    if (El !== 5) return !1;
    var l = Yt, t = Yc;
    Yc = 0;
    var u = Ff(It), a = U.T, e = G.p;
    try {
      G.p = 32 > u ? 32 : u, U.T = null, u = Bc, Bc = null;
      var n = Yt, f = It;
      if (El = 0, ga = Yt = null, It = 0, (al & 6) !== 0) throw Error(y(331));
      var i = al;
      if (al |= 4, qs(n.current), Cs(
        n,
        n.current,
        f,
        u
      ), al = i, we(0, !1), ct && typeof ct.onPostCommitFiberRoot == "function")
        try {
          ct.onPostCommitFiberRoot(se, n);
        } catch {
        }
      return !0;
    } finally {
      G.p = e, U.T = a, Ws(l, t);
    }
  }
  function $s(l, t, u) {
    t = _t(u, t), t = nc(l.stateNode, t, 2), l = Cu(l, t, 2), l !== null && (me(l, 2), Pt(l));
  }
  function cl(l, t, u) {
    if (l.tag === 3)
      $s(l, l, u);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          $s(
            t,
            l,
            u
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (xu === null || !xu.has(a))) {
            l = _t(u, l), u = Kv(2), a = Cu(t, u, 2), a !== null && (Jv(
              u,
              a,
              t,
              l
            ), me(a, 2), Pt(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Vc(l, t, u) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new wy();
      var e = /* @__PURE__ */ new Set();
      a.set(t, e);
    } else
      e = a.get(t), e === void 0 && (e = /* @__PURE__ */ new Set(), a.set(t, e));
    e.has(u) || (qc = !0, e.add(u), l = tr.bind(null, l, t, u), t.then(l, l));
  }
  function tr(l, t, u) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, ml === l && (W & u) === u && ((zl === 4 || zl === 3 && (W & 62914560) === W && 300 > it() - Sf) && (al & 2) === 0 ? Pa(l, 0) : gf |= u, Wa === W && (Wa = 0)), Pt(l);
  }
  function Fs(l, t) {
    t === 0 && (t = j0()), l = ta(l, t), l !== null && (me(l, t), Pt(l));
  }
  function ur(l) {
    var t = l.memoizedState, u = 0;
    t !== null && (u = t.retryLane), Fs(l, u);
  }
  function ar(l, t) {
    var u = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, e = l.memoizedState;
        e !== null && (u = e.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(y(314));
    }
    a !== null && a.delete(t), Fs(l, u);
  }
  function er(l, t) {
    return Jf(l, t);
  }
  var te = null, ue = null, Lc = !1, Nf = !1, Kc = !1, Xu = 0;
  function Pt(l) {
    l !== ue && l.next === null && (ue === null ? te = ue = l : ue = ue.next = l), Nf = !0, Lc || (Lc = !0, fr());
  }
  function we(l, t) {
    if (!Kc && Nf) {
      Kc = !0;
      do
        for (var u = !1, a = te; a !== null; ) {
          if (l !== 0) {
            var e = a.pendingLanes;
            if (e === 0) var n = 0;
            else {
              var f = a.suspendedLanes, i = a.pingedLanes;
              n = (1 << 31 - ot(42 | l) + 1) - 1, n &= e & ~(f & ~i), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (u = !0, ld(a, n));
          } else
            n = W, n = hn(
              a,
              a === ml ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || de(a, n) || (u = !0, ld(a, n));
          a = a.next;
        }
      while (u);
      Kc = !1;
    }
  }
  function nr() {
    ks();
  }
  function ks() {
    Nf = Lc = !1;
    var l = 0;
    Xu !== 0 && gr() && (l = Xu);
    for (var t = it(), u = null, a = te; a !== null; ) {
      var e = a.next, n = Is(a, t);
      n === 0 ? (a.next = null, u === null ? te = e : u.next = e, e === null && (ue = u)) : (u = a, (l !== 0 || (n & 3) !== 0) && (Nf = !0)), a = e;
    }
    El !== 0 && El !== 5 || we(l), Xu !== 0 && (Xu = 0);
  }
  function Is(l, t) {
    for (var u = l.suspendedLanes, a = l.pingedLanes, e = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var f = 31 - ot(n), i = 1 << f, c = e[f];
      c === -1 ? ((i & u) === 0 || (i & a) !== 0) && (e[f] = _m(i, t)) : c <= t && (l.expiredLanes |= i), n &= ~i;
    }
    if (t = ml, u = W, u = hn(
      l,
      l === t ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, u === 0 || l === t && (il === 2 || il === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && wf(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((u & 3) === 0 || de(l, u)) {
      if (t = u & -u, t === l.callbackPriority) return t;
      switch (a !== null && wf(a), Ff(u)) {
        case 2:
        case 8:
          u = R0;
          break;
        case 32:
          u = dn;
          break;
        case 268435456:
          u = H0;
          break;
        default:
          u = dn;
      }
      return a = Ps.bind(null, l), u = Jf(u, a), l.callbackPriority = t, l.callbackNode = u, t;
    }
    return a !== null && a !== null && wf(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function Ps(l, t) {
    if (El !== 0 && El !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var u = l.callbackNode;
    if (Af() && l.callbackNode !== u)
      return null;
    var a = W;
    return a = hn(
      l,
      l === ml ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (xs(l, a, t), Is(l, it()), l.callbackNode != null && l.callbackNode === u ? Ps.bind(null, l) : null);
  }
  function ld(l, t) {
    if (Af()) return null;
    xs(l, t, !0);
  }
  function fr() {
    Tr(function() {
      (al & 6) !== 0 ? Jf(
        C0,
        nr
      ) : ks();
    });
  }
  function Jc() {
    if (Xu === 0) {
      var l = ia;
      l === 0 && (l = mn, mn <<= 1, (mn & 261888) === 0 && (mn = 256)), Xu = l;
    }
    return Xu;
  }
  function td(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : bn(l);
  }
  function ir(l, t, u, a, e) {
    if (t === "submit" && u && u.stateNode === e) {
      var n = td(
        (e[kl] || null).action
      ), f = a.submitter;
      f && (t = (t = f[kl] || null) ? td(t.formAction) : f.getAttribute("formAction"), t !== null && (n = t, f = null));
      var i = new An(
        "action",
        "action",
        null,
        a,
        e
      );
      l.push({
        event: i,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Xu !== 0) {
                  var c = new FormData(e, f);
                  lc(
                    u,
                    {
                      pending: !0,
                      data: c,
                      method: e.method,
                      action: n
                    },
                    null,
                    c
                  );
                }
              } else
                typeof n == "function" && (i.preventDefault(), c = new FormData(e, f), lc(
                  u,
                  {
                    pending: !0,
                    data: c,
                    method: e.method,
                    action: n
                  },
                  n,
                  c
                ));
            },
            currentTarget: e
          }
        ]
      });
    }
  }
  for (var wc = 0; wc < Si.length; wc++) {
    var Wc = Si[wc], cr = Wc.toLowerCase(), or = Wc[0].toUpperCase() + Wc.slice(1);
    Rt(
      cr,
      "on" + or
    );
  }
  Rt(Do, "onAnimationEnd"), Rt(Mo, "onAnimationIteration"), Rt(Uo, "onAnimationStart"), Rt("dblclick", "onDoubleClick"), Rt("focusin", "onFocus"), Rt("focusout", "onBlur"), Rt(Sy, "onTransitionRun"), Rt(Ty, "onTransitionStart"), Rt(Ey, "onTransitionCancel"), Rt(Co, "onTransitionEnd"), Oa("onMouseEnter", ["mouseout", "mouseover"]), Oa("onMouseLeave", ["mouseout", "mouseover"]), Oa("onPointerEnter", ["pointerout", "pointerover"]), Oa("onPointerLeave", ["pointerout", "pointerover"]), Iu(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Iu(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Iu("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Iu(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Iu(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Iu(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var We = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), vr = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(We)
  );
  function ud(l, t) {
    t = (t & 4) !== 0;
    for (var u = 0; u < l.length; u++) {
      var a = l[u], e = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var i = a[f], c = i.instance, m = i.currentTarget;
            if (i = i.listener, c !== n && e.isPropagationStopped())
              break l;
            n = i, e.currentTarget = m;
            try {
              n(e);
            } catch (g) {
              Mn(g);
            }
            e.currentTarget = null, n = c;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (i = a[f], c = i.instance, m = i.currentTarget, i = i.listener, c !== n && e.isPropagationStopped())
              break l;
            n = i, e.currentTarget = m;
            try {
              n(e);
            } catch (g) {
              Mn(g);
            }
            e.currentTarget = null, n = c;
          }
      }
    }
  }
  function w(l, t) {
    var u = t[X0];
    u === void 0 && (u = t[X0] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    u.has(a) || (ad(t, l, 2, !1), u.add(a));
  }
  function $c(l, t, u) {
    var a = 0;
    t && (a |= 4), ad(
      u,
      l,
      a,
      t
    );
  }
  var Df = "_reactListening" + Math.random().toString(36).slice(2);
  function Fc(l) {
    if (!l[Df]) {
      l[Df] = !0, V0.forEach(function(u) {
        u !== "selectionchange" && (vr.has(u) || $c(u, !1, l), $c(u, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Df] || (t[Df] = !0, $c("selectionchange", !1, t));
    }
  }
  function ad(l, t, u, a) {
    switch (Jd(t)) {
      case 2:
        var e = u1;
        break;
      case 8:
        e = a1;
        break;
      default:
        e = h0;
    }
    u = e.bind(
      null,
      t,
      u,
      l
    ), e = void 0, !ei || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (e = !0), a ? e !== void 0 ? l.addEventListener(t, u, {
      capture: !0,
      passive: e
    }) : l.addEventListener(t, u, !0) : e !== void 0 ? l.addEventListener(t, u, {
      passive: e
    }) : l.addEventListener(t, u, !1);
  }
  function kc(l, t, u, a, e) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var i = a.stateNode.containerInfo;
          if (i === e) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var c = f.tag;
              if ((c === 3 || c === 4) && f.stateNode.containerInfo === e)
                return;
              f = f.return;
            }
          for (; i !== null; ) {
            if (f = ku(i), f === null) return;
            if (c = f.tag, c === 5 || c === 6 || c === 26 || c === 27) {
              a = n = f;
              continue l;
            }
            i = i.parentNode;
          }
        }
        a = a.return;
      }
    uo(function() {
      var m = n, g = ui(u), E = [];
      l: {
        var s = Ro.get(l);
        if (s !== void 0) {
          var h = An, _ = l;
          switch (l) {
            case "keypress":
              if (_n(u) === 0) break l;
            case "keydown":
            case "keyup":
              h = Wm;
              break;
            case "focusin":
              _ = "focus", h = ci;
              break;
            case "focusout":
              _ = "blur", h = ci;
              break;
            case "beforeblur":
            case "afterblur":
              h = ci;
              break;
            case "click":
              if (u.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              h = no;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              h = Bm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              h = Pm;
              break;
            case Do:
            case Mo:
            case Uo:
              h = Gm;
              break;
            case Co:
              h = ty;
              break;
            case "scroll":
            case "scrollend":
              h = jm;
              break;
            case "wheel":
              h = ay;
              break;
            case "copy":
            case "cut":
            case "paste":
              h = Qm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              h = io;
              break;
            case "submit":
              h = km;
              break;
            case "toggle":
            case "beforetoggle":
              h = ny;
          }
          var M = (t & 4) !== 0, Z = !M && (l === "scroll" || l === "scrollend"), d = M ? s !== null ? s + "Capture" : null : s;
          M = [];
          for (var o = m, r; o !== null; ) {
            var T = o;
            if (r = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || r === null || d === null || (T = he(o, d), T != null && M.push(
              $e(o, T, r)
            )), Z) break;
            o = o.return;
          }
          0 < M.length && (s = new h(
            s,
            _,
            null,
            u,
            g
          ), E.push({ event: s, listeners: M }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (h = l === "mouseover" || l === "pointerover", s = l === "mouseout" || l === "pointerout", h && u !== ti && (_ = u.relatedTarget || u.fromElement) && (ku(_) || _[ba]))
            break l;
          (s || h) && (_ = g.window === g ? g : (h = g.ownerDocument) ? h.defaultView || h.parentWindow : window, s ? (h = u.relatedTarget || u.toElement, s = m, h = h ? ku(h) : null, h !== null && (Z = F(h), M = h.tag, h !== Z || M !== 5 && M !== 27 && M !== 6) && (h = null)) : (s = null, h = m), s !== h && (M = no, T = "onMouseLeave", d = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (M = io, T = "onPointerLeave", d = "onPointerEnter", o = "pointer"), Z = s == null ? _ : re(s), r = h == null ? _ : re(h), _ = new M(
            T,
            o + "leave",
            s,
            u,
            g
          ), _.target = Z, _.relatedTarget = r, T = null, ku(g) === m && (M = new M(
            d,
            o + "enter",
            h,
            u,
            g
          ), M.target = r, M.relatedTarget = Z, T = M), Z = T, M = s && h ? nt(
            s,
            h,
            sr
          ) : null, s !== null && ed(
            E,
            _,
            s,
            M,
            !1
          ), h !== null && Z !== null && ed(
            E,
            Z,
            h,
            M,
            !0
          )));
        }
        l: {
          if (s = m ? re(m) : window, h = s.nodeName && s.nodeName.toLowerCase(), h === "select" || h === "input" && s.type === "file")
            var A = ho;
          else if (yo(s))
            if (go)
              A = ry;
            else {
              A = my;
              var $ = dy;
            }
          else
            h = s.nodeName, !h || h.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? m && li(m.elementType) && (A = ho) : A = yy;
          if (A && (A = A(l, m))) {
            ro(
              E,
              A,
              u,
              g
            );
            break l;
          }
          $ && $(l, s, m);
        }
        switch ($ = m ? re(m) : window, l) {
          case "focusin":
            (yo($) || $.contentEditable === "true") && (Ca = $, ri = m, Oe = null);
            break;
          case "focusout":
            Oe = ri = Ca = null;
            break;
          case "mousedown":
            hi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            hi = !1, Ao(E, u, g);
            break;
          case "selectionchange":
            if (gy) break;
          case "keydown":
          case "keyup":
            Ao(E, u, g);
        }
        var C;
        if (vi)
          l: {
            switch (l) {
              case "compositionstart":
                var j = "onCompositionStart";
                break l;
              case "compositionend":
                j = "onCompositionEnd";
                break l;
              case "compositionupdate":
                j = "onCompositionUpdate";
                break l;
            }
            j = void 0;
          }
        else
          Ua ? so(l, u) && (j = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (j = "onCompositionStart");
        j && (co && u.locale !== "ko" && (Ua || j !== "onCompositionStart" ? j === "onCompositionEnd" && Ua && (C = ao()) : (bu = g, ni = "value" in bu ? bu.value : bu.textContent, Ua = !0)), $ = Mf(m, j), 0 < $.length && (j = new fo(
          j,
          l,
          null,
          u,
          g
        ), E.push({ event: j, listeners: $ }), C ? j.data = C : (C = mo(u), C !== null && (j.data = C)))), (C = iy ? cy(l, u) : oy(l, u)) && (j = Mf(m, "onBeforeInput"), 0 < j.length && ($ = new fo(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          g
        ), E.push({
          event: $,
          listeners: j
        }), $.data = C)), ir(
          E,
          l,
          m,
          u,
          g
        );
      }
      ud(E, t);
    });
  }
  function $e(l, t, u) {
    return {
      instance: l,
      listener: t,
      currentTarget: u
    };
  }
  function Mf(l, t) {
    for (var u = t + "Capture", a = []; l !== null; ) {
      var e = l, n = e.stateNode;
      if (e = e.tag, e !== 5 && e !== 26 && e !== 27 || n === null || (e = he(l, u), e != null && a.unshift(
        $e(l, e, n)
      ), e = he(l, t), e != null && a.push(
        $e(l, e, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function sr(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function ed(l, t, u, a, e) {
    for (var n = t._reactName, f = []; u !== null && u !== a; ) {
      var i = u, c = i.alternate, m = i.stateNode;
      if (i = i.tag, c !== null && c === a) break;
      i !== 5 && i !== 26 && i !== 27 || m === null || (c = m, e ? (m = he(u, n), m != null && f.unshift(
        $e(u, m, c)
      )) : e || (m = he(u, n), m != null && f.push(
        $e(u, m, c)
      ))), u = u.return;
    }
    f.length !== 0 && l.push({ event: t, listeners: f });
  }
  var dr = /\r\n?/g, mr = /\u0000|\uFFFD/g;
  function nd(l) {
    return (typeof l == "string" ? l : "" + l).replace(dr, `
`).replace(mr, "");
  }
  function fd(l, t) {
    return t = nd(t), nd(l) === t;
  }
  function ol(l, t, u, a, e, n) {
    switch (u) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Na(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Na(l, "" + a);
        else return;
        break;
      case "className":
        En(l, "class", a);
        break;
      case "tabIndex":
        En(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        En(l, u, a);
        break;
      case "style":
        lo(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          En(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || u !== "href")) {
          l.removeAttribute(u);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(u);
          break;
        }
        a = bn(a), l.setAttribute(u, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            u,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (u === "formAction" ? (t !== "input" && ol(l, t, "name", e.name, e, null), ol(
            l,
            t,
            "formEncType",
            e.formEncType,
            e,
            null
          ), ol(
            l,
            t,
            "formMethod",
            e.formMethod,
            e,
            null
          ), ol(
            l,
            t,
            "formTarget",
            e.formTarget,
            e,
            null
          )) : (ol(l, t, "encType", e.encType, e, null), ol(l, t, "method", e.method, e, null), ol(l, t, "target", e.target, e, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(u);
          break;
        }
        a = bn(a), l.setAttribute(u, a);
        break;
      case "onClick":
        a != null && (l.onclick = Vt);
        return;
      case "onScroll":
        a != null && w("scroll", l);
        return;
      case "onScrollEnd":
        a != null && w("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(y(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(y(60));
            n?.__html !== u && (l.innerHTML = u);
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        u = bn(a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          u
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
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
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
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, "") : l.removeAttribute(u);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(u, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(u, a) : l.removeAttribute(u);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(u) : l.setAttribute(u, a);
        break;
      case "popover":
        w("beforetoggle", l), w("toggle", l), Tn(l, "popover", a);
        break;
      case "xlinkActuate":
        au(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        au(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        au(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        au(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        au(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        au(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        au(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        au(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        au(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Tn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N")
          u = Hm.get(u) || u, Tn(l, u, a);
        else return;
    }
    ll = !0;
  }
  function Ic(l, t, u, a, e, n) {
    switch (u) {
      case "style":
        lo(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(y(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(y(60));
            n?.__html !== u && (l.innerHTML = u);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Na(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Na(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && w("scroll", l);
        return;
      case "onScrollEnd":
        a != null && w("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Vt);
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
        if (!L0.hasOwnProperty(u))
          l: {
            if (u[0] === "o" && u[1] === "n" && (e = u.endsWith("Capture"), n = u.slice(2, e ? u.length - 7 : void 0), t = l[kl] || null, t = t != null ? t[u] : null, typeof t == "function" && l.removeEventListener(n, t, e), typeof a == "function")) {
              typeof t != "function" && t !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, a, e);
              break l;
            }
            ll = !0, u in l ? l[u] = a : a === !0 ? l.setAttribute(u, "") : Tn(l, u, a);
          }
        return;
    }
    ll = !0;
  }
  function Vl(l, t, u) {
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
        w("error", l), w("load", l);
        var a = !1, e = !1, n;
        for (n in u)
          if (u.hasOwnProperty(n)) {
            var f = u[n];
            if (f != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  e = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(y(137, t));
                default:
                  ol(l, t, n, f, u, null);
              }
          }
        e && ol(l, t, "srcSet", u.srcSet, u, null), a && ol(l, t, "src", u.src, u, null);
        return;
      case "input":
        w("invalid", l);
        var i = n = f = e = null, c = null, m = null;
        for (a in u)
          if (u.hasOwnProperty(a)) {
            var g = u[a];
            if (g != null)
              switch (a) {
                case "name":
                  e = g;
                  break;
                case "type":
                  f = g;
                  break;
                case "checked":
                  c = g;
                  break;
                case "defaultChecked":
                  m = g;
                  break;
                case "value":
                  n = g;
                  break;
                case "defaultValue":
                  i = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null)
                    throw Error(y(137, t));
                  break;
                default:
                  ol(l, t, a, g, u, null);
              }
          }
        F0(
          l,
          n,
          i,
          c,
          m,
          f,
          e,
          !1
        );
        return;
      case "select":
        w("invalid", l), a = f = n = null;
        for (e in u)
          if (u.hasOwnProperty(e) && (i = u[e], i != null))
            switch (e) {
              case "value":
                n = i;
                break;
              case "defaultValue":
                f = i;
                break;
              case "multiple":
                a = i;
              default:
                ol(l, t, e, i, u, null);
            }
        t = n, u = f, l.multiple = !!a, t != null ? Aa(l, !!a, t, !1) : u != null && Aa(l, !!a, u, !0);
        return;
      case "textarea":
        w("invalid", l), n = e = a = null;
        for (f in u)
          if (u.hasOwnProperty(f) && (i = u[f], i != null))
            switch (f) {
              case "value":
                a = i;
                break;
              case "defaultValue":
                e = i;
                break;
              case "children":
                n = i;
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(y(91));
                break;
              default:
                ol(l, t, f, i, u, null);
            }
        I0(l, a, e, n);
        return;
      case "option":
        for (c in u)
          u.hasOwnProperty(c) && (a = u[c], a != null) && (c === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : ol(l, t, c, a, u, null));
        return;
      case "dialog":
        w("beforetoggle", l), w("toggle", l), w("cancel", l), w("close", l);
        break;
      case "iframe":
      case "object":
        w("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < We.length; a++)
          w(We[a], l);
        break;
      case "image":
        w("error", l), w("load", l);
        break;
      case "details":
        w("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        w("error", l), w("load", l);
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
        for (m in u)
          if (u.hasOwnProperty(m) && (a = u[m], a != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(y(137, t));
              default:
                ol(l, t, m, a, u, null);
            }
        return;
      default:
        if (li(t)) {
          for (g in u)
            u.hasOwnProperty(g) && (a = u[g], a !== void 0 && Ic(
              l,
              t,
              g,
              a,
              u,
              void 0
            ));
          return;
        }
    }
    for (i in u)
      u.hasOwnProperty(i) && (a = u[i], a != null && ol(l, t, i, a, u, null));
  }
  var yr = {};
  function rr(l, t, u, a) {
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
        var e = null, n = null, f = null, i = null, c = null, m = null, g = null;
        for (h in u) {
          var E = u[h];
          if (u.hasOwnProperty(h) && E != null)
            switch (h) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                c = E;
              default:
                a.hasOwnProperty(h) || ol(l, t, h, null, a, E);
            }
        }
        for (var s in a) {
          var h = a[s];
          if (E = u[s], a.hasOwnProperty(s) && (h != null || E != null))
            switch (s) {
              case "type":
                h !== E && (ll = !0), n = h;
                break;
              case "name":
                h !== E && (ll = !0), e = h;
                break;
              case "checked":
                h !== E && (ll = !0), m = h;
                break;
              case "defaultChecked":
                h !== E && (ll = !0), g = h;
                break;
              case "value":
                h !== E && (ll = !0), f = h;
                break;
              case "defaultValue":
                h !== E && (ll = !0), i = h;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(y(137, t));
                break;
              default:
                h !== E && ol(
                  l,
                  t,
                  s,
                  h,
                  a,
                  E
                );
            }
        }
        If(
          l,
          f,
          i,
          c,
          m,
          g,
          n,
          e
        );
        return;
      case "select":
        h = f = i = s = null;
        for (n in u)
          if (c = u[n], u.hasOwnProperty(n) && c != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                h = c;
              default:
                a.hasOwnProperty(n) || ol(
                  l,
                  t,
                  n,
                  null,
                  a,
                  c
                );
            }
        for (e in a)
          if (n = a[e], c = u[e], a.hasOwnProperty(e) && (n != null || c != null))
            switch (e) {
              case "value":
                n !== c && (ll = !0), s = n;
                break;
              case "defaultValue":
                n !== c && (ll = !0), i = n;
                break;
              case "multiple":
                n !== c && (ll = !0), f = n;
              default:
                n !== c && ol(
                  l,
                  t,
                  e,
                  n,
                  a,
                  c
                );
            }
        t = i, u = f, a = h, s != null ? Aa(l, !!u, s, !1) : !!a != !!u && (t != null ? Aa(l, !!u, t, !0) : Aa(l, !!u, u ? [] : "", !1));
        return;
      case "textarea":
        h = s = null;
        for (i in u)
          if (e = u[i], u.hasOwnProperty(i) && e != null && !a.hasOwnProperty(i))
            switch (i) {
              case "value":
                break;
              case "children":
                break;
              default:
                ol(l, t, i, null, a, e);
            }
        for (f in a)
          if (e = a[f], n = u[f], a.hasOwnProperty(f) && (e != null || n != null))
            switch (f) {
              case "value":
                e !== n && (ll = !0), s = e;
                break;
              case "defaultValue":
                e !== n && (ll = !0), h = e;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (e != null) throw Error(y(91));
                break;
              default:
                e !== n && ol(l, t, f, e, a, n);
            }
        k0(l, s, h);
        return;
      case "option":
        for (var _ in u)
          s = u[_], u.hasOwnProperty(_) && s != null && !a.hasOwnProperty(_) && (_ === "selected" ? l.selected = !1 : ol(
            l,
            t,
            _,
            null,
            a,
            s
          ));
        for (c in a)
          s = a[c], h = u[c], a.hasOwnProperty(c) && s !== h && (s != null || h != null) && (c === "selected" ? (s !== h && (ll = !0), l.selected = s && typeof s != "function" && typeof s != "symbol") : ol(
            l,
            t,
            c,
            s,
            a,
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
        for (var M in u)
          s = u[M], u.hasOwnProperty(M) && s != null && !a.hasOwnProperty(M) && ol(l, t, M, null, a, s);
        for (m in a)
          if (s = a[m], h = u[m], a.hasOwnProperty(m) && s !== h && (s != null || h != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (s != null)
                  throw Error(y(137, t));
                break;
              default:
                ol(
                  l,
                  t,
                  m,
                  s,
                  a,
                  h
                );
            }
        return;
      default:
        if (li(t)) {
          for (var Z in u)
            s = u[Z], u.hasOwnProperty(Z) && s !== void 0 && !a.hasOwnProperty(Z) && Ic(
              l,
              t,
              Z,
              void 0,
              a,
              s
            );
          for (g in a)
            s = a[g], h = u[g], !a.hasOwnProperty(g) || s === h || s === void 0 && h === void 0 || Ic(
              l,
              t,
              g,
              s,
              a,
              h
            );
          return;
        }
    }
    for (var d in u)
      s = u[d], u.hasOwnProperty(d) && s != null && !a.hasOwnProperty(d) && ol(l, t, d, null, a, s);
    for (E in a)
      s = a[E], h = u[E], !a.hasOwnProperty(E) || s === h || s == null && h == null || ol(l, t, E, s, a, h);
  }
  function id(l) {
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
  function hr() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, u = performance.getEntriesByType("resource"), a = 0; a < u.length; a++) {
        var e = u[a], n = e.transferSize, f = e.initiatorType, i = e.duration;
        if (n && i && id(f)) {
          for (f = 0, i = e.responseEnd, a += 1; a < u.length; a++) {
            var c = u[a], m = c.startTime;
            if (m > i) break;
            var g = c.transferSize, E = c.initiatorType;
            g && id(E) && (c = c.responseEnd, f += g * (c < i ? 1 : (i - m) / (c - m)));
          }
          if (--a, t += 8 * (n + f) / (e.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var Pc = null, l0 = null;
  function Fe(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function cd(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function od(l, t) {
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
  function vd(l, t, u, a) {
    return u = Fe(
      u
    ).createElement(l), u[xl] = a, u[kl] = t, Vl(u, l, t), ql(u), u;
  }
  function t0(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var u0 = null;
  function gr() {
    var l = window.event;
    return l && l.type === "popstate" ? l === u0 ? !1 : (u0 = l, !0) : (u0 = null, !1);
  }
  var a0 = typeof setTimeout == "function" ? setTimeout : void 0, Sr = typeof clearTimeout == "function" ? clearTimeout : void 0, sd = typeof Promise == "function" ? Promise : void 0, dd = typeof requestAnimationFrame == "function" ? requestAnimationFrame : a0, Tr = typeof queueMicrotask == "function" ? queueMicrotask : typeof sd < "u" ? function(l) {
    return sd.resolve(null).then(l).catch(Er);
  } : a0;
  function Er(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Qu(l) {
    return l === "head";
  }
  function md(l, t) {
    var u = t, a = 0;
    do {
      var e = u.nextSibling;
      if (l.removeChild(u), e && e.nodeType === 8)
        if (u = e.data, u === "/$" || u === "/&") {
          if (a === 0) {
            l.removeChild(e), oe(t);
            return;
          }
          a--;
        } else if (u === "$" || u === "$?" || u === "$~" || u === "$!" || u === "&")
          a++;
        else if (u === "html")
          s0(
            l.ownerDocument.documentElement
          );
        else if (u === "head") {
          u = l.ownerDocument.head, s0(u);
          for (var n = u.firstChild; n; ) {
            var f = n.nextSibling, i = n.nodeName;
            n[ye] || i === "SCRIPT" || i === "STYLE" || i === "LINK" && n.rel.toLowerCase() === "stylesheet" || u.removeChild(n), n = f;
          }
        } else
          u === "body" && s0(l.ownerDocument.body);
      u = e;
    } while (u);
    oe(t);
  }
  function yd(l, t) {
    var u = l;
    l = 0;
    do {
      var a = u.nextSibling;
      if (u.nodeType === 1 ? t ? (u._stashedDisplay = u.style.display, u.style.display = "none") : (u.style.display = u._stashedDisplay || "", u.getAttribute("style") === "" && u.removeAttribute("style")) : u.nodeType === 3 && (t ? (u._stashedText = u.nodeValue, u.nodeValue = "") : u.nodeValue = u._stashedText || ""), a && a.nodeType === 8)
        if (u = a.data, u === "/$") {
          if (l === 0) break;
          l--;
        } else
          u !== "$" && u !== "$?" && u !== "$~" && u !== "$!" || l++;
      u = a;
    } while (u);
  }
  function rd(l, t, u) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, u != null && (l.style.viewTransitionClass = u), u = getComputedStyle(l), u.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var e = a = 0; e < t.length; e++) {
          var n = t[e];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + u.paddingTop, l.marginBottom = "-" + u.paddingBottom);
    }
  }
  function hd(l, t) {
    l = l.style, t = t.style;
    var u = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), u = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (u = t.display, l.display = u == null || typeof u == "boolean" ? "" : u, u = t.margin, u != null ? l.margin = u : (u = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = u == null || typeof u == "boolean" ? "" : u, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function br(l, t, u) {
    return u = u.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= u.innerHeight && l.left <= u.innerWidth
    };
  }
  function e0(l) {
    var t = l.getBoundingClientRect(), u = getComputedStyle(l);
    return br(t, u, l);
  }
  function zr(l) {
    return l.documentElement.clientHeight;
  }
  function _r(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Or(l, t, u, a, e, n, f, i, c) {
    var m = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var g = m.startViewTransition({
        update: function() {
          var s = m.defaultView, h = s.navigation && s.navigation.transition, _ = m.fonts.status;
          a();
          var M = [];
          if (_ === "loaded" && (zr(m), m.fonts.status === "loading" && M.push(m.fonts.ready)), _ = M.length, l !== null)
            for (var Z = l.suspenseyImages, d = 0, o = 0; o < Z.length; o++) {
              var r = Z[o];
              if (!r.complete) {
                var T = r.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < s.innerHeight && T.left < s.innerWidth) {
                  if (d += pd(r), d > Rf) {
                    M.length = _;
                    break;
                  }
                  r = new Promise(
                    _r.bind(r)
                  ), M.push(r);
                }
              }
            }
          if (0 < M.length)
            return s = Promise.race([
              Promise.all(M),
              new Promise(function(A) {
                return setTimeout(A, 500);
              })
            ]).then(e, e), (h ? Promise.allSettled([h.finished, s]) : s).then(n, n);
          if (e(), h)
            return h.finished.then(
              n,
              n
            );
          n();
        },
        types: u
      });
      m.__reactViewTransition = g;
      var E = [];
      return g.ready.then(
        function() {
          for (var s = m.documentElement.getAnimations({
            subtree: !0
          }), h = 0; h < s.length; h++) {
            var _ = s[h], M = _.effect, Z = M.pseudoElement;
            if (Z != null && Z.startsWith("::view-transition")) {
              E.push(_), _ = M.getKeyframes();
              for (var d = Z = void 0, o = !0, r = 0; r < _.length; r++) {
                var T = _[r], A = T.width;
                if (Z === void 0) Z = A;
                else if (Z !== A) {
                  o = !1;
                  break;
                }
                if (A = T.height, d === void 0) d = A;
                else if (d !== A) {
                  o = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              o && Z !== void 0 && d !== void 0 && (M.setKeyframes(_), o = getComputedStyle(
                M.target,
                M.pseudoElement
              ), o.width !== Z || o.height !== d) && (o = _[0], o.width = Z, o.height = d, o = _[_.length - 1], o.width = Z, o.height = d, M.setKeyframes(_));
            }
          }
          f();
        },
        function(s) {
          m.__reactViewTransition === g && (m.__reactViewTransition = null);
          try {
            typeof s == "object" && s !== null && s.name === "InvalidStateError" && (s.message === "View transition was skipped because document visibility state is hidden." || s.message === "Skipping view transition because document visibility state has become hidden." || s.message === "Skipping view transition because viewport size changed." || s.message === "Transition was aborted because of invalid state") && (s = null), s !== null && c(s);
          } finally {
            a(), e(), f();
          }
        }
      ), g.finished.finally(function() {
        for (var s = 0; s < E.length; s++)
          E[s].cancel();
        m.__reactViewTransition === g && (m.__reactViewTransition = null), i();
      }), g;
    } catch {
      return a(), e(), f(), null;
    }
  }
  function Sa(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  Sa.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : K({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, Sa.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, u = l.getAnimations({ subtree: !0 }), a = [], e = 0; e < u.length; e++) {
      var n = u[e].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(u[e]);
    }
    return a;
  }, Sa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function gd(l) {
    return {
      name: l,
      group: new Sa("group", l),
      imagePair: new Sa("image-pair", l),
      old: new Sa("old", l),
      new: new Sa("new", l)
    };
  }
  function gt(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  gt.prototype.addEventListener = function(l, t, u) {
    var a = null, e = null;
    if (!(u != null && typeof u != "boolean" && (a = u.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Td(n, l, t, u) === -1) {
        var f = this, i = t;
        u != null && typeof u != "boolean" && u.once === !0 && (i = function(c) {
          f.removeEventListener(
            l,
            t,
            u
          ), typeof t == "function" ? t.call(this, c) : t.handleEvent(c);
        }), a !== null && (e = f.removeEventListener.bind(
          f,
          l,
          t,
          u
        ), a.addEventListener("abort", e, { once: !0 }), e = a.removeEventListener.bind(a, "abort", e)), a = ae(u), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: u,
          attachedListener: i,
          cleanup: e
        }), S(
          this._fragmentFiber.child,
          !1,
          Ar,
          l,
          i,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function Ar(l, t, u, a) {
    return rl(l).addEventListener(
      t,
      u,
      a
    ), !1;
  }
  gt.prototype.removeEventListener = function(l, t, u) {
    var a = this._eventListeners;
    if (a !== null && (t = Td(
      a,
      l,
      t,
      u
    ), t !== -1)) {
      var e = a[t];
      u = e.attachedListener;
      var n = e.cleanup;
      e = ae(e.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        Nr,
        l,
        u,
        e
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function Nr(l, t, u, a) {
    return rl(l).removeEventListener(
      t,
      u,
      a
    ), !1;
  }
  function ae(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Sd(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Td(l, t, u, a) {
    if (l.length === 0) return -1;
    a = Sd(a);
    for (var e = 0; e < l.length; e++) {
      var n = l[e];
      if (n.type === t && n.listener === u && Sd(n.optionsOrUseCapture) === a)
        return e;
    }
    return -1;
  }
  gt.prototype.dispatchEvent = function(l) {
    var t = q(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = rl(t);
    var u = this._eventListeners;
    if (u !== null && 0 < u.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (u)
        for (var e = 0; e < u.length; e++) {
          var n = u[e];
          a.addEventListener(
            n.type,
            n.attachedListener,
            ae(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), u)
        for (e = 0; e < u.length; e++)
          n = u[e], a.removeEventListener(
            n.type,
            n.attachedListener,
            ae(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, gt.prototype.focus = function(l) {
    S(
      this._fragmentFiber.child,
      !0,
      Ed,
      l,
      void 0,
      void 0
    );
  };
  function Ed(l, t) {
    return l.tag === 6 ? !1 : (l = rl(l), xr(l, t));
  }
  gt.prototype.focusLast = function(l) {
    var t = [];
    S(
      this._fragmentFiber.child,
      !0,
      n0,
      t,
      void 0,
      void 0
    );
    for (var u = t.length - 1; 0 <= u && !Ed(t[u], l); u--) ;
  };
  function n0(l, t) {
    return t.push(l), !1;
  }
  gt.prototype.blur = function() {
    var l = q(
      this._fragmentFiber
    );
    l !== null && (l = rl(l), l = Fe(l).activeElement, l !== null && S(
      this._fragmentFiber.child,
      !1,
      Dr,
      l,
      void 0,
      void 0
    ));
  };
  function Dr(l, t) {
    return l.tag === 6 ? !1 : (l = rl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  gt.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), S(
      this._fragmentFiber.child,
      !1,
      Mr,
      l,
      void 0,
      void 0
    );
  };
  function Mr(l, t) {
    return l.tag === 6 || (l = rl(l), t.observe(l)), !1;
  }
  gt.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), S(
        this._fragmentFiber.child,
        !1,
        Ur,
        l,
        void 0,
        void 0
      );
      for (var u = t = 0; u < Bt.length; u++) {
        var a = Bt[u];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Bt[t++] = a;
      }
      Bt.length = t;
    }
  };
  function Ur(l, t) {
    return l.tag === 6 || (l = rl(l), t.unobserve(l)), !1;
  }
  var Bt = [], f0 = !1;
  function Cr(l, t, u) {
    Bt.push({
      fragmentInstance: l,
      observer: t,
      instance: u
    }), f0 || (f0 = !0, Gr(function() {
      f0 = !1;
      var a = Bt;
      Bt = [];
      for (var e = 0; e < a.length; e++) {
        var n = a[e];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  gt.prototype.getClientRects = function() {
    var l = [];
    return S(
      this._fragmentFiber.child,
      !1,
      Rr,
      l,
      void 0,
      void 0
    ), l;
  };
  function Rr(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var u = l.ownerDocument.createRange();
      u.selectNodeContents(l), t.push.apply(t, u.getClientRects());
    } else
      l = rl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  gt.prototype.getRootNode = function(l) {
    var t = q(
      this._fragmentFiber
    );
    return t === null ? this : rl(t).getRootNode(l);
  }, gt.prototype.compareDocumentPosition = function(l) {
    var t = q(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var u = [];
    S(
      this._fragmentFiber.child,
      !1,
      n0,
      u,
      void 0,
      void 0
    );
    var a = rl(t);
    if (u.length === 0) {
      if (u = a, Ol(this._fragmentFiber)) {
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
        t != null && (u = t);
      }
      t = this._fragmentFiber;
      var e = a = u.compareDocumentPosition(l);
      return u === l ? e = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = at(t)[1], u === null ? e = Node.DOCUMENT_POSITION_PRECEDING : (l = rl(u).compareDocumentPosition(
        l
      ), e = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), e |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = rl(u[0]), e = rl(u[u.length - 1]);
    var n = Ol(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(l), i = e.compareDocumentPosition(l), c = f & Node.DOCUMENT_POSITION_CONTAINED_BY || i & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return i = a && n && f & Node.DOCUMENT_POSITION_FOLLOWING && i & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && e === l || c || i ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && e === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Hr(
      t,
      this._fragmentFiber,
      u[0],
      u[u.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Hr(l, t, u, a, e) {
    var n = ku(e);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (u = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              u = !0;
              break l;
            }
            n = n.return;
          }
          u = !1;
        }
      return u;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = e.ownerDocument, e === n || e === n.documentElement || e === n.body;
      l: {
        for (n = t, t = q(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === u) && (t = nt(
      u,
      n,
      Gt
    ), t === null ? t = !1 : (S(
      t,
      !0,
      wu,
      n,
      u
    ), n = St, St = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = nt(
      a,
      n,
      Gt
    ), t === null ? t = !1 : (S(
      t,
      !0,
      xt,
      n,
      a
    ), n = St, et = St = null, t = n !== null)), t) : !1;
  }
  function bd(l, t) {
    var u = l.ownerDocument.createRange();
    u.selectNodeContents(l), l = u.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  gt.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(y(566));
    var t = [];
    S(
      this._fragmentFiber.child,
      !1,
      n0,
      t,
      void 0,
      void 0
    );
    var u = l !== !1;
    if (t.length === 0) {
      var a = at(
        this._fragmentFiber
      );
      if (a = u ? a[1] || a[0] || q(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = rl(a), bd(l, u);
        return;
      }
      if (a = rl(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          u = "host" in a ? a.host : null, u !== null && u.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = u ? t.length - 1 : 0; a !== (u ? -1 : t.length); ) {
      var e = t[a];
      e.tag === 6 ? (e = rl(e), bd(e, u)) : rl(e).scrollIntoView(l), a += u ? -1 : 1;
    }
  };
  function qr(l, t) {
    return l = rl(l), zd(l, t), !1;
  }
  function zd(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function _d(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = u[a];
        l.addEventListener(
          e.type,
          e.attachedListener,
          ae(e.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      for (var f = 0, i = 0; i < Bt.length; i++) {
        var c = Bt[i];
        (c.fragmentInstance !== t || c.observer !== n || c.instance !== l) && (Bt[f++] = c);
      }
      Bt.length = f, n.observe(l);
    }), zd(l, t));
  }
  function jr(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = u[a];
        l.removeEventListener(
          e.type,
          e.attachedListener,
          ae(e.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      typeof n.rootMargin == "string" ? Cr(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function i0(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var u = t;
      switch (t = t.nextSibling, u.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          i0(u), Sn(u);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (u.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(u);
    }
  }
  function Yr(l, t, u, a) {
    for (; l.nodeType === 1; ) {
      var e = u;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[ye])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== e.rel || l.getAttribute("href") !== (e.href == null || e.href === "" ? null : e.href) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin) || l.getAttribute("title") !== (e.title == null ? null : e.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (e.src == null ? null : e.src) || l.getAttribute("type") !== (e.type == null ? null : e.type) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = e.name == null ? null : "" + e.name;
        if (e.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Mt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Br(l, t, u) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = Mt(l.nextSibling), l === null)) return null;
    return l;
  }
  function Od(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Mt(l.nextSibling), l === null)) return null;
    return l;
  }
  function c0(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function o0(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function pr(l, t) {
    var u = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || u.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), u.removeEventListener("DOMContentLoaded", a);
      };
      u.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function Mt(l) {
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
  var v0 = null;
  function Ad(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "/$" || u === "/&") {
          if (t === 0)
            return Mt(l.nextSibling);
          t--;
        } else
          u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Nd(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "$" || u === "$!" || u === "$?" || u === "$~" || u === "&") {
          if (t === 0) return l;
          t--;
        } else u !== "/$" && u !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function xr(l, t) {
    function u() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", u, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", u, !0);
    }
    return a;
  }
  function Gr(l) {
    dd(function() {
      dd(function(t) {
        return l(t);
      });
    });
  }
  function Dd(l, t, u) {
    switch (t = Fe(u), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(y(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(y(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(y(454));
        return l;
      default:
        throw Error(y(451));
    }
  }
  function Md(l, t, u) {
    for (var a in u) {
      var e = u[a];
      u.hasOwnProperty(a) && e != null && ol(l, t, a, null, yr, e);
    }
    u.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Vt && (l.onclick = null), Sn(l);
  }
  function s0(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Sn(l);
  }
  var Ut = /* @__PURE__ */ new Map(), Ud = /* @__PURE__ */ new Set();
  function ke(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var hu = G.d;
  G.d = {
    f: Xr,
    r: Qr,
    D: Zr,
    C: Vr,
    L: Lr,
    m: Kr,
    X: wr,
    S: Jr,
    M: Wr
  };
  function Xr() {
    var l = hu.f(), t = zf();
    return l || t;
  }
  function Qr(l) {
    var t = za(l);
    t !== null && t.tag === 5 && t.type === "form" ? Rv(t) : hu.r(l);
  }
  var ee = typeof document > "u" ? null : document;
  function Cd(l, t, u) {
    var a = ee;
    if (a && typeof t == "string" && t) {
      var e = bt(t);
      e = 'link[rel="' + l + '"][href="' + e + '"]', typeof u == "string" && (e += '[crossorigin="' + u + '"]'), Ud.has(e) || (Ud.add(e), l = { rel: l, crossOrigin: u, href: t }, a.querySelector(e) === null && (t = a.createElement("link"), Vl(t, "link", l), ql(t), a.head.appendChild(t)));
    }
  }
  function Zr(l) {
    hu.D(l), Cd("dns-prefetch", l, null);
  }
  function Vr(l, t) {
    hu.C(l, t), Cd("preconnect", l, t);
  }
  function Lr(l, t, u) {
    hu.L(l, t, u);
    var a = ee;
    if (a && l && t) {
      var e = 'link[rel="preload"][as="' + bt(t) + '"]';
      t === "image" && u && u.imageSrcSet ? (e += '[imagesrcset="' + bt(
        u.imageSrcSet
      ) + '"]', typeof u.imageSizes == "string" && (e += '[imagesizes="' + bt(
        u.imageSizes
      ) + '"]')) : e += '[href="' + bt(l) + '"]';
      var n = e;
      switch (t) {
        case "style":
          n = ne(l);
          break;
        case "script":
          n = fe(l);
      }
      if (!(Ut.has(n) || (l = K(
        {
          rel: "preload",
          href: t === "image" && u && u.imageSrcSet ? void 0 : l,
          as: t
        },
        u
      ), Ut.set(n, l), a.querySelector(e) !== null || t === "style" && a.querySelector(Ie(n)) || t === "script" && a.querySelector(Pe(n))))) {
        var f = a.createElement("link");
        Vl(f, "link", l), t === "style" && (f[gn] = !0, f.onload = f.onerror = function() {
          Z0(f);
        }), ql(f), a.head.appendChild(f);
      }
    }
  }
  function Kr(l, t) {
    hu.m(l, t);
    var u = ee;
    if (u && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", e = 'link[rel="modulepreload"][as="' + bt(a) + '"][href="' + bt(l) + '"]', n = e;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = fe(l);
      }
      if (!Ut.has(n) && (l = K({ rel: "modulepreload", href: l }, t), Ut.set(n, l), u.querySelector(e) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (u.querySelector(Pe(n)))
              return;
        }
        a = u.createElement("link"), Vl(a, "link", l), ql(a), u.head.appendChild(a);
      }
    }
  }
  function Jr(l, t, u) {
    hu.S(l, t, u);
    var a = ee;
    if (a && l) {
      var e = _a(a).hoistableStyles, n = ne(l);
      t = t || "default";
      var f = e.get(n);
      if (!f) {
        var i = { loading: 0, preload: null };
        if (f = a.querySelector(
          Ie(n)
        ))
          i.loading = 5;
        else {
          l = K(
            { rel: "stylesheet", href: l, "data-precedence": t },
            u
          ), (u = Ut.get(n)) && d0(l, u);
          var c = f = a.createElement("link");
          ql(c), Vl(c, "link", l), c._p = new Promise(function(m, g) {
            c.onload = m, c.onerror = g;
          }), c.addEventListener("load", function() {
            i.loading |= 1;
          }), c.addEventListener("error", function() {
            i.loading |= 2;
          }), i.loading |= 4, Uf(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: i
        }, e.set(n, f);
      }
    }
  }
  function wr(l, t) {
    hu.X(l, t);
    var u = ee;
    if (u && l) {
      var a = _a(u).hoistableScripts, e = fe(l), n = a.get(e);
      n || (n = u.querySelector(Pe(e)), n || (l = K({ src: l, async: !0 }, t), (t = Ut.get(e)) && m0(l, t), n = u.createElement("script"), ql(n), Vl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function Wr(l, t) {
    hu.M(l, t);
    var u = ee;
    if (u && l) {
      var a = _a(u).hoistableScripts, e = fe(l), n = a.get(e);
      n || (n = u.querySelector(Pe(e)), n || (l = K({ src: l, async: !0, type: "module" }, t), (t = Ut.get(e)) && m0(l, t), n = u.createElement("script"), ql(n), Vl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function Rd(l, t, u, a) {
    var e = (e = Su.current) ? ke(e) : null;
    if (!e) throw Error(y(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof u.precedence == "string" && typeof u.href == "string" ? (u = ne(u.href), t = _a(
          e
        ).hoistableStyles, a = t.get(u), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (u.rel === "stylesheet" && typeof u.href == "string" && typeof u.precedence == "string") {
          l = ne(u.href);
          var n = _a(
            e
          ).hoistableStyles, f = n.get(l);
          if (f || (e = e.ownerDocument || e, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, f), (n = e.querySelector(
            Ie(l)
          )) ? n._p || (f.instance = n, f.state.loading = 5) : (n = Ut.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, Ut.set(l, n)), $r(
            e,
            l,
            n,
            f.state
          ))), t && a === null)
            throw Error(y(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(y(529, ""));
        return null;
      case "script":
        return t = u.async, u = u.src, typeof u == "string" && t && typeof t != "function" && typeof t != "symbol" ? (u = fe(u), t = _a(
          e
        ).hoistableScripts, a = t.get(u), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(y(444, l));
    }
  }
  function ne(l) {
    return 'href="' + bt(l) + '"';
  }
  function Ie(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Hd(l) {
    return K({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function $r(l, t, u, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[gn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[gn] = !0, t.onload = t.onerror = Z0.bind(null, t), Vl(t, "link", u), ql(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function fe(l) {
    return '[src="' + bt(l) + '"]';
  }
  function Pe(l) {
    return "script[async]" + l;
  }
  function qd(l, t, u) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + bt(u.href) + '"]'
          );
          if (a)
            return t.instance = a, ql(a), a;
          var e = K({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), ql(a), Vl(a, "style", e), Uf(a, u.precedence, l), t.instance = a;
        case "stylesheet":
          e = ne(u.href);
          var n = l.querySelector(
            Ie(e)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, ql(n), n;
          a = Hd(u), (e = Ut.get(e)) && d0(a, e), n = (l.ownerDocument || l).createElement("link"), ql(n);
          var f = n;
          return f._p = new Promise(function(i, c) {
            f.onload = i, f.onerror = c;
          }), Vl(n, "link", a), t.state.loading |= 4, Uf(n, u.precedence, l), t.instance = n;
        case "script":
          return n = fe(u.src), (e = l.querySelector(
            Pe(n)
          )) ? (t.instance = e, ql(e), e) : (a = u, (e = Ut.get(n)) && (a = K({}, u), m0(a, e)), l = l.ownerDocument || l, e = l.createElement("script"), ql(e), Vl(e, "link", a), l.head.appendChild(e), t.instance = e);
        case "void":
          return null;
        default:
          throw Error(y(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Uf(a, u.precedence, l));
    return t.instance;
  }
  function Uf(l, t, u) {
    for (var a = u.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), e = a.length ? a[a.length - 1] : null, n = e, f = 0; f < a.length; f++) {
      var i = a[f];
      if (i.dataset.precedence === t) n = i;
      else if (n !== e) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = u.nodeType === 9 ? u.head : u, t.insertBefore(l, t.firstChild));
  }
  function d0(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function m0(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Cf = null;
  function jd(l, t, u) {
    if (Cf === null) {
      var a = /* @__PURE__ */ new Map(), e = Cf = /* @__PURE__ */ new Map();
      e.set(u, a);
    } else
      e = Cf, a = e.get(u), a || (a = /* @__PURE__ */ new Map(), e.set(u, a));
    if (a.has(l)) return a;
    for (a.set(l, null), u = u.getElementsByTagName(l), e = 0; e < u.length; e++) {
      var n = u[e];
      if (!(n[ye] || n[xl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = n.getAttribute(t) || "";
        f = l + f;
        var i = a.get(f);
        i ? i.push(n) : a.set(f, [n]);
      }
    }
    return a;
  }
  function y0(l, t, u) {
    l = l.ownerDocument || l, l.head.insertBefore(
      u,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Fr(l, t, u) {
    if (u === 1 || t.itemProp != null) return !1;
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
  function Yd(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Bd(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function pd(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function xd(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += pd(t), l.suspenseyImages.push(t)), l = Pr.bind(l), t.decode().then(l, l));
  }
  function kr(l, t, u, a) {
    if (u.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (u.state.loading & 4) === 0) {
      if (u.instance === null) {
        var e = ne(a.href), n = t.querySelector(
          Ie(e)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), u.state.loading |= 4, u.instance = n, ql(n);
          return;
        }
        n = t.ownerDocument || t, a = Hd(a), (e = Ut.get(e)) && d0(a, e), n = n.createElement("link"), ql(n);
        var f = n;
        f._p = new Promise(function(i, c) {
          f.onload = i, f.onerror = c;
        }), Vl(n, "link", a), u.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(u, t), (t = u.state.preload) && (u.state.loading & 3) === 0 && (l.count++, u = ln.bind(l), t.addEventListener("load", u), t.addEventListener("error", u));
    }
  }
  var Rf = 0;
  function Ir(l, t) {
    return l.stylesheets && l.count === 0 && qf(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(u) {
      var a = setTimeout(function() {
        if (l.stylesheets && qf(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Rf === 0 && (Rf = 62500 * hr());
      var e = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && qf(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Rf ? 50 : 800) + t
      );
      return l.unsuspend = u, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(e);
      };
    } : null;
  }
  function Gd(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) qf(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ln() {
    this.count--, Gd(this);
  }
  function Pr() {
    this.imgCount--, Gd(this);
  }
  var Hf = null;
  function qf(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Hf = /* @__PURE__ */ new Map(), t.forEach(l1, l), Hf = null, ln.call(l));
  }
  function l1(l, t) {
    if (!(t.state.loading & 4)) {
      var u = Hf.get(l);
      if (u) var a = u.get(null);
      else {
        u = /* @__PURE__ */ new Map(), Hf.set(l, u);
        for (var e = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < e.length; n++) {
          var f = e[n];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (u.set(f.dataset.precedence, f), a = f);
        }
        a && u.set(null, a);
      }
      e = t.instance, f = e.getAttribute("data-precedence"), n = u.get(f) || a, n === a && u.set(null, e), u.set(f, e), this.count++, a = ln.bind(this), e.addEventListener("load", a), e.addEventListener("error", a), n ? n.parentNode.insertBefore(e, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(e, l.firstChild)), t.state.loading |= 4;
    }
  }
  var ie = {
    $$typeof: Hl,
    Provider: null,
    Consumer: null,
    _currentValue: tu,
    _currentValue2: tu,
    _threadCount: 0
  };
  function t1(l, t, u, a, e, n, f, i, c) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Wf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Wf(0), this.hiddenUpdates = Wf(null), this.identifierPrefix = a, this.onUncaughtError = e, this.onCaughtError = n, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Xd(l, t, u, a, e, n, f, i, c, m, g, E) {
    return l = new t1(
      l,
      t,
      u,
      f,
      c,
      m,
      g,
      E,
      i
    ), t = 1, n === !0 && (t |= 24), n = Il(3, null, null, t), l.current = n, n.stateNode = l, t = Ui(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: u,
      cache: t
    }, qi(n), l;
  }
  function Qd(l) {
    return l ? (l = qa, l) : qa;
  }
  function Zd(l, t, u, a, e, n) {
    e = Qd(e), a.context === null ? a.context = e : a.pendingContext = e, a = Uu(t), a.payload = { element: u }, n = n === void 0 ? null : n, n !== null && (a.callback = n), u = Cu(l, a, t), u !== null && (ut(u, l, t), Re(u, l, t));
  }
  function Vd(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var u = l.retryLane;
      l.retryLane = u !== 0 && u < t ? u : t;
    }
  }
  function r0(l, t) {
    Vd(l, t), (l = l.alternate) && Vd(l, t);
  }
  function Ld(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = ta(l, 67108864);
      t !== null && ut(t, l, 67108864), r0(l, 67108864);
    }
  }
  function Kd(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = ht();
      t = $f(t);
      var u = ta(l, t);
      u !== null && ut(u, l, t), r0(l, t);
    }
  }
  var ce = !0;
  function u1(l, t, u, a) {
    var e = U.T;
    U.T = null;
    var n = G.p;
    try {
      G.p = 2, h0(l, t, u, a);
    } finally {
      G.p = n, U.T = e;
    }
  }
  function a1(l, t, u, a) {
    var e = U.T;
    U.T = null;
    var n = G.p;
    try {
      G.p = 8, h0(l, t, u, a);
    } finally {
      G.p = n, U.T = e;
    }
  }
  function h0(l, t, u, a) {
    if (ce) {
      var e = g0(a);
      if (e === null)
        kc(
          l,
          t,
          a,
          jf,
          u
        ), wd(l, a);
      else if (n1(
        e,
        l,
        t,
        u,
        a
      ))
        a.stopPropagation();
      else if (wd(l, a), t & 4 && -1 < e1.indexOf(l)) {
        for (; e !== null; ) {
          var n = za(e);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var f = Fu(n.pendingLanes);
                  if (f !== 0) {
                    var i = n;
                    for (i.pendingLanes |= 2, i.entangledLanes |= 2; f; ) {
                      var c = 1 << 31 - ot(f);
                      i.entanglements[1] |= c, f &= ~c;
                    }
                    Pt(n), (al & 6) === 0 && (Tf = it() + 500, we(0));
                  }
                }
                break;
              case 31:
              case 13:
                i = ta(n, 2), i !== null && ut(i, n, 2), zf(), r0(n, 2);
            }
          if (n = g0(a), n === null && kc(
            l,
            t,
            a,
            jf,
            u
          ), n === e) break;
          e = n;
        }
        e !== null && a.stopPropagation();
      } else
        kc(
          l,
          t,
          a,
          null,
          u
        );
    }
  }
  function g0(l) {
    return l = ui(l), S0(l);
  }
  var jf = null;
  function S0(l) {
    if (jf = null, l = ku(l), l !== null) {
      var t = F(l);
      if (t === null) l = null;
      else {
        var u = t.tag;
        if (u === 13) {
          if (l = fl(t), l !== null) return l;
          l = null;
        } else if (u === 31) {
          if (l = yl(t), l !== null) return l;
          l = null;
        } else if (u === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return jf = l, null;
  }
  function Jd(l) {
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
        switch (hm()) {
          case C0:
            return 2;
          case R0:
            return 8;
          case dn:
          case gm:
            return 32;
          case H0:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var T0 = !1, Zu = null, Vu = null, Lu = null, tn = /* @__PURE__ */ new Map(), un = /* @__PURE__ */ new Map(), Ku = [], e1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function wd(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Zu = null;
        break;
      case "dragenter":
      case "dragleave":
        Vu = null;
        break;
      case "mouseover":
      case "mouseout":
        Lu = null;
        break;
      case "pointerover":
      case "pointerout":
        tn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        un.delete(t.pointerId);
    }
  }
  function an(l, t, u, a, e, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: u,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [e]
    }, t !== null && (t = za(t), t !== null && Ld(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, e !== null && t.indexOf(e) === -1 && t.push(e), l);
  }
  function n1(l, t, u, a, e) {
    switch (t) {
      case "focusin":
        return Zu = an(
          Zu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "dragenter":
        return Vu = an(
          Vu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "mouseover":
        return Lu = an(
          Lu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "pointerover":
        var n = e.pointerId;
        return tn.set(
          n,
          an(
            tn.get(n) || null,
            l,
            t,
            u,
            a,
            e
          )
        ), !0;
      case "gotpointercapture":
        return n = e.pointerId, un.set(
          n,
          an(
            un.get(n) || null,
            l,
            t,
            u,
            a,
            e
          )
        ), !0;
    }
    return !1;
  }
  function Wd(l) {
    var t = ku(l.target);
    if (t !== null) {
      var u = F(t);
      if (u !== null) {
        if (t = u.tag, t === 13) {
          if (t = fl(u), t !== null) {
            l.blockedOn = t, G0(l.priority, function() {
              Kd(u);
            });
            return;
          }
        } else if (t === 31) {
          if (t = yl(u), t !== null) {
            l.blockedOn = t, G0(l.priority, function() {
              Kd(u);
            });
            return;
          }
        } else if (t === 3 && u.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = u.tag === 3 ? u.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Yf(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var u = g0(l.nativeEvent);
      if (u === null) {
        u = l.nativeEvent;
        var a = new u.constructor(
          u.type,
          u
        );
        ti = a, u.target.dispatchEvent(a), ti = null;
      } else
        return t = za(u), t !== null && Ld(t), l.blockedOn = u, !1;
      t.shift();
    }
    return !0;
  }
  function $d(l, t, u) {
    Yf(l) && u.delete(t);
  }
  function f1() {
    T0 = !1, Zu !== null && Yf(Zu) && (Zu = null), Vu !== null && Yf(Vu) && (Vu = null), Lu !== null && Yf(Lu) && (Lu = null), tn.forEach($d), un.forEach($d);
  }
  function Bf(l, t) {
    l.blockedOn === t && (l.blockedOn = null, T0 || (T0 = !0, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      f1
    )));
  }
  var pf = null;
  function Fd(l) {
    pf !== l && (pf = l, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      function() {
        pf === l && (pf = null);
        for (var t = 0; t < l.length; t += 3) {
          var u = l[t], a = l[t + 1], e = l[t + 2];
          if (typeof a != "function") {
            if (S0(a || u) === null)
              continue;
            break;
          }
          var n = za(u);
          n !== null && (l.splice(t, 3), t -= 3, lc(
            n,
            {
              pending: !0,
              data: e,
              method: u.method,
              action: a
            },
            a,
            e
          ));
        }
      }
    ));
  }
  function oe(l) {
    function t(c) {
      return Bf(c, l);
    }
    Zu !== null && Bf(Zu, l), Vu !== null && Bf(Vu, l), Lu !== null && Bf(Lu, l), tn.forEach(t), un.forEach(t);
    for (var u = 0; u < Ku.length; u++) {
      var a = Ku[u];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < Ku.length && (u = Ku[0], u.blockedOn === null); )
      Wd(u), u.blockedOn === null && Ku.shift();
    if (u = (l.ownerDocument || l).$$reactFormReplay, u != null)
      for (a = 0; a < u.length; a += 3) {
        var e = u[a], n = u[a + 1], f = e[kl] || null;
        if (typeof n == "function")
          f || Fd(u);
        else if (f) {
          var i = null;
          if (n && n.hasAttribute("formAction")) {
            if (e = n, f = n[kl] || null)
              i = f.formAction;
            else if (S0(e) !== null) continue;
          } else i = f.action;
          typeof i == "function" ? u[a + 1] = i : (u.splice(a, 3), a -= 3), Fd(u);
        }
      }
  }
  function kd() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(f) {
            return e = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      e !== null && (e(), e = null), a || setTimeout(u, 20);
    }
    function u() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, e = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(u, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), e !== null && (e(), e = null);
      };
    }
  }
  function E0(l) {
    this._internalRoot = l;
  }
  xf.prototype.render = E0.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(y(409));
    var u = t.current, a = ht();
    Zd(u, a, l, t, null, null);
  }, xf.prototype.unmount = E0.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Zd(l.current, 2, null, l, null, null), zf(), t[ba] = null;
    }
  };
  function xf(l) {
    this._internalRoot = l;
  }
  xf.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = x0();
      l = { blockedOn: null, target: l, priority: t };
      for (var u = 0; u < Ku.length && t !== 0 && t < Ku[u].priority; u++) ;
      Ku.splice(u, 0, l), u === 0 && Wd(l);
    }
  };
  var Id = p.version;
  if (Id !== "19.3.1")
    throw Error(
      y(
        527,
        Id,
        "19.3.1"
      )
    );
  G.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(y(188)) : (l = Object.keys(l).join(","), Error(y(268, l)));
    return l = _l(t), l = l !== null ? N(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var i1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: U,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gf = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gf.isDisabled && Gf.supportsFiber)
      try {
        se = Gf.inject(
          i1
        ), ct = Gf;
      } catch {
      }
  }
  return nn.createRoot = function(l, t) {
    if (!L(l)) throw Error(y(299));
    var u = !1, a = "", e = Qv, n = Zv, f = Vv;
    return t != null && (t.unstable_strictMode === !0 && (u = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (e = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = Xd(
      l,
      1,
      !1,
      null,
      null,
      u,
      a,
      null,
      e,
      n,
      f,
      kd
    ), l[ba] = t.current, Fc(l), new E0(t);
  }, nn.hydrateRoot = function(l, t, u) {
    if (!L(l)) throw Error(y(299));
    var a = !1, e = "", n = Qv, f = Zv, i = Vv, c = null;
    return u != null && (u.unstable_strictMode === !0 && (a = !0), u.identifierPrefix !== void 0 && (e = u.identifierPrefix), u.onUncaughtError !== void 0 && (n = u.onUncaughtError), u.onCaughtError !== void 0 && (f = u.onCaughtError), u.onRecoverableError !== void 0 && (i = u.onRecoverableError), u.formState !== void 0 && (c = u.formState)), t = Xd(
      l,
      1,
      !0,
      t,
      u ?? null,
      a,
      e,
      c,
      n,
      f,
      i,
      kd
    ), t.context = Qd(null), u = t.current, a = ht(), a = $f(a), e = Uu(a), e.callback = null, Cu(u, e, a), u = a, t.current.lanes = u, me(t, u), Pt(t), l[ba] = t.current, Fc(l), new xf(t);
  }, nn.version = "19.3.1", nn;
}
var cm;
function g1() {
  if (cm) return _0.exports;
  cm = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (p) {
        console.error(p);
      }
  }
  return b(), _0.exports = h1(), _0.exports;
}
var S1 = g1();
const T1 = (b) => b.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), sm = (...b) => b.filter((p, x, y) => !!p && p.trim() !== "" && y.indexOf(p) === x).join(" ").trim();
var E1 = {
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
const b1 = Rl.forwardRef(
  ({
    color: b = "currentColor",
    size: p = 24,
    strokeWidth: x = 2,
    absoluteStrokeWidth: y,
    className: L = "",
    children: F,
    iconNode: fl,
    ...yl
  }, sl) => Rl.createElement(
    "svg",
    {
      ref: sl,
      ...E1,
      width: p,
      height: p,
      stroke: b,
      strokeWidth: y ? Number(x) * 24 / Number(p) : x,
      className: sm("lucide", L),
      ...yl
    },
    [
      ...fl.map(([_l, N]) => Rl.createElement(_l, N)),
      ...Array.isArray(F) ? F : [F]
    ]
  )
);
const cn = (b, p) => {
  const x = Rl.forwardRef(
    ({ className: y, ...L }, F) => Rl.createElement(b1, {
      ref: F,
      iconNode: p,
      className: sm(`lucide-${T1(b)}`, y),
      ...L
    })
  );
  return x.displayName = `${b}`, x;
};
const z1 = cn("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const _1 = cn("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const O1 = cn("CircleX", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
]);
const A1 = cn("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
const N1 = cn("Wallet", [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
]), pt = {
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
    disclaimer: "This iD must be presented to university officials upon request.",
    contact: "Lost or stolen card?",
    contactUrl: "?view=student-services",
    servicesTitle: "Student services",
    servicesCode: "./assets/student-services-qr.svg",
    servicesCodeAlt: "QR code for the Westbridge Student Services page",
    servicesDescription: "This is a sample Student Services page. For a lost or stolen card, contact your university’s card office.",
    dashboardGreeting: "Welcome,"
  }
}, [om, vm] = pt.student.cards, fn = [
  { label: "Bus Pass" },
  { label: om.label, card: om },
  { label: "Meal Plan" },
  { label: "My Digital Business Card" },
  { label: vm.label, card: vm }
];
function dm() {
  return /* @__PURE__ */ D.jsx("span", { className: "university-emblem", "aria-hidden": "true", children: /* @__PURE__ */ D.jsx("img", { src: pt.university.lettermark, alt: "" }) });
}
function D1({ onClose: b }) {
  const { copy: p } = pt;
  return /* @__PURE__ */ D.jsxs("header", { className: "wallet-header", children: [
    /* @__PURE__ */ D.jsx("h1", { id: "wallet-title", tabIndex: -1, children: p.walletTitle }),
    /* @__PURE__ */ D.jsx("button", { className: "close-button", type: "button", "aria-label": p.closeWallet, onClick: b, children: /* @__PURE__ */ D.jsx(O1, { size: 26, strokeWidth: 2.1, "aria-hidden": "true" }) })
  ] });
}
function M1({ cardIndex: b, onChange: p }) {
  const { copy: x } = pt, [y, L] = Rl.useState(!1), F = Rl.useRef(null), fl = Rl.useRef([]), yl = Rl.useId();
  Rl.useLayoutEffect(() => {
    y && fl.current[b]?.focus();
  }, [y, b]);
  function sl() {
    L(!1), F.current?.focus({ preventScroll: !0 });
  }
  function _l(N) {
    if (N.key === "Escape" || N.key === "Tab") {
      N.key === "Escape" && N.preventDefault(), sl();
      return;
    }
    const S = fl.current.indexOf(document.activeElement), q = fn.length - 1, Ol = {
      ArrowDown: Math.min(S + 1, q),
      ArrowUp: Math.max(S - 1, 0),
      Home: 0,
      End: q
    }[N.key];
    Ol !== void 0 && (N.preventDefault(), fl.current[Ol]?.focus());
  }
  return /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
    y && /* @__PURE__ */ D.jsx("div", { className: "card-selector-scrim", onClick: sl, "aria-hidden": "true" }),
    /* @__PURE__ */ D.jsxs("div", { className: "card-selector", children: [
      /* @__PURE__ */ D.jsxs(
        "button",
        {
          className: "card-trigger",
          type: "button",
          ref: F,
          "aria-label": `${x.cardSelector}: ${fn[b].label}`,
          "aria-haspopup": "listbox",
          "aria-expanded": y,
          "aria-controls": y ? yl : void 0,
          onClick: () => L(!y),
          onKeyDown: (N) => {
            N.key === "ArrowDown" || N.key === "ArrowUp" ? (N.preventDefault(), L(!0), fl.current[b]?.focus()) : y && N.key === "Escape" && (N.preventDefault(), sl());
          },
          children: [
            /* @__PURE__ */ D.jsx("span", { children: fn[b].label }),
            /* @__PURE__ */ D.jsx(_1, { size: 19, strokeWidth: 2, "aria-hidden": "true" })
          ]
        }
      ),
      y && /* @__PURE__ */ D.jsx("ul", { className: "card-options", id: yl, role: "listbox", "aria-label": x.cardSelector, onKeyDown: _l, children: fn.map(({ label: N }, S) => /* @__PURE__ */ D.jsx("li", { role: "presentation", children: /* @__PURE__ */ D.jsxs(
        "button",
        {
          type: "button",
          role: "option",
          "aria-selected": S === b,
          tabIndex: -1,
          ref: (q) => {
            fl.current[S] = q;
          },
          onClick: () => {
            p(S), sl();
          },
          children: [
            /* @__PURE__ */ D.jsx("span", { children: N }),
            S === b && /* @__PURE__ */ D.jsx(z1, { size: 20, strokeWidth: 2, "aria-hidden": "true" })
          ]
        }
      ) }, N)) })
    ] })
  ] });
}
function U1() {
  return /* @__PURE__ */ D.jsx("div", { className: "diagonal-background", "aria-hidden": "true" });
}
function C1() {
  const { portrait: b, portraitAlt: p } = pt.student;
  return /* @__PURE__ */ D.jsxs("div", { className: "portrait", children: [
    /* @__PURE__ */ D.jsx("div", { className: "portrait-ring", children: /* @__PURE__ */ D.jsx("img", { src: b, alt: p, width: "640", height: "640" }) }),
    /* @__PURE__ */ D.jsx(dm, {})
  ] });
}
function R1() {
  const { name: b, academicStatus: p } = pt.student;
  return /* @__PURE__ */ D.jsxs("div", { className: "student-information", children: [
    /* @__PURE__ */ D.jsx("h2", { children: b }),
    /* @__PURE__ */ D.jsx("p", { children: p })
  ] });
}
function H1() {
  const { copy: b } = pt;
  return /* @__PURE__ */ D.jsx("img", { className: "services-code", src: b.servicesCode, alt: b.servicesCodeAlt, width: "136", height: "136" });
}
const q1 = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }), j1 = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });
function Y1() {
  const [b, p] = Rl.useState(() => /* @__PURE__ */ new Date());
  return Rl.useEffect(() => {
    let x;
    function y() {
      const L = /* @__PURE__ */ new Date();
      p(L), x = window.setTimeout(y, 6e4 - L.getTime() % 6e4);
    }
    return y(), () => window.clearTimeout(x);
  }, []), /* @__PURE__ */ D.jsxs("time", { className: "display-timestamp", dateTime: b.toISOString(), children: [
    q1.format(b),
    " ",
    j1.format(b)
  ] });
}
function B1({ card: b }) {
  const { copy: p } = pt;
  return /* @__PURE__ */ D.jsxs("div", { className: "reference-details", children: [
    /* @__PURE__ */ D.jsx(Y1, {}),
    /* @__PURE__ */ D.jsxs("div", { "aria-live": "polite", children: [
      /* @__PURE__ */ D.jsx("p", { className: "reference-number", children: b.reference }),
      /* @__PURE__ */ D.jsxs("p", { className: "expiration", children: [
        p.expires,
        " ",
        /* @__PURE__ */ D.jsx("time", { dateTime: b.expires, children: b.expires })
      ] })
    ] })
  ] });
}
function p1() {
  const { copy: b } = pt;
  return /* @__PURE__ */ D.jsxs("footer", { className: "wallet-footer", children: [
    /* @__PURE__ */ D.jsx("p", { children: b.disclaimer }),
    /* @__PURE__ */ D.jsxs("a", { href: b.contactUrl, target: "_blank", rel: "noopener noreferrer", children: [
      /* @__PURE__ */ D.jsx(A1, { size: 15, strokeWidth: 1.8, "aria-hidden": "true" }),
      /* @__PURE__ */ D.jsx("span", { children: b.contact })
    ] })
  ] });
}
function x1({ open: b, onClose: p }) {
  const x = Rl.useRef(null), y = Rl.useRef(null), [L, F] = Rl.useState(1), fl = fn[L].card;
  return Rl.useLayoutEffect(() => {
    const yl = x.current;
    yl && (b && !yl.open ? (yl.showModal(), y.current && (y.current.scrollTop = 0), yl.querySelector("#wallet-title")?.focus({ preventScroll: !0 })) : !b && yl.open && yl.close());
  }, [b]), /* @__PURE__ */ D.jsxs(
    "dialog",
    {
      className: "wallet-modal",
      "aria-labelledby": "wallet-title",
      ref: x,
      onCancel: (yl) => {
        yl.preventDefault(), p();
      },
      children: [
        /* @__PURE__ */ D.jsx(D1, { onClose: p }),
        /* @__PURE__ */ D.jsxs("div", { className: "wallet-content", ref: y, tabIndex: 0, role: "region", "aria-labelledby": "wallet-title", children: [
          fl && /* @__PURE__ */ D.jsx(U1, {}),
          b && /* @__PURE__ */ D.jsx(M1, { cardIndex: L, onChange: F }),
          fl ? /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
            /* @__PURE__ */ D.jsx(C1, {}),
            /* @__PURE__ */ D.jsx(R1, {}),
            /* @__PURE__ */ D.jsx(H1, {}),
            /* @__PURE__ */ D.jsx(B1, { card: fl }),
            /* @__PURE__ */ D.jsx(p1, {})
          ] }) : /* @__PURE__ */ D.jsx("p", { className: "card-placeholder", children: pt.copy.cardUnavailable })
        ] })
      ]
    }
  );
}
function G1() {
  const [b, p] = Rl.useState(!0), x = Rl.useRef(null), { university: y, student: L, copy: F } = pt, fl = new URLSearchParams(window.location.search).get("view") === "student-services";
  return Rl.useLayoutEffect(() => {
    b || x.current?.focus({ preventScroll: !0 });
  }, [b]), /* @__PURE__ */ D.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ D.jsxs("main", { className: "dashboard", children: [
      /* @__PURE__ */ D.jsxs("div", { className: "dashboard-brand", children: [
        /* @__PURE__ */ D.jsx(dm, {}),
        /* @__PURE__ */ D.jsx("span", { children: y.name })
      ] }),
      fl ? /* @__PURE__ */ D.jsxs("div", { className: "dashboard-content", children: [
        /* @__PURE__ */ D.jsx("h1", { children: F.servicesTitle }),
        /* @__PURE__ */ D.jsx("p", { children: F.servicesDescription })
      ] }) : /* @__PURE__ */ D.jsxs("div", { className: "dashboard-content", children: [
        /* @__PURE__ */ D.jsxs("h1", { children: [
          F.dashboardGreeting,
          " ",
          L.givenName
        ] }),
        /* @__PURE__ */ D.jsxs("button", { ref: x, className: "open-button", type: "button", onClick: () => p(!0), children: [
          /* @__PURE__ */ D.jsx(N1, { size: 20, "aria-hidden": "true" }),
          F.openWallet
        ] })
      ] })
    ] }),
    !fl && /* @__PURE__ */ D.jsx(x1, { open: b, onClose: () => p(!1) })
  ] });
}
S1.createRoot(document.getElementById("root")).render(/* @__PURE__ */ D.jsx(G1, {}));
"serviceWorker" in navigator && window.addEventListener("load", async () => {
  try {
    await navigator.serviceWorker.register("./sw.js");
  } catch (b) {
    console.warn("Service worker registration failed:", b);
  }
});
