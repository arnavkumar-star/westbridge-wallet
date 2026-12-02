var Ns = { exports: {} }, un = {};
var uv;
function bh() {
  if (uv) return un;
  uv = 1;
  var b = /* @__PURE__ */ Symbol.for("react.transitional.element"), O = /* @__PURE__ */ Symbol.for("react.fragment");
  function _(r, U, K) {
    var w = null;
    if (K !== void 0 && (w = "" + K), U.key !== void 0 && (w = "" + U.key), "key" in U) {
      K = {};
      for (var B in U)
        B !== "key" && (K[B] = U[B]);
    } else K = U;
    return U = K.ref, {
      $$typeof: b,
      type: r,
      key: w,
      ref: U !== void 0 ? U : null,
      props: K
    };
  }
  return un.Fragment = O, un.jsx = _, un.jsxs = _, un;
}
var nv;
function Th() {
  return nv || (nv = 1, Ns.exports = bh()), Ns.exports;
}
var z = Th(), _s = { exports: {} }, L = {};
var iv;
function Eh() {
  if (iv) return L;
  iv = 1;
  var b = /* @__PURE__ */ Symbol.for("react.transitional.element"), O = /* @__PURE__ */ Symbol.for("react.portal"), _ = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), U = /* @__PURE__ */ Symbol.for("react.profiler"), K = /* @__PURE__ */ Symbol.for("react.consumer"), w = /* @__PURE__ */ Symbol.for("react.context"), B = /* @__PURE__ */ Symbol.for("react.forward_ref"), Z = /* @__PURE__ */ Symbol.for("react.suspense"), Sl = /* @__PURE__ */ Symbol.for("react.memo"), D = /* @__PURE__ */ Symbol.for("react.lazy"), S = /* @__PURE__ */ Symbol.for("react.activity"), j = /* @__PURE__ */ Symbol.for("react.view_transition"), Nl = Symbol.iterator;
  function ut(o) {
    return o === null || typeof o != "object" ? null : (o = Nl && o[Nl] || o["@@iterator"], typeof o == "function" ? o : null);
  }
  var Gl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, ll = Object.assign, Dl = {};
  function Hl(o, N, R) {
    this.props = o, this.context = N, this.refs = Dl, this.updater = R || Gl;
  }
  Hl.prototype.isReactComponent = {}, Hl.prototype.setState = function(o, N) {
    if (typeof o != "object" && typeof o != "function" && o != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, o, N, "setState");
  }, Hl.prototype.forceUpdate = function(o) {
    this.updater.enqueueForceUpdate(this, o, "forceUpdate");
  };
  function Bt() {
  }
  Bt.prototype = Hl.prototype;
  function Dt(o, N, R) {
    this.props = o, this.context = N, this.refs = Dl, this.updater = R || Gl;
  }
  var Ql = Dt.prototype = new Bt();
  Ql.constructor = Dt, ll(Ql, Hl.prototype), Ql.isPureReactComponent = !0;
  var et = Array.isArray;
  function J() {
  }
  var tl = { H: null, A: null, T: null, S: null }, wl = Object.prototype.hasOwnProperty;
  function Jl(o, N, R) {
    var x = R.ref;
    return {
      $$typeof: b,
      type: o,
      key: N,
      ref: x !== void 0 ? x : null,
      props: R
    };
  }
  function sl(o, N) {
    return Jl(o.type, N, o.props);
  }
  function _l(o) {
    return typeof o == "object" && o !== null && o.$$typeof === b;
  }
  function Ct(o) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + o.replace(/[=:]/g, function(R) {
      return N[R];
    });
  }
  var ue = /\/+/g;
  function Ul(o, N) {
    return typeof o == "object" && o !== null && o.key != null ? Ct("" + o.key) : N.toString(36);
  }
  function C(o) {
    switch (o.status) {
      case "fulfilled":
        return o.value;
      case "rejected":
        throw o.reason;
      default:
        switch (typeof o.status == "string" ? o.then(J, J) : (o.status = "pending", o.then(
          function(N) {
            o.status === "pending" && (o.status = "fulfilled", o.value = N);
          },
          function(N) {
            o.status === "pending" && (o.status = "rejected", o.reason = N);
          }
        )), o.status) {
          case "fulfilled":
            return o.value;
          case "rejected":
            throw o.reason;
        }
    }
    throw o;
  }
  function G(o, N, R, x, ul) {
    var cl = typeof o;
    (cl === "undefined" || cl === "boolean") && (o = null);
    var ol = !1;
    if (o === null) ol = !0;
    else
      switch (cl) {
        case "bigint":
        case "string":
        case "number":
          ol = !0;
          break;
        case "object":
          switch (o.$$typeof) {
            case b:
            case O:
              ol = !0;
              break;
            case D:
              return ol = o._init, G(
                ol(o._payload),
                N,
                R,
                x,
                ul
              );
          }
      }
    if (ol)
      return ul = ul(o), ol = x === "" ? "." + Ul(o, 0) : x, et(ul) ? (R = "", ol != null && (R = ol.replace(ue, "$&/") + "/"), G(ul, N, R, "", function(ne) {
        return ne;
      })) : ul != null && (_l(ul) && (ul = sl(
        ul,
        R + (ul.key == null || o && o.key === ul.key ? "" : ("" + ul.key).replace(
          ue,
          "$&/"
        ) + "/") + ol
      )), N.push(ul)), 1;
    ol = 0;
    var q = x === "" ? "." : x + ":";
    if (et(o))
      for (var V = 0; V < o.length; V++)
        x = o[V], cl = q + Ul(x, V), ol += G(
          x,
          N,
          R,
          cl,
          ul
        );
    else if (V = ut(o), typeof V == "function")
      for (o = V.call(o), V = 0; !(x = o.next()).done; )
        x = x.value, cl = q + Ul(x, V++), ol += G(
          x,
          N,
          R,
          cl,
          ul
        );
    else if (cl === "object") {
      if (typeof o.then == "function")
        return G(
          C(o),
          N,
          R,
          x,
          ul
        );
      throw N = String(o), Error(
        "Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ol;
  }
  function Q(o, N, R) {
    if (o == null) return o;
    var x = [], ul = 0;
    return G(o, x, "", "", function(cl) {
      return N.call(R, cl, ul++);
    }), x;
  }
  function vl(o) {
    if (o._status === -1) {
      var N = o._result, R = N();
      R.then(
        function(x) {
          (o._status === 0 || o._status === -1) && (o._status = 1, o._result = x, R.status === void 0 && (R.status = "fulfilled", R.value = x));
        },
        function(x) {
          (o._status === 0 || o._status === -1) && (o._status = 2, o._result = x, R.status === void 0 && (R.status = "rejected", R.reason = x));
        }
      ), o._status === -1 && (o._status = 0, o._result = R);
    }
    if (o._status === 1) return o._result.default;
    throw o._result;
  }
  var M = typeof reportError == "function" ? reportError : function(o) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var N = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof o == "object" && o !== null && typeof o.message == "string" ? String(o.message) : String(o),
        error: o
      });
      if (!window.dispatchEvent(N)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", o);
      return;
    }
    console.error(o);
  };
  function W(o) {
    var N = tl.T, R = {};
    R.types = N !== null ? N.types : null, tl.T = R;
    try {
      var x = o(), ul = tl.S;
      ul !== null && ul(R, x), typeof x == "object" && x !== null && typeof x.then == "function" && x.then(J, M);
    } catch (cl) {
      M(cl);
    } finally {
      N !== null && R.types !== null && (N.types = R.types), tl.T = N;
    }
  }
  function Cl(o) {
    var N = tl.T;
    if (N !== null) {
      var R = N.types;
      R === null ? N.types = [o] : R.indexOf(o) === -1 && R.push(o);
    } else W(Cl.bind(null, o));
  }
  var jl = {
    map: Q,
    forEach: function(o, N, R) {
      Q(
        o,
        function() {
          N.apply(this, arguments);
        },
        R
      );
    },
    count: function(o) {
      var N = 0;
      return Q(o, function() {
        N++;
      }), N;
    },
    toArray: function(o) {
      return Q(o, function(N) {
        return N;
      }) || [];
    },
    only: function(o) {
      if (!_l(o))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return o;
    }
  };
  return L.Activity = S, L.Children = jl, L.Component = Hl, L.Fragment = _, L.Profiler = U, L.PureComponent = Dt, L.StrictMode = r, L.Suspense = Z, L.ViewTransition = j, L.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = tl, L.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(o) {
      return tl.H.useMemoCache(o);
    }
  }, L.addTransitionType = Cl, L.cache = function(o) {
    return function() {
      return o.apply(null, arguments);
    };
  }, L.cacheSignal = function() {
    return null;
  }, L.cloneElement = function(o, N, R) {
    if (o == null)
      throw Error(
        "The argument must be a React element, but you passed " + o + "."
      );
    var x = ll({}, o.props), ul = o.key;
    if (N != null)
      for (cl in N.key !== void 0 && (ul = "" + N.key), N)
        !wl.call(N, cl) || cl === "key" || cl === "__self" || cl === "__source" || cl === "ref" && N.ref === void 0 || (x[cl] = N[cl]);
    var cl = arguments.length - 2;
    if (cl === 1) x.children = R;
    else if (1 < cl) {
      for (var ol = Array(cl), q = 0; q < cl; q++)
        ol[q] = arguments[q + 2];
      x.children = ol;
    }
    return Jl(o.type, ul, x);
  }, L.createContext = function(o) {
    return o = {
      $$typeof: w,
      _currentValue: o,
      _currentValue2: o,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, o.Provider = o, o.Consumer = {
      $$typeof: K,
      _context: o
    }, o;
  }, L.createElement = function(o, N, R) {
    var x, ul = {}, cl = null;
    if (N != null)
      for (x in N.key !== void 0 && (cl = "" + N.key), N)
        wl.call(N, x) && x !== "key" && x !== "__self" && x !== "__source" && (ul[x] = N[x]);
    var ol = arguments.length - 2;
    if (ol === 1) ul.children = R;
    else if (1 < ol) {
      for (var q = Array(ol), V = 0; V < ol; V++)
        q[V] = arguments[V + 2];
      ul.children = q;
    }
    if (o && o.defaultProps)
      for (x in ol = o.defaultProps, ol)
        ul[x] === void 0 && (ul[x] = ol[x]);
    return Jl(o, cl, ul);
  }, L.createRef = function() {
    return { current: null };
  }, L.forwardRef = function(o) {
    return { $$typeof: B, render: o };
  }, L.isValidElement = _l, L.lazy = function(o) {
    return {
      $$typeof: D,
      _payload: { _status: -1, _result: o },
      _init: vl
    };
  }, L.memo = function(o, N) {
    return {
      $$typeof: Sl,
      type: o,
      compare: N === void 0 ? null : N
    };
  }, L.startTransition = W, L.unstable_useCacheRefresh = function() {
    return tl.H.useCacheRefresh();
  }, L.use = function(o) {
    return tl.H.use(o);
  }, L.useActionState = function(o, N, R) {
    return tl.H.useActionState(o, N, R);
  }, L.useCallback = function(o, N) {
    return tl.H.useCallback(o, N);
  }, L.useContext = function(o) {
    return tl.H.useContext(o);
  }, L.useDebugValue = function() {
  }, L.useDeferredValue = function(o, N) {
    return tl.H.useDeferredValue(o, N);
  }, L.useEffect = function(o, N) {
    return tl.H.useEffect(o, N);
  }, L.useEffectEvent = function(o) {
    return tl.H.useEffectEvent(o);
  }, L.useId = function() {
    return tl.H.useId();
  }, L.useImperativeHandle = function(o, N, R) {
    return tl.H.useImperativeHandle(o, N, R);
  }, L.useInsertionEffect = function(o, N) {
    return tl.H.useInsertionEffect(o, N);
  }, L.useLayoutEffect = function(o, N) {
    return tl.H.useLayoutEffect(o, N);
  }, L.useMemo = function(o, N) {
    return tl.H.useMemo(o, N);
  }, L.useOptimistic = function(o, N) {
    return tl.H.useOptimistic(o, N);
  }, L.useReducer = function(o, N, R) {
    return tl.H.useReducer(o, N, R);
  }, L.useRef = function(o) {
    return tl.H.useRef(o);
  }, L.useState = function(o) {
    return tl.H.useState(o);
  }, L.useSyncExternalStore = function(o, N, R) {
    return tl.H.useSyncExternalStore(
      o,
      N,
      R
    );
  }, L.useTransition = function() {
    return tl.H.useTransition();
  }, L.version = "19.3.1", L;
}
var cv;
function Us() {
  return cv || (cv = 1, _s.exports = Eh()), _s.exports;
}
var il = Us(), Os = { exports: {} }, nn = {}, As = { exports: {} }, Ds = {};
var fv;
function zh() {
  return fv || (fv = 1, (function(b) {
    function O(C, G) {
      var Q = C.length;
      C.push(G);
      l: for (; 0 < Q; ) {
        var vl = Q - 1 >>> 1, M = C[vl];
        if (0 < U(M, G))
          C[vl] = G, C[Q] = M, Q = vl;
        else break l;
      }
    }
    function _(C) {
      return C.length === 0 ? null : C[0];
    }
    function r(C) {
      if (C.length === 0) return null;
      var G = C[0], Q = C.pop();
      if (Q !== G) {
        C[0] = Q;
        l: for (var vl = 0, M = C.length, W = M >>> 1; vl < W; ) {
          var Cl = 2 * (vl + 1) - 1, jl = C[Cl], o = Cl + 1, N = C[o];
          if (0 > U(jl, Q))
            o < M && 0 > U(N, jl) ? (C[vl] = N, C[o] = Q, vl = o) : (C[vl] = jl, C[Cl] = Q, vl = Cl);
          else if (o < M && 0 > U(N, Q))
            C[vl] = N, C[o] = Q, vl = o;
          else break l;
        }
      }
      return G;
    }
    function U(C, G) {
      var Q = C.sortIndex - G.sortIndex;
      return Q !== 0 ? Q : C.id - G.id;
    }
    if (b.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var K = performance;
      b.unstable_now = function() {
        return K.now();
      };
    } else {
      var w = Date, B = w.now();
      b.unstable_now = function() {
        return w.now() - B;
      };
    }
    var Z = [], Sl = [], D = 1, S = null, j = 3, Nl = !1, ut = !1, Gl = !1, ll = !1, Dl = typeof setTimeout == "function" ? setTimeout : null, Hl = typeof clearTimeout == "function" ? clearTimeout : null, Bt = typeof setImmediate < "u" ? setImmediate : null;
    function Dt(C) {
      for (var G = _(Sl); G !== null; ) {
        if (G.callback === null) r(Sl);
        else if (G.startTime <= C)
          r(Sl), G.sortIndex = G.expirationTime, O(Z, G);
        else break;
        G = _(Sl);
      }
    }
    function Ql(C) {
      if (Gl = !1, Dt(C), !ut)
        if (_(Z) !== null)
          ut = !0, et || (et = !0, _l());
        else {
          var G = _(Sl);
          G !== null && Ul(Ql, G.startTime - C);
        }
    }
    var et = !1, J = -1, tl = 5, wl = -1;
    function Jl() {
      return ll ? !0 : !(b.unstable_now() - wl < tl);
    }
    function sl() {
      if (ll = !1, et) {
        var C = b.unstable_now();
        wl = C;
        var G = !0;
        try {
          l: {
            ut = !1, Gl && (Gl = !1, Hl(J), J = -1), Nl = !0;
            var Q = j;
            try {
              t: {
                for (Dt(C), S = _(Z); S !== null && !(S.expirationTime > C && Jl()); ) {
                  var vl = S.callback;
                  if (typeof vl == "function") {
                    S.callback = null, j = S.priorityLevel;
                    var M = vl(
                      S.expirationTime <= C
                    );
                    if (C = b.unstable_now(), typeof M == "function") {
                      S.callback = M, Dt(C), G = !0;
                      break t;
                    }
                    S === _(Z) && r(Z), Dt(C);
                  } else r(Z);
                  S = _(Z);
                }
                if (S !== null) G = !0;
                else {
                  var W = _(Sl);
                  W !== null && Ul(
                    Ql,
                    W.startTime - C
                  ), G = !1;
                }
              }
              break l;
            } finally {
              S = null, j = Q, Nl = !1;
            }
            G = void 0;
          }
        } finally {
          G ? _l() : et = !1;
        }
      }
    }
    var _l;
    if (typeof Bt == "function")
      _l = function() {
        Bt(sl);
      };
    else if (typeof MessageChannel < "u") {
      var Ct = new MessageChannel(), ue = Ct.port2;
      Ct.port1.onmessage = sl, _l = function() {
        ue.postMessage(null);
      };
    } else
      _l = function() {
        Dl(sl, 0);
      };
    function Ul(C, G) {
      J = Dl(function() {
        C(b.unstable_now());
      }, G);
    }
    b.unstable_IdlePriority = 5, b.unstable_ImmediatePriority = 1, b.unstable_LowPriority = 4, b.unstable_NormalPriority = 3, b.unstable_Profiling = null, b.unstable_UserBlockingPriority = 2, b.unstable_cancelCallback = function(C) {
      C.callback = null;
    }, b.unstable_forceFrameRate = function(C) {
      0 > C || 125 < C ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : tl = 0 < C ? Math.floor(1e3 / C) : 5;
    }, b.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, b.unstable_next = function(C) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var G = 3;
          break;
        default:
          G = j;
      }
      var Q = j;
      j = G;
      try {
        return C();
      } finally {
        j = Q;
      }
    }, b.unstable_requestPaint = function() {
      ll = !0;
    }, b.unstable_runWithPriority = function(C, G) {
      switch (C) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          C = 3;
      }
      var Q = j;
      j = C;
      try {
        return G();
      } finally {
        j = Q;
      }
    }, b.unstable_scheduleCallback = function(C, G, Q) {
      var vl = b.unstable_now();
      switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? vl + Q : vl) : Q = vl, C) {
        case 1:
          var M = -1;
          break;
        case 2:
          M = 250;
          break;
        case 5:
          M = 1073741823;
          break;
        case 4:
          M = 1e4;
          break;
        default:
          M = 5e3;
      }
      return M = Q + M, C = {
        id: D++,
        callback: G,
        priorityLevel: C,
        startTime: Q,
        expirationTime: M,
        sortIndex: -1
      }, Q > vl ? (C.sortIndex = Q, O(Sl, C), _(Z) === null && C === _(Sl) && (Gl ? (Hl(J), J = -1) : Gl = !0, Ul(Ql, Q - vl))) : (C.sortIndex = M, O(Z, C), ut || Nl || (ut = !0, et || (et = !0, _l()))), C;
    }, b.unstable_shouldYield = Jl, b.unstable_wrapCallback = function(C) {
      var G = j;
      return function() {
        var Q = j;
        j = G;
        try {
          return C.apply(this, arguments);
        } finally {
          j = Q;
        }
      };
    };
  })(Ds)), Ds;
}
var sv;
function Nh() {
  return sv || (sv = 1, As.exports = zh()), As.exports;
}
var Cs = { exports: {} }, tt = {};
var ov;
function _h() {
  if (ov) return tt;
  ov = 1;
  var b = Us();
  function O(D) {
    var S = "https://react.dev/errors/" + D;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        S += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + D + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function _() {
  }
  var r = {
    d: {
      f: _,
      r: function() {
        throw Error(O(522));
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
  }, U = /* @__PURE__ */ Symbol.for("react.portal"), K = /* @__PURE__ */ Symbol.for("react.recoverable"), w = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function B(D, S, j) {
    var Nl = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: U,
      key: Nl == null ? null : Nl === w ? w : "" + Nl,
      children: D,
      containerInfo: S,
      implementation: j
    };
  }
  var Z = b.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Sl(D, S) {
    if (D === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, tt.browser = function(D) {
    return { $$typeof: K, _reason: D };
  }, tt.createPortal = function(D, S) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(O(299));
    return B(D, S, null, j);
  }, tt.flushSync = function(D) {
    var S = Z.T, j = r.p;
    try {
      if (Z.T = null, r.p = 2, D) return D();
    } finally {
      Z.T = S, r.p = j, r.d.f();
    }
  }, tt.preconnect = function(D, S) {
    typeof D == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, r.d.C(D, S));
  }, tt.prefetchDNS = function(D) {
    typeof D == "string" && r.d.D(D);
  }, tt.preinit = function(D, S) {
    if (typeof D == "string" && S && typeof S.as == "string") {
      var j = S.as, Nl = Sl(j, S.crossOrigin), ut = typeof S.integrity == "string" ? S.integrity : void 0, Gl = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      j === "style" ? r.d.S(
        D,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: Nl,
          integrity: ut,
          fetchPriority: Gl
        }
      ) : j === "script" && r.d.X(D, {
        crossOrigin: Nl,
        integrity: ut,
        fetchPriority: Gl,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, tt.preinitModule = function(D, S) {
    if (typeof D == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var j = Sl(
            S.as,
            S.crossOrigin
          );
          r.d.M(D, {
            crossOrigin: j,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && r.d.M(D);
  }, tt.preload = function(D, S) {
    if (typeof D == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var j = S.as, Nl = Sl(j, S.crossOrigin);
      r.d.L(D, j, {
        crossOrigin: Nl,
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
  }, tt.preloadModule = function(D, S) {
    if (typeof D == "string")
      if (S) {
        var j = Sl(S.as, S.crossOrigin);
        r.d.m(D, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: j,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else r.d.m(D);
  }, tt.requestFormReset = function(D) {
    r.d.r(D);
  }, tt.unstable_batchedUpdates = function(D, S) {
    return D(S);
  }, tt.useFormState = function(D, S, j) {
    return Z.H.useFormState(D, S, j);
  }, tt.useFormStatus = function() {
    return Z.H.useHostTransitionStatus();
  }, tt.version = "19.3.1", tt;
}
var rv;
function Oh() {
  if (rv) return Cs.exports;
  rv = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (O) {
        console.error(O);
      }
  }
  return b(), Cs.exports = _h(), Cs.exports;
}
var dv;
function Ah() {
  if (dv) return nn;
  dv = 1;
  var b = Nh(), O = Us(), _ = Oh();
  function r(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function U(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function K(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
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
  function B(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Z(l) {
    if (K(l) !== l)
      throw Error(r(188));
  }
  function Sl(l) {
    var t = l.alternate;
    if (!t) {
      if (t = K(l), t === null) throw Error(r(188));
      return t !== l ? null : l;
    }
    for (var e = l, a = t; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return Z(u), l;
          if (n === a) return Z(u), t;
          n = n.sibling;
        }
        throw Error(r(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var i = !1, c = u.child; c; ) {
          if (c === e) {
            i = !0, e = u, a = n;
            break;
          }
          if (c === a) {
            i = !0, a = u, e = n;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c; ) {
            if (c === e) {
              i = !0, e = n, a = u;
              break;
            }
            if (c === a) {
              i = !0, a = n, e = u;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(r(189));
        }
      }
      if (e.alternate !== a) throw Error(r(190));
    }
    if (e.tag !== 3) throw Error(r(188));
    return e.stateNode.current === e ? l : t;
  }
  function D(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = D(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function S(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && S(
        l.child,
        t,
        e,
        a,
        u,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function j(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function Nl(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function ut(l) {
    var t = [null, null], e = j(l);
    return e === null || Gl(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function Gl(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && Gl(
        l,
        t,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function ll(l) {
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
  var Dl = null, Hl = null;
  function Bt(l, t, e) {
    return l === e ? !0 : l === t ? (Dl = l, !0) : !1;
  }
  function Dt(l, t, e) {
    return l === e ? (Hl = l, !1) : l === t ? (Hl !== null && (Dl = l), !0) : !1;
  }
  function Ql(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function et(l, t, e) {
    for (var a = 0, u = l; u; u = e(u)) a++;
    u = 0;
    for (var n = t; n; n = e(n)) u++;
    for (; 0 < a - u; ) l = e(l), a--;
    for (; 0 < u - a; ) t = e(t), u--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = e(l), t = e(t);
    }
    return null;
  }
  var J = Object.assign, tl = /* @__PURE__ */ Symbol.for("react.element"), wl = /* @__PURE__ */ Symbol.for("react.transitional.element"), Jl = /* @__PURE__ */ Symbol.for("react.portal"), sl = /* @__PURE__ */ Symbol.for("react.fragment"), _l = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ct = /* @__PURE__ */ Symbol.for("react.profiler"), ue = /* @__PURE__ */ Symbol.for("react.consumer"), Ul = /* @__PURE__ */ Symbol.for("react.context"), C = /* @__PURE__ */ Symbol.for("react.forward_ref"), G = /* @__PURE__ */ Symbol.for("react.suspense"), Q = /* @__PURE__ */ Symbol.for("react.suspense_list"), vl = /* @__PURE__ */ Symbol.for("react.memo"), M = /* @__PURE__ */ Symbol.for("react.lazy"), W = /* @__PURE__ */ Symbol.for("react.activity"), Cl = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), jl = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), o = /* @__PURE__ */ Symbol.for("react.view_transition"), N = /* @__PURE__ */ Symbol.for("react.recoverable"), R = Symbol.iterator;
  function x(l) {
    return l === null || typeof l != "object" ? null : (l = R && l[R] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var ul = /* @__PURE__ */ Symbol.for("react.client.reference");
  function cl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === ul ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case sl:
        return "Fragment";
      case Ct:
        return "Profiler";
      case _l:
        return "StrictMode";
      case G:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case W:
        return "Activity";
      case o:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Jl:
          return "Portal";
        case Ul:
          return l.displayName || "Context";
        case ue:
          return (l._context.displayName || "Context") + ".Consumer";
        case C:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case vl:
          return t = l.displayName || null, t !== null ? t : cl(l.type) || "Memo";
        case M:
          t = l._payload, l = l._init;
          try {
            return cl(l(t));
          } catch {
          }
      }
    return null;
  }
  var ol = Array.isArray, q = O.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = _.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ne = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Qi = [], ba = -1;
  function Kt(l) {
    return { current: l };
  }
  function Wl(l) {
    0 > ba || (l.current = Qi[ba], Qi[ba] = null, ba--);
  }
  function Tl(l, t) {
    ba++, Qi[ba] = l.current, l.current = t;
  }
  var wt = Kt(null), ou = Kt(null), Ee = Kt(null), on = Kt(null);
  function rn(l, t) {
    switch (Tl(Ee, t), Tl(ou, l), Tl(wt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? v0(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = v0(t), l = m0(t, l);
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
    Wl(wt), Tl(wt, l);
  }
  function Ta() {
    Wl(wt), Wl(ou), Wl(Ee);
  }
  function Zi(l) {
    var t = l.memoizedState;
    t !== null && (cu._currentValue = t.memoizedState, Tl(on, l)), t = wt.current;
    var e = m0(t, l.type);
    t !== e && (Tl(ou, l), Tl(wt, e));
  }
  function dn(l) {
    ou.current === l && (Wl(wt), Wl(ou)), on.current === l && (Wl(on), cu._currentValue = ne);
  }
  var Vi, Hs;
  function ze(l) {
    if (Vi === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Vi = t && t[1] || "", Hs = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Vi + l + Hs;
  }
  var Li = !1;
  function Ki(l, t) {
    if (!l || Li) return "";
    Li = !0;
    var e = Error.prepareStackTrace;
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
                } catch (A) {
                  var d = A;
                }
                Reflect.construct(l, [], E);
              } else {
                try {
                  E.call();
                } catch (A) {
                  d = A;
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
              } catch (A) {
                d = A;
              }
              (E = l()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (A) {
            if (A && d && typeof A.stack == "string")
              return [A.stack, d.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), i = n[0], c = n[1];
      if (i && c) {
        var f = i.split(`
`), m = c.split(`
`);
        for (u = a = 0; a < f.length && !f[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < m.length && !m[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === f.length || u === m.length)
          for (a = f.length - 1, u = m.length - 1; 1 <= a && 0 <= u && f[a] !== m[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (f[a] !== m[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || f[a] !== m[u]) {
                  var g = `
` + f[a].replace(" at new ", " at ");
                  return l.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", l.displayName)), g;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Li = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? ze(e) : "";
  }
  function Nv(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return ze(l.type);
      case 16:
        return ze("Lazy");
      case 13:
        return l.child !== t && t !== null ? ze("Suspense Fallback") : ze("Suspense");
      case 19:
        return ze("SuspenseList");
      case 0:
      case 15:
        return Ki(l.type, !1);
      case 11:
        return Ki(l.type.render, !1);
      case 1:
        return Ki(l.type, !0);
      case 31:
        return ze("Activity");
      case 30:
        return ze("ViewTransition");
      default:
        return "";
    }
  }
  function js(l) {
    try {
      var t = "", e = null;
      do
        t += Nv(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var wi = Object.prototype.hasOwnProperty, Ji = b.unstable_scheduleCallback, Wi = b.unstable_cancelCallback, _v = b.unstable_shouldYield, Ov = b.unstable_requestPaint, ht = b.unstable_now, Av = b.unstable_getCurrentPriorityLevel, xs = b.unstable_ImmediatePriority, qs = b.unstable_UserBlockingPriority, vn = b.unstable_NormalPriority, Dv = b.unstable_LowPriority, Ys = b.unstable_IdlePriority, Cv = b.log, Mv = b.unstable_setDisableYieldValue, ru = null, gt = null;
  function Ne(l) {
    if (typeof Cv == "function" && Mv(l), gt && typeof gt.setStrictMode == "function")
      try {
        gt.setStrictMode(ru, l);
      } catch {
      }
  }
  var St = Math.clz32 ? Math.clz32 : Rv, pv = Math.log, Uv = Math.LN2;
  function Rv(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (pv(l) / Uv | 0) | 0;
  }
  var mn = 256, yn = 262144, hn = 4194304;
  function $e(l) {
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
  function gn(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~n, a !== 0 ? u = $e(a) : (i &= c, i !== 0 ? u = $e(i) : e || (e = c & ~l, e !== 0 && (u = $e(e))))) : (c = a & ~n, c !== 0 ? u = $e(c) : i !== 0 ? u = $e(i) : e || (e = a & ~l, e !== 0 && (u = $e(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function du(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Bs(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - St(e), u = 1 << a;
        t |= l[a], e &= ~u;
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
  function Gs() {
    var l = hn;
    return hn <<= 1, (hn & 62914560) === 0 && (hn = 4194304), l;
  }
  function Fi(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function vu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function jv(l, t, e, a, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var c = l.entanglements, f = l.expirationTimes, m = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var g = 31 - St(e), E = 1 << g;
      c[g] = 0, f[g] = -1;
      var d = m[g];
      if (d !== null)
        for (m[g] = null, g = 0; g < d.length; g++) {
          var h = d[g];
          h !== null && (h.lane &= -536870913);
        }
      e &= ~E;
    }
    a !== 0 && Xs(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Xs(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - St(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Qs(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - St(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Zs(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : $i(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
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
  function ki(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Vs() {
    var l = V.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : k0(l.type));
  }
  function Ls(l, t) {
    var e = V.p;
    try {
      return V.p = l, t();
    } finally {
      V.p = e;
    }
  }
  var ie = Math.random().toString(36).slice(2), Fl = "__reactFiber$" + ie, ot = "__reactProps$" + ie, Ea = "__reactContainer$" + ie, Ks = "__reactEvents$" + ie, xv = "__reactListeners$" + ie, qv = "__reactHandles$" + ie, ws = "__reactResources$" + ie, mu = "__reactMarker$" + ie, Sn = "__reactLoad$" + ie;
  function bn(l) {
    delete l[Fl], delete l[ot], delete l[xv], delete l[qv];
  }
  function ke(l) {
    var t;
    if (t = l[Fl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Ea] || e[Fl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = U0(l); l !== null; ) {
            if (e = l[Fl]) return e;
            l = U0(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function za(l) {
    if (l = l[Fl] || l[Ea]) {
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
  function Na(l) {
    var t = l[ws];
    return t || (t = l[ws] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Zl(l) {
    l[mu] = !0;
  }
  function Js(l) {
    l[Sn] = void 0;
  }
  var Ws = /* @__PURE__ */ new Set(), Fs = {};
  function Ie(l, t) {
    _a(l, t), _a(l + "Capture", t);
  }
  function _a(l, t) {
    for (Fs[l] = t, l = 0; l < t.length; l++)
      Ws.add(t[l]);
  }
  var Yv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), $s = {}, ks = {};
  function Bv(l) {
    return wi.call(ks, l) ? !0 : wi.call($s, l) ? !1 : Yv.test(l) ? ks[l] = !0 : ($s[l] = !0, !1);
  }
  var fl = !1;
  function Is() {
    var l = fl;
    return fl = !1, l;
  }
  function Tn(l, t, e) {
    if (Bv(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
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
        l.setAttribute(t, e);
      }
  }
  function En(l, t, e) {
    if (e === null) l.removeAttribute(t);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, e);
    }
  }
  function ce(l, t, e, a) {
    if (a === null) l.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, a);
    }
  }
  function bt(l) {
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
  function Ps(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Gv(l, t, e) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function Ii(l) {
    if (!l._valueTracker) {
      var t = Ps(l) ? "checked" : "value";
      l._valueTracker = Gv(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function lo(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = Ps(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var Xv = /[\n"\\]/g;
  function Mt(l) {
    return l.replace(
      Xv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Pi(l, t, e, a, u, n, i, c) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + bt(t)) : l.value !== "" + bt(t) && (l.value = "" + bt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? lc(l, bt(l.value)) : lc(l, bt(t)) : e != null ? lc(l, bt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + bt(c) : l.removeAttribute("name");
  }
  function to(l, t, e, a, u, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Ii(l);
        return;
      }
      e = e != null ? "" + bt(e) : "", t = t != null ? "" + bt(t) : e, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = c ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), Ii(l);
  }
  function lc(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Oa(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + bt(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function eo(l, t, e) {
    if (t != null && (t = "" + bt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + bt(e) : "";
  }
  function ao(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(r(92));
        if (ol(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = bt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), Ii(l);
  }
  function Aa(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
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
  function uo(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || Qv.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function no(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", fl = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (uo(l, u, a), fl = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && uo(l, n, t[n]);
  }
  function tc(l) {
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
  function Jt() {
  }
  var ec = null;
  function ac(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Da = null, Ca = null;
  function io(l) {
    var t = za(l);
    if (t && (l = t.stateNode)) {
      var e = l[ot] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (Pi(
            l,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), t = e.name, e.type === "radio" && t != null) {
            for (e = l; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + Mt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[ot] || null;
                if (!u) throw Error(r(90));
                Pi(
                  a,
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
            for (t = 0; t < e.length; t++)
              a = e[t], a.form === l.form && lo(a);
          }
          break l;
        case "textarea":
          eo(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && Oa(l, !!e.multiple, t, !1);
      }
    }
  }
  var uc = !1;
  function co(l, t, e) {
    if (uc) return l(t, e);
    uc = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (uc = !1, (Da !== null || Ca !== null) && (zi(), Da && (t = Da, l = Ca, Ca = Da = null, io(t), l)))
        for (t = 0; t < l.length; t++) io(l[t]);
    }
  }
  function hu(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[ot] || null;
    if (a === null) return null;
    e = a[t];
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
    if (e && typeof e != "function")
      throw Error(
        r(231, t, typeof e)
      );
    return e;
  }
  var fe = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), nc = !1;
  if (fe)
    try {
      var gu = {};
      Object.defineProperty(gu, "passive", {
        get: function() {
          nc = !0;
        }
      }), window.addEventListener("test", gu, gu), window.removeEventListener("test", gu, gu);
    } catch {
      nc = !1;
    }
  var _e = null, ic = null, Nn = null;
  function fo() {
    if (Nn) return Nn;
    var l, t = ic, e = t.length, a, u = "value" in _e ? _e.value : _e.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === u[n - a]; a++) ;
    return Nn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function _n(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function On() {
    return !0;
  }
  function so() {
    return !1;
  }
  function nt(l) {
    function t(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (e = l[c], this[c] = e ? e(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? On : so, this.isPropagationStopped = so, this;
    }
    return J(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = On);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = On);
      },
      persist: function() {
      },
      isPersistent: On
    }), t;
  }
  var Oe = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, An = nt(Oe), Su = J({}, Oe, { view: 0, detail: 0 }), Lv = nt(Su), cc, fc, bu, Dn = J({}, Su, {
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
      return "movementX" in l ? l.movementX : (l !== bu && (bu && l.type === "mousemove" ? (cc = l.screenX - bu.screenX, fc = l.screenY - bu.screenY) : fc = cc = 0, bu = l), cc);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : fc;
    }
  }), oo = nt(Dn), Kv = J({}, Dn, { dataTransfer: 0 }), wv = nt(Kv), Jv = J({}, Su, { relatedTarget: 0 }), sc = nt(Jv), Wv = J({}, Oe, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Fv = nt(Wv), $v = J({}, Oe, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), kv = nt($v), Iv = J({}, Oe, { data: 0 }), ro = nt(Iv), Pv = {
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
  function em(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = tm[l]) ? !!t[l] : !1;
  }
  function oc() {
    return em;
  }
  var am = J({}, Su, {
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
  }), um = nt(am), nm = J({}, Dn, {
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
  }), vo = nt(nm), im = J({}, Oe, { submitter: 0 }), cm = nt(im), fm = J({}, Su, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: oc
  }), sm = nt(fm), om = J({}, Oe, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), rm = nt(om), dm = J({}, Dn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), vm = nt(dm), mm = J({}, Oe, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ym = nt(mm), hm = [9, 13, 27, 32], rc = fe && "CompositionEvent" in window, Tu = null;
  fe && "documentMode" in document && (Tu = document.documentMode);
  var gm = fe && "TextEvent" in window && !Tu, mo = fe && (!rc || Tu && 8 < Tu && 11 >= Tu), yo = " ", ho = !1;
  function go(l, t) {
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
  function So(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Ma = !1;
  function Sm(l, t) {
    switch (l) {
      case "compositionend":
        return So(t);
      case "keypress":
        return t.which !== 32 ? null : (ho = !0, yo);
      case "textInput":
        return l = t.data, l === yo && ho ? null : l;
      default:
        return null;
    }
  }
  function bm(l, t) {
    if (Ma)
      return l === "compositionend" || !rc && go(l, t) ? (l = fo(), Nn = ic = _e = null, Ma = !1, l) : null;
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
        return mo && t.locale !== "ko" ? null : t.data;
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
  function bo(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!Tm[l.type] : t === "textarea";
  }
  function To(l, t, e, a) {
    Da ? Ca ? Ca.push(a) : Ca = [a] : Da = a, t = Ci(t, "onChange"), 0 < t.length && (e = new An(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var Eu = null, zu = null;
  function Em(l) {
    c0(l, 0);
  }
  function Cn(l) {
    var t = yu(l);
    if (lo(t)) return l;
  }
  function Eo(l, t) {
    if (l === "change") return t;
  }
  var zo = !1;
  if (fe) {
    var dc;
    if (fe) {
      var vc = "oninput" in document;
      if (!vc) {
        var No = document.createElement("div");
        No.setAttribute("oninput", "return;"), vc = typeof No.oninput == "function";
      }
      dc = vc;
    } else dc = !1;
    zo = dc && (!document.documentMode || 9 < document.documentMode);
  }
  function _o() {
    Eu && (Eu.detachEvent("onpropertychange", Oo), zu = Eu = null);
  }
  function Oo(l) {
    if (l.propertyName === "value" && Cn(zu)) {
      var t = [];
      To(
        t,
        zu,
        l,
        ac(l)
      ), co(Em, t);
    }
  }
  function zm(l, t, e) {
    l === "focusin" ? (_o(), Eu = t, zu = e, Eu.attachEvent("onpropertychange", Oo)) : l === "focusout" && _o();
  }
  function Nm(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Cn(zu);
  }
  function _m(l, t) {
    if (l === "click") return Cn(t);
  }
  function Om(l, t) {
    if (l === "input" || l === "change")
      return Cn(t);
  }
  function Am(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var Tt = typeof Object.is == "function" ? Object.is : Am;
  function Nu(l, t) {
    if (Tt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!wi.call(t, u) || !Tt(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function mc(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function Ao(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Do(l, t) {
    var e = Ao(l);
    l = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = l + e.textContent.length, l <= t && a >= t)
          return { node: e, offset: t - l };
        l = a;
      }
      l: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break l;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = Ao(e);
    }
  }
  function Co(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Co(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Mo(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = mc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = mc(l.document);
    }
    return t;
  }
  function yc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var Dm = fe && "documentMode" in document && 11 >= document.documentMode, pa = null, hc = null, _u = null, gc = !1;
  function po(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    gc || pa == null || pa !== mc(a) || (a = pa, "selectionStart" in a && yc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), _u && Nu(_u, a) || (_u = a, a = Ci(hc, "onSelect"), 0 < a.length && (t = new An(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = pa)));
  }
  function Pe(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Ua = {
    animationend: Pe("Animation", "AnimationEnd"),
    animationiteration: Pe("Animation", "AnimationIteration"),
    animationstart: Pe("Animation", "AnimationStart"),
    transitionrun: Pe("Transition", "TransitionRun"),
    transitionstart: Pe("Transition", "TransitionStart"),
    transitioncancel: Pe("Transition", "TransitionCancel"),
    transitionend: Pe("Transition", "TransitionEnd")
  }, Sc = {}, Uo = {};
  fe && (Uo = document.createElement("div").style, "AnimationEvent" in window || (delete Ua.animationend.animation, delete Ua.animationiteration.animation, delete Ua.animationstart.animation), "TransitionEvent" in window || delete Ua.transitionend.transition);
  function la(l) {
    if (Sc[l]) return Sc[l];
    if (!Ua[l]) return l;
    var t = Ua[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in Uo)
        return Sc[l] = t[e];
    return l;
  }
  var Ro = la("animationend"), Ho = la("animationiteration"), jo = la("animationstart"), Cm = la("transitionrun"), Mm = la("transitionstart"), pm = la("transitioncancel"), xo = la("transitionend"), qo = /* @__PURE__ */ new Map(), bc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  bc.push("scrollEnd");
  function Gt(l, t) {
    qo.set(l, t), Ie(t, [l]);
  }
  var Um = 0;
  function se(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Vt.identifierPrefix;
    var e = Um++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function Yo(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = ka;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = l[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? l.default;
  }
  function oe(l, t) {
    return l = Yo(l), t = Yo(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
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
  }, pt = [], Ra = 0, Tc = 0;
  function pn() {
    for (var l = Ra, t = Tc = Ra = 0; t < l; ) {
      var e = pt[t];
      pt[t++] = null;
      var a = pt[t];
      pt[t++] = null;
      var u = pt[t];
      pt[t++] = null;
      var n = pt[t];
      if (pt[t++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && Bo(e, u, n);
    }
  }
  function Un(l, t, e, a) {
    pt[Ra++] = l, pt[Ra++] = t, pt[Ra++] = e, pt[Ra++] = a, Tc |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Ec(l, t, e, a) {
    return Un(l, t, e, a), Rn(l);
  }
  function ta(l, t) {
    return Un(l, null, null, t), Rn(l);
  }
  function Bo(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - St(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Rn(l) {
    if (50 < wu)
      throw wu = 0, Ei = null, Error(r(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ha = {};
  function Rm(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function rt(l, t, e, a) {
    return new Rm(l, t, e, a);
  }
  function zc(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function re(l, t) {
    var e = l.alternate;
    return e === null ? (e = rt(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function Go(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Hn(l, t, e, a, u, n) {
    var i = 0;
    if (a = l, typeof a == "function") zc(a) && (i = 1);
    else if (typeof a == "string")
      i = ih(
        l,
        e,
        wt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case W:
          return l = rt(31, e, t, u), l.elementType = W, l.lanes = n, l;
        case sl:
          return ea(e.children, u, n, t);
        case _l:
          i = 8, u |= 24;
          break;
        case Ct:
          return l = rt(12, e, t, u | 2), l.elementType = Ct, l.lanes = n, l;
        case G:
          return l = rt(13, e, t, u), l.elementType = G, l.lanes = n, l;
        case Q:
          return l = rt(19, e, t, u), l.elementType = Q, l.lanes = n, l;
        case Cl:
        case o:
          return l = u | 32, l = rt(30, e, t, l), l.elementType = o, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Ul:
                i = 10;
                break l;
              case ue:
                i = 9;
                break l;
              case C:
                i = 11;
                break l;
              case vl:
                i = 14;
                break l;
              case M:
                i = 16, a = null;
                break l;
            }
          i = 29, e = Error(
            r(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = rt(i, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ea(l, t, e, a) {
    return l = rt(7, l, a, t), l.lanes = e, l;
  }
  function Nc(l, t, e) {
    return l = rt(6, l, null, t), l.lanes = e, l;
  }
  function Xo(l) {
    var t = rt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function _c(l, t, e) {
    return t = rt(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = e, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Qo = /* @__PURE__ */ new WeakMap();
  function Ut(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Qo.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: js(t)
      }, Qo.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: js(t)
    };
  }
  var ja = [], xa = 0, jn = null, Ou = 0, Rt = [], Ht = 0, Ae = null, Wt = 1, Ft = "";
  function de(l, t) {
    ja[xa++] = Ou, ja[xa++] = jn, jn = l, Ou = t;
  }
  function Zo(l, t, e) {
    Rt[Ht++] = Wt, Rt[Ht++] = Ft, Rt[Ht++] = Ae, Ae = l;
    var a = Wt;
    l = Ft;
    var u = 32 - St(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - St(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, Wt = 1 << 32 - St(t) + u | e << u | a, Ft = n + l;
    } else
      Wt = 1 << n | e << u | a, Ft = l;
  }
  function xn(l) {
    l.return !== null && (de(l, 1), Zo(l, 1, 0));
  }
  function Oc(l) {
    for (; l === jn; )
      jn = ja[--xa], ja[xa] = null, Ou = ja[--xa], ja[xa] = null;
    for (; l === Ae; )
      Ae = Rt[--Ht], Rt[Ht] = null, Ft = Rt[--Ht], Rt[Ht] = null, Wt = Rt[--Ht], Rt[Ht] = null;
  }
  function Vo(l, t) {
    Rt[Ht++] = Wt, Rt[Ht++] = Ft, Rt[Ht++] = Ae, Wt = t.id, Ft = t.overflow, Ae = l;
  }
  var Vl = null, El = null, k = !1, De = null, jt = !1, Ac = Error(r(519));
  function Ce(l) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Au(Ut(t, l)), Ac;
  }
  function Lo(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Fl] = l, t[ot] = a, e) {
      case "dialog":
        P("cancel", t), P("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        P("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Wu.length; e++)
          P(Wu[e], t);
        break;
      case "source":
        P("error", t);
        break;
      case "img":
      case "image":
      case "link":
        P("error", t), P("load", t);
        break;
      case "details":
        P("toggle", t);
        break;
      case "input":
        P("invalid", t), to(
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
        P("invalid", t);
        break;
      case "textarea":
        P("invalid", t), ao(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || r0(t.textContent, e) ? (a.popover != null && (P("beforetoggle", t), P("toggle", t)), a.onScroll != null && P("scroll", t), a.onScrollEnd != null && P("scrollend", t), a.onClick != null && (t.onclick = Jt), t = !0) : t = !1, t || Ce(l, !0);
  }
  function qn(l) {
    for (Vl = l.return; Vl; )
      switch (Vl.tag) {
        case 5:
        case 31:
        case 13:
          jt = !1;
          return;
        case 27:
        case 3:
          jt = !0;
          return;
        default:
          Vl = Vl.return;
      }
  }
  function qa(l) {
    if (l !== Vl) return !1;
    if (!k) return qn(l), k = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || as(l.type, l.memoizedProps)), e = !e), e && El && Ce(l), qn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      El = p0(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      El = p0(l);
    } else
      t === 27 ? (t = El, Le(l.type) ? (l = ds, ds = null, El = l) : El = t) : El = Vl ? qt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function aa() {
    El = Vl = null, k = !1;
  }
  function Dc() {
    var l = De;
    return l !== null && (mt === null ? mt = l : mt.push.apply(
      mt,
      l
    ), De = null), l;
  }
  function Au(l) {
    De === null ? De = [l] : De.push(l);
  }
  var Cc = Kt(null), ua = null, ve = null;
  function Me(l, t, e) {
    Tl(Cc, t._currentValue), t._currentValue = e;
  }
  function me(l) {
    l._currentValue = Cc.current, Wl(Cc);
  }
  function Yn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Mc(l, t, e, a) {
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
              n.lanes |= e, c = n.alternate, c !== null && (c.lanes |= e), Yn(
                n.return,
                e,
                l
              ), a || (i = null);
              break l;
            }
          n = c.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(r(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Yn(i, e, l), i = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, i = u.alternate, i !== null && (i.lanes |= e), Yn(
          u.return,
          e,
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
  function na(l, t, e, a) {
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
          Tt(u.pendingProps.value, i.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (u === on.current) {
        if (i = u.alternate, i === null) throw Error(r(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(cu) : l = [cu]);
      }
      u = u.return;
    }
    return l !== null && Mc(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Bn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!Tt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function ia(l) {
    ua = l, ve = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function $l(l) {
    return Ko(ua, l);
  }
  function Gn(l, t) {
    return ua === null && ia(l), Ko(l, t);
  }
  function Ko(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, ve === null) {
      if (l === null) throw Error(r(308));
      ve = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else ve = ve.next = t;
    return e;
  }
  var Hm = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(e) {
        return e();
      });
    };
  }, jm = b.unstable_scheduleCallback, xm = b.unstable_NormalPriority, xl = {
    $$typeof: Ul,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function pc() {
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
  function wo(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Cu = null;
  function qm(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Mu = null, Uc = 0, ca = 0, Ya = null;
  function Ym(l, t) {
    if (Mu === null) {
      var e = Mu = [];
      Uc = 0, ca = Wf(), Ya = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Uc++, t.then(Jo, Jo), t;
  }
  function Jo() {
    if (--Uc === 0 && (Cu = null, Mu !== null)) {
      Ya !== null && (Ya.status = "fulfilled");
      var l = Mu;
      Mu = null, ca = 0, Ya = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Bm(l, t) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < e.length; u++) (0, e[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var Wo = q.S;
  q.S = function(l, t) {
    if (Xd = ht(), typeof t == "object" && t !== null && typeof t.then == "function" && Ym(l, t), Cu !== null)
      for (var e = tu; e !== null; )
        wo(e, Cu), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = tu; a !== null; )
        wo(a, e), a = a.next;
      if (ca !== 0) {
        a = Cu, a === null && (a = Cu = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Wo !== null && Wo(l, t);
  };
  var fa = Kt(null);
  function Rc() {
    var l = fa.current;
    return l !== null ? l : bl.pooledCache;
  }
  function Xn(l, t) {
    t === null ? Tl(fa, fa.current) : Tl(fa, t.pool);
  }
  function Fo() {
    var l = Rc();
    return l === null ? null : { parent: xl._currentValue, pool: l };
  }
  var Ba = Error(r(460)), Hc = Error(r(474)), Qn = Error(r(542)), Zn = { then: function() {
  } };
  function $o(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function ko(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Jt, Jt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Po(l), l === void 0 && !("reason" in t) ? Error(r(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Jt, Jt);
        else {
          if (l = bl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(r(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, Po(l), l;
        }
        throw oa = t, Ba;
    }
  }
  function sa(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (oa = e, Ba) : e;
    }
  }
  var oa = null;
  function Io() {
    if (oa === null) throw Error(r(459));
    var l = oa;
    return oa = null, l;
  }
  function Po(l) {
    if (l === Ba || l === Qn)
      throw Error(r(483));
  }
  var Ga = null, pu = 0;
  function Vn(l) {
    var t = pu;
    return pu += 1, Ga === null && (Ga = []), ko(Ga, l, t);
  }
  function pe(l, t) {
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
  function lr(l) {
    function t(v, s) {
      if (l) {
        var y = v.deletions;
        y === null ? (v.deletions = [s], v.flags |= 16) : y.push(s);
      }
    }
    function e(v, s) {
      if (!l) return null;
      for (; s !== null; )
        t(v, s), s = s.sibling;
      return null;
    }
    function a(v) {
      for (var s = /* @__PURE__ */ new Map(); v !== null; )
        v.key === null ? s.set(v.index, v) : s.set(v.key, v), v = v.sibling;
      return s;
    }
    function u(v, s) {
      return v = re(v, s), v.index = 0, v.sibling = null, v;
    }
    function n(v, s, y) {
      return v.index = y, l ? (y = v.alternate, y !== null ? (y = y.index, y < s ? (v.flags |= 2, s) : y) : (v.flags |= 134217730, s)) : (v.flags |= 1048576, s);
    }
    function i(v) {
      return l && v.alternate === null && (v.flags |= 134217730), v;
    }
    function c(v, s, y, T) {
      return s === null || s.tag !== 6 ? (s = Nc(y, v.mode, T), s.return = v, s) : (s = u(s, y), s.return = v, s);
    }
    function f(v, s, y, T) {
      var p = y.type;
      return p === sl ? (v = g(
        v,
        s,
        y.props.children,
        T,
        y.key
      ), pe(v, y), v) : s !== null && (s.elementType === p || typeof p == "object" && p !== null && p.$$typeof === M && sa(p) === s.type) ? (s = u(s, y.props), pe(s, y), s.return = v, s) : (s = Hn(
        y.type,
        y.key,
        y.props,
        null,
        v.mode,
        T
      ), pe(s, y), s.return = v, s);
    }
    function m(v, s, y, T) {
      return s === null || s.tag !== 4 || s.stateNode.containerInfo !== y.containerInfo || s.stateNode.implementation !== y.implementation ? (s = _c(y, v.mode, T), s.return = v, s) : (s = u(s, y.children || []), s.return = v, s);
    }
    function g(v, s, y, T, p) {
      return s === null || s.tag !== 7 ? (s = ea(
        y,
        v.mode,
        T,
        p
      ), s.return = v, s) : (s = u(s, y), s.return = v, s);
    }
    function E(v, s, y) {
      if (typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint")
        return s = Nc(
          "" + s,
          v.mode,
          y
        ), s.return = v, s;
      if (typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
          case wl:
            return y = Hn(
              s.type,
              s.key,
              s.props,
              null,
              v.mode,
              y
            ), pe(y, s), y.return = v, y;
          case Jl:
            return s = _c(
              s,
              v.mode,
              y
            ), s.return = v, s;
          case M:
            return s = sa(s), E(v, s, y);
        }
        if (ol(s) || x(s))
          return s = ea(
            s,
            v.mode,
            y,
            null
          ), s.return = v, s;
        if (typeof s.then == "function")
          return E(v, Vn(s), y);
        if (s.$$typeof === Ul)
          return E(
            v,
            Gn(v, s),
            y
          );
        Ln(v, s);
      }
      return null;
    }
    function d(v, s, y, T) {
      var p = s !== null ? s.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return p !== null ? null : c(v, s, "" + y, T);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case wl:
            return y.key === p ? f(v, s, y, T) : null;
          case Jl:
            return y.key === p ? m(v, s, y, T) : null;
          case M:
            return y = sa(y), d(v, s, y, T);
        }
        if (ol(y) || x(y))
          return p !== null ? null : g(v, s, y, T, null);
        if (typeof y.then == "function")
          return d(
            v,
            s,
            Vn(y),
            T
          );
        if (y.$$typeof === Ul)
          return d(
            v,
            s,
            Gn(v, y),
            T
          );
        Ln(v, y);
      }
      return null;
    }
    function h(v, s, y, T, p) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return v = v.get(y) || null, c(s, v, "" + T, p);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case wl:
            return v = v.get(
              T.key === null ? y : T.key
            ) || null, f(s, v, T, p);
          case Jl:
            return v = v.get(
              T.key === null ? y : T.key
            ) || null, m(s, v, T, p);
          case M:
            return T = sa(T), h(
              v,
              s,
              y,
              T,
              p
            );
        }
        if (ol(T) || x(T))
          return v = v.get(y) || null, g(s, v, T, p, null);
        if (typeof T.then == "function")
          return h(
            v,
            s,
            y,
            Vn(T),
            p
          );
        if (T.$$typeof === Ul)
          return h(
            v,
            s,
            y,
            Gn(s, T),
            p
          );
        Ln(s, T);
      }
      return null;
    }
    function A(v, s, y, T) {
      for (var p = null, al = null, Y = s, X = s = 0, Bl = null; Y !== null && X < y.length; X++) {
        Y.index > X ? (Bl = Y, Y = null) : Bl = Y.sibling;
        var nl = d(
          v,
          Y,
          y[X],
          T
        );
        if (nl === null) {
          Y === null && (Y = Bl);
          break;
        }
        l && Y && nl.alternate === null && t(v, Y), s = n(nl, s, X), al === null ? p = nl : al.sibling = nl, al = nl, Y = Bl;
      }
      if (X === y.length)
        return e(v, Y), k && de(v, X), p;
      if (Y === null) {
        for (; X < y.length; X++)
          Y = E(v, y[X], T), Y !== null && (s = n(
            Y,
            s,
            X
          ), al === null ? p = Y : al.sibling = Y, al = Y);
        return k && de(v, X), p;
      }
      for (Y = a(Y); X < y.length; X++)
        Bl = h(
          Y,
          v,
          X,
          y[X],
          T
        ), Bl !== null && (l && (nl = Bl.alternate, nl !== null && Y.delete(nl.key === null ? X : nl.key)), s = n(
          Bl,
          s,
          X
        ), al === null ? p = Bl : al.sibling = Bl, al = Bl);
      return l && Y.forEach(function(Fe) {
        return t(v, Fe);
      }), k && de(v, X), p;
    }
    function H(v, s, y, T) {
      if (y == null) throw Error(r(151));
      for (var p = null, al = null, Y = s, X = s = 0, Bl = null, nl = y.next(); Y !== null && !nl.done; X++, nl = y.next()) {
        Y.index > X ? (Bl = Y, Y = null) : Bl = Y.sibling;
        var Fe = d(v, Y, nl.value, T);
        if (Fe === null) {
          Y === null && (Y = Bl);
          break;
        }
        l && Y && Fe.alternate === null && t(v, Y), s = n(Fe, s, X), al === null ? p = Fe : al.sibling = Fe, al = Fe, Y = Bl;
      }
      if (nl.done)
        return e(v, Y), k && de(v, X), p;
      if (Y === null) {
        for (; !nl.done; X++, nl = y.next())
          nl = E(v, nl.value, T), nl !== null && (s = n(nl, s, X), al === null ? p = nl : al.sibling = nl, al = nl);
        return k && de(v, X), p;
      }
      for (Y = a(Y); !nl.done; X++, nl = y.next())
        nl = h(Y, v, X, nl.value, T), nl !== null && (l && (Bl = nl.alternate, Bl !== null && Y.delete(
          Bl.key === null ? X : Bl.key
        )), s = n(nl, s, X), al === null ? p = nl : al.sibling = nl, al = nl);
      return l && Y.forEach(function(Sh) {
        return t(v, Sh);
      }), k && de(v, X), p;
    }
    function $(v, s, y, T) {
      if (typeof y == "object" && y !== null && y.type === sl && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case wl:
            l: {
              for (var p = y.key; s !== null; ) {
                if (s.key === p) {
                  if (p = y.type, p === sl) {
                    if (s.tag === 7) {
                      e(
                        v,
                        s.sibling
                      ), T = u(
                        s,
                        y.props.children
                      ), pe(T, y), T.return = v, v = T;
                      break l;
                    }
                  } else if (s.elementType === p || typeof p == "object" && p !== null && p.$$typeof === M && sa(p) === s.type) {
                    e(
                      v,
                      s.sibling
                    ), T = u(s, y.props), pe(T, y), T.return = v, v = T;
                    break l;
                  }
                  e(v, s);
                  break;
                } else t(v, s);
                s = s.sibling;
              }
              y.type === sl ? (T = ea(
                y.props.children,
                v.mode,
                T,
                y.key
              ), pe(T, y), T.return = v, v = T) : (T = Hn(
                y.type,
                y.key,
                y.props,
                null,
                v.mode,
                T
              ), pe(T, y), T.return = v, v = T);
            }
            return i(v);
          case Jl:
            l: {
              for (p = y.key; s !== null; ) {
                if (s.key === p)
                  if (s.tag === 4 && s.stateNode.containerInfo === y.containerInfo && s.stateNode.implementation === y.implementation) {
                    e(
                      v,
                      s.sibling
                    ), T = u(s, y.children || []), T.return = v, v = T;
                    break l;
                  } else {
                    e(v, s);
                    break;
                  }
                else t(v, s);
                s = s.sibling;
              }
              T = _c(y, v.mode, T), T.return = v, v = T;
            }
            return i(v);
          case M:
            return y = sa(y), $(
              v,
              s,
              y,
              T
            );
        }
        if (ol(y))
          return A(
            v,
            s,
            y,
            T
          );
        if (x(y)) {
          if (p = x(y), typeof p != "function") throw Error(r(150));
          return y = p.call(y), H(
            v,
            s,
            y,
            T
          );
        }
        if (typeof y.then == "function")
          return $(
            v,
            s,
            Vn(y),
            T
          );
        if (y.$$typeof === Ul)
          return $(
            v,
            s,
            Gn(v, y),
            T
          );
        Ln(v, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, s !== null && s.tag === 6 ? (e(v, s.sibling), T = u(s, y), T.return = v, v = T) : (e(v, s), T = Nc(y, v.mode, T), T.return = v, v = T), i(v)) : e(v, s);
    }
    return function(v, s, y, T) {
      try {
        pu = 0;
        var p = $(
          v,
          s,
          y,
          T
        );
        return Ga = null, p;
      } catch (Y) {
        if (Y === Ba || Y === Qn) throw Y;
        var al = rt(29, Y, null, v.mode);
        return al.lanes = T, al.return = v, al;
      }
    };
  }
  var ra = lr(!0), tr = lr(!1), Ue = !1;
  function jc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function xc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Re(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function He(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (rl & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Rn(l), Bo(l, null, e), t;
    }
    return Un(l, a, t, e), Rn(l);
  }
  function Uu(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Qs(l, e);
    }
  }
  function qc(l, t) {
    var e = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var Yc = !1;
  function Ru() {
    if (Yc) {
      var l = Ya;
      if (l !== null) throw l;
    }
  }
  function Hu(l, t, e, a) {
    Yc = !1;
    var u = l.updateQueue;
    Ue = !1;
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
        if (h ? (el & d) === d : (a & d) === d) {
          d !== 0 && d === ca && (Yc = !0), g !== null && (g = g.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var A = l, H = c;
            d = t;
            var $ = e;
            switch (H.tag) {
              case 1:
                if (A = H.payload, typeof A == "function") {
                  E = A.call($, E, d);
                  break l;
                }
                E = A;
                break l;
              case 3:
                A.flags = A.flags & -65537 | 128;
              case 0:
                if (A = H.payload, d = typeof A == "function" ? A.call($, E, d) : A, d == null) break l;
                E = J({}, E, d);
                break l;
              case 2:
                Ue = !0;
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
      g === null && (f = E), u.baseState = f, u.firstBaseUpdate = m, u.lastBaseUpdate = g, n === null && (u.shared.lanes = 0), Xe |= i, l.lanes = i, l.memoizedState = E;
    }
  }
  function er(l, t) {
    if (typeof l != "function")
      throw Error(r(191, l));
    l.call(t);
  }
  function ar(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        er(e[l], t);
  }
  var je = Kt(null), Kn = Kt(0);
  function ur(l, t) {
    l = be, Tl(Kn, l), Tl(je, t), be = l | t.baseLanes;
  }
  function Bc() {
    Tl(Kn, be), Tl(je, je.current);
  }
  function Gc() {
    be = Kn.current, Wl(je), Wl(Kn);
  }
  var kl = Kt(null), at = null;
  function xe(l) {
    var t = l.alternate;
    Tl(Il, Il.current & 1), Tl(kl, l), at === null && (t === null || je.current !== null || t.memoizedState !== null) && (at = l);
  }
  function Xc(l) {
    Tl(Il, Il.current), Tl(kl, l), at === null && (at = l);
  }
  function nr(l) {
    l.tag === 22 ? (Tl(Il, Il.current), Tl(kl, l), at === null && (at = l)) : qe();
  }
  function qe() {
    Tl(Il, Il.current), Tl(kl, kl.current);
  }
  function Et(l) {
    Wl(kl), at === l && (at = null), Wl(Il);
  }
  var Il = Kt(0);
  function ju(l, t) {
    Tl(kl, kl.current), Tl(Il, t);
  }
  function Qc(l) {
    Wl(Il), Wl(kl), at === l && (at = null);
  }
  function wn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || os(e) || rs(e)))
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
  var ye = 0, F = null, gl = null, ql = null, Jn = !1, Xa = !1, da = !1, Wn = 0, xu = 0, Qa = null, Gm = 0;
  function Ml() {
    throw Error(r(321));
  }
  function Zc(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!Tt(l[e], t[e])) return !1;
    return !0;
  }
  function Vc(l, t, e, a, u, n) {
    return ye = n, F = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, q.H = l === null || l.memoizedState === null ? Zr : Vr, da = !1, n = e(a, u), da = !1, Xa && (n = cr(
      t,
      e,
      a,
      u
    )), ir(l), n;
  }
  function ir(l) {
    q.H = ti;
    var t = gl !== null && gl.next !== null;
    if (ye = 0, ql = gl = F = null, Jn = !1, xu = 0, Qa = null, t) throw Error(r(300));
    l === null || Yl || (l = l.dependencies, l !== null && Bn(l) && (Yl = !0));
  }
  function cr(l, t, e, a) {
    F = l;
    var u = 0;
    do {
      if (Xa && (Qa = null), xu = 0, Xa = !1, 25 <= u) throw Error(r(301));
      if (u += 1, ql = gl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      q.H = Jm, n = t(e, a);
    } while (Xa);
    return n;
  }
  function Xm() {
    var l = q.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? qu(t) : t, l = l.useState()[0], (gl !== null ? gl.memoizedState : null) !== l && (F.flags |= 1024), t;
  }
  function Lc() {
    var l = Wn !== 0;
    return Wn = 0, l;
  }
  function Kc(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function wc(l) {
    if (Jn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Jn = !1;
    }
    ye = 0, ql = gl = F = null, Xa = !1, xu = Wn = 0, Qa = null;
  }
  function it() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ql === null ? F.memoizedState = ql = l : ql = ql.next = l, ql;
  }
  function Rl() {
    if (gl === null) {
      var l = F.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = gl.next;
    var t = ql === null ? F.memoizedState : ql.next;
    if (t !== null)
      ql = t, gl = l;
    else {
      if (l === null)
        throw F.alternate === null ? Error(r(467)) : Error(r(310));
      gl = l, l = {
        memoizedState: gl.memoizedState,
        baseState: gl.baseState,
        baseQueue: gl.baseQueue,
        queue: gl.queue,
        next: null
      }, ql === null ? F.memoizedState = ql = l : ql = ql.next = l;
    }
    return ql;
  }
  function Fn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function qu(l) {
    var t = xu;
    return xu += 1, Qa === null && (Qa = []), l = ko(Qa, l, t), t = F, (ql === null ? t.memoizedState : ql.next) === null && (t = t.alternate, q.H = t === null || t.memoizedState === null ? Zr : Vr), l;
  }
  function $n(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return qu(l);
      if (l.$$typeof === N) return;
      if (l.$$typeof === Ul) return $l(l);
    }
    throw Error(r(438, String(l)));
  }
  function Jc(l) {
    var t = null, e = F.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = F.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Fn(), F.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = jl;
    return t.index++, e;
  }
  function he(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function kn(l) {
    var t = Rl();
    return Wc(t, gl, l);
  }
  function Wc(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = e;
    var u = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      t.baseQueue = u = n, a.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var c = i = null, f = null, m = t, g = !1;
      do {
        var E = m.lane & -536870913;
        if (E !== m.lane ? (el & E) === E : (ye & E) === E) {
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
            }), E === ca && (g = !0);
          else if ((ye & d) === d) {
            m = m.next, d === ca && (g = !0);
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
            }, f === null ? (c = f = E, i = n) : f = f.next = E, F.lanes |= d, Xe |= d;
          E = m.action, da && e(n, E), n = m.hasEagerState ? m.eagerState : e(n, E);
        } else
          d = {
            lane: E,
            revertLane: m.revertLane,
            gesture: m.gesture,
            action: m.action,
            hasEagerState: m.hasEagerState,
            eagerState: m.eagerState,
            next: null
          }, f === null ? (c = f = d, i = n) : f = f.next = d, F.lanes |= E, Xe |= E;
        m = m.next;
      } while (m !== null && m !== t);
      if (f === null ? i = n : f.next = c, !Tt(n, l.memoizedState) && (Yl = !0, g && (e = Ya, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = f, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function Fc(l) {
    var t = Rl(), e = t.queue;
    if (e === null) throw Error(r(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      Tt(n, t.memoizedState) || (Yl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function fr(l, t, e) {
    var a = F, u = Rl(), n = k;
    if (n) {
      if (e === void 0) throw Error(r(407));
      e = e();
    } else e = t();
    var i = !Tt(
      (gl || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, Yl = !0), u = u.queue, Ic(rr.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || i || ql !== null && (ql.memoizedState.tag & 1) !== 0, Za(
      l ? 9 : 8,
      { destroy: void 0 },
      or.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, bl === null) throw Error(r(349));
      n || (ye & 127) !== 0 || sr(a, t, e);
    }
    return e;
  }
  function sr(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = F.updateQueue, t === null ? (t = Fn(), F.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function or(l, t, e, a) {
    t.value = e, t.getSnapshot = a, dr(t) && vr(l);
  }
  function rr(l, t, e) {
    return e(function() {
      dr(t) && vr(l);
    });
  }
  function dr(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !Tt(l, e);
    } catch {
      return !0;
    }
  }
  function vr(l) {
    var t = ta(l, 2);
    t !== null && yt(t, l, 2);
  }
  function $c(l) {
    var t = it();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), da) {
        Ne(!0);
        try {
          e();
        } finally {
          Ne(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: he,
      lastRenderedState: l
    }, t;
  }
  function mr(l, t, e, a) {
    return l.baseState = e, Wc(
      l,
      gl,
      typeof a == "function" ? a : he
    );
  }
  function Qm(l, t, e, a, u) {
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
      q.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, yr(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function yr(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = q.T, i = {};
      i.types = n !== null ? n.types : null, q.T = i;
      try {
        var c = e(u, a), f = q.S;
        f !== null && f(i, c), hr(l, t, c);
      } catch (m) {
        kc(l, t, m);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), q.T = n;
      }
    } else
      try {
        n = e(u, a), hr(l, t, n);
      } catch (m) {
        kc(l, t, m);
      }
  }
  function hr(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        gr(l, t, a);
      },
      function(a) {
        return kc(l, t, a);
      }
    ) : gr(l, t, e);
  }
  function gr(l, t, e) {
    t.status = "fulfilled", t.value = e, Sr(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, yr(l, e)));
  }
  function kc(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, Sr(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function Sr(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function br(l, t) {
    return t;
  }
  function Tr(l, t) {
    if (k) {
      var e = bl.formState;
      if (e !== null) {
        l: {
          var a = F;
          if (k) {
            if (El) {
              t: {
                for (var u = El, n = jt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = qt(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                El = qt(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            Ce(a);
          }
          a = !1;
        }
        a && (t = e[0]);
      }
    }
    return e = it(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: br,
      lastRenderedState: t
    }, e.queue = a, e = Gr.bind(
      null,
      F,
      a
    ), a.dispatch = e, a = $c(!1), n = af.bind(
      null,
      F,
      !1,
      a.queue
    ), a = it(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = Qm.bind(
      null,
      F,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function Er(l) {
    var t = Rl();
    return zr(t, gl, l);
  }
  function zr(l, t, e) {
    if (t = Wc(
      l,
      t,
      br
    )[0], l = kn(he)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = qu(t);
      } catch (i) {
        throw i === Ba ? Qn : i;
      }
    else a = t;
    t = Rl();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (F.flags |= 2048, Za(
      9,
      { destroy: void 0 },
      Zm.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Zm(l, t) {
    l.action = t;
  }
  function Nr(l) {
    var t = Rl(), e = gl;
    if (e !== null)
      return zr(t, e, l);
    Rl(), t = t.memoizedState, e = Rl();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function Za(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = F.updateQueue, t === null && (t = Fn(), F.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function _r() {
    return Rl().memoizedState;
  }
  function In(l, t, e, a) {
    var u = it();
    F.flags |= l, u.memoizedState = Za(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function Pn(l, t, e, a) {
    var u = Rl();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    gl !== null && a !== null && Zc(a, gl.memoizedState.deps) ? u.memoizedState = Za(t, n, e, a) : (F.flags |= l, u.memoizedState = Za(
      1 | t,
      n,
      e,
      a
    ));
  }
  function Or(l, t) {
    In(8390656, 8, l, t);
  }
  function Ic(l, t) {
    Pn(2048, 8, l, t);
  }
  function Vm(l) {
    F.flags |= 4;
    var t = F.updateQueue;
    if (t === null)
      t = Fn(), F.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function Ar(l) {
    var t = Rl().memoizedState;
    return Vm({ ref: t, nextImpl: l }), function() {
      if ((rl & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Dr(l, t) {
    return Pn(4, 2, l, t);
  }
  function Cr(l, t) {
    return Pn(4, 4, l, t);
  }
  function Mr(l, t) {
    if (typeof t == "function") {
      l = l();
      var e = t(l);
      return function() {
        typeof e == "function" ? e() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function pr(l, t, e) {
    e = e != null ? e.concat([l]) : null, Pn(4, 4, Mr.bind(null, t, l), e);
  }
  function Pc() {
  }
  function Ur(l, t) {
    var e = Rl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Zc(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Rr(l, t) {
    var e = Rl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Zc(t, a[1]))
      return a[0];
    if (a = l(), da) {
      Ne(!0);
      try {
        l();
      } finally {
        Ne(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function lf(l, t, e) {
    return e === void 0 || (ye & 1073741824) !== 0 && (el & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Zd(), F.lanes |= l, Xe |= l, e);
  }
  function Hr(l, t, e, a) {
    return Tt(e, t) ? e : je.current !== null ? (l = lf(l, e, a), Tt(l, t) || (Yl = !0), l) : (ye & 106) === 0 || (ye & 1073741824) !== 0 && (el & 261930) === 0 ? (Yl = !0, l.memoizedState = e) : (l = Zd(), F.lanes |= l, Xe |= l, t);
  }
  function jr(l, t, e, a, u) {
    var n = V.p;
    V.p = n !== 0 && 8 > n ? n : 8;
    var i = q.T, c = {};
    c.types = i !== null ? i.types : null, q.T = c, af(l, !1, t, e);
    try {
      var f = u(), m = q.S;
      if (m !== null && m(c, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var g = Bm(
          f,
          a
        );
        Yu(
          l,
          t,
          g,
          Ot(l)
        );
      } else
        Yu(
          l,
          t,
          a,
          Ot(l)
        );
    } catch (E) {
      Yu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: E },
        Ot()
      );
    } finally {
      V.p = n, i !== null && c.types !== null && (i.types = c.types), q.T = i;
    }
  }
  function Lm() {
  }
  function tf(l, t, e, a) {
    if (l.tag !== 5) throw Error(r(476));
    var u = xr(l).queue;
    jr(
      l,
      u,
      t,
      ne,
      e === null ? Lm : function() {
        return qr(l), e(a);
      }
    );
  }
  function xr(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ne,
      baseState: ne,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: he,
        lastRenderedState: ne
      },
      next: null
    };
    var e = {};
    return t.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: he,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function qr(l) {
    var t = xr(l);
    t.next === null && (t = l.alternate.memoizedState), Yu(
      l,
      t.next.queue,
      {},
      Ot()
    );
  }
  function ef() {
    return $l(cu);
  }
  function Yr() {
    return Rl().memoizedState;
  }
  function Br() {
    return Rl().memoizedState;
  }
  function Km(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = Ot();
          l = Re(e);
          var a = He(t, l, e);
          a !== null && (yt(a, t, e), Uu(a, t, e)), t = { cache: pc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function wm(l, t, e) {
    var a = Ot();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, li(l) ? Xr(t, e) : (e = Ec(l, t, e, a), e !== null && (yt(e, l, a), Qr(e, t, a)));
  }
  function Gr(l, t, e) {
    var a = Ot();
    Yu(l, t, e, a);
  }
  function Yu(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (li(l)) Xr(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, c = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = c, Tt(c, i))
            return Un(l, t, u, 0), bl === null && pn(), !1;
        } catch {
        }
      if (e = Ec(l, t, u, a), e !== null)
        return yt(e, l, a), Qr(e, t, a), !0;
    }
    return !1;
  }
  function af(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: Wf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, li(l)) {
      if (t) throw Error(r(479));
    } else
      t = Ec(
        l,
        e,
        a,
        2
      ), t !== null && yt(t, l, 2);
  }
  function li(l) {
    var t = l.alternate;
    return l === F || t !== null && t === F;
  }
  function Xr(l, t) {
    Xa = Jn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Qr(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Qs(l, e);
    }
  }
  var ti = {
    readContext: $l,
    use: $n,
    useCallback: Ml,
    useContext: Ml,
    useEffect: Ml,
    useImperativeHandle: Ml,
    useLayoutEffect: Ml,
    useInsertionEffect: Ml,
    useMemo: Ml,
    useReducer: Ml,
    useRef: Ml,
    useState: Ml,
    useDebugValue: Ml,
    useDeferredValue: Ml,
    useTransition: Ml,
    useSyncExternalStore: Ml,
    useId: Ml,
    useHostTransitionStatus: Ml,
    useFormState: Ml,
    useActionState: Ml,
    useOptimistic: Ml,
    useMemoCache: Ml,
    useCacheRefresh: Ml,
    useEffectEvent: Ml
  }, Zr = {
    readContext: $l,
    use: $n,
    useCallback: function(l, t) {
      return it().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: $l,
    useEffect: Or,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, In(
        4194308,
        4,
        Mr.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return In(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      In(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = it();
      t = t === void 0 ? null : t;
      var a = l();
      if (da) {
        Ne(!0);
        try {
          l();
        } finally {
          Ne(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = it();
      if (e !== void 0) {
        var u = e(t);
        if (da) {
          Ne(!0);
          try {
            e(t);
          } finally {
            Ne(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = wm.bind(
        null,
        F,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = it();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = $c(l);
      var t = l.queue, e = Gr.bind(null, F, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: Pc,
    useDeferredValue: function(l, t) {
      var e = it();
      return lf(e, l, t);
    },
    useTransition: function() {
      var l = $c(!1);
      return l = jr.bind(
        null,
        F,
        l.queue,
        !0,
        !1
      ), it().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = F, u = it();
      if (k) {
        if (e === void 0)
          throw Error(r(407));
        e = e();
      } else {
        if (e = t(), bl === null)
          throw Error(r(349));
        (el & 127) !== 0 || sr(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, Or(rr.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Za(
        9,
        { destroy: void 0 },
        or.bind(
          null,
          a,
          n,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = it(), t = bl.identifierPrefix;
      if (k) {
        var e = Ft, a = Wt;
        e = (a & ~(1 << 32 - St(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Wn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = Gm++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: ef,
    useFormState: Tr,
    useActionState: Tr,
    useOptimistic: function(l) {
      var t = it();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = af.bind(
        null,
        F,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Jc,
    useCacheRefresh: function() {
      return it().memoizedState = Km.bind(
        null,
        F
      );
    },
    useEffectEvent: function(l) {
      var t = it(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((rl & 2) !== 0)
          throw Error(r(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Vr = {
    readContext: $l,
    use: $n,
    useCallback: Ur,
    useContext: $l,
    useEffect: Ic,
    useImperativeHandle: pr,
    useInsertionEffect: Dr,
    useLayoutEffect: Cr,
    useMemo: Rr,
    useReducer: kn,
    useRef: _r,
    useState: function() {
      return kn(he);
    },
    useDebugValue: Pc,
    useDeferredValue: function(l, t) {
      var e = Rl();
      return Hr(
        e,
        gl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = kn(he)[0], t = Rl().memoizedState;
      return [
        typeof l == "boolean" ? l : qu(l),
        t
      ];
    },
    useSyncExternalStore: fr,
    useId: Yr,
    useHostTransitionStatus: ef,
    useFormState: Er,
    useActionState: Er,
    useOptimistic: function(l, t) {
      var e = Rl();
      return mr(e, gl, l, t);
    },
    useMemoCache: Jc,
    useCacheRefresh: Br,
    useEffectEvent: Ar
  }, Jm = {
    readContext: $l,
    use: $n,
    useCallback: Ur,
    useContext: $l,
    useEffect: Ic,
    useImperativeHandle: pr,
    useInsertionEffect: Dr,
    useLayoutEffect: Cr,
    useMemo: Rr,
    useReducer: Fc,
    useRef: _r,
    useState: function() {
      return Fc(he);
    },
    useDebugValue: Pc,
    useDeferredValue: function(l, t) {
      var e = Rl();
      return gl === null ? lf(e, l, t) : Hr(
        e,
        gl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Fc(he)[0], t = Rl().memoizedState;
      return [
        typeof l == "boolean" ? l : qu(l),
        t
      ];
    },
    useSyncExternalStore: fr,
    useId: Yr,
    useHostTransitionStatus: ef,
    useFormState: Nr,
    useActionState: Nr,
    useOptimistic: function(l, t) {
      var e = Rl();
      return gl !== null ? mr(e, gl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Jc,
    useCacheRefresh: Br,
    useEffectEvent: Ar
  };
  function uf(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : J({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var nf = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = Ot(), u = Re(a);
      u.payload = t, e != null && (u.callback = e), t = He(l, u, a), t !== null && (yt(t, l, a), Uu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = Ot(), u = Re(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = He(l, u, a), t !== null && (yt(t, l, a), Uu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = Ot(), a = Re(e);
      a.tag = 2, t != null && (a.callback = t), t = He(l, a, e), t !== null && (yt(t, l, e), Uu(t, l, e));
    }
  };
  function Lr(l, t, e, a, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !Nu(e, a) || !Nu(u, n) : !0;
  }
  function Kr(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && nf.enqueueReplaceState(t, t.state, null);
  }
  function va(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = J({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function wr(l) {
    Mn(l);
  }
  function Jr(l) {
    console.error(l);
  }
  function Wr(l) {
    Mn(l);
  }
  function ei(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Fr(l, t, e) {
    try {
      var a = l.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function cf(l, t, e) {
    return e = Re(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      ei(l, t);
    }, e;
  }
  function $r(l) {
    return l = Re(l), l.tag = 3, l;
  }
  function kr(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        Fr(t, e, a);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      Fr(t, e, a), typeof u != "function" && (Qe === null ? Qe = /* @__PURE__ */ new Set([this]) : Qe.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Wm(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && na(
        t,
        e,
        u,
        !0
      ), e = kl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return at === null ? Ni() : e.alternate === null && pl === 0 && (pl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Zn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Kf(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Zn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Kf(l, a, u)), !1;
        }
        throw Error(r(435, e.tag));
      }
      return Kf(l, a, u), Ni(), !1;
    }
    if (k)
      return t = kl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Ac && (l = Error(r(422), { cause: a }), Au(Ut(l, e)))) : (a !== Ac && (t = Error(r(423), {
        cause: a
      }), Au(
        Ut(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Ut(a, e), u = cf(
        l.stateNode,
        a,
        u
      ), qc(l, u), pl !== 4 && (pl = 2)), !1;
    var n = Error(r(520), { cause: a });
    if (n = Ut(n, e), Ku === null ? Ku = [n] : Ku.push(n), pl !== 4 && (pl = 2), t === null) return !0;
    a = Ut(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = cf(e.stateNode, a, l), qc(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Qe === null || !Qe.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = $r(u), kr(
              u,
              l,
              e,
              a
            ), qc(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var ff = Error(r(461)), Yl = !1;
  function Xl(l, t, e, a) {
    t.child = l === null ? tr(t, null, e, a) : ra(
      t,
      l.child,
      e,
      a
    );
  }
  function Ir(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return ia(t), a = Vc(
      l,
      t,
      e,
      i,
      n,
      u
    ), c = Lc(), l !== null && !Yl ? (Kc(l, t, u), ge(l, t, u)) : (k && c && xn(t), t.flags |= 1, Xl(l, t, a, u), t.child);
  }
  function Pr(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !zc(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, ld(
        l,
        t,
        n,
        a,
        u
      )) : (l = Hn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !hf(l, u)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Nu, e(i, a) && l.ref === t.ref)
        return ge(l, t, u);
    }
    return t.flags |= 1, l = re(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function ld(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Nu(n, a) && l.ref === t.ref)
        if (Yl = !1, t.pendingProps = a = n, hf(l, u))
          (l.flags & 131072) !== 0 && (Yl = !0);
        else
          return t.lanes = l.lanes, ge(l, t, u);
    }
    return sf(
      l,
      t,
      e,
      a,
      u
    );
  }
  function td(l, t, e, a) {
    var u = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, l !== null) {
          for (a = t.child = l.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, t.child = null;
        return ed(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Xn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? ur(t, n) : Bc(), nr(t);
      else
        return a = t.lanes = 536870912, ed(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Xn(t, n.cachePool), ur(t, n), qe(), t.memoizedState = null) : (l !== null && Xn(t, null), Bc(), qe());
    return Xl(l, t, u, e), t.child;
  }
  function Bu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function ed(l, t, e, a, u) {
    var n = Rc();
    return n = n === null ? null : { parent: xl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && Xn(t, null), Bc(), nr(t), l !== null && na(l, t, a, !0), t.childLanes = u, null;
  }
  function ai(l, t) {
    return t = ui(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function ad(l, t, e) {
    return ra(t, l.child, null, e), l = ai(t, t.pendingProps), l.flags |= 2, Et(t), t.memoizedState = null, l;
  }
  function Fm(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (k) {
        if (a.mode === "hidden")
          return l = ai(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Bu(null, l);
        if (Xc(t), (l = El) ? (l = M0(
          l,
          jt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ae !== null ? { id: Wt, overflow: Ft } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Xo(l), e.return = t, t.child = e, Vl = t, El = null)) : l = null, l === null) throw Ce(t);
        return t.lanes = 536870912, null;
      }
      return ai(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Xc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = ad(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (Yl || na(l, t, e, !1), u = (e & l.childLanes) !== 0, Yl || u) {
        if (je.current === null) {
          if (a = bl, a !== null && (i = Zs(a, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, ta(l, i), yt(a, l, i), ff;
          Ni();
        }
        t = ad(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, El = qt(i.nextSibling), Vl = t, k = !0, De = null, jt = !1, l !== null && Vo(t, l), t = ai(t, a), t.flags |= 134221824;
      return t;
    }
    return l = re(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Va(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(r(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function sf(l, t, e, a, u) {
    return ia(t), e = Vc(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Lc(), l !== null && !Yl ? (Kc(l, t, u), ge(l, t, u)) : (k && a && xn(t), t.flags |= 1, Xl(l, t, e, u), t.child);
  }
  function ud(l, t, e, a, u, n) {
    return ia(t), t.updateQueue = null, e = cr(
      t,
      a,
      e,
      u
    ), ir(l), a = Lc(), l !== null && !Yl ? (Kc(l, t, n), ge(l, t, n)) : (k && a && xn(t), t.flags |= 1, Xl(l, t, e, n), t.child);
  }
  function nd(l, t, e, a, u) {
    if (ia(t), t.stateNode === null) {
      var n = Ha, i = e.contextType;
      typeof i == "object" && i !== null && (n = $l(i)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = nf, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, jc(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? $l(i) : Ha, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (uf(
        t,
        e,
        i,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && nf.enqueueReplaceState(n, n.state, null), Hu(t, a, n, u), Ru(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, f = va(e, c);
      n.props = f;
      var m = n.context, g = e.contextType;
      i = Ha, typeof g == "object" && g !== null && (i = $l(g));
      var E = e.getDerivedStateFromProps;
      g = typeof E == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, g || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || m !== i) && Kr(
        t,
        n,
        a,
        i
      ), Ue = !1;
      var d = t.memoizedState;
      n.state = d, Hu(t, a, n, u), Ru(), m = t.memoizedState, c || d !== m || Ue ? (typeof E == "function" && (uf(
        t,
        e,
        E,
        a
      ), m = t.memoizedState), (f = Ue || Lr(
        t,
        e,
        f,
        a,
        d,
        m,
        i
      )) ? (g || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = m), n.props = a, n.state = m, n.context = i, a = f) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, xc(l, t), i = t.memoizedProps, g = va(e, i), n.props = g, E = t.pendingProps, d = n.context, m = e.contextType, f = Ha, typeof m == "object" && m !== null && (f = $l(m)), c = e.getDerivedStateFromProps, (m = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== E || d !== f) && Kr(
        t,
        n,
        a,
        f
      ), Ue = !1, d = t.memoizedState, n.state = d, Hu(t, a, n, u), Ru();
      var h = t.memoizedState;
      i !== E || d !== h || Ue || l !== null && l.dependencies !== null && Bn(l.dependencies) ? (typeof c == "function" && (uf(
        t,
        e,
        c,
        a
      ), h = t.memoizedState), (g = Ue || Lr(
        t,
        e,
        g,
        a,
        d,
        h,
        f
      ) || l !== null && l.dependencies !== null && Bn(l.dependencies)) ? (m || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, h, f), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        h,
        f
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = h), n.props = a, n.state = h, n.context = f, a = g) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Va(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = ra(
      t,
      l.child,
      null,
      u
    ), t.child = ra(
      t,
      null,
      e,
      u
    )) : Xl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = ge(
      l,
      t,
      u
    ), l;
  }
  function id(l, t, e, a) {
    return aa(), t.flags |= 256, Xl(l, t, e, a), t.child;
  }
  var of = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function rf(l) {
    return { baseLanes: l, cachePool: Fo() };
  }
  function df(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= _t), l;
  }
  function cd(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (Il.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (k) {
        if (u ? xe(t) : qe(), (l = El) ? (l = M0(
          l,
          jt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ae !== null ? { id: Wt, overflow: Ft } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Xo(l), e.return = t, t.child = e, Vl = t, El = null)) : l = null, l === null) throw Ce(t);
        return rs(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (qe(), u = t.mode, n = ui(
        { mode: "hidden", children: n },
        u
      ), a = ea(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = rf(e), a.childLanes = df(
        l,
        i,
        e
      ), t.memoizedState = of, Bu(null, a)) : (xe(t), vf(t, n));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var f = c.dehydrated;
      if (f !== null)
        return $m(
          l,
          t,
          n,
          i,
          a,
          f,
          c,
          e
        );
    }
    return u ? (qe(), u = a.fallback, n = t.mode, c = l.child, f = c.sibling, a = re(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, f !== null ? u = re(f, u) : (u = ea(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Bu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = rf(e) : (n = u.cachePool, n !== null ? (c = xl._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = Fo(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = df(
      l,
      i,
      e
    ), t.memoizedState = of, Bu(l.child, a)) : (xe(t), e = l.child, l = e.sibling, e = re(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function vf(l, t) {
    return t = ui(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ui(l, t) {
    return l = rt(22, l, null, t), l.lanes = 0, l;
  }
  function ni(l, t, e) {
    return ra(t, l.child, null, e), l = vf(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function $m(l, t, e, a, u, n, i, c) {
    if (e)
      return t.flags & 256 ? (xe(t), t.flags &= -257, ni(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (qe(), t.child = l.child, t.flags |= 128, null) : (qe(), n = u.fallback, i = t.mode, u = ui(
        { mode: "visible", children: u.children },
        i
      ), n = ea(
        n,
        i,
        c,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, ra(t, l.child, null, c), u = t.child, u.memoizedState = rf(c), u.childLanes = df(
        l,
        a,
        c
      ), t.memoizedState = of, Bu(null, u));
    if (xe(t), rs(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var f = a.dgst;
      return a = f, a !== "" && (u = Error(r(419)), u.stack = "", u.digest = a, Au({ value: u, source: null, stack: null })), ni(
        l,
        t,
        c
      );
    }
    if (Yl || na(l, t, c, !1), a = (c & l.childLanes) !== 0, Yl || a) {
      if (je.current !== null)
        return ni(
          l,
          t,
          c
        );
      if (a = bl, a !== null && (u = Zs(
        a,
        c
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, ta(l, u), yt(a, l, u), ff;
      return os(n) || Ni(), ni(
        l,
        t,
        c
      );
    }
    return os(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, El = qt(n.nextSibling), Vl = t, k = !0, De = null, jt = !1, l !== null && Vo(t, l), t = vf(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function fd(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Yn(l.return, t, e);
  }
  function sd(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && wn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ii(l, t, e, a, u, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = e, i.tailMode = u, i.treeForkCount = n);
  }
  function mf(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function yf(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = Il.current;
    if (t.flags & 128)
      return ju(t, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, ju(t, i), u === "backwards" && l !== null ? (mf(l), Xl(l, t, a, e), mf(l)) : Xl(l, t, a, e), a = k ? Ou : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && fd(l, e, t);
        else if (l.tag === 19)
          fd(l, e, t);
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
        e = sd(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, mf(t)), ii(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && wn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        ii(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        ii(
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
        e = sd(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), ii(
          t,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return t.child;
  }
  function od(l, t, e) {
    var a = t.pendingProps;
    return Me(t, t.type, a.value), Xl(l, t, a.children, e), t.child;
  }
  function ge(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Xe |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (na(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (l = t.child, e = re(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = re(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function hf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Bn(l)));
  }
  function km(l, t, e) {
    switch (t.tag) {
      case 3:
        rn(t, t.stateNode.containerInfo), Me(t, xl, l.memoizedState.cache), aa();
        break;
      case 27:
      case 5:
        Zi(t);
        break;
      case 4:
        rn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Me(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Xc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return xe(t), t.flags |= 128, null;
          a = na(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? cd(l, t, e) : (xe(t), l = ge(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        xe(t);
        break;
      case 19:
        if (t.flags & 128)
          return yf(
            l,
            t,
            e
          );
        if (u = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (na(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), u) {
          if (a)
            return yf(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), ju(t, Il.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, td(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        Me(t, xl, l.memoizedState.cache);
    }
    return ge(l, t, e);
  }
  function rd(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Yl = !0;
      else {
        if (!hf(l, e) && (t.flags & 128) === 0)
          return Yl = !1, km(
            l,
            t,
            e
          );
        Yl = (l.flags & 131072) !== 0;
      }
    else
      Yl = !1, k && (t.flags & 1048576) !== 0 && Zo(t, Ou, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = sa(t.elementType), t.type = l, typeof l == "function")
            zc(l) ? (a = va(l, a), t.tag = 1, t = nd(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = sf(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === C) {
                t.tag = 11, t = Ir(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === vl) {
                t.tag = 14, t = Pr(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Ul) {
                t.tag = 10, t.type = l, t = od(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = cl(l) || l, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return sf(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return a = t.type, u = va(
          a,
          t.pendingProps
        ), nd(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (rn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(r(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, xc(l, t), Hu(t, a, null, e);
          var i = t.memoizedState;
          if (a = i.cache, Me(t, xl, a), a !== n.cache && Mc(
            t,
            [xl],
            e,
            !0
          ), Ru(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = id(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = Ut(
                Error(r(424)),
                t
              ), Au(u), t = id(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, El = qt(l.firstChild), Vl = t, k = !0, De = null, jt = !0, e = tr(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (aa(), a === u) {
              t = ge(
                l,
                t,
                e
              );
              break l;
            }
            Xl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Va(l, t), l === null ? (e = q0(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : k || (t.stateNode = y0(
          t.type,
          t.pendingProps,
          Ee.current,
          t
        )) : t.memoizedState = q0(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Zi(t), l === null && k && (a = t.stateNode = R0(
          t.type,
          t.pendingProps,
          Ee.current
        ), Vl = t, jt = !0, u = El, Le(t.type) ? (ds = u, El = qt(a.firstChild)) : El = u), Xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), Va(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && k && ((u = a = El) && (a = Ky(
          a,
          t.type,
          t.pendingProps,
          jt
        ), a !== null ? (t.stateNode = a, Vl = t, El = qt(a.firstChild), jt = !1, u = !0) : u = !1), u || Ce(t)), Zi(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, as(u, n) ? a = null : i !== null && as(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = Vc(
          l,
          t,
          Xm,
          null,
          null,
          e
        ), cu._currentValue = u), Va(l, t), Xl(l, t, a, e), t.child;
      case 6:
        return l === null && k && ((l = e = El) && (e = wy(
          e,
          t.pendingProps,
          jt
        ), e !== null ? (t.stateNode = e, Vl = t, El = null, l = !0) : l = !1), l || Ce(t)), null;
      case 13:
        return cd(l, t, e);
      case 4:
        return rn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = ra(
          t,
          null,
          a,
          e
        ) : Xl(l, t, a, e), t.child;
      case 11:
        return Ir(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, Va(l, t), Xl(l, t, a, e), t.child;
      case 8:
        return Xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return od(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, ia(t), u = $l(u), a = a(u), t.flags |= 1, Xl(l, t, a, e), t.child;
      case 14:
        return Pr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return ld(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return yf(l, t, e);
      case 31:
        return Fm(l, t, e);
      case 22:
        return td(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return ia(t), a = $l(xl), l === null ? (u = Rc(), u === null && (u = bl, n = pc(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, jc(t), Me(t, xl, u)) : ((l.lanes & e) !== 0 && (xc(l, t), Hu(t, null, null, e), Ru()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Me(t, xl, a)) : (a = n.cache, Me(t, xl, a), a !== u.cache && Mc(
          t,
          [xl],
          e,
          !0
        ))), Xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : k && xn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Va(l, t), Xl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function Se(l) {
    l.flags |= 4;
  }
  function gf(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? X0(t, a) : X0(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (wd()) l.flags |= 8192;
        else
          throw oa = Zn, Hc;
    } else l.flags &= -16777217;
  }
  function dd(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Q0(t))
      if (wd()) l.flags |= 8192;
      else
        throw oa = Zn, Hc;
  }
  function ci(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Gs() : 536870912, l.lanes |= t, Wa |= t);
  }
  function Gu(l, t) {
    if (!k)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = l.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, e = null; t !== null; )
            t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
      }
  }
  function zl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function Im(l, t, e) {
    var a = t.pendingProps;
    switch (Oc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return zl(t), null;
      case 1:
        return zl(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), me(xl), Ta(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (qa(t) ? Se(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Dc())), zl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (Se(t), n !== null ? (zl(t), dd(t, n)) : (zl(t), gf(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (Se(t), zl(t), dd(t, n)) : (zl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && Se(t), zl(t), gf(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (dn(t), e = Ee.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && Se(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return zl(t), t.subtreeFlags &= -33554433, null;
          }
          l = wt.current, qa(t) ? Lo(t) : (l = R0(u, a, e), t.stateNode = l, Se(t));
        }
        return zl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (dn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && Se(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return zl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = wt.current, qa(t))
            Lo(t);
          else {
            var i = $u(
              Ee.current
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
                    n = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? i.createElement(u, { is: a.is }) : i.createElement(u);
                }
            }
            n[Fl] = t, n[ot] = a;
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
            l: switch (lt(n, u, a), u) {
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
            a && Se(t);
          }
        }
        return zl(t), t.subtreeFlags &= -33554433, gf(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && Se(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (l = Ee.current, qa(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = Vl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Fl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || r0(l.nodeValue, e)), l || Ce(t, !0);
          } else
            l = $u(l).createTextNode(
              a
            ), l[Fl] = t, t.stateNode = l;
        }
        return zl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = qa(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(557));
              l[Fl] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            zl(t), l = !1;
          } else
            e = Dc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (Et(t), t) : (Et(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return zl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = qa(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(r(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[Fl] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            zl(t), u = !1;
          } else
            u = Dc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (Et(t), t) : (Et(t), null);
        }
        return Et(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ci(t, t.updateQueue), zl(t), null);
      case 4:
        return Ta(), l === null && If(t.stateNode.containerInfo), t.flags |= 67108864, zl(t), null;
      case 10:
        return me(t.type), zl(t), null;
      case 19:
        if (Qc(t), a = t.memoizedState, a === null) return zl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Gu(a, !1);
          else {
            if (pl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = wn(l), n !== null) {
                  for (t.flags |= 128, Gu(a, !1), l = n.updateQueue, t.updateQueue = l, ci(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Go(e, l), e = e.sibling;
                  return ju(
                    t,
                    Il.current & 1 | 2
                  ), k && de(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && ht() > bi && (t.flags |= 128, u = !0, Gu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = wn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, ci(t, l), Gu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !k)
                return zl(t), null;
            } else
              2 * ht() - a.renderingStartTime > bi && e !== 536870912 && (t.flags |= 128, u = !0, Gu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (e = l; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break l;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = ht(), l.sibling = null, n = Il.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || k ? ju(t, n) : (e = n, Tl(kl, t), Tl(Il, e), at === null && (at = t)), k && de(t, a.treeForkCount), l;
        }
        return zl(t), null;
      case 22:
      case 23:
        return Et(t), Gc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (zl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : zl(t), e = t.updateQueue, e !== null && ci(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && Wl(fa), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), me(xl), zl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, zl(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function Pm(l, t) {
    switch (Oc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return me(xl), Ta(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return dn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Et(t), t.alternate === null)
            throw Error(r(340));
          aa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (Et(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          aa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Qc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ta(), null;
      case 10:
        return me(t.type), null;
      case 22:
      case 23:
        return Et(t), Gc(), l !== null && Wl(fa), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return me(xl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function vd(l, t) {
    switch (Oc(t), t.tag) {
      case 3:
        me(xl), Ta();
        break;
      case 26:
      case 27:
      case 5:
        dn(t);
        break;
      case 4:
        Ta();
        break;
      case 31:
        t.memoizedState !== null && Et(t);
        break;
      case 13:
        Et(t);
        break;
      case 19:
        Qc(t);
        break;
      case 10:
        me(t.type);
        break;
      case 22:
      case 23:
        Et(t), Gc(), l !== null && Wl(fa);
        break;
      case 24:
        me(xl);
    }
  }
  function Xu(l, t) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & l) === l) {
            a = void 0;
            var n = e.create, i = e.inst;
            a = n(), i.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (c) {
      yl(t, t.return, c);
    }
  }
  function Ye(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, u = t;
              var f = e, m = c;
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
          a = a.next;
        } while (a !== n);
      }
    } catch (g) {
      yl(t, t.return, g);
    }
  }
  function md(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        ar(t, e);
      } catch (a) {
        yl(l, l.return, a);
      }
    }
  }
  function yd(l, t, e) {
    e.props = va(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      yl(l, t, a);
    }
  }
  function $t(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var u = l.stateNode, n = se(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = z0(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new At(l);
              S(
                l.child,
                !1,
                Vy,
                i,
                void 0,
                void 0
              ), l.stateNode = i;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(a) : e.current = a;
      }
    } catch (c) {
      yl(l, t, c);
    }
  }
  function Pl(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          yl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          yl(l, t, u);
        }
      else e.current = null;
  }
  function fi(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        C0(
          l.stateNode,
          t[e]
        );
  }
  function hd(l) {
    for (var t = l.return; t !== null && (bf(t) && C0(l.stateNode, t.stateNode), !Sf(t)); )
      t = t.return;
  }
  function Qu(l) {
    for (var t = l.return; t !== null && (bf(t) && Ly(l.stateNode, t.stateNode), !Sf(t)); )
      t = t.return;
  }
  function Sf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function bf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function Tf(l) {
    var t = l.type, e = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break l;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      yl(l, l.return, u);
    }
  }
  function Ef(l, t, e) {
    try {
      var a = l.stateNode;
      Oy(a, l.type, e, t), a[ot] = t;
    } catch (u) {
      yl(l, l.return, u);
    }
  }
  function gd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Le(l.type) || l.tag === 4;
  }
  function zf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || gd(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Le(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Nf(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Jt)), fi(l, a), fl = !0;
    else if (u !== 4 && (u === 27 && (fi(l, a), a = null, Le(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (Nf(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        Nf(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function si(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), fi(l, a), fl = !0;
    else if (u !== 4 && (u === 27 && (fi(l, a), a = null, Le(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (si(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        si(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function Sd(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      lt(t, a, e), t[Fl] = l, t[ot] = e;
    } catch (n) {
      yl(l, l.return, n);
    }
  }
  var oi = !1, zt = null;
  function bd(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (oi = !0);
  }
  var kt = null;
  function Td() {
    var l = kt;
    return kt = null, l;
  }
  var dt = 0;
  function La(l, t, e, a, u) {
    return dt = 0, Ed(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function Ed(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (a !== null) {
          var c = is(i);
          a.push(c), c.view && (n = !0);
        } else
          n || is(i).view && (n = !0);
        oi = !0, T0(
          i,
          dt === 0 ? t : t + "_" + dt,
          e
        ), dt++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || Ed(
        l.child,
        t,
        e,
        a,
        u
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function It(l, t) {
    for (; l !== null; )
      l.tag === 5 ? E0(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || It(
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
          var e = t.name;
          t = oe(t.default, t.share), t !== "none" && (La(
            l,
            e,
            t,
            null,
            !1
          ) || It(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function _f(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = se(a, e), n = oe(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? La(l, u, n, null, !1) ? (ri(l), e.paired || t || Ia(l, a.onEnter)) : It(l.child, !1) : ri(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        _f(l, t), l = l.sibling;
    else ri(l);
  }
  function Of(l) {
    if (zt !== null && zt.size !== 0) {
      var t = zt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = oe(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (La(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, Ia(l, e.onShare)) : It(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Of(l);
          }
          l = l.sibling;
        }
    }
  }
  function Af(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = se(t, l.stateNode), a = zt !== null ? zt.get(e) : void 0, u = oe(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (La(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, zt.delete(e), Ia(l, t.onShare)) : Ia(l, t.onExit) : It(l.child, !1)), zt !== null && Of(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Af(l), l = l.sibling;
    else
      zt !== null && Of(l);
  }
  function zd(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = se(t, l.stateNode);
        t = oe(t.default, t.update), l.flags &= -5, t !== "none" && La(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && zd(l);
      l = l.sibling;
    }
  }
  function Df(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, It(l.child, !1));
          }
          Df(l);
        }
        l = l.sibling;
      }
  }
  function di(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, It(l.child, !1), Df(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        di(l), l = l.sibling;
    else Df(l);
  }
  function Nd(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? It(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Nd(l), l = l.sibling;
  }
  function Cf(l, t, e, a, u, n, i) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (n !== null && dt < n.length) {
          var m = n[dt], g = is(f);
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
        (l.flags & 4) !== 0 && T0(
          f,
          dt === 0 ? e : e + "_" + dt,
          u
        ), c && (l.flags & 4) !== 0 || (kt === null && (kt = []), kt.push(
          f,
          dt === 0 ? a : a + "_" + dt,
          t.memoizedProps
        )), dt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : Cf(
        l,
        t.child,
        e,
        a,
        u,
        n,
        i
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function _d(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = se(e, a), n = oe(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, a = l;
        var c = l.child;
        dt = 0, u = Cf(
          a,
          c,
          u,
          u,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && u && Ia(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && _d(l);
      l = l.sibling;
    }
  }
  var Ll = !1, dl = !1, Pt = !1, Mf = !1, Od = typeof WeakSet == "function" ? WeakSet : Set, Kl = null, le = !1, Zu = !1, vi = !1, pf = !1;
  function ly(l, t, e) {
    if (l = l.containerInfo, ts = fu, l = Mo(l), yc(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, i = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break l;
            }
            var c = 0, f = -1, m = -1, g = 0, E = 0, d = l, h = null;
            t: for (; ; ) {
              for (var A; d !== a || n !== 0 && d.nodeType !== 3 || (f = c + n), d !== i || u !== 0 && d.nodeType !== 3 || (m = c + u), d.nodeType === 3 && (c += d.nodeValue.length), (A = d.firstChild) !== null; )
                h = d, d = A;
              for (; ; ) {
                if (d === l) break t;
                if (h === a && ++g === n && (f = c), h === i && ++E === u && (m = c), (A = d.nextSibling) !== null) break;
                d = h, h = d.parentNode;
              }
              d = A;
            }
            a = f === -1 || m === -1 ? null : { start: f, end: m };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (es = { focusedElem: l, selectionRange: a }, fu = !1, e = (e & 335544064) === e, Kl = t, t = e ? 9270 : 1024; Kl !== null; ) {
      if (l = Kl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && Af(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && bd(l), mi(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && Af(a), mi(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && bd(l), mi(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Kl = a) : (e && zd(l), mi(e));
      }
    }
    zt = null;
  }
  function mi(l) {
    for (; Kl !== null; ) {
      var t = Kl, e = l, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var i = va(
                t.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                i,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (c) {
              yl(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              ss(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ss(a);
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
          e && a !== null && (e = se(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = oe(u.default, u.update), u !== "none" && La(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(r(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Kl = a;
        break;
      }
      Kl = t.return;
    }
  }
  function Ad(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        te(l, e), a & 4 && Xu(5, e);
        break;
      case 1:
        if (te(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              yl(e, e.return, i);
            }
          else {
            var u = va(
              e.type,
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
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && md(e), a & 512 && $t(e, e.return);
        break;
      case 3:
        if (te(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
          if (t = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
          try {
            ar(l, t);
          } catch (i) {
            yl(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Sd(e);
      case 26:
      case 5:
        te(l, e), t === null && a & 4 && Tf(e), a & 512 && $t(e, e.return);
        break;
      case 12:
        te(l, e);
        break;
      case 31:
        te(l, e), a & 4 && pd(l, e);
        break;
      case 13:
        te(l, e), a & 4 && Ud(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = dy.bind(
          null,
          e
        ), Jy(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Ll, !a) {
          var n = t !== null && t.memoizedState !== null || dl;
          t = Ll, u = dl, Ll = a, (dl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Zt(
            l,
            e,
            a
          )) : te(l, e), Ll = t, dl = u;
        }
        break;
      case 30:
        te(l, e), a & 512 && $t(e, e.return);
        break;
      case 7:
        a & 512 && $t(e, e.return);
      default:
        te(l, e);
    }
  }
  function Uf(l, t) {
    for (l = l.child; l !== null; )
      Dd(l, t), l = l.sibling;
  }
  function Dd(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = l.stateNode, n = l.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (f) {
          yl(l, l.return, f);
        }
        Rf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, fl = !0;
        } catch (f) {
          yl(l, l.return, f);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? b0(c, !0) : b0(l.stateNode, !1);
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
  function Rf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              Dd(e, a);
              break l;
            case 22:
              e.memoizedState === null && Rf(e, a);
              break l;
            default:
              Rf(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function Cd(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Cd(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && bn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Ol = null, vt = !1;
  function Xt(l, t, e) {
    for (e = e.child; e !== null; )
      Md(l, t, e), e = e.sibling;
  }
  function Md(l, t, e) {
    if (gt && typeof gt.onCommitFiberUnmount == "function")
      try {
        gt.onCommitFiberUnmount(ru, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        dl || Pl(e, t), Xt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !dl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        dl || Pl(e, t), Qu(e);
        var a = Ol, u = vt;
        Le(e.type) && (Ol = e.stateNode, vt = !1), Xt(
          l,
          t,
          e
        ), H0(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Ol = a, vt = u;
        break;
      case 5:
        dl || Pl(e, t), Qu(e);
      case 6:
        if (e.tag === 6 && Qu(e), a = Ol, u = vt, Ol = null, Xt(
          l,
          t,
          e
        ), Ol = a, vt = u, Ol !== null)
          if (vt)
            try {
              (Ol.nodeType === 9 ? Ol.body : Ol.nodeName === "HTML" ? Ol.ownerDocument.body : Ol).removeChild(e.stateNode), fl = !0;
            } catch (n) {
              yl(
                e,
                t,
                n
              );
            }
          else
            try {
              Ol.removeChild(e.stateNode), fl = !0;
            } catch (n) {
              yl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        Ol !== null && (vt ? (l = Ol, S0(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), su(l)) : S0(Ol, e.stateNode));
        break;
      case 4:
        a = Ol, u = vt, Ol = e.stateNode.containerInfo, vt = !0, Xt(
          l,
          t,
          e
        ), Ol = a, vt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ye(2, e, t), dl || Ye(4, e, t), Xt(
          l,
          t,
          e
        );
        break;
      case 1:
        dl || (Pl(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && yd(
          e,
          t,
          a
        )), Xt(
          l,
          t,
          e
        );
        break;
      case 21:
        Xt(
          l,
          t,
          e
        );
        break;
      case 22:
        dl = (a = dl) || e.memoizedState !== null, Xt(
          l,
          t,
          e
        ), dl = a;
        break;
      case 30:
        Pl(e, t), Xt(
          l,
          t,
          e
        );
        break;
      case 7:
        dl || Pl(e, t), Xt(
          l,
          t,
          e
        );
        break;
      default:
        Xt(
          l,
          t,
          e
        );
    }
  }
  function pd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        su(l);
      } catch (e) {
        yl(t, t.return, e);
      }
    }
  }
  function Ud(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        su(l);
      } catch (e) {
        yl(t, t.return, e);
      }
  }
  function ty(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Od()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Od()), t;
      default:
        throw Error(r(435, l.tag));
    }
  }
  function yi(l, t) {
    var e = ty(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = vy.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function ct(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], i = l, c = t, f = c;
        l: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (Le(f.type)) {
                Ol = f.stateNode, vt = !1;
                break l;
              }
              break;
            case 5:
              Ol = f.stateNode, vt = !1;
              break l;
            case 3:
            case 4:
              Ol = f.stateNode.containerInfo, vt = !0;
              break l;
          }
          f = f.return;
        }
        if (Ol === null) throw Error(r(160));
        Md(i, c, n), Ol = null, vt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Rd(t, l, e), t = t.sibling;
  }
  var Qt = null;
  function Rd(l, t, e) {
    var a = l.alternate, u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var i = a[n];
            i.ref.impl = i.nextImpl;
          }
        ct(t, l, e), ft(l), u & 4 && (Ye(3, l, l.return), Xu(3, l), Ye(5, l, l.return));
        break;
      case 1:
        ct(t, l, e), ft(l), u & 512 && (dl || a === null || Pl(a, a.return)), u & 64 && Ll && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Qt, ct(t, l, e), ft(l), u & 512 && (dl || a === null || Pl(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Ll)
                  l.stateNode = y0(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, e = l.memoizedProps, u = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[mu] || a[Fl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), lt(a, t, e), a[Fl] = l, Zl(a), t = a;
                        break l;
                      case "link":
                        if (n = G0(
                          "link",
                          "href",
                          u
                        ).get(t + (e.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), lt(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = G0(
                          "meta",
                          "content",
                          u
                        ).get(t + (e.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), lt(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[Fl] = l, Zl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Ll || hs(n, l.type, l.stateNode);
            else
              l.stateNode = B0(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || dl || t.parentNode.removeChild(t)) : u.count--, e === null ? Ll || hs(n, l.type, l.stateNode) : B0(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Ef(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ct(t, l, e), ft(l), u & 512 && (dl || a === null || Pl(a, a.return)), a !== null && u & 4 && Ef(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Pt, Pt = !1, ct(t, l, e), Pt = n, ft(l), u & 512 && (dl || a === null || Pl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Aa(t, ""), fl = !0;
          } catch (g) {
            yl(l, l.return, g);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Ef(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Mf = !0);
        break;
      case 6:
        if (ct(t, l, e), ft(l), u & 4) {
          if (l.stateNode === null)
            throw Error(r(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, fl = !0;
          } catch (g) {
            yl(l, l.return, g);
          }
        }
        break;
      case 3:
        if (fl = !1, pi = null, n = Qt, Qt = ku(t.containerInfo), ct(t, l, e), Qt = n, ft(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            su(t.containerInfo);
          } catch (g) {
            yl(l, l.return, g);
          }
        Mf && (Mf = !1, Hd(l)), fl = !1;
        break;
      case 4:
        u = Pt, Pt = Ll, a = Is(), n = Qt, Qt = ku(
          l.stateNode.containerInfo
        ), ct(t, l, e), ft(l), Qt = n, fl && Zu && (vi = !0), fl = a, Pt = u;
        break;
      case 12:
        ct(t, l, e), ft(l);
        break;
      case 31:
        ct(t, l, e), ft(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yi(l, t)));
        break;
      case 13:
        ct(t, l, e), ft(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Si = ht()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yi(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var c = Ll, f = dl, m = Pt;
        Ll = c || n, Pt = m || n, dl = f || i, ct(t, l, e), dl = f, Pt = m, Ll = c, ft(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || i || Ll || dl || (t = i || dl, e = Ll, a = dl, Ll = n || Ll, dl = t, Be(l, 2), Ll = e, dl = a), !n && Pt || Uf(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, yi(l, e))));
        break;
      case 19:
        ct(t, l, e), ft(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yi(l, t)));
        break;
      case 30:
        u & 512 && (dl || a === null || Pl(a, a.return)), u = Is(), n = Zu, i = (e & 335544064) === e, c = l.memoizedProps, Zu = i && oe(
          c.default,
          c.update
        ) !== "none", ct(t, l, e), ft(l), i && a !== null && fl && (l.flags |= 4), Zu = n, fl = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (dl || a === null || Pl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        ct(t, l, e), ft(l);
    }
  }
  function ft(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (gd(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (bf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (Sf(u)) break;
          u = u.return;
        }
        var i = a;
        if (e == null) throw Error(r(160));
        switch (e.tag) {
          case 27:
            var c = e.stateNode, f = zf(l);
            si(
              l,
              f,
              c,
              i
            );
            break;
          case 5:
            var m = e.stateNode;
            e.flags & 32 && (Aa(m, ""), e.flags &= -33);
            var g = zf(l);
            si(
              l,
              g,
              m,
              i
            );
            break;
          case 3:
          case 4:
            var E = e.stateNode.containerInfo, d = zf(l);
            Nf(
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
  function Hd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Hd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, fu = !0, t.reset(), fu = !1), l = l.sibling;
      }
  }
  function Ka(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        jd(t, l), t = t.sibling;
    else _d(t);
  }
  function jd(l, t) {
    var e = l.alternate;
    if (e === null) _f(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (pf = le = !1, Td(), Ka(t, l), !le && !vi) {
            if (l = kt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                E0(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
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
            )), pf = !0;
          }
          kt = null;
          break;
        case 5:
          Ka(t, l);
          break;
        case 4:
          a = le, le = !1, Ka(t, l), le && (vi = !0), le = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? _f(l, !1) : Ka(t, l));
          break;
        case 30:
          a = le, u = Td(), le = !1, Ka(t, l), le && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = se(n, i), i = se(e.memoizedProps, i);
          var c = oe(n.default, n.update);
          c === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, dt = 0, t = Cf(
            l,
            e,
            t,
            i,
            c,
            n,
            !0
          ), dt !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (Ia(
            l,
            l.memoizedProps.onUpdate
          ), kt = u) : u !== null && (u.push.apply(u, kt), kt = u), le = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ka(t, l);
      }
  }
  function te(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Ad(l, t.alternate, t), t = t.sibling;
  }
  function Be(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ye(4, e, e.return), Be(
            e,
            a
          );
          break;
        case 1:
          Pl(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && yd(
            e,
            e.return,
            u
          ), Be(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && H0(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          Pl(e, e.return), e.tag !== 5 && e.tag !== 27 || Qu(e), Be(
            e,
            a
          );
          break;
        case 6:
          Qu(e);
          break;
        case 26:
          Pl(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || dl || u.parentNode.removeChild(u), Be(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && Be(
            e,
            a
          );
          break;
        case 30:
          Pl(e, e.return), Be(
            e,
            a
          );
          break;
        case 7:
          Pl(e, e.return);
        default:
          Be(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Zt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, i = n.flags, c = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Zt(
            u,
            n,
            e
          ), Xu(4, n);
          break;
        case 1:
          if (Zt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (g) {
              yl(a, a.return, g);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var f = a.stateNode;
            try {
              var m = u.shared.hiddenCallbacks;
              if (m !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < m.length; u++)
                  er(m[u], f);
            } catch (g) {
              yl(a, a.return, g);
            }
          }
          c && i & 64 && md(n), $t(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && Sd(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || hd(n), Zt(
            u,
            n,
            e
          ), c && a === null && i & 4 && Tf(n), $t(n, n.return);
          break;
        case 6:
          hd(n);
          break;
        case 26:
          f = n.stateNode, n.memoizedState !== null || f === null || Ll || hs(
            ku(f.ownerDocument),
            n.type,
            f
          ), Zt(
            u,
            n,
            e
          ), c && a === null && i & 4 && Tf(n), $t(n, n.return);
          break;
        case 12:
          Zt(
            u,
            n,
            e
          );
          break;
        case 31:
          Zt(
            u,
            n,
            e
          ), c && i & 4 && pd(u, n);
          break;
        case 13:
          Zt(
            u,
            n,
            e
          ), c && i & 4 && Ud(u, n);
          break;
        case 22:
          n.memoizedState === null && Zt(
            u,
            n,
            e
          ), $t(n, n.return);
          break;
        case 30:
          Zt(
            u,
            n,
            e
          ), $t(n, n.return);
          break;
        case 7:
          $t(n, n.return);
        default:
          Zt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Hf(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Du(e));
  }
  function jf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Du(l));
  }
  function xt(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        xd(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && Nd(t);
  }
  function xd(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && di(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        xt(
          l,
          t,
          e,
          a
        ), n & 2048 && Xu(9, t);
        break;
      case 1:
        xt(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        xt(
          l,
          t,
          e,
          a
        ), u && pf && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Du(n)));
        break;
      case 12:
        if (n & 2048) {
          xt(
            l,
            t,
            e,
            a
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
          xt(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        xt(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        xt(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, c = t.alternate, t.memoizedState !== null ? (u && c !== null && c.memoizedState === null && di(c), i._visibility & 2 ? xt(
          l,
          t,
          e,
          a
        ) : Vu(
          l,
          t
        )) : (u && c !== null && c.memoizedState !== null && di(t), i._visibility & 2 ? xt(
          l,
          t,
          e,
          a
        ) : (i._visibility |= 2, wa(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Hf(c, t);
        break;
      case 24:
        xt(
          l,
          t,
          e,
          a
        ), n & 2048 && jf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (It(n.child, !0), It(t.child, !0))), xt(
          l,
          t,
          e,
          a
        );
        break;
      default:
        xt(
          l,
          t,
          e,
          a
        );
    }
  }
  function wa(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, c = e, f = a, m = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          wa(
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
          i.memoizedState !== null ? g._visibility & 2 ? wa(
            n,
            i,
            c,
            f,
            u
          ) : Vu(
            n,
            i
          ) : (g._visibility |= 2, wa(
            n,
            i,
            c,
            f,
            u
          )), u && m & 2048 && Hf(
            i.alternate,
            i
          );
          break;
        case 24:
          wa(
            n,
            i,
            c,
            f,
            u
          ), u && m & 2048 && jf(i.alternate, i);
          break;
        default:
          wa(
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
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            Vu(e, a), u & 2048 && Hf(
              a.alternate,
              a
            );
            break;
          case 24:
            Vu(e, a), u & 2048 && jf(a.alternate, a);
            break;
          default:
            Vu(e, a);
        }
        t = t.sibling;
      }
  }
  var ma = 8192;
  function ya(l, t, e) {
    if (l.subtreeFlags & ma)
      for (l = l.child; l !== null; )
        qd(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function qd(l, t, e) {
    switch (l.tag) {
      case 26:
        ya(
          l,
          t,
          e
        ), l.flags & ma && (l.memoizedState !== null ? ch(
          e,
          Qt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && V0(e, l)));
        break;
      case 5:
        ya(
          l,
          t,
          e
        ), l.flags & ma && (l = l.stateNode, (t & 335544128) === t && V0(e, l));
        break;
      case 3:
      case 4:
        var a = Qt;
        Qt = ku(l.stateNode.containerInfo), ya(
          l,
          t,
          e
        ), Qt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ma, ma = 16777216, ya(
          l,
          t,
          e
        ), ma = a) : ya(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & ma) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, zt === null && (zt = /* @__PURE__ */ new Map()), zt.set(a, u);
        }
        ya(
          l,
          t,
          e
        );
        break;
      default:
        ya(
          l,
          t,
          e
        );
    }
  }
  function Yd(l) {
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
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Kl = a, Gd(
            a,
            l
          );
        }
      Yd(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Bd(l), l = l.sibling;
  }
  function Bd(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Lu(l), l.flags & 2048 && Ye(9, l, l.return);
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
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Kl = a, Gd(
            a,
            l
          );
        }
      Yd(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Ye(8, t, t.return), hi(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, hi(t));
          break;
        default:
          hi(t);
      }
      l = l.sibling;
    }
  }
  function Gd(l, t) {
    for (; Kl !== null; ) {
      var e = Kl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Ye(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Du(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Kl = a;
      else
        l: for (e = l; Kl !== null; ) {
          a = Kl;
          var u = a.sibling, n = a.return;
          if (Cd(a), a === e) {
            Kl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Kl = u;
            break l;
          }
          Kl = n;
        }
    }
  }
  var ey = {
    getCacheForType: function(l) {
      var t = $l(xl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return $l(xl).controller.signal;
    }
  }, ay = typeof WeakMap == "function" ? WeakMap : Map, rl = 0, bl = null, I = null, el = 0, ml = 0, Nt = null, Ge = !1, Ja = !1, xf = !1, be = 0, pl = 0, Xe = 0, ha = 0, gi = 0, _t = 0, Wa = 0, Ku = null, mt = null, qf = !1, Si = 0, Xd = 0, bi = 1 / 0, Ti = null, Qe = null, Al = 0, Vt = null, ga = null, ee = 0, Yf = 0, Bf = null, Qd = null, Fa = null, $a = null, ka = null, wu = 0, Ei = null;
  function Ot() {
    return (rl & 2) !== 0 && el !== 0 ? el & -el : q.T !== null ? Wf() : Vs();
  }
  function Zd() {
    if (_t === 0)
      if ((el & 536870912) === 0 || k) {
        var l = yn;
        yn <<= 1, (yn & 3932160) === 0 && (yn = 262144), _t = l;
      } else _t = 536870912;
    return l = kl.current, l !== null && (l.flags |= 32), _t;
  }
  function Ia(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = z0(
        se(l.memoizedProps, e)
      )), $a === null && ($a = []), $a.push(t.bind(null, a));
    }
  }
  function yt(l, t, e) {
    (l === bl && (ml === 2 || ml === 9) || l.cancelPendingCommit !== null) && (Pa(l, 0), Ze(
      l,
      el,
      _t,
      !1
    )), vu(l, e), ((rl & 2) === 0 || l !== bl) && (l === bl && ((rl & 2) === 0 && (ha |= e), pl === 4 && Ze(
      l,
      el,
      _t,
      !1
    )), ae(l));
  }
  function Vd(l, t, e) {
    if ((rl & 6) !== 0) throw Error(r(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || du(l, t), u = a ? iy(l, t) : Xf(l, t, !0), n = a;
    do {
      if (u === 0) {
        Ja && !a && Ze(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !uy(e)) {
          u = Xf(l, t, !1), n = !1;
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
              if (f && (Pa(c, i).flags |= 256), i = Xf(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (xf && !f) {
                  c.errorRecoveryDisabledLanes |= n, ha |= n, u = 4;
                  break l;
                }
                n = mt, mt = u, n !== null && (mt === null ? mt = n : mt.push.apply(
                  mt,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Pa(l, 0), Ze(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Ze(
                a,
                t,
                _t,
                !Ge
              );
              break l;
            case 2:
              mt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (u = Si + 300 - ht(), 10 < u)) {
            if (Ze(
              a,
              t,
              _t,
              !Ge
            ), gn(a, 0, !0) !== 0) break l;
            ee = t, a.timeoutHandle = ns(
              Ld.bind(
                null,
                a,
                e,
                mt,
                Ti,
                qf,
                t,
                _t,
                ha,
                Wa,
                Ge,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          Ld(
            a,
            e,
            mt,
            Ti,
            qf,
            t,
            _t,
            ha,
            Wa,
            Ge,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ae(l);
  }
  function Ld(l, t, e, a, u, n, i, c, f, m, g, E, d, h) {
    l.timeoutHandle = -1;
    var A = t.subtreeFlags, H = (n & 335544064) === n;
    if (E = null, (H || A & 8192 || (A & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Jt
    }, zt = null, qd(
      t,
      n,
      E
    ), H && (A = E, H = l.containerInfo, H = (H.nodeType === 9 ? H : H.ownerDocument).__reactViewTransition, H != null && (A.count++, A.waitingForViewTransition = !0, A = ln.bind(A), H.finished.then(A, A))), A = (n & 62914560) === n ? Si - ht() : (n & 4194048) === n ? Xd - ht() : 0, A = fh(
      E,
      A
    ), A !== null)) {
      ee = n, l.cancelPendingCommit = A(
        Id.bind(
          null,
          l,
          t,
          n,
          e,
          a,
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
      ), Ze(l, n, i, !m);
      return;
    }
    Id(
      l,
      t,
      n,
      e,
      a,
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
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!Tt(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = t.child, t.subtreeFlags & 16384 && e !== null)
        e.return = t, t = e;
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
  function Ze(l, t, e, a) {
    t = Bs(l, t), t &= ~gi, t &= ~ha, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - St(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && Xs(l, e, t);
  }
  function zi() {
    return (rl & 6) === 0 ? (Ju(0), !1) : !0;
  }
  function Gf() {
    if (I !== null) {
      if (ml === 0)
        var l = I.return;
      else
        l = I, ve = ua = null, wc(l), Ga = null, pu = 0, l = I;
      for (; l !== null; )
        vd(l.alternate, l), l = l.return;
      I = null;
    }
  }
  function Pa(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, Cy(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), ee = 0, Gf(), bl = l, I = e = re(l.current, null), el = t, ml = 0, Nt = null, Ge = !1, Ja = du(l, t), xf = !1, Wa = _t = gi = ha = Xe = pl = 0, mt = Ku = null, qf = !1, be = Bs(l, t), pn(), e;
  }
  function Kd(l, t) {
    F = null, q.H = ti, t === Ba || t === Qn ? (t = Io(), ml = 3) : t === Hc ? (t = Io(), ml = 4) : ml = t === ff ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Nt = t, I === null && (pl = 1, ei(
      l,
      Ut(t, l.current)
    ));
  }
  function wd() {
    var l = kl.current;
    return l === null ? !0 : (el & 4194048) === el ? at === null : (el & 62914560) === el || (el & 536870912) !== 0 ? l === at : !1;
  }
  function Jd() {
    var l = q.H;
    return q.H = ti, l === null ? ti : l;
  }
  function Wd() {
    var l = q.A;
    return q.A = ey, l;
  }
  function Ni() {
    pl = 4, Ge || (el & 4194048) !== el && kl.current !== null || (Ja = !0), (Xe & 134217727) === 0 && (ha & 134217727) === 0 || bl === null || Ze(
      bl,
      el,
      _t,
      !1
    );
  }
  function Xf(l, t, e) {
    var a = rl;
    rl |= 2;
    var u = Jd(), n = Wd();
    (bl !== l || el !== t) && (Ti = null, Pa(l, t)), t = !1;
    var i = pl;
    l: do
      try {
        if (ml !== 0 && I !== null) {
          var c = I, f = Nt;
          switch (ml) {
            case 8:
              Gf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              kl.current === null && (t = !0);
              var m = ml;
              if (ml = 0, Nt = null, lu(l, c, f, m), e && Ja) {
                i = 0;
                break l;
              }
              break;
            default:
              m = ml, ml = 0, Nt = null, lu(l, c, f, m);
          }
        }
        ny(), i = pl;
        break;
      } catch (g) {
        Kd(l, g);
      }
    while (!0);
    return t && l.shellSuspendCounter++, ve = ua = null, rl = a, q.H = u, q.A = n, I === null && (bl = null, el = 0, pn()), i;
  }
  function ny() {
    for (; I !== null; ) Fd(I);
  }
  function iy(l, t) {
    var e = rl;
    rl |= 2;
    var a = Jd(), u = Wd();
    bl !== l || el !== t ? (Ti = null, bi = ht() + 500, Pa(l, t)) : Ja = du(
      l,
      t
    );
    l: do
      try {
        if (ml !== 0 && I !== null) {
          t = I;
          var n = Nt;
          t: switch (ml) {
            case 1:
              ml = 0, Nt = null, lu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if ($o(n)) {
                ml = 0, Nt = null, $d(t);
                break;
              }
              t = function() {
                ml !== 2 && ml !== 9 || bl !== l || (ml = 7), ae(l);
              }, n.then(t, t);
              break l;
            case 3:
              ml = 7;
              break l;
            case 4:
              ml = 5;
              break l;
            case 7:
              $o(n) ? (ml = 0, Nt = null, $d(t)) : (ml = 0, Nt = null, lu(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (I.tag) {
                case 26:
                  i = I.memoizedState;
                case 5:
                case 27:
                  var c = I;
                  if (i ? Q0(i) : c.stateNode.complete) {
                    ml = 0, Nt = null;
                    var f = c.sibling;
                    if (f !== null) I = f;
                    else {
                      var m = c.return;
                      m !== null ? (I = m, _i(m)) : I = null;
                    }
                    break t;
                  }
              }
              ml = 0, Nt = null, lu(l, t, n, 5);
              break;
            case 6:
              ml = 0, Nt = null, lu(l, t, n, 6);
              break;
            case 8:
              Gf(), pl = 6;
              break l;
            default:
              throw Error(r(462));
          }
        }
        cy();
        break;
      } catch (g) {
        Kd(l, g);
      }
    while (!0);
    return ve = ua = null, q.H = a, q.A = u, rl = e, I !== null ? 0 : (bl = null, el = 0, pn(), pl);
  }
  function cy() {
    for (; I !== null && !_v(); )
      Fd(I);
  }
  function Fd(l) {
    var t = rd(l.alternate, l, be);
    l.memoizedProps = l.pendingProps, t === null ? _i(l) : I = t;
  }
  function $d(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = ud(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          el
        );
        break;
      case 11:
        t = ud(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          el
        );
        break;
      case 5:
        wc(t);
        var a = t;
        a === Vl && (k ? (qn(a), a.tag === 5 && a.stateNode != null && (El = a.stateNode)) : (qn(a), k = !0));
      default:
        vd(e, t), t = I = Go(t, be), t = rd(e, t, be);
    }
    l.memoizedProps = l.pendingProps, t === null ? _i(l) : I = t;
  }
  function lu(l, t, e, a) {
    ve = ua = null, wc(t), Ga = null, pu = 0;
    var u = t.return;
    try {
      if (Wm(
        l,
        u,
        t,
        e,
        el
      )) {
        pl = 1, ei(
          l,
          Ut(e, l.current)
        ), I = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw I = u, n;
      pl = 1, ei(
        l,
        Ut(e, l.current)
      ), I = null;
      return;
    }
    t.flags & 32768 ? (k || a === 1 ? l = !0 : Ja || (el & 536870912) !== 0 ? l = !1 : (Ge = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = kl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), kd(t, l)) : _i(t);
  }
  function _i(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        kd(
          t,
          Ge
        );
        return;
      }
      l = t.return;
      var e = Im(
        t.alternate,
        t,
        be
      );
      if (e !== null) {
        I = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        I = t;
        return;
      }
      I = t = l;
    } while (t !== null);
    pl === 0 && (pl = 5);
  }
  function kd(l, t) {
    do {
      var e = Pm(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, I = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        I = l;
        return;
      }
      I = l = e;
    } while (l !== null);
    pl = 6, I = null;
  }
  function Id(l, t, e, a, u, n, i, c, f, m, g, E) {
    l.cancelPendingCommit = null;
    do
      Oi();
    while (Al !== 0);
    if ((rl & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === l.current) throw Error(r(177));
      l === bl && (I = bl = null, el = 0), ga = t, Vt = l, ee = e, Bf = u, Qd = a, fy(
        l,
        t,
        e,
        i,
        c,
        f,
        E
      );
    }
  }
  function fy(l, t, e, a, u, n, i) {
    var c = t.lanes | t.childLanes;
    if (Yf = c, c |= Tc, jv(
      l,
      e,
      c,
      a,
      u,
      n
    ), $a = null, (e & 335544064) === e ? (ka = qm(l), a = 10262) : (ka = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, my(vn, function() {
      return Lf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), oi = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = q.T, q.T = null, u = V.p, V.p = 2, n = rl, rl |= 4;
      try {
        ly(l, t, e);
      } finally {
        rl = n, V.p = u, q.T = a;
      }
    }
    Al = 1, oi ? Fa = jy(
      i,
      l.containerInfo,
      ka,
      Qf,
      Zf,
      oy,
      Vf,
      Lf,
      sy
    ) : (Qf(), Zf(), Vf());
  }
  function sy(l) {
    if (Al !== 0) {
      var t = Vt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function oy() {
    Al === 3 && (Al = 0, jd(ga, Vt), Al = 4);
  }
  function Qf() {
    if (Al === 1) {
      Al = 0;
      var l = Vt, t = ga, e = ee, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = q.T, q.T = null;
        var u = V.p;
        V.p = 2;
        var n = rl;
        rl |= 4;
        try {
          Zu = vi = !1, Rd(t, l, e), e = es;
          var i = Mo(l.containerInfo), c = e.focusedElem, f = e.selectionRange;
          if (i !== c && c && c.ownerDocument && Co(
            c.ownerDocument.documentElement,
            c
          )) {
            if (f !== null && yc(c)) {
              var m = f.start, g = f.end;
              if (g === void 0 && (g = m), "selectionStart" in c)
                c.selectionStart = m, c.selectionEnd = Math.min(
                  g,
                  c.value.length
                );
              else {
                var E = c.ownerDocument || document, d = E && E.defaultView || window;
                if (d.getSelection) {
                  var h = d.getSelection(), A = c.textContent.length, H = Math.min(f.start, A), $ = f.end === void 0 ? H : Math.min(f.end, A);
                  !h.extend && H > $ && (i = $, $ = H, H = i);
                  var v = Do(
                    c,
                    H
                  ), s = Do(
                    c,
                    $
                  );
                  if (v && s && (h.rangeCount !== 1 || h.anchorNode !== v.node || h.anchorOffset !== v.offset || h.focusNode !== s.node || h.focusOffset !== s.offset)) {
                    var y = E.createRange();
                    y.setStart(v.node, v.offset), h.removeAllRanges(), H > $ ? (h.addRange(y), h.extend(s.node, s.offset)) : (y.setEnd(s.node, s.offset), h.addRange(y));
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
          fu = !!ts, es = ts = null;
        } finally {
          rl = n, V.p = u, q.T = a;
        }
      }
      l.current = t, Al = 2;
    }
  }
  function Zf() {
    if (Al === 2) {
      Al = 0;
      var l = Vt, t = ga, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = q.T, q.T = null;
        var a = V.p;
        V.p = 2;
        var u = rl;
        rl |= 4;
        try {
          Ad(l, t.alternate, t);
        } finally {
          rl = u, V.p = a, q.T = e;
        }
      }
      Al = 3;
    }
  }
  function Vf() {
    if (Al === 4 || Al === 3) {
      Al = 0;
      var l = Fa;
      Fa = null, Ov();
      var t = Vt, e = ga, a = ee, u = Qd, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Al = 5 : (Al = 0, ga = Vt = null, Pd(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Qe = null), ki(a), e = e.stateNode, gt && typeof gt.onCommitFiberRoot == "function")
        try {
          gt.onCommitFiberRoot(
            ru,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = q.T, n = V.p, V.p = 2, q.T = null;
        try {
          for (var i = t.onRecoverableError, c = 0; c < u.length; c++) {
            var f = u[c];
            i(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          q.T = e, V.p = n;
        }
      }
      if (u = $a, i = ka, ka = null, u !== null && ($a = null, i === null && (i = []), l !== null))
        for (f = 0; f < u.length; f++)
          e = (0, u[f])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (ee & 3) !== 0 && Oi(), ae(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Ei ? wu++ : (wu = 0, Ei = t) : (wu = 0, Ei = null), Ju(0);
    }
  }
  function Pd(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Du(t)));
  }
  function Oi() {
    return Fa !== null && (Fa.skipTransition(), Fa = null), Qf(), Zf(), Vf(), Lf();
  }
  function Lf() {
    if (Al !== 5) return !1;
    var l = Vt, t = Yf;
    Yf = 0;
    var e = ki(ee), a = q.T, u = V.p;
    try {
      V.p = 32 > e ? 32 : e, q.T = null, e = Bf, Bf = null;
      var n = Vt, i = ee;
      if (Al = 0, ga = Vt = null, ee = 0, (rl & 6) !== 0) throw Error(r(331));
      var c = rl;
      if (rl |= 4, Bd(n.current), xd(
        n,
        n.current,
        i,
        e
      ), rl = c, Ju(0, !1), gt && typeof gt.onPostCommitFiberRoot == "function")
        try {
          gt.onPostCommitFiberRoot(ru, n);
        } catch {
        }
      return !0;
    } finally {
      V.p = u, q.T = a, Pd(l, t);
    }
  }
  function l0(l, t, e) {
    t = Ut(e, t), t = cf(l.stateNode, t, 2), l = He(l, t, 2), l !== null && (vu(l, 2), ae(l));
  }
  function yl(l, t, e) {
    if (l.tag === 3)
      l0(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          l0(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Qe === null || !Qe.has(a))) {
            l = Ut(e, l), e = $r(2), a = He(t, e, 2), a !== null && (kr(
              e,
              a,
              t,
              l
            ), vu(a, 2), ae(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Kf(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new ay();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (xf = !0, u.add(e), l = ry.bind(null, l, t, e), t.then(l, l));
  }
  function ry(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, bl === l && (el & e) === e && ((pl === 4 || pl === 3 && (el & 62914560) === el && 300 > ht() - Si) && (rl & 2) === 0 ? Pa(l, 0) : gi |= e, Wa === el && (Wa = 0)), ae(l);
  }
  function t0(l, t) {
    t === 0 && (t = Gs()), l = ta(l, t), l !== null && (vu(l, t), ae(l));
  }
  function dy(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), t0(l, e);
  }
  function vy(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, u = l.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(t), t0(l, e);
  }
  function my(l, t) {
    return Ji(l, t);
  }
  var tu = null, eu = null, wf = !1, Ai = !1, Jf = !1, Ve = 0;
  function ae(l) {
    l !== eu && l.next === null && (eu === null ? tu = eu = l : eu = eu.next = l), Ai = !0, wf || (wf = !0, hy());
  }
  function Ju(l, t) {
    if (!Jf && Ai) {
      Jf = !0;
      do
        for (var e = !1, a = tu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              n = (1 << 31 - St(42 | l) + 1) - 1, n &= u & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, n0(a, n));
          } else
            n = el, n = gn(
              a,
              a === bl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || du(a, n) || (e = !0, n0(a, n));
          a = a.next;
        }
      while (e);
      Jf = !1;
    }
  }
  function yy() {
    e0();
  }
  function e0() {
    Ai = wf = !1;
    var l = 0;
    Ve !== 0 && Dy() && (l = Ve);
    for (var t = ht(), e = null, a = tu; a !== null; ) {
      var u = a.next, n = a0(a, t);
      n === 0 ? (a.next = null, e === null ? tu = u : e.next = u, u === null && (eu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Ai = !0)), a = u;
    }
    Al !== 0 && Al !== 5 || Ju(l), Ve !== 0 && (Ve = 0);
  }
  function a0(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - St(n), c = 1 << i, f = u[i];
      f === -1 ? ((c & e) === 0 || (c & a) !== 0) && (u[i] = Hv(c, t)) : f <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = bl, e = el, e = gn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (ml === 2 || ml === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Wi(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || du(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && Wi(a), ki(e)) {
        case 2:
        case 8:
          e = qs;
          break;
        case 32:
          e = vn;
          break;
        case 268435456:
          e = Ys;
          break;
        default:
          e = vn;
      }
      return a = u0.bind(null, l), e = Ji(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && Wi(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function u0(l, t) {
    if (Al !== 0 && Al !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (Oi() && l.callbackNode !== e)
      return null;
    var a = el;
    return a = gn(
      l,
      l === bl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Vd(l, a, t), a0(l, ht()), l.callbackNode != null && l.callbackNode === e ? u0.bind(null, l) : null);
  }
  function n0(l, t) {
    if (Oi()) return null;
    Vd(l, t, !0);
  }
  function hy() {
    My(function() {
      (rl & 6) !== 0 ? Ji(
        xs,
        yy
      ) : e0();
    });
  }
  function Wf() {
    if (Ve === 0) {
      var l = ca;
      l === 0 && (l = mn, mn <<= 1, (mn & 261888) === 0 && (mn = 256)), Ve = l;
    }
    return Ve;
  }
  function i0(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : zn(l);
  }
  function gy(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = i0(
        (u[ot] || null).action
      ), i = a.submitter;
      i && (t = (t = i[ot] || null) ? i0(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var c = new An(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Ve !== 0) {
                  var f = new FormData(u, i);
                  tf(
                    e,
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
                typeof n == "function" && (c.preventDefault(), f = new FormData(u, i), tf(
                  e,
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
  for (var Ff = 0; Ff < bc.length; Ff++) {
    var $f = bc[Ff], Sy = $f.toLowerCase(), by = $f[0].toUpperCase() + $f.slice(1);
    Gt(
      Sy,
      "on" + by
    );
  }
  Gt(Ro, "onAnimationEnd"), Gt(Ho, "onAnimationIteration"), Gt(jo, "onAnimationStart"), Gt("dblclick", "onDoubleClick"), Gt("focusin", "onFocus"), Gt("focusout", "onBlur"), Gt(Cm, "onTransitionRun"), Gt(Mm, "onTransitionStart"), Gt(pm, "onTransitionCancel"), Gt(xo, "onTransitionEnd"), _a("onMouseEnter", ["mouseout", "mouseover"]), _a("onMouseLeave", ["mouseout", "mouseover"]), _a("onPointerEnter", ["pointerout", "pointerover"]), _a("onPointerLeave", ["pointerout", "pointerover"]), Ie(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ie(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ie("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ie(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ie(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ie(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Wu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Ty = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wu)
  );
  function c0(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], f = c.instance, m = c.currentTarget;
            if (c = c.listener, f !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = m;
            try {
              n(u);
            } catch (g) {
              Mn(g);
            }
            u.currentTarget = null, n = f;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], f = c.instance, m = c.currentTarget, c = c.listener, f !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = m;
            try {
              n(u);
            } catch (g) {
              Mn(g);
            }
            u.currentTarget = null, n = f;
          }
      }
    }
  }
  function P(l, t) {
    var e = t[Ks];
    e === void 0 && (e = t[Ks] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (f0(t, l, 2, !1), e.add(a));
  }
  function kf(l, t, e) {
    var a = 0;
    t && (a |= 4), f0(
      e,
      l,
      a,
      t
    );
  }
  var Di = "_reactListening" + Math.random().toString(36).slice(2);
  function If(l) {
    if (!l[Di]) {
      l[Di] = !0, Ws.forEach(function(e) {
        e !== "selectionchange" && (Ty.has(e) || kf(e, !1, l), kf(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Di] || (t[Di] = !0, kf("selectionchange", !1, t));
    }
  }
  function f0(l, t, e, a) {
    switch (k0(t)) {
      case 2:
        var u = dh;
        break;
      case 8:
        u = vh;
        break;
      default:
        u = Ss;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !nc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function Pf(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = ke(c), i === null) return;
            if (f = i.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              a = n = i;
              continue l;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    co(function() {
      var m = n, g = ac(e), E = [];
      l: {
        var d = qo.get(l);
        if (d !== void 0) {
          var h = An, A = l;
          switch (l) {
            case "keypress":
              if (_n(e) === 0) break l;
            case "keydown":
            case "keyup":
              h = um;
              break;
            case "focusin":
              A = "focus", h = sc;
              break;
            case "focusout":
              A = "blur", h = sc;
              break;
            case "beforeblur":
            case "afterblur":
              h = sc;
              break;
            case "click":
              if (e.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              h = oo;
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
              h = sm;
              break;
            case Ro:
            case Ho:
            case jo:
              h = Fv;
              break;
            case xo:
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
              h = vo;
              break;
            case "submit":
              h = cm;
              break;
            case "toggle":
            case "beforetoggle":
              h = ym;
          }
          var H = (t & 4) !== 0, $ = !H && (l === "scroll" || l === "scrollend"), v = H ? d !== null ? d + "Capture" : null : d;
          H = [];
          for (var s = m, y; s !== null; ) {
            var T = s;
            if (y = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || y === null || v === null || (T = hu(s, v), T != null && H.push(
              Fu(s, T, y)
            )), $) break;
            s = s.return;
          }
          0 < H.length && (d = new h(
            d,
            A,
            null,
            e,
            g
          ), E.push({ event: d, listeners: H }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (h = l === "mouseover" || l === "pointerover", d = l === "mouseout" || l === "pointerout", h && e !== ec && (A = e.relatedTarget || e.fromElement) && (ke(A) || A[Ea]))
            break l;
          (d || h) && (A = g.window === g ? g : (h = g.ownerDocument) ? h.defaultView || h.parentWindow : window, d ? (h = e.relatedTarget || e.toElement, d = m, h = h ? ke(h) : null, h !== null && ($ = K(h), H = h.tag, h !== $ || H !== 5 && H !== 27 && H !== 6) && (h = null)) : (d = null, h = m), d !== h && (H = oo, T = "onMouseLeave", v = "onMouseEnter", s = "mouse", (l === "pointerout" || l === "pointerover") && (H = vo, T = "onPointerLeave", v = "onPointerEnter", s = "pointer"), $ = d == null ? A : yu(d), y = h == null ? A : yu(h), A = new H(
            T,
            s + "leave",
            d,
            e,
            g
          ), A.target = $, A.relatedTarget = y, T = null, ke(g) === m && (H = new H(
            v,
            s + "enter",
            h,
            e,
            g
          ), H.target = y, H.relatedTarget = $, T = H), $ = T, H = d && h ? et(
            d,
            h,
            Ey
          ) : null, d !== null && s0(
            E,
            A,
            d,
            H,
            !1
          ), h !== null && $ !== null && s0(
            E,
            $,
            h,
            H,
            !0
          )));
        }
        l: {
          if (d = m ? yu(m) : window, h = d.nodeName && d.nodeName.toLowerCase(), h === "select" || h === "input" && d.type === "file")
            var p = Eo;
          else if (bo(d))
            if (zo)
              p = Om;
            else {
              p = Nm;
              var al = zm;
            }
          else
            h = d.nodeName, !h || h.toLowerCase() !== "input" || d.type !== "checkbox" && d.type !== "radio" ? m && tc(m.elementType) && (p = Eo) : p = _m;
          if (p && (p = p(l, m))) {
            To(
              E,
              p,
              e,
              g
            );
            break l;
          }
          al && al(l, d, m);
        }
        switch (al = m ? yu(m) : window, l) {
          case "focusin":
            (bo(al) || al.contentEditable === "true") && (pa = al, hc = m, _u = null);
            break;
          case "focusout":
            _u = hc = pa = null;
            break;
          case "mousedown":
            gc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            gc = !1, po(E, e, g);
            break;
          case "selectionchange":
            if (Dm) break;
          case "keydown":
          case "keyup":
            po(E, e, g);
        }
        var Y;
        if (rc)
          l: {
            switch (l) {
              case "compositionstart":
                var X = "onCompositionStart";
                break l;
              case "compositionend":
                X = "onCompositionEnd";
                break l;
              case "compositionupdate":
                X = "onCompositionUpdate";
                break l;
            }
            X = void 0;
          }
        else
          Ma ? go(l, e) && (X = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (X = "onCompositionStart");
        X && (mo && e.locale !== "ko" && (Ma || X !== "onCompositionStart" ? X === "onCompositionEnd" && Ma && (Y = fo()) : (_e = g, ic = "value" in _e ? _e.value : _e.textContent, Ma = !0)), al = Ci(m, X), 0 < al.length && (X = new ro(
          X,
          l,
          null,
          e,
          g
        ), E.push({ event: X, listeners: al }), Y ? X.data = Y : (Y = So(e), Y !== null && (X.data = Y)))), (Y = gm ? Sm(l, e) : bm(l, e)) && (X = Ci(m, "onBeforeInput"), 0 < X.length && (al = new ro(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          g
        ), E.push({
          event: al,
          listeners: X
        }), al.data = Y)), gy(
          E,
          l,
          m,
          e,
          g
        );
      }
      c0(E, t);
    });
  }
  function Fu(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function Ci(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = hu(l, e), u != null && a.unshift(
        Fu(l, u, n)
      ), u = hu(l, t), u != null && a.push(
        Fu(l, u, n)
      )), l.tag === 3) return a;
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
  function s0(l, t, e, a, u) {
    for (var n = t._reactName, i = []; e !== null && e !== a; ) {
      var c = e, f = c.alternate, m = c.stateNode;
      if (c = c.tag, f !== null && f === a) break;
      c !== 5 && c !== 26 && c !== 27 || m === null || (f = m, u ? (m = hu(e, n), m != null && i.unshift(
        Fu(e, m, f)
      )) : u || (m = hu(e, n), m != null && i.push(
        Fu(e, m, f)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var zy = /\r\n?/g, Ny = /\u0000|\uFFFD/g;
  function o0(l) {
    return (typeof l == "string" ? l : "" + l).replace(zy, `
`).replace(Ny, "");
  }
  function r0(l, t) {
    return t = o0(t), o0(l) === t;
  }
  function hl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Aa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Aa(l, "" + a);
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
        En(l, e, a);
        break;
      case "style":
        no(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          En(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = zn(a), l.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (t !== "input" && hl(l, t, "name", u.name, u, null), hl(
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
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = zn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Jt);
        return;
      case "onScroll":
        a != null && P("scroll", l);
        return;
      case "onScrollEnd":
        a != null && P("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(r(60));
            n?.__html !== e && (l.innerHTML = e);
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
        e = zn(a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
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
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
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
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(e) : l.setAttribute(e, a);
        break;
      case "popover":
        P("beforetoggle", l), P("toggle", l), Tn(l, "popover", a);
        break;
      case "xlinkActuate":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ce(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ce(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ce(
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
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = Zv.get(e) || e, Tn(l, e, a);
        else return;
    }
    fl = !0;
  }
  function ls(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        no(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(r(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Aa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Aa(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && P("scroll", l);
        return;
      case "onScrollEnd":
        a != null && P("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Jt);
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
        if (!Fs.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[ot] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            fl = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : Tn(l, e, a);
          }
        return;
    }
    fl = !0;
  }
  function lt(l, t, e) {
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
        P("error", l), P("load", l);
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  hl(l, t, n, i, e, null);
              }
          }
        u && hl(l, t, "srcSet", e.srcSet, e, null), a && hl(l, t, "src", e.src, e, null);
        return;
      case "input":
        P("invalid", l);
        var c = n = i = u = null, f = null, m = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var g = e[a];
            if (g != null)
              switch (a) {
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
                  hl(l, t, a, g, e, null);
              }
          }
        to(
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
        P("invalid", l), a = i = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (c = e[u], c != null))
            switch (u) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                hl(l, t, u, c, e, null);
            }
        t = n, e = i, l.multiple = !!a, t != null ? Oa(l, !!a, t, !1) : e != null && Oa(l, !!a, e, !0);
        return;
      case "textarea":
        P("invalid", l), n = u = a = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (c = e[i], c != null))
            switch (i) {
              case "value":
                a = c;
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
                hl(l, t, i, c, e, null);
            }
        ao(l, a, u, n);
        return;
      case "option":
        for (f in e)
          e.hasOwnProperty(f) && (a = e[f], a != null) && (f === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : hl(l, t, f, a, e, null));
        return;
      case "dialog":
        P("beforetoggle", l), P("toggle", l), P("cancel", l), P("close", l);
        break;
      case "iframe":
      case "object":
        P("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Wu.length; a++)
          P(Wu[a], l);
        break;
      case "image":
        P("error", l), P("load", l);
        break;
      case "details":
        P("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        P("error", l), P("load", l);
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
        for (m in e)
          if (e.hasOwnProperty(m) && (a = e[m], a != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                hl(l, t, m, a, e, null);
            }
        return;
      default:
        if (tc(t)) {
          for (g in e)
            e.hasOwnProperty(g) && (a = e[g], a !== void 0 && ls(
              l,
              t,
              g,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (c in e)
      e.hasOwnProperty(c) && (a = e[c], a != null && hl(l, t, c, a, e, null));
  }
  var _y = {};
  function Oy(l, t, e, a) {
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
        for (h in e) {
          var E = e[h];
          if (e.hasOwnProperty(h) && E != null)
            switch (h) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = E;
              default:
                a.hasOwnProperty(h) || hl(l, t, h, null, a, E);
            }
        }
        for (var d in a) {
          var h = a[d];
          if (E = e[d], a.hasOwnProperty(d) && (h != null || E != null))
            switch (d) {
              case "type":
                h !== E && (fl = !0), n = h;
                break;
              case "name":
                h !== E && (fl = !0), u = h;
                break;
              case "checked":
                h !== E && (fl = !0), m = h;
                break;
              case "defaultChecked":
                h !== E && (fl = !0), g = h;
                break;
              case "value":
                h !== E && (fl = !0), i = h;
                break;
              case "defaultValue":
                h !== E && (fl = !0), c = h;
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
                  a,
                  E
                );
            }
        }
        Pi(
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
        for (n in e)
          if (f = e[n], e.hasOwnProperty(n) && f != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                h = f;
              default:
                a.hasOwnProperty(n) || hl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  f
                );
            }
        for (u in a)
          if (n = a[u], f = e[u], a.hasOwnProperty(u) && (n != null || f != null))
            switch (u) {
              case "value":
                n !== f && (fl = !0), d = n;
                break;
              case "defaultValue":
                n !== f && (fl = !0), c = n;
                break;
              case "multiple":
                n !== f && (fl = !0), i = n;
              default:
                n !== f && hl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  f
                );
            }
        t = c, e = i, a = h, d != null ? Oa(l, !!e, d, !1) : !!a != !!e && (t != null ? Oa(l, !!e, t, !0) : Oa(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        h = d = null;
        for (c in e)
          if (u = e[c], e.hasOwnProperty(c) && u != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                hl(l, t, c, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (fl = !0), d = u;
                break;
              case "defaultValue":
                u !== n && (fl = !0), h = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== n && hl(l, t, i, u, a, n);
            }
        eo(l, d, h);
        return;
      case "option":
        for (var A in e)
          d = e[A], e.hasOwnProperty(A) && d != null && !a.hasOwnProperty(A) && (A === "selected" ? l.selected = !1 : hl(
            l,
            t,
            A,
            null,
            a,
            d
          ));
        for (f in a)
          d = a[f], h = e[f], a.hasOwnProperty(f) && d !== h && (d != null || h != null) && (f === "selected" ? (d !== h && (fl = !0), l.selected = d && typeof d != "function" && typeof d != "symbol") : hl(
            l,
            t,
            f,
            d,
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
        for (var H in e)
          d = e[H], e.hasOwnProperty(H) && d != null && !a.hasOwnProperty(H) && hl(l, t, H, null, a, d);
        for (m in a)
          if (d = a[m], h = e[m], a.hasOwnProperty(m) && d !== h && (d != null || h != null))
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
                  a,
                  h
                );
            }
        return;
      default:
        if (tc(t)) {
          for (var $ in e)
            d = e[$], e.hasOwnProperty($) && d !== void 0 && !a.hasOwnProperty($) && ls(
              l,
              t,
              $,
              void 0,
              a,
              d
            );
          for (g in a)
            d = a[g], h = e[g], !a.hasOwnProperty(g) || d === h || d === void 0 && h === void 0 || ls(
              l,
              t,
              g,
              d,
              a,
              h
            );
          return;
        }
    }
    for (var v in e)
      d = e[v], e.hasOwnProperty(v) && d != null && !a.hasOwnProperty(v) && hl(l, t, v, null, a, d);
    for (E in a)
      d = a[E], h = e[E], !a.hasOwnProperty(E) || d === h || d == null && h == null || hl(l, t, E, d, a, h);
  }
  function d0(l) {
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
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, c = u.duration;
        if (n && c && d0(i)) {
          for (i = 0, c = u.responseEnd, a += 1; a < e.length; a++) {
            var f = e[a], m = f.startTime;
            if (m > c) break;
            var g = f.transferSize, E = f.initiatorType;
            g && d0(E) && (f = f.responseEnd, i += g * (f < c ? 1 : (c - m) / (f - m)));
          }
          if (--a, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var ts = null, es = null;
  function $u(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function v0(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function m0(l, t) {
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
  function y0(l, t, e, a) {
    return e = $u(
      e
    ).createElement(l), e[Fl] = a, e[ot] = t, lt(e, l, t), Zl(e), e;
  }
  function as(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var us = null;
  function Dy() {
    var l = window.event;
    return l && l.type === "popstate" ? l === us ? !1 : (us = l, !0) : (us = null, !1);
  }
  var ns = typeof setTimeout == "function" ? setTimeout : void 0, Cy = typeof clearTimeout == "function" ? clearTimeout : void 0, h0 = typeof Promise == "function" ? Promise : void 0, g0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ns, My = typeof queueMicrotask == "function" ? queueMicrotask : typeof h0 < "u" ? function(l) {
    return h0.resolve(null).then(l).catch(py);
  } : ns;
  function py(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Le(l) {
    return l === "head";
  }
  function S0(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), su(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          vs(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, vs(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, c = n.nodeName;
            n[mu] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && vs(l.ownerDocument.body);
      e = u;
    } while (e);
    su(t);
  }
  function b0(l, t) {
    var e = l;
    l = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
      e = a;
    } while (e);
  }
  function T0(l, t, e) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, e != null && (l.style.viewTransitionClass = e), e = getComputedStyle(l), e.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var n = t[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
    }
  }
  function E0(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Uy(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function is(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return Uy(t, e, l);
  }
  function Ry(l) {
    return l.documentElement.clientHeight;
  }
  function Hy(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function jy(l, t, e, a, u, n, i, c, f) {
    var m = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var g = m.startViewTransition({
        update: function() {
          var d = m.defaultView, h = d.navigation && d.navigation.transition, A = m.fonts.status;
          a();
          var H = [];
          if (A === "loaded" && (Ry(m), m.fonts.status === "loading" && H.push(m.fonts.ready)), A = H.length, l !== null)
            for (var $ = l.suspenseyImages, v = 0, s = 0; s < $.length; s++) {
              var y = $[s];
              if (!y.complete) {
                var T = y.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < d.innerHeight && T.left < d.innerWidth) {
                  if (v += Z0(y), v > Ui) {
                    H.length = A;
                    break;
                  }
                  y = new Promise(
                    Hy.bind(y)
                  ), H.push(y);
                }
              }
            }
          if (0 < H.length)
            return d = Promise.race([
              Promise.all(H),
              new Promise(function(p) {
                return setTimeout(p, 500);
              })
            ]).then(u, u), (h ? Promise.allSettled([h.finished, d]) : d).then(n, n);
          if (u(), h)
            return h.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      m.__reactViewTransition = g;
      var E = [];
      return g.ready.then(
        function() {
          for (var d = m.documentElement.getAnimations({
            subtree: !0
          }), h = 0; h < d.length; h++) {
            var A = d[h], H = A.effect, $ = H.pseudoElement;
            if ($ != null && $.startsWith("::view-transition")) {
              E.push(A), A = H.getKeyframes();
              for (var v = $ = void 0, s = !0, y = 0; y < A.length; y++) {
                var T = A[y], p = T.width;
                if ($ === void 0) $ = p;
                else if ($ !== p) {
                  s = !1;
                  break;
                }
                if (p = T.height, v === void 0) v = p;
                else if (v !== p) {
                  s = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              s && $ !== void 0 && v !== void 0 && (H.setKeyframes(A), s = getComputedStyle(
                H.target,
                H.pseudoElement
              ), s.width !== $ || s.height !== v) && (s = A[0], s.width = $, s.height = v, s = A[A.length - 1], s.width = $, s.height = v, H.setKeyframes(A));
            }
          }
          i();
        },
        function(d) {
          m.__reactViewTransition === g && (m.__reactViewTransition = null);
          try {
            typeof d == "object" && d !== null && d.name === "InvalidStateError" && (d.message === "View transition was skipped because document visibility state is hidden." || d.message === "Skipping view transition because document visibility state has become hidden." || d.message === "Skipping view transition because viewport size changed." || d.message === "Transition was aborted because of invalid state") && (d = null), d !== null && f(d);
          } finally {
            a(), u(), i();
          }
        }
      ), g.finished.finally(function() {
        for (var d = 0; d < E.length; d++)
          E[d].cancel();
        m.__reactViewTransition === g && (m.__reactViewTransition = null), c();
      }), g;
    } catch {
      return a(), u(), i(), null;
    }
  }
  function Sa(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  Sa.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : J({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, Sa.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, Sa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function z0(l) {
    return {
      name: l,
      group: new Sa("group", l),
      imagePair: new Sa("image-pair", l),
      old: new Sa("old", l),
      new: new Sa("new", l)
    };
  }
  function At(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  At.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (_0(n, l, t, e) === -1) {
        var i = this, c = t;
        e != null && typeof e != "boolean" && e.once === !0 && (c = function(f) {
          i.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, f) : t.handleEvent(f);
        }), a !== null && (u = i.removeEventListener.bind(
          i,
          l,
          t,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = au(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: c,
          cleanup: u
        }), S(
          this._fragmentFiber.child,
          !1,
          xy,
          l,
          c,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function xy(l, t, e, a) {
    return ll(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  At.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = _0(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = au(u.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        qy,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function qy(l, t, e, a) {
    return ll(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function au(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function N0(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function _0(l, t, e, a) {
    if (l.length === 0) return -1;
    a = N0(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && N0(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  At.prototype.dispatchEvent = function(l) {
    var t = j(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = ll(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            au(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            au(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, At.prototype.focus = function(l) {
    S(
      this._fragmentFiber.child,
      !0,
      O0,
      l,
      void 0,
      void 0
    );
  };
  function O0(l, t) {
    return l.tag === 6 ? !1 : (l = ll(l), Wy(l, t));
  }
  At.prototype.focusLast = function(l) {
    var t = [];
    S(
      this._fragmentFiber.child,
      !0,
      cs,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !O0(t[e], l); e--) ;
  };
  function cs(l, t) {
    return t.push(l), !1;
  }
  At.prototype.blur = function() {
    var l = j(
      this._fragmentFiber
    );
    l !== null && (l = ll(l), l = $u(l).activeElement, l !== null && S(
      this._fragmentFiber.child,
      !1,
      Yy,
      l,
      void 0,
      void 0
    ));
  };
  function Yy(l, t) {
    return l.tag === 6 ? !1 : (l = ll(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  At.prototype.observeUsing = function(l) {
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
    return l.tag === 6 || (l = ll(l), t.observe(l)), !1;
  }
  At.prototype.unobserveUsing = function(l) {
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
      for (var e = t = 0; e < Lt.length; e++) {
        var a = Lt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Lt[t++] = a;
      }
      Lt.length = t;
    }
  };
  function Gy(l, t) {
    return l.tag === 6 || (l = ll(l), t.unobserve(l)), !1;
  }
  var Lt = [], fs = !1;
  function Xy(l, t, e) {
    Lt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), fs || (fs = !0, Fy(function() {
      fs = !1;
      var a = Lt;
      Lt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  At.prototype.getClientRects = function() {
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
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = ll(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  At.prototype.getRootNode = function(l) {
    var t = j(
      this._fragmentFiber
    );
    return t === null ? this : ll(t).getRootNode(l);
  }, At.prototype.compareDocumentPosition = function(l) {
    var t = j(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    S(
      this._fragmentFiber.child,
      !1,
      cs,
      e,
      void 0,
      void 0
    );
    var a = ll(t);
    if (e.length === 0) {
      if (e = a, Nl(this._fragmentFiber)) {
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
        t != null && (e = t);
      }
      t = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(l);
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = ut(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = ll(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = ll(e[0]), u = ll(e[e.length - 1]);
    var n = Nl(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), c = u.compareDocumentPosition(l), f = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || f || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Zy(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Zy(l, t, e, a, u) {
    var n = ke(u);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              e = !0;
              break l;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      l: {
        for (n = t, t = j(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = et(
      e,
      n,
      Ql
    ), t === null ? t = !1 : (S(
      t,
      !0,
      Bt,
      n,
      e
    ), n = Dl, Dl = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = et(
      a,
      n,
      Ql
    ), t === null ? t = !1 : (S(
      t,
      !0,
      Dt,
      n,
      a
    ), n = Dl, Hl = Dl = null, t = n !== null)), t) : !1;
  }
  function A0(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  At.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(r(566));
    var t = [];
    S(
      this._fragmentFiber.child,
      !1,
      cs,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = ut(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || j(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = ll(a), A0(l, e);
        return;
      }
      if (a = ll(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = ll(u), A0(u, e)) : ll(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function Vy(l, t) {
    return l = ll(l), D0(l, t), !1;
  }
  function D0(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function C0(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(
          u.type,
          u.attachedListener,
          au(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var i = 0, c = 0; c < Lt.length; c++) {
        var f = Lt[c];
        (f.fragmentInstance !== t || f.observer !== n || f.instance !== l) && (Lt[i++] = f);
      }
      Lt.length = i, n.observe(l);
    }), D0(l, t));
  }
  function Ly(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          au(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? Xy(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function ss(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ss(e), bn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(e);
    }
  }
  function Ky(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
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
      if (l = qt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function wy(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = qt(l.nextSibling), l === null)) return null;
    return l;
  }
  function M0(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = qt(l.nextSibling), l === null)) return null;
    return l;
  }
  function os(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function rs(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Jy(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function qt(l) {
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
  var ds = null;
  function p0(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return qt(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function U0(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (t === 0) return l;
          t--;
        } else e !== "/$" && e !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function Wy(l, t) {
    function e() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", e, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function Fy(l) {
    g0(function() {
      g0(function(t) {
        return l(t);
      });
    });
  }
  function R0(l, t, e) {
    switch (t = $u(e), l) {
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
  function H0(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && hl(l, t, a, null, _y, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Jt && (l.onclick = null), bn(l);
  }
  function vs(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    bn(l);
  }
  var Yt = /* @__PURE__ */ new Map(), j0 = /* @__PURE__ */ new Set();
  function ku(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Te = V.d;
  V.d = {
    f: $y,
    r: ky,
    D: Iy,
    C: Py,
    L: lh,
    m: th,
    X: ah,
    S: eh,
    M: uh
  };
  function $y() {
    var l = Te.f(), t = zi();
    return l || t;
  }
  function ky(l) {
    var t = za(l);
    t !== null && t.tag === 5 && t.type === "form" ? qr(t) : Te.r(l);
  }
  var uu = typeof document > "u" ? null : document;
  function x0(l, t, e) {
    var a = uu;
    if (a && typeof t == "string" && t) {
      var u = Mt(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), j0.has(u) || (j0.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), lt(t, "link", l), Zl(t), a.head.appendChild(t)));
    }
  }
  function Iy(l) {
    Te.D(l), x0("dns-prefetch", l, null);
  }
  function Py(l, t) {
    Te.C(l, t), x0("preconnect", l, t);
  }
  function lh(l, t, e) {
    Te.L(l, t, e);
    var a = uu;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + Mt(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + Mt(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + Mt(
        e.imageSizes
      ) + '"]')) : u += '[href="' + Mt(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = nu(l);
          break;
        case "script":
          n = iu(l);
      }
      if (!(Yt.has(n) || (l = J(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Yt.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(Iu(n)) || t === "script" && a.querySelector(Pu(n))))) {
        var i = a.createElement("link");
        lt(i, "link", l), t === "style" && (i[Sn] = !0, i.onload = i.onerror = function() {
          Js(i);
        }), Zl(i), a.head.appendChild(i);
      }
    }
  }
  function th(l, t) {
    Te.m(l, t);
    var e = uu;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + Mt(a) + '"][href="' + Mt(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = iu(l);
      }
      if (!Yt.has(n) && (l = J({ rel: "modulepreload", href: l }, t), Yt.set(n, l), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(Pu(n)))
              return;
        }
        a = e.createElement("link"), lt(a, "link", l), Zl(a), e.head.appendChild(a);
      }
    }
  }
  function eh(l, t, e) {
    Te.S(l, t, e);
    var a = uu;
    if (a && l) {
      var u = Na(a).hoistableStyles, n = nu(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          Iu(n)
        ))
          c.loading = 5;
        else {
          l = J(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Yt.get(n)) && ms(l, e);
          var f = i = a.createElement("link");
          Zl(f), lt(f, "link", l), f._p = new Promise(function(m, g) {
            f.onload = m, f.onerror = g;
          }), f.addEventListener("load", function() {
            c.loading |= 1;
          }), f.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Mi(i, t, a);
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
  function ah(l, t) {
    Te.X(l, t);
    var e = uu;
    if (e && l) {
      var a = Na(e).hoistableScripts, u = iu(l), n = a.get(u);
      n || (n = e.querySelector(Pu(u)), n || (l = J({ src: l, async: !0 }, t), (t = Yt.get(u)) && ys(l, t), n = e.createElement("script"), Zl(n), lt(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function uh(l, t) {
    Te.M(l, t);
    var e = uu;
    if (e && l) {
      var a = Na(e).hoistableScripts, u = iu(l), n = a.get(u);
      n || (n = e.querySelector(Pu(u)), n || (l = J({ src: l, async: !0, type: "module" }, t), (t = Yt.get(u)) && ys(l, t), n = e.createElement("script"), Zl(n), lt(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function q0(l, t, e, a) {
    var u = (u = Ee.current) ? ku(u) : null;
    if (!u) throw Error(r(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = nu(e.href), t = Na(
          u
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = nu(e.href);
          var n = Na(
            u
          ).hoistableStyles, i = n.get(l);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = u.querySelector(
            Iu(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Yt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Yt.set(l, n)), nh(
            u,
            l,
            n,
            i.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return i;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = iu(e), t = Na(
          u
        ).hoistableScripts, a = t.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, l));
    }
  }
  function nu(l) {
    return 'href="' + Mt(l) + '"';
  }
  function Iu(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Y0(l) {
    return J({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function nh(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Sn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[Sn] = !0, t.onload = t.onerror = Js.bind(null, t), lt(t, "link", e), Zl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function iu(l) {
    return '[src="' + Mt(l) + '"]';
  }
  function Pu(l) {
    return "script[async]" + l;
  }
  function B0(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + Mt(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Zl(a), a;
          var u = J({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Zl(a), lt(a, "style", u), Mi(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = nu(e.href);
          var n = l.querySelector(
            Iu(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Zl(n), n;
          a = Y0(e), (u = Yt.get(u)) && ms(a, u), n = (l.ownerDocument || l).createElement("link"), Zl(n);
          var i = n;
          return i._p = new Promise(function(c, f) {
            i.onload = c, i.onerror = f;
          }), lt(n, "link", a), t.state.loading |= 4, Mi(n, e.precedence, l), t.instance = n;
        case "script":
          return n = iu(e.src), (u = l.querySelector(
            Pu(n)
          )) ? (t.instance = u, Zl(u), u) : (a = e, (u = Yt.get(n)) && (a = J({}, e), ys(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Zl(u), lt(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Mi(a, e.precedence, l));
    return t.instance;
  }
  function Mi(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) n = c;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function ms(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function ys(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var pi = null;
  function G0(l, t, e) {
    if (pi === null) {
      var a = /* @__PURE__ */ new Map(), u = pi = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = pi, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[mu] || n[Fl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var c = a.get(i);
        c ? c.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function hs(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function ih(l, t, e) {
    if (e === 1 || t.itemProp != null) return !1;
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
  function X0(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Q0(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Z0(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function V0(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Z0(t), l.suspenseyImages.push(t)), l = sh.bind(l), t.decode().then(l, l));
  }
  function ch(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = nu(a.href), n = t.querySelector(
          Iu(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Zl(n);
          return;
        }
        n = t.ownerDocument || t, a = Y0(a), (u = Yt.get(u)) && ms(a, u), n = n.createElement("link"), Zl(n);
        var i = n;
        i._p = new Promise(function(c, f) {
          i.onload = c, i.onerror = f;
        }), lt(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = ln.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Ui = 0;
  function fh(l, t) {
    return l.stylesheets && l.count === 0 && Hi(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Hi(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Ui === 0 && (Ui = 62500 * Ay());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Hi(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Ui ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function L0(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Hi(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ln() {
    this.count--, L0(this);
  }
  function sh() {
    this.imgCount--, L0(this);
  }
  var Ri = null;
  function Hi(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Ri = /* @__PURE__ */ new Map(), t.forEach(oh, l), Ri = null, ln.call(l));
  }
  function oh(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Ri.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Ri.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), a = i);
        }
        a && e.set(null, a);
      }
      u = t.instance, i = u.getAttribute("data-precedence"), n = e.get(i) || a, n === a && e.set(null, u), e.set(i, u), this.count++, a = ln.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var cu = {
    $$typeof: Ul,
    Provider: null,
    Consumer: null,
    _currentValue: ne,
    _currentValue2: ne,
    _threadCount: 0
  };
  function rh(l, t, e, a, u, n, i, c, f) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Fi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Fi(0), this.hiddenUpdates = Fi(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function K0(l, t, e, a, u, n, i, c, f, m, g, E) {
    return l = new rh(
      l,
      t,
      e,
      i,
      f,
      m,
      g,
      E,
      c
    ), t = 1, n === !0 && (t |= 24), n = rt(3, null, null, t), l.current = n, n.stateNode = l, t = pc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, jc(n), l;
  }
  function w0(l) {
    return l ? (l = Ha, l) : Ha;
  }
  function J0(l, t, e, a, u, n) {
    u = w0(u), a.context === null ? a.context = u : a.pendingContext = u, a = Re(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = He(l, a, t), e !== null && (yt(e, l, t), Uu(e, l, t));
  }
  function W0(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function gs(l, t) {
    W0(l, t), (l = l.alternate) && W0(l, t);
  }
  function F0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = ta(l, 67108864);
      t !== null && yt(t, l, 67108864), gs(l, 67108864);
    }
  }
  function $0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Ot();
      t = $i(t);
      var e = ta(l, t);
      e !== null && yt(e, l, t), gs(l, t);
    }
  }
  var fu = !0;
  function dh(l, t, e, a) {
    var u = q.T;
    q.T = null;
    var n = V.p;
    try {
      V.p = 2, Ss(l, t, e, a);
    } finally {
      V.p = n, q.T = u;
    }
  }
  function vh(l, t, e, a) {
    var u = q.T;
    q.T = null;
    var n = V.p;
    try {
      V.p = 8, Ss(l, t, e, a);
    } finally {
      V.p = n, q.T = u;
    }
  }
  function Ss(l, t, e, a) {
    if (fu) {
      var u = bs(a);
      if (u === null)
        Pf(
          l,
          t,
          a,
          ji,
          e
        ), I0(l, a);
      else if (yh(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (I0(l, a), t & 4 && -1 < mh.indexOf(l)) {
        for (; u !== null; ) {
          var n = za(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = $e(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var f = 1 << 31 - St(i);
                      c.entanglements[1] |= f, i &= ~f;
                    }
                    ae(n), (rl & 6) === 0 && (bi = ht() + 500, Ju(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = ta(n, 2), c !== null && yt(c, n, 2), zi(), gs(n, 2);
            }
          if (n = bs(a), n === null && Pf(
            l,
            t,
            a,
            ji,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        Pf(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function bs(l) {
    return l = ac(l), Ts(l);
  }
  var ji = null;
  function Ts(l) {
    if (ji = null, l = ke(l), l !== null) {
      var t = K(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = w(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = B(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return ji = l, null;
  }
  function k0(l) {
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
          case xs:
            return 2;
          case qs:
            return 8;
          case vn:
          case Dv:
            return 32;
          case Ys:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Es = !1, Ke = null, we = null, Je = null, tn = /* @__PURE__ */ new Map(), en = /* @__PURE__ */ new Map(), We = [], mh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function I0(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Ke = null;
        break;
      case "dragenter":
      case "dragleave":
        we = null;
        break;
      case "mouseover":
      case "mouseout":
        Je = null;
        break;
      case "pointerover":
      case "pointerout":
        tn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        en.delete(t.pointerId);
    }
  }
  function an(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = za(t), t !== null && F0(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function yh(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Ke = an(
          Ke,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return we = an(
          we,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Je = an(
          Je,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return tn.set(
          n,
          an(
            tn.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, en.set(
          n,
          an(
            en.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function P0(l) {
    var t = ke(l.target);
    if (t !== null) {
      var e = K(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = w(e), t !== null) {
            l.blockedOn = t, Ls(l.priority, function() {
              $0(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = B(e), t !== null) {
            l.blockedOn = t, Ls(l.priority, function() {
              $0(e);
            });
            return;
          }
        } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function xi(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = bs(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        ec = a, e.target.dispatchEvent(a), ec = null;
      } else
        return t = za(e), t !== null && F0(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function lv(l, t, e) {
    xi(l) && e.delete(t);
  }
  function hh() {
    Es = !1, Ke !== null && xi(Ke) && (Ke = null), we !== null && xi(we) && (we = null), Je !== null && xi(Je) && (Je = null), tn.forEach(lv), en.forEach(lv);
  }
  function qi(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Es || (Es = !0, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      hh
    )));
  }
  var Yi = null;
  function tv(l) {
    Yi !== l && (Yi = l, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      function() {
        Yi === l && (Yi = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (Ts(a || e) === null)
              continue;
            break;
          }
          var n = za(e);
          n !== null && (l.splice(t, 3), t -= 3, tf(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function su(l) {
    function t(f) {
      return qi(f, l);
    }
    Ke !== null && qi(Ke, l), we !== null && qi(we, l), Je !== null && qi(Je, l), tn.forEach(t), en.forEach(t);
    for (var e = 0; e < We.length; e++) {
      var a = We[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < We.length && (e = We[0], e.blockedOn === null); )
      P0(e), e.blockedOn === null && We.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[ot] || null;
        if (typeof n == "function")
          i || tv(e);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[ot] || null)
              c = i.formAction;
            else if (Ts(u) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? e[a + 1] = c : (e.splice(a, 3), a -= 3), tv(e);
        }
      }
  }
  function ev() {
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
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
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
      var a = !1, u = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function zs(l) {
    this._internalRoot = l;
  }
  Bi.prototype.render = zs.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var e = t.current, a = Ot();
    J0(e, a, l, t, null, null);
  }, Bi.prototype.unmount = zs.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      J0(l.current, 2, null, l, null, null), zi(), t[Ea] = null;
    }
  };
  function Bi(l) {
    this._internalRoot = l;
  }
  Bi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Vs();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < We.length && t !== 0 && t < We[e].priority; e++) ;
      We.splice(e, 0, l), e === 0 && P0(l);
    }
  };
  var av = O.version;
  if (av !== "19.3.1")
    throw Error(
      r(
        527,
        av,
        "19.3.1"
      )
    );
  V.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(r(188)) : (l = Object.keys(l).join(","), Error(r(268, l)));
    return l = Sl(t), l = l !== null ? D(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var gh = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: q,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gi.isDisabled && Gi.supportsFiber)
      try {
        ru = Gi.inject(
          gh
        ), gt = Gi;
      } catch {
      }
  }
  return nn.createRoot = function(l, t) {
    if (!U(l)) throw Error(r(299));
    var e = !1, a = "", u = wr, n = Jr, i = Wr;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = K0(
      l,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      i,
      ev
    ), l[Ea] = t.current, If(l), new zs(t);
  }, nn.hydrateRoot = function(l, t, e) {
    if (!U(l)) throw Error(r(299));
    var a = !1, u = "", n = wr, i = Jr, c = Wr, f = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError), e.formState !== void 0 && (f = e.formState)), t = K0(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      f,
      n,
      i,
      c,
      ev
    ), t.context = w0(null), e = t.current, a = Ot(), a = $i(a), u = Re(a), u.callback = null, He(e, u, a), e = a, t.current.lanes = e, vu(t, e), ae(t), l[Ea] = t.current, If(l), new Bi(t);
  }, nn.version = "19.3.1", nn;
}
var vv;
function Dh() {
  if (vv) return Os.exports;
  vv = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (O) {
        console.error(O);
      }
  }
  return b(), Os.exports = Ah(), Os.exports;
}
var Ch = Dh();
const Mh = (b) => b.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Sv = (...b) => b.filter((O, _, r) => !!O && O.trim() !== "" && r.indexOf(O) === _).join(" ").trim();
var ph = {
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
const Uh = il.forwardRef(
  ({
    color: b = "currentColor",
    size: O = 24,
    strokeWidth: _ = 2,
    absoluteStrokeWidth: r,
    className: U = "",
    children: K,
    iconNode: w,
    ...B
  }, Z) => il.createElement(
    "svg",
    {
      ref: Z,
      ...ph,
      width: O,
      height: O,
      stroke: b,
      strokeWidth: r ? Number(_) * 24 / Number(O) : _,
      className: Sv("lucide", U),
      ...B
    },
    [
      ...w.map(([Sl, D]) => il.createElement(Sl, D)),
      ...Array.isArray(K) ? K : [K]
    ]
  )
);
const sn = (b, O) => {
  const _ = il.forwardRef(
    ({ className: r, ...U }, K) => il.createElement(Uh, {
      ref: K,
      iconNode: O,
      className: Sv(`lucide-${Mh(b)}`, r),
      ...U
    })
  );
  return _.displayName = `${b}`, _;
};
const Rh = sn("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const Hh = sn("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const jh = sn("CircleX", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
]);
const xh = sn("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
const qh = sn("Wallet", [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
]), st = {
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
}, Xi = "https://westbridge-wallet-presets.genuineflamingo3.chatgpt.site/presets", Ms = "westbridge-shared-presets:v1";
class fn extends Error {
  constructor(O, _) {
    super(O), this.retryable = _;
  }
  retryable;
}
async function mv(b, O) {
  const _ = new AbortController(), r = O.signal, U = () => _.abort();
  r?.aborted ? U() : r?.addEventListener("abort", U, { once: !0 });
  const K = window.setTimeout(U, 7e3);
  try {
    const w = await fetch(b, { ...O, cache: "no-store", signal: _.signal }), B = await w.clone().json().catch(() => null);
    if (!w.ok || B === null) {
      const Z = w.status === 408 || w.status === 429 || w.status >= 500 || w.ok;
      throw new fn(B?.error ?? "The shared preset library is unavailable.", Z);
    }
    return { response: w, value: B };
  } catch (w) {
    throw w instanceof fn ? w : new fn("The shared preset library is unavailable. Try again when online.", !0);
  } finally {
    window.clearTimeout(K), r?.removeEventListener("abort", U);
  }
}
async function bv(b, O) {
  try {
    return await mv(b, O);
  } catch (_) {
    if (!(_ instanceof fn) || !_.retryable || O.signal?.aborted || !navigator.onLine) throw _;
    return await new Promise((r) => window.setTimeout(r, 250)), mv(b, O);
  }
}
async function yv(b = "", O) {
  const _ = Xi + b;
  try {
    const { response: r, value: U } = await bv(_, { signal: O });
    try {
      await (await caches.open(Ms)).put(_, r);
    } catch {
    }
    return { value: U, cached: !1 };
  } catch (r) {
    if (!(r instanceof fn) || !r.retryable || O?.aborted) throw r;
    try {
      const U = await caches.match(_, { cacheName: Ms });
      if (U) return { value: await U.json(), cached: !0 };
    } catch {
    }
    throw r;
  }
}
async function Rs(b, O, _) {
  const r = O ? Xi + "/" + encodeURIComponent(O.id) : Xi, U = new Headers();
  _ && U.set("Content-Type", "application/json"), O && U.set("If-Match", '"' + O.revision + '"');
  const { value: K } = await bv(r, {
    method: b,
    headers: U,
    body: _ ? JSON.stringify(_) : void 0
  });
  try {
    const w = await caches.open(Ms);
    await Promise.all([w.delete(Xi), O && w.delete(r)]);
  } catch {
  }
  return K;
}
function Yh(b) {
  return Rs("POST", void 0, b);
}
function Bh(b, O) {
  return Rs("PUT", b, O);
}
function Gh(b) {
  return Rs("DELETE", b);
}
const Tv = "westbridge-wallet:profile:v1", Ev = 36e4, Xh = {
  name: st.student.name,
  reference: st.student.cards[0].reference
};
function Qh() {
  try {
    const b = localStorage.getItem(Tv);
    if (b) {
      const O = JSON.parse(b);
      if (typeof O?.name == "string" && O.name.trim() && typeof O.reference == "string" && O.reference.trim()) {
        const _ = typeof O.portrait == "string" && O.portrait.startsWith("data:image/jpeg;base64,") ? O.portrait : void 0;
        return { name: O.name, reference: O.reference, portrait: _ };
      }
    }
  } catch {
  }
  return Xh;
}
function Zh(b) {
  localStorage.setItem(Tv, JSON.stringify(b));
}
async function hv(b) {
  const O = URL.createObjectURL(b);
  try {
    const _ = new Image();
    _.src = O, await _.decode();
    const r = Math.min(1, 640 / Math.max(_.naturalWidth, _.naturalHeight)), U = document.createElement("canvas");
    U.width = Math.max(1, Math.round(_.naturalWidth * r)), U.height = Math.max(1, Math.round(_.naturalHeight * r));
    const K = U.getContext("2d");
    if (!K) throw new Error("Image processing unavailable");
    K.fillStyle = "#fff", K.fillRect(0, 0, U.width, U.height), K.drawImage(_, 0, 0, U.width, U.height);
    for (const w of [0.85, 0.72, 0.58, 0.44, 0.3]) {
      const B = U.toDataURL("image/jpeg", w);
      if (B.length <= Ev && B.startsWith("data:image/jpeg;base64,")) return B;
    }
    throw new Error("Could not resize the photo.");
  } finally {
    URL.revokeObjectURL(O);
  }
}
function Vh({ profile: b, onSave: O }) {
  const [_, r] = il.useState(b), [U, K] = il.useState(!1), [w, B] = il.useState(""), [Z, Sl] = il.useState([]), [D, S] = il.useState(""), [j, Nl] = il.useState("loading"), [ut, Gl] = il.useState(0), [ll, Dl] = il.useState(null), [Hl, Bt] = il.useState(null), [Dt, Ql] = il.useState(!1), [et, J] = il.useState(""), [tl, wl] = il.useState(!1), Jl = il.useRef(null), sl = U || tl, _l = Z.find((M) => M.id === D), Ct = j === "ready" && !!_l?.revision;
  il.useEffect(() => {
    const M = new AbortController(), W = () => Gl((Cl) => Cl + 1);
    return window.addEventListener("online", W), Nl("loading"), yv("", M.signal).then(({ value: Cl, cached: jl }) => {
      if (!M.signal.aborted) {
        if (!Array.isArray(Cl)) throw new Error("Invalid preset list.");
        Sl(Cl), Nl(jl ? "cached" : "ready");
      }
    }).catch(() => {
      M.signal.aborted || Nl("unavailable");
    }), () => {
      M.abort(), window.removeEventListener("online", W);
    };
  }, [ut]);
  async function ue(M) {
    const W = M.currentTarget.files?.[0];
    if (W) {
      M.currentTarget.value = "", B(""), K(!0);
      try {
        const Cl = await hv(W);
        r((jl) => ({ ...jl, portrait: Cl }));
      } catch {
        B("This photo could not be opened. Try a JPEG or PNG.");
      } finally {
        K(!1);
      }
    }
  }
  function Ul() {
    const M = _.name.trim(), W = _.reference.trim();
    if (!M || !W) {
      B("Enter a name and UIN.");
      return;
    }
    return { name: M, reference: W, portrait: _.portrait };
  }
  function C(M) {
    M.preventDefault();
    const W = Ul();
    if (!(sl || !W))
      try {
        O(W), B("Card saved on this device.");
      } catch {
        B("This browser could not save the card. Check that site storage is available.");
      }
  }
  async function G(M = !1) {
    if (!(sl || !_l)) {
      if (M && Hl?.id === D && Hl.revision === _l.revision) {
        J(Hl.label), Dl("edit"), Ql(!1), B("");
        return;
      }
      wl(!0);
      try {
        const { value: W, cached: Cl } = await yv("/" + encodeURIComponent(D));
        if (!W?.name || !W.reference) throw new Error("Could not read the preset details.");
        r({ name: W.name, reference: W.reference, portrait: W.portrait }), Bt({ id: D, label: W.label, revision: W.revision }), Ql(!1), M && !Cl && W.revision ? (J(W.label), Dl("edit"), B("")) : (Dl(null), B(Cl ? "Saved copy loaded. Tap Save changes to use it in your wallet." : "Preset loaded. Tap Save changes to use it in your wallet."));
      } catch (W) {
        B(W instanceof Error ? W.message : "Could not load the preset.");
      } finally {
        wl(!1);
      }
    }
  }
  async function Q() {
    const M = Ul();
    if (!M || sl) return;
    const W = ll === "edit" ? Hl : null;
    if (ll === "edit" && !W?.revision) return;
    const Cl = et.trim();
    if (!Cl) {
      B("Enter a preset name.");
      return;
    }
    wl(!0);
    try {
      let jl = M.portrait;
      if (!jl?.startsWith("data:image/jpeg;base64,") || jl.length > Ev) {
        const R = await fetch(jl ?? st.student.portrait);
        if (!R.ok) throw new Error("Could not read the card photo.");
        jl = await hv(await R.blob());
      }
      const o = { ...M, portrait: jl, label: Cl };
      let N;
      if (W)
        N = await Bh(W, o);
      else {
        const R = JSON.stringify(o);
        Jl.current?.payload !== R && (Jl.current = { payload: R, id: crypto.randomUUID() }), N = await Yh({ ...o, requestId: Jl.current.id }), Jl.current = null;
      }
      Sl((R) => [...R.filter((x) => x.id !== N.id), N].sort((x, ul) => x.label.localeCompare(ul.label))), S(N.id), Bt(N), Gl((R) => R + 1), Dl(null), J(""), B(W ? "Shared preset updated." : "Preset published. Anyone who opens the wallet can load it.");
    } catch (jl) {
      B(jl instanceof Error ? jl.message : "Could not publish the preset.");
    } finally {
      wl(!1);
    }
  }
  async function vl() {
    if (!(sl || !_l?.revision)) {
      wl(!0);
      try {
        await Gh(_l), Sl((M) => M.filter((W) => W.id !== D)), Hl?.id === D && Bt(null), S(""), Dl(null), Ql(!1), Gl((M) => M + 1), B("Shared preset deleted.");
      } catch (M) {
        B(M instanceof Error ? M.message : "Could not delete the preset.");
      } finally {
        wl(!1);
      }
    }
  }
  return /* @__PURE__ */ z.jsxs("form", { className: "card-editor", "aria-labelledby": "edit-card-title", onSubmit: C, children: [
    /* @__PURE__ */ z.jsx("h2", { id: "edit-card-title", children: "Edit student card" }),
    /* @__PURE__ */ z.jsxs("div", { className: "preset-picker", children: [
      /* @__PURE__ */ z.jsxs("label", { children: [
        /* @__PURE__ */ z.jsx("span", { children: "Student preset" }),
        /* @__PURE__ */ z.jsxs("select", { value: _l ? D : "", disabled: sl, onChange: (M) => {
          S(M.target.value), Dl(null), Ql(!1);
        }, children: [
          /* @__PURE__ */ z.jsx("option", { value: "", children: "Choose a preset" }),
          Z.length > 0 && /* @__PURE__ */ z.jsx("optgroup", { label: "Shared presets", children: Z.map((M) => /* @__PURE__ */ z.jsx("option", { value: M.id, children: M.label }, M.id)) })
        ] })
      ] }),
      /* @__PURE__ */ z.jsx("button", { className: "preset-button", type: "button", disabled: !_l || sl, onClick: () => G(), children: "Load preset" })
    ] }),
    /* @__PURE__ */ z.jsxs("div", { className: "preset-library-status", children: [
      /* @__PURE__ */ z.jsx(
        "button",
        {
          className: "card-photo-reset",
          type: "button",
          disabled: j === "loading" || sl,
          onClick: () => Gl((M) => M + 1),
          children: j === "loading" ? "Checking shared presets…" : "Refresh shared presets"
        }
      ),
      j === "cached" && /* @__PURE__ */ z.jsx("p", { className: "preset-note", children: "Showing the saved list. Previously loaded presets can open offline." }),
      j === "unavailable" && /* @__PURE__ */ z.jsx("p", { className: "preset-note", children: "Shared presets are unavailable right now. Try refreshing when online." }),
      j === "ready" && Z.length === 0 && /* @__PURE__ */ z.jsx("p", { className: "preset-note", children: "No shared presets yet." })
    ] }),
    _l && /* @__PURE__ */ z.jsxs("div", { className: "preset-actions", children: [
      /* @__PURE__ */ z.jsx(
        "button",
        {
          className: "preset-button",
          type: "button",
          disabled: !Ct || sl,
          onClick: () => G(!0),
          children: "Edit shared preset"
        }
      ),
      /* @__PURE__ */ z.jsx(
        "button",
        {
          className: "preset-button preset-delete",
          type: "button",
          disabled: !Ct || sl,
          onClick: () => {
            Ql(!0), Dl(null), B("");
          },
          children: "Delete preset"
        }
      )
    ] }),
    Dt && _l && /* @__PURE__ */ z.jsxs("div", { className: "preset-publisher", children: [
      /* @__PURE__ */ z.jsxs("p", { className: "preset-note", children: [
        "Delete “",
        _l.label,
        "” from the shared list for everyone?"
      ] }),
      /* @__PURE__ */ z.jsxs("div", { className: "preset-actions", children: [
        /* @__PURE__ */ z.jsx("button", { className: "preset-button preset-delete", type: "button", disabled: !Ct || sl, onClick: vl, children: "Confirm delete" }),
        /* @__PURE__ */ z.jsx("button", { className: "preset-button", type: "button", disabled: sl, onClick: () => Ql(!1), children: "Cancel" })
      ] })
    ] }),
    ll === "edit" && /* @__PURE__ */ z.jsxs("p", { className: "preset-note", children: [
      "Editing the shared preset “",
      Hl?.label,
      "”."
    ] }),
    /* @__PURE__ */ z.jsxs("label", { children: [
      /* @__PURE__ */ z.jsx("span", { children: "Name on card" }),
      /* @__PURE__ */ z.jsx(
        "input",
        {
          required: !0,
          maxLength: 80,
          value: _.name,
          disabled: tl,
          onChange: (M) => r({ ..._, name: M.target.value })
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
          disabled: tl,
          onChange: (M) => r({ ..._, reference: M.target.value })
        }
      )
    ] }),
    /* @__PURE__ */ z.jsxs("div", { className: "card-editor-photo", children: [
      /* @__PURE__ */ z.jsx("img", { src: _.portrait ?? st.student.portrait, alt: "Card photo preview", width: 56, height: 56 }),
      /* @__PURE__ */ z.jsxs("label", { children: [
        /* @__PURE__ */ z.jsx("span", { children: "Card photo" }),
        /* @__PURE__ */ z.jsx("input", { type: "file", accept: "image/*", disabled: sl, onChange: ue })
      ] })
    ] }),
    _.portrait && /* @__PURE__ */ z.jsx(
      "button",
      {
        className: "card-photo-reset",
        type: "button",
        disabled: sl,
        onClick: () => r({ ..._, portrait: void 0 }),
        children: "Use sample photo"
      }
    ),
    /* @__PURE__ */ z.jsxs("div", { className: "preset-actions", children: [
      /* @__PURE__ */ z.jsx("button", { className: "open-button", type: "submit", disabled: sl, children: "Save changes" }),
      /* @__PURE__ */ z.jsx(
        "button",
        {
          className: "preset-button",
          type: "button",
          disabled: sl,
          "aria-expanded": ll === "new",
          onClick: () => {
            Dl(ll === "new" ? null : "new"), J(""), Ql(!1), B("");
          },
          children: ll === "new" ? "Cancel publishing" : "Save as new preset"
        }
      )
    ] }),
    ll && /* @__PURE__ */ z.jsxs("div", { className: "preset-publisher", children: [
      /* @__PURE__ */ z.jsx("p", { className: "preset-note", children: "Anyone can see the name, UIN, and photo on a published preset. Use fictional sample data." }),
      /* @__PURE__ */ z.jsxs("label", { children: [
        /* @__PURE__ */ z.jsx("span", { children: "Preset name" }),
        /* @__PURE__ */ z.jsx("input", { maxLength: 60, value: et, disabled: sl, onChange: (M) => J(M.target.value) })
      ] }),
      /* @__PURE__ */ z.jsxs("div", { className: "preset-actions", children: [
        /* @__PURE__ */ z.jsx("button", { className: "open-button", type: "button", disabled: sl, onClick: Q, children: ll === "edit" ? "Save shared changes" : "Publish preset" }),
        ll === "edit" && /* @__PURE__ */ z.jsx(
          "button",
          {
            className: "preset-button",
            type: "button",
            disabled: sl,
            onClick: () => Dl(null),
            children: "Cancel editing"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ z.jsx("span", { role: "status", children: U ? "Preparing photo…" : tl ? "Working…" : w })
  ] });
}
const [ps, gv] = st.student.cards, cn = [
  { label: "Bus Pass" },
  { label: ps.label, card: ps },
  { label: "Meal Plan" },
  { label: "My Digital Business Card" },
  { label: gv.label, card: gv }
];
function zv() {
  return /* @__PURE__ */ z.jsx("span", { className: "university-emblem", "aria-hidden": "true", children: /* @__PURE__ */ z.jsx("img", { src: st.university.lettermark, alt: "" }) });
}
function Lh({ onClose: b }) {
  const { copy: O } = st;
  return /* @__PURE__ */ z.jsxs("header", { className: "wallet-header", children: [
    /* @__PURE__ */ z.jsx("h1", { id: "wallet-title", tabIndex: -1, children: O.walletTitle }),
    /* @__PURE__ */ z.jsx("button", { className: "close-button", type: "button", "aria-label": O.closeWallet, onClick: b, children: /* @__PURE__ */ z.jsx(jh, { size: 26, strokeWidth: 2.1, "aria-hidden": "true" }) })
  ] });
}
function Kh({ cardIndex: b, onChange: O }) {
  const { copy: _ } = st, [r, U] = il.useState(!1), K = il.useRef(null), w = il.useRef([]), B = il.useId();
  il.useLayoutEffect(() => {
    r && w.current[b]?.focus();
  }, [r, b]);
  function Z() {
    U(!1), K.current?.focus({ preventScroll: !0 });
  }
  function Sl(D) {
    if (D.key === "Escape" || D.key === "Tab") {
      D.key === "Escape" && D.preventDefault(), Z();
      return;
    }
    const S = w.current.indexOf(document.activeElement), j = cn.length - 1, Nl = {
      ArrowDown: Math.min(S + 1, j),
      ArrowUp: Math.max(S - 1, 0),
      Home: 0,
      End: j
    }[D.key];
    Nl !== void 0 && (D.preventDefault(), w.current[Nl]?.focus());
  }
  return /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
    r && /* @__PURE__ */ z.jsx("div", { className: "card-selector-scrim", onClick: Z, "aria-hidden": "true" }),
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
          "aria-controls": r ? B : void 0,
          onClick: () => U(!r),
          onKeyDown: (D) => {
            D.key === "ArrowDown" || D.key === "ArrowUp" ? (D.preventDefault(), U(!0), w.current[b]?.focus()) : r && D.key === "Escape" && (D.preventDefault(), Z());
          },
          children: [
            /* @__PURE__ */ z.jsx("span", { children: cn[b].label }),
            /* @__PURE__ */ z.jsx(Hh, { size: 19, strokeWidth: 2, "aria-hidden": "true" })
          ]
        }
      ),
      r && /* @__PURE__ */ z.jsx("ul", { className: "card-options", id: B, role: "listbox", "aria-label": _.cardSelector, onKeyDown: Sl, children: cn.map(({ label: D }, S) => /* @__PURE__ */ z.jsx("li", { role: "presentation", children: /* @__PURE__ */ z.jsxs(
        "button",
        {
          type: "button",
          role: "option",
          "aria-selected": S === b,
          tabIndex: -1,
          ref: (j) => {
            w.current[S] = j;
          },
          onClick: () => {
            O(S), Z();
          },
          children: [
            /* @__PURE__ */ z.jsx("span", { children: D }),
            S === b && /* @__PURE__ */ z.jsx(Rh, { size: 20, strokeWidth: 2, "aria-hidden": "true" })
          ]
        }
      ) }, D)) })
    ] })
  ] });
}
function wh() {
  return /* @__PURE__ */ z.jsx("div", { className: "diagonal-background", "aria-hidden": "true" });
}
function Jh({ customPortrait: b }) {
  const { portrait: O, portraitAlt: _ } = st.student;
  return /* @__PURE__ */ z.jsxs("div", { className: "portrait", children: [
    /* @__PURE__ */ z.jsx("div", { className: "portrait-ring", children: /* @__PURE__ */ z.jsx("img", { src: b ?? O, alt: b ? "Custom student portrait" : _, width: "640", height: "640" }) }),
    /* @__PURE__ */ z.jsx(zv, {})
  ] });
}
function Wh({ name: b }) {
  const { academicStatus: O } = st.student;
  return /* @__PURE__ */ z.jsxs("div", { className: "student-information", children: [
    /* @__PURE__ */ z.jsx("h2", { children: b }),
    /* @__PURE__ */ z.jsx("p", { children: O })
  ] });
}
function Fh() {
  const { copy: b } = st;
  return /* @__PURE__ */ z.jsx("img", { className: "services-code", src: b.servicesCode, alt: b.servicesCodeAlt, width: "136", height: "136" });
}
const $h = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }), kh = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });
function Ih() {
  const [b, O] = il.useState(() => /* @__PURE__ */ new Date());
  return il.useEffect(() => {
    let _;
    function r() {
      const U = /* @__PURE__ */ new Date();
      O(U), _ = window.setTimeout(r, 6e4 - U.getTime() % 6e4);
    }
    return r(), () => window.clearTimeout(_);
  }, []), /* @__PURE__ */ z.jsxs("time", { className: "display-timestamp", dateTime: b.toISOString(), children: [
    $h.format(b),
    " ",
    kh.format(b)
  ] });
}
function Ph({ reference: b, expires: O }) {
  const { copy: _ } = st;
  return /* @__PURE__ */ z.jsxs("div", { className: "reference-details", children: [
    /* @__PURE__ */ z.jsx(Ih, {}),
    /* @__PURE__ */ z.jsxs("div", { "aria-live": "polite", children: [
      /* @__PURE__ */ z.jsx("p", { className: "reference-number", children: b }),
      /* @__PURE__ */ z.jsxs("p", { className: "expiration", children: [
        _.expires,
        " ",
        /* @__PURE__ */ z.jsx("time", { dateTime: O, children: O })
      ] })
    ] })
  ] });
}
function l1() {
  const { copy: b } = st;
  return /* @__PURE__ */ z.jsxs("footer", { className: "wallet-footer", children: [
    /* @__PURE__ */ z.jsx("p", { children: b.disclaimer }),
    /* @__PURE__ */ z.jsxs("a", { href: b.contactUrl, target: "_blank", rel: "noopener noreferrer", children: [
      /* @__PURE__ */ z.jsx(xh, { size: 15, strokeWidth: 1.8, "aria-hidden": "true" }),
      /* @__PURE__ */ z.jsx("span", { children: b.contact })
    ] })
  ] });
}
function t1({ open: b, onClose: O, profile: _ }) {
  const r = il.useRef(null), U = il.useRef(null), [K, w] = il.useState(1), B = cn[K].card;
  return il.useLayoutEffect(() => {
    const Z = r.current;
    Z && (b && !Z.open ? (Z.showModal(), U.current && (U.current.scrollTop = 0), Z.querySelector("#wallet-title")?.focus({ preventScroll: !0 })) : !b && Z.open && Z.close());
  }, [b]), /* @__PURE__ */ z.jsxs(
    "dialog",
    {
      className: "wallet-modal",
      "aria-labelledby": "wallet-title",
      ref: r,
      onCancel: (Z) => {
        Z.preventDefault(), O();
      },
      children: [
        /* @__PURE__ */ z.jsx(Lh, { onClose: O }),
        /* @__PURE__ */ z.jsxs("div", { className: "wallet-content", ref: U, tabIndex: 0, role: "region", "aria-labelledby": "wallet-title", children: [
          B && /* @__PURE__ */ z.jsx(wh, {}),
          b && /* @__PURE__ */ z.jsx(Kh, { cardIndex: K, onChange: w }),
          B ? /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
            /* @__PURE__ */ z.jsx(Jh, { customPortrait: _.portrait }),
            /* @__PURE__ */ z.jsx(Wh, { name: _.name }),
            /* @__PURE__ */ z.jsx(Fh, {}),
            /* @__PURE__ */ z.jsx(Ph, { reference: B === ps ? _.reference : B.reference, expires: B.expires }),
            /* @__PURE__ */ z.jsx(l1, {})
          ] }) : /* @__PURE__ */ z.jsx("p", { className: "card-placeholder", children: st.copy.cardUnavailable })
        ] })
      ]
    }
  );
}
function e1() {
  const [b, O] = il.useState(!0), [_, r] = il.useState(Qh), U = il.useRef(null), { university: K, student: w, copy: B } = st, Z = new URLSearchParams(window.location.search).get("view") === "student-services", Sl = _.name === w.name ? w.givenName : _.name;
  return il.useLayoutEffect(() => {
    b || U.current?.focus({ preventScroll: !0 });
  }, [b]), /* @__PURE__ */ z.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ z.jsxs("main", { className: "dashboard", children: [
      /* @__PURE__ */ z.jsxs("div", { className: "dashboard-brand", children: [
        /* @__PURE__ */ z.jsx(zv, {}),
        /* @__PURE__ */ z.jsx("span", { children: K.name })
      ] }),
      Z ? /* @__PURE__ */ z.jsxs("div", { className: "dashboard-content", children: [
        /* @__PURE__ */ z.jsx("h1", { children: B.servicesTitle }),
        /* @__PURE__ */ z.jsx("p", { children: B.servicesDescription })
      ] }) : /* @__PURE__ */ z.jsxs("div", { className: "dashboard-content", children: [
        /* @__PURE__ */ z.jsxs("h1", { children: [
          B.dashboardGreeting,
          " ",
          Sl
        ] }),
        /* @__PURE__ */ z.jsxs("button", { ref: U, className: "open-button", type: "button", onClick: () => O(!0), children: [
          /* @__PURE__ */ z.jsx(qh, { size: 20, "aria-hidden": "true" }),
          B.openWallet
        ] }),
        !b && /* @__PURE__ */ z.jsx(Vh, { profile: _, onSave: (D) => {
          Zh(D), r(D);
        } })
      ] })
    ] }),
    !Z && /* @__PURE__ */ z.jsx(t1, { open: b, onClose: () => O(!1), profile: _ })
  ] });
}
Ch.createRoot(document.getElementById("root")).render(/* @__PURE__ */ z.jsx(e1, {}));
"serviceWorker" in navigator && window.addEventListener("load", async () => {
  try {
    await navigator.serviceWorker.register("./sw.js");
  } catch (b) {
    console.warn("Service worker registration failed:", b);
  }
});
