var zo = { exports: {} }, en = {};
var ld;
function s1() {
  if (ld) return en;
  ld = 1;
  var b = /* @__PURE__ */ Symbol.for("react.transitional.element"), C = /* @__PURE__ */ Symbol.for("react.fragment");
  function A(m, Y, L) {
    var cl = null;
    if (L !== void 0 && (cl = "" + L), Y.key !== void 0 && (cl = "" + Y.key), "key" in Y) {
      L = {};
      for (var I in Y)
        I !== "key" && (L[I] = Y[I]);
    } else L = Y;
    return Y = L.ref, {
      $$typeof: b,
      type: m,
      key: cl,
      ref: Y !== void 0 ? Y : null,
      props: L
    };
  }
  return en.Fragment = C, en.jsx = A, en.jsxs = A, en;
}
var td;
function v1() {
  return td || (td = 1, zo.exports = s1()), zo.exports;
}
var _ = v1(), _o = { exports: {} }, Q = {};
var ud;
function r1() {
  if (ud) return Q;
  ud = 1;
  var b = /* @__PURE__ */ Symbol.for("react.transitional.element"), C = /* @__PURE__ */ Symbol.for("react.portal"), A = /* @__PURE__ */ Symbol.for("react.fragment"), m = /* @__PURE__ */ Symbol.for("react.strict_mode"), Y = /* @__PURE__ */ Symbol.for("react.profiler"), L = /* @__PURE__ */ Symbol.for("react.consumer"), cl = /* @__PURE__ */ Symbol.for("react.context"), I = /* @__PURE__ */ Symbol.for("react.forward_ref"), K = /* @__PURE__ */ Symbol.for("react.suspense"), Tl = /* @__PURE__ */ Symbol.for("react.memo"), N = /* @__PURE__ */ Symbol.for("react.lazy"), S = /* @__PURE__ */ Symbol.for("react.activity"), R = /* @__PURE__ */ Symbol.for("react.view_transition"), bl = Symbol.iterator;
  function et(s) {
    return s === null || typeof s != "object" ? null : (s = bl && s[bl] || s["@@iterator"], typeof s == "function" ? s : null);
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
  }, yl = Object.assign, Tt = {};
  function nt(s, z, p) {
    this.props = s, this.context = z, this.refs = Tt, this.updater = p || Fl;
  }
  nt.prototype.isReactComponent = {}, nt.prototype.setState = function(s, z) {
    if (typeof s != "object" && typeof s != "function" && s != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, s, z, "setState");
  }, nt.prototype.forceUpdate = function(s) {
    this.updater.enqueueForceUpdate(this, s, "forceUpdate");
  };
  function wu() {
  }
  wu.prototype = nt.prototype;
  function xt(s, z, p) {
    this.props = s, this.context = z, this.refs = Tt, this.updater = p || Fl;
  }
  var Gt = xt.prototype = new wu();
  Gt.constructor = xt, yl(Gt, nt.prototype), Gt.isPureReactComponent = !0;
  var ft = Array.isArray;
  function w() {
  }
  var al = { H: null, A: null, T: null, S: null }, Xt = Object.prototype.hasOwnProperty;
  function Et(s, z, p) {
    var q = p.ref;
    return {
      $$typeof: b,
      type: s,
      key: z,
      ref: q !== void 0 ? q : null,
      props: p
    };
  }
  function bt(s, z) {
    return Et(s.type, z, s.props);
  }
  function it(s) {
    return typeof s == "object" && s !== null && s.$$typeof === b;
  }
  function gu(s) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + s.replace(/[=:]/g, function(p) {
      return z[p];
    });
  }
  var Wu = /\/+/g;
  function Hl(s, z) {
    return typeof s == "object" && s !== null && s.key != null ? gu("" + s.key) : z.toString(36);
  }
  function D(s) {
    switch (s.status) {
      case "fulfilled":
        return s.value;
      case "rejected":
        throw s.reason;
      default:
        switch (typeof s.status == "string" ? s.then(w, w) : (s.status = "pending", s.then(
          function(z) {
            s.status === "pending" && (s.status = "fulfilled", s.value = z);
          },
          function(z) {
            s.status === "pending" && (s.status = "rejected", s.reason = z);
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
  function x(s, z, p, q, ll) {
    var tl = typeof s;
    (tl === "undefined" || tl === "boolean") && (s = null);
    var el = !1;
    if (s === null) el = !0;
    else
      switch (tl) {
        case "bigint":
        case "string":
        case "number":
          el = !0;
          break;
        case "object":
          switch (s.$$typeof) {
            case b:
            case C:
              el = !0;
              break;
            case N:
              return el = s._init, x(
                el(s._payload),
                z,
                p,
                q,
                ll
              );
          }
      }
    if (el)
      return ll = ll(s), el = q === "" ? "." + Hl(s, 0) : q, ft(ll) ? (p = "", el != null && (p = el.replace(Wu, "$&/") + "/"), x(ll, z, p, "", function(tu) {
        return tu;
      })) : ll != null && (it(ll) && (ll = bt(
        ll,
        p + (ll.key == null || s && s.key === ll.key ? "" : ("" + ll.key).replace(
          Wu,
          "$&/"
        ) + "/") + el
      )), z.push(ll)), 1;
    el = 0;
    var H = q === "" ? "." : q + ":";
    if (ft(s))
      for (var X = 0; X < s.length; X++)
        q = s[X], tl = H + Hl(q, X), el += x(
          q,
          z,
          p,
          tl,
          ll
        );
    else if (X = et(s), typeof X == "function")
      for (s = X.call(s), X = 0; !(q = s.next()).done; )
        q = q.value, tl = H + Hl(q, X++), el += x(
          q,
          z,
          p,
          tl,
          ll
        );
    else if (tl === "object") {
      if (typeof s.then == "function")
        return x(
          D(s),
          z,
          p,
          q,
          ll
        );
      throw z = String(s), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return el;
  }
  function G(s, z, p) {
    if (s == null) return s;
    var q = [], ll = 0;
    return x(s, q, "", "", function(tl) {
      return z.call(p, tl, ll++);
    }), q;
  }
  function dl(s) {
    if (s._status === -1) {
      var z = s._result, p = z();
      p.then(
        function(q) {
          (s._status === 0 || s._status === -1) && (s._status = 1, s._result = q, p.status === void 0 && (p.status = "fulfilled", p.value = q));
        },
        function(q) {
          (s._status === 0 || s._status === -1) && (s._status = 2, s._result = q, p.status === void 0 && (p.status = "rejected", p.reason = q));
        }
      ), s._status === -1 && (s._status = 0, s._result = p);
    }
    if (s._status === 1) return s._result.default;
    throw s._result;
  }
  var fl = typeof reportError == "function" ? reportError : function(s) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof s == "object" && s !== null && typeof s.message == "string" ? String(s.message) : String(s),
        error: s
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", s);
      return;
    }
    console.error(s);
  };
  function Rt(s) {
    var z = al.T, p = {};
    p.types = z !== null ? z.types : null, al.T = p;
    try {
      var q = s(), ll = al.S;
      ll !== null && ll(p, q), typeof q == "object" && q !== null && typeof q.then == "function" && q.then(w, fl);
    } catch (tl) {
      fl(tl);
    } finally {
      z !== null && p.types !== null && (z.types = p.types), al.T = z;
    }
  }
  function lu(s) {
    var z = al.T;
    if (z !== null) {
      var p = z.types;
      p === null ? z.types = [s] : p.indexOf(s) === -1 && p.push(s);
    } else Rt(lu.bind(null, s));
  }
  var $u = {
    map: G,
    forEach: function(s, z, p) {
      G(
        s,
        function() {
          z.apply(this, arguments);
        },
        p
      );
    },
    count: function(s) {
      var z = 0;
      return G(s, function() {
        z++;
      }), z;
    },
    toArray: function(s) {
      return G(s, function(z) {
        return z;
      }) || [];
    },
    only: function(s) {
      if (!it(s))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return s;
    }
  };
  return Q.Activity = S, Q.Children = $u, Q.Component = nt, Q.Fragment = A, Q.Profiler = Y, Q.PureComponent = xt, Q.StrictMode = m, Q.Suspense = K, Q.ViewTransition = R, Q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = al, Q.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(s) {
      return al.H.useMemoCache(s);
    }
  }, Q.addTransitionType = lu, Q.cache = function(s) {
    return function() {
      return s.apply(null, arguments);
    };
  }, Q.cacheSignal = function() {
    return null;
  }, Q.cloneElement = function(s, z, p) {
    if (s == null)
      throw Error(
        "The argument must be a React element, but you passed " + s + "."
      );
    var q = yl({}, s.props), ll = s.key;
    if (z != null)
      for (tl in z.key !== void 0 && (ll = "" + z.key), z)
        !Xt.call(z, tl) || tl === "key" || tl === "__self" || tl === "__source" || tl === "ref" && z.ref === void 0 || (q[tl] = z[tl]);
    var tl = arguments.length - 2;
    if (tl === 1) q.children = p;
    else if (1 < tl) {
      for (var el = Array(tl), H = 0; H < tl; H++)
        el[H] = arguments[H + 2];
      q.children = el;
    }
    return Et(s.type, ll, q);
  }, Q.createContext = function(s) {
    return s = {
      $$typeof: cl,
      _currentValue: s,
      _currentValue2: s,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, s.Provider = s, s.Consumer = {
      $$typeof: L,
      _context: s
    }, s;
  }, Q.createElement = function(s, z, p) {
    var q, ll = {}, tl = null;
    if (z != null)
      for (q in z.key !== void 0 && (tl = "" + z.key), z)
        Xt.call(z, q) && q !== "key" && q !== "__self" && q !== "__source" && (ll[q] = z[q]);
    var el = arguments.length - 2;
    if (el === 1) ll.children = p;
    else if (1 < el) {
      for (var H = Array(el), X = 0; X < el; X++)
        H[X] = arguments[X + 2];
      ll.children = H;
    }
    if (s && s.defaultProps)
      for (q in el = s.defaultProps, el)
        ll[q] === void 0 && (ll[q] = el[q]);
    return Et(s, tl, ll);
  }, Q.createRef = function() {
    return { current: null };
  }, Q.forwardRef = function(s) {
    return { $$typeof: I, render: s };
  }, Q.isValidElement = it, Q.lazy = function(s) {
    return {
      $$typeof: N,
      _payload: { _status: -1, _result: s },
      _init: dl
    };
  }, Q.memo = function(s, z) {
    return {
      $$typeof: Tl,
      type: s,
      compare: z === void 0 ? null : z
    };
  }, Q.startTransition = Rt, Q.unstable_useCacheRefresh = function() {
    return al.H.useCacheRefresh();
  }, Q.use = function(s) {
    return al.H.use(s);
  }, Q.useActionState = function(s, z, p) {
    return al.H.useActionState(s, z, p);
  }, Q.useCallback = function(s, z) {
    return al.H.useCallback(s, z);
  }, Q.useContext = function(s) {
    return al.H.useContext(s);
  }, Q.useDebugValue = function() {
  }, Q.useDeferredValue = function(s, z) {
    return al.H.useDeferredValue(s, z);
  }, Q.useEffect = function(s, z) {
    return al.H.useEffect(s, z);
  }, Q.useEffectEvent = function(s) {
    return al.H.useEffectEvent(s);
  }, Q.useId = function() {
    return al.H.useId();
  }, Q.useImperativeHandle = function(s, z, p) {
    return al.H.useImperativeHandle(s, z, p);
  }, Q.useInsertionEffect = function(s, z) {
    return al.H.useInsertionEffect(s, z);
  }, Q.useLayoutEffect = function(s, z) {
    return al.H.useLayoutEffect(s, z);
  }, Q.useMemo = function(s, z) {
    return al.H.useMemo(s, z);
  }, Q.useOptimistic = function(s, z) {
    return al.H.useOptimistic(s, z);
  }, Q.useReducer = function(s, z, p) {
    return al.H.useReducer(s, z, p);
  }, Q.useRef = function(s) {
    return al.H.useRef(s);
  }, Q.useState = function(s) {
    return al.H.useState(s);
  }, Q.useSyncExternalStore = function(s, z, p) {
    return al.H.useSyncExternalStore(
      s,
      z,
      p
    );
  }, Q.useTransition = function() {
    return al.H.useTransition();
  }, Q.version = "19.3.1", Q;
}
var ad;
function Uo() {
  return ad || (ad = 1, _o.exports = r1()), _o.exports;
}
var _l = Uo(), Oo = { exports: {} }, nn = {}, No = { exports: {} }, Ao = {};
var ed;
function d1() {
  return ed || (ed = 1, (function(b) {
    function C(D, x) {
      var G = D.length;
      D.push(x);
      l: for (; 0 < G; ) {
        var dl = G - 1 >>> 1, fl = D[dl];
        if (0 < Y(fl, x))
          D[dl] = x, D[G] = fl, G = dl;
        else break l;
      }
    }
    function A(D) {
      return D.length === 0 ? null : D[0];
    }
    function m(D) {
      if (D.length === 0) return null;
      var x = D[0], G = D.pop();
      if (G !== x) {
        D[0] = G;
        l: for (var dl = 0, fl = D.length, Rt = fl >>> 1; dl < Rt; ) {
          var lu = 2 * (dl + 1) - 1, $u = D[lu], s = lu + 1, z = D[s];
          if (0 > Y($u, G))
            s < fl && 0 > Y(z, $u) ? (D[dl] = z, D[s] = G, dl = s) : (D[dl] = $u, D[lu] = G, dl = lu);
          else if (s < fl && 0 > Y(z, G))
            D[dl] = z, D[s] = G, dl = s;
          else break l;
        }
      }
      return x;
    }
    function Y(D, x) {
      var G = D.sortIndex - x.sortIndex;
      return G !== 0 ? G : D.id - x.id;
    }
    if (b.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var L = performance;
      b.unstable_now = function() {
        return L.now();
      };
    } else {
      var cl = Date, I = cl.now();
      b.unstable_now = function() {
        return cl.now() - I;
      };
    }
    var K = [], Tl = [], N = 1, S = null, R = 3, bl = !1, et = !1, Fl = !1, yl = !1, Tt = typeof setTimeout == "function" ? setTimeout : null, nt = typeof clearTimeout == "function" ? clearTimeout : null, wu = typeof setImmediate < "u" ? setImmediate : null;
    function xt(D) {
      for (var x = A(Tl); x !== null; ) {
        if (x.callback === null) m(Tl);
        else if (x.startTime <= D)
          m(Tl), x.sortIndex = x.expirationTime, C(K, x);
        else break;
        x = A(Tl);
      }
    }
    function Gt(D) {
      if (Fl = !1, xt(D), !et)
        if (A(K) !== null)
          et = !0, ft || (ft = !0, it());
        else {
          var x = A(Tl);
          x !== null && Hl(Gt, x.startTime - D);
        }
    }
    var ft = !1, w = -1, al = 5, Xt = -1;
    function Et() {
      return yl ? !0 : !(b.unstable_now() - Xt < al);
    }
    function bt() {
      if (yl = !1, ft) {
        var D = b.unstable_now();
        Xt = D;
        var x = !0;
        try {
          l: {
            et = !1, Fl && (Fl = !1, nt(w), w = -1), bl = !0;
            var G = R;
            try {
              t: {
                for (xt(D), S = A(K); S !== null && !(S.expirationTime > D && Et()); ) {
                  var dl = S.callback;
                  if (typeof dl == "function") {
                    S.callback = null, R = S.priorityLevel;
                    var fl = dl(
                      S.expirationTime <= D
                    );
                    if (D = b.unstable_now(), typeof fl == "function") {
                      S.callback = fl, xt(D), x = !0;
                      break t;
                    }
                    S === A(K) && m(K), xt(D);
                  } else m(K);
                  S = A(K);
                }
                if (S !== null) x = !0;
                else {
                  var Rt = A(Tl);
                  Rt !== null && Hl(
                    Gt,
                    Rt.startTime - D
                  ), x = !1;
                }
              }
              break l;
            } finally {
              S = null, R = G, bl = !1;
            }
            x = void 0;
          }
        } finally {
          x ? it() : ft = !1;
        }
      }
    }
    var it;
    if (typeof wu == "function")
      it = function() {
        wu(bt);
      };
    else if (typeof MessageChannel < "u") {
      var gu = new MessageChannel(), Wu = gu.port2;
      gu.port1.onmessage = bt, it = function() {
        Wu.postMessage(null);
      };
    } else
      it = function() {
        Tt(bt, 0);
      };
    function Hl(D, x) {
      w = Tt(function() {
        D(b.unstable_now());
      }, x);
    }
    b.unstable_IdlePriority = 5, b.unstable_ImmediatePriority = 1, b.unstable_LowPriority = 4, b.unstable_NormalPriority = 3, b.unstable_Profiling = null, b.unstable_UserBlockingPriority = 2, b.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, b.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : al = 0 < D ? Math.floor(1e3 / D) : 5;
    }, b.unstable_getCurrentPriorityLevel = function() {
      return R;
    }, b.unstable_next = function(D) {
      switch (R) {
        case 1:
        case 2:
        case 3:
          var x = 3;
          break;
        default:
          x = R;
      }
      var G = R;
      R = x;
      try {
        return D();
      } finally {
        R = G;
      }
    }, b.unstable_requestPaint = function() {
      yl = !0;
    }, b.unstable_runWithPriority = function(D, x) {
      switch (D) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          D = 3;
      }
      var G = R;
      R = D;
      try {
        return x();
      } finally {
        R = G;
      }
    }, b.unstable_scheduleCallback = function(D, x, G) {
      var dl = b.unstable_now();
      switch (typeof G == "object" && G !== null ? (G = G.delay, G = typeof G == "number" && 0 < G ? dl + G : dl) : G = dl, D) {
        case 1:
          var fl = -1;
          break;
        case 2:
          fl = 250;
          break;
        case 5:
          fl = 1073741823;
          break;
        case 4:
          fl = 1e4;
          break;
        default:
          fl = 5e3;
      }
      return fl = G + fl, D = {
        id: N++,
        callback: x,
        priorityLevel: D,
        startTime: G,
        expirationTime: fl,
        sortIndex: -1
      }, G > dl ? (D.sortIndex = G, C(Tl, D), A(K) === null && D === A(Tl) && (Fl ? (nt(w), w = -1) : Fl = !0, Hl(Gt, G - dl))) : (D.sortIndex = fl, C(K, D), et || bl || (et = !0, ft || (ft = !0, it()))), D;
    }, b.unstable_shouldYield = Et, b.unstable_wrapCallback = function(D) {
      var x = R;
      return function() {
        var G = R;
        R = x;
        try {
          return D.apply(this, arguments);
        } finally {
          R = G;
        }
      };
    };
  })(Ao)), Ao;
}
var nd;
function m1() {
  return nd || (nd = 1, No.exports = d1()), No.exports;
}
var Do = { exports: {} }, Ll = {};
var fd;
function y1() {
  if (fd) return Ll;
  fd = 1;
  var b = Uo();
  function C(N) {
    var S = "https://react.dev/errors/" + N;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var R = 2; R < arguments.length; R++)
        S += "&args[]=" + encodeURIComponent(arguments[R]);
    }
    return "Minified React error #" + N + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function A() {
  }
  var m = {
    d: {
      f: A,
      r: function() {
        throw Error(C(522));
      },
      D: A,
      C: A,
      L: A,
      m: A,
      X: A,
      S: A,
      M: A
    },
    p: 0,
    findDOMNode: null
  }, Y = /* @__PURE__ */ Symbol.for("react.portal"), L = /* @__PURE__ */ Symbol.for("react.recoverable"), cl = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function I(N, S, R) {
    var bl = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: Y,
      key: bl == null ? null : bl === cl ? cl : "" + bl,
      children: N,
      containerInfo: S,
      implementation: R
    };
  }
  var K = b.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Tl(N, S) {
    if (N === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return Ll.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = m, Ll.browser = function(N) {
    return { $$typeof: L, _reason: N };
  }, Ll.createPortal = function(N, S) {
    var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(C(299));
    return I(N, S, null, R);
  }, Ll.flushSync = function(N) {
    var S = K.T, R = m.p;
    try {
      if (K.T = null, m.p = 2, N) return N();
    } finally {
      K.T = S, m.p = R, m.d.f();
    }
  }, Ll.preconnect = function(N, S) {
    typeof N == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, m.d.C(N, S));
  }, Ll.prefetchDNS = function(N) {
    typeof N == "string" && m.d.D(N);
  }, Ll.preinit = function(N, S) {
    if (typeof N == "string" && S && typeof S.as == "string") {
      var R = S.as, bl = Tl(R, S.crossOrigin), et = typeof S.integrity == "string" ? S.integrity : void 0, Fl = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      R === "style" ? m.d.S(
        N,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: bl,
          integrity: et,
          fetchPriority: Fl
        }
      ) : R === "script" && m.d.X(N, {
        crossOrigin: bl,
        integrity: et,
        fetchPriority: Fl,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, Ll.preinitModule = function(N, S) {
    if (typeof N == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var R = Tl(
            S.as,
            S.crossOrigin
          );
          m.d.M(N, {
            crossOrigin: R,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && m.d.M(N);
  }, Ll.preload = function(N, S) {
    if (typeof N == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var R = S.as, bl = Tl(R, S.crossOrigin);
      m.d.L(N, R, {
        crossOrigin: bl,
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
        var R = Tl(S.as, S.crossOrigin);
        m.d.m(N, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: R,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else m.d.m(N);
  }, Ll.requestFormReset = function(N) {
    m.d.r(N);
  }, Ll.unstable_batchedUpdates = function(N, S) {
    return N(S);
  }, Ll.useFormState = function(N, S, R) {
    return K.H.useFormState(N, S, R);
  }, Ll.useFormStatus = function() {
    return K.H.useHostTransitionStatus();
  }, Ll.version = "19.3.1", Ll;
}
var id;
function h1() {
  if (id) return Do.exports;
  id = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (C) {
        console.error(C);
      }
  }
  return b(), Do.exports = y1(), Do.exports;
}
var cd;
function g1() {
  if (cd) return nn;
  cd = 1;
  var b = m1(), C = Uo(), A = h1();
  function m(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var u = 2; u < arguments.length; u++)
        t += "&args[]=" + encodeURIComponent(arguments[u]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function Y(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function L(l) {
    for (var t = l, u = t; u && !u.alternate; )
      t = u, (t.flags & 4098) !== 0 && (l = t.return), u = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function cl(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function I(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function K(l) {
    if (L(l) !== l)
      throw Error(m(188));
  }
  function Tl(l) {
    var t = l.alternate;
    if (!t) {
      if (t = L(l), t === null) throw Error(m(188));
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
          if (n === u) return K(e), l;
          if (n === a) return K(e), t;
          n = n.sibling;
        }
        throw Error(m(188));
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
          if (!f) throw Error(m(189));
        }
      }
      if (u.alternate !== a) throw Error(m(190));
    }
    if (u.tag !== 3) throw Error(m(188));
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
  function R(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function bl(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function et(l) {
    var t = [null, null], u = R(l);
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
  function yl(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(m(559));
    }
  }
  var Tt = null, nt = null;
  function wu(l, t, u) {
    return l === u ? !0 : l === t ? (Tt = l, !0) : !1;
  }
  function xt(l, t, u) {
    return l === u ? (nt = l, !1) : l === t ? (nt !== null && (Tt = l), !0) : !1;
  }
  function Gt(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function ft(l, t, u) {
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
  var w = Object.assign, al = /* @__PURE__ */ Symbol.for("react.element"), Xt = /* @__PURE__ */ Symbol.for("react.transitional.element"), Et = /* @__PURE__ */ Symbol.for("react.portal"), bt = /* @__PURE__ */ Symbol.for("react.fragment"), it = /* @__PURE__ */ Symbol.for("react.strict_mode"), gu = /* @__PURE__ */ Symbol.for("react.profiler"), Wu = /* @__PURE__ */ Symbol.for("react.consumer"), Hl = /* @__PURE__ */ Symbol.for("react.context"), D = /* @__PURE__ */ Symbol.for("react.forward_ref"), x = /* @__PURE__ */ Symbol.for("react.suspense"), G = /* @__PURE__ */ Symbol.for("react.suspense_list"), dl = /* @__PURE__ */ Symbol.for("react.memo"), fl = /* @__PURE__ */ Symbol.for("react.lazy"), Rt = /* @__PURE__ */ Symbol.for("react.activity"), lu = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), $u = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), s = /* @__PURE__ */ Symbol.for("react.view_transition"), z = /* @__PURE__ */ Symbol.for("react.recoverable"), p = Symbol.iterator;
  function q(l) {
    return l === null || typeof l != "object" ? null : (l = p && l[p] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var ll = /* @__PURE__ */ Symbol.for("react.client.reference");
  function tl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === ll ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case bt:
        return "Fragment";
      case gu:
        return "Profiler";
      case it:
        return "StrictMode";
      case x:
        return "Suspense";
      case G:
        return "SuspenseList";
      case Rt:
        return "Activity";
      case s:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Et:
          return "Portal";
        case Hl:
          return l.displayName || "Context";
        case Wu:
          return (l._context.displayName || "Context") + ".Consumer";
        case D:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case dl:
          return t = l.displayName || null, t !== null ? t : tl(l.type) || "Memo";
        case fl:
          t = l._payload, l = l._init;
          try {
            return tl(l(t));
          } catch {
          }
      }
    return null;
  }
  var el = Array.isArray, H = C.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = A.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, tu = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xf = [], Ta = -1;
  function Qt(l) {
    return { current: l };
  }
  function Bl(l) {
    0 > Ta || (l.current = Xf[Ta], Xf[Ta] = null, Ta--);
  }
  function hl(l, t) {
    Ta++, Xf[Ta] = l.current, l.current = t;
  }
  var Zt = Qt(null), se = Qt(null), Su = Qt(null), on = Qt(null);
  function sn(l, t) {
    switch (hl(Su, t), hl(se, l), hl(Zt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? or(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = or(t), l = sr(t, l);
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
    Bl(Zt), hl(Zt, l);
  }
  function Ea() {
    Bl(Zt), Bl(se), Bl(Su);
  }
  function Qf(l) {
    var t = l.memoizedState;
    t !== null && (ie._currentValue = t.memoizedState, hl(on, l)), t = Zt.current;
    var u = sr(t, l.type);
    t !== u && (hl(se, l), hl(Zt, u));
  }
  function vn(l) {
    se.current === l && (Bl(Zt), Bl(se)), on.current === l && (Bl(on), ie._currentValue = tu);
  }
  var Zf, Co;
  function Tu(l) {
    if (Zf === void 0)
      try {
        throw Error();
      } catch (u) {
        var t = u.stack.trim().match(/\n( *(at )?)/);
        Zf = t && t[1] || "", Co = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zf + l + Co;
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
                } catch (O) {
                  var v = O;
                }
                Reflect.construct(l, [], E);
              } else {
                try {
                  E.call();
                } catch (O) {
                  v = O;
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
              } catch (O) {
                v = O;
              }
              (E = l()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (O) {
            if (O && v && typeof O.stack == "string")
              return [O.stack, v.stack];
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
`), d = i.split(`
`);
        for (e = a = 0; a < c.length && !c[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; e < d.length && !d[e].includes(
          "DetermineComponentFrameRoot"
        ); )
          e++;
        if (a === c.length || e === d.length)
          for (a = c.length - 1, e = d.length - 1; 1 <= a && 0 <= e && c[a] !== d[e]; )
            e--;
        for (; 1 <= a && 0 <= e; a--, e--)
          if (c[a] !== d[e]) {
            if (a !== 1 || e !== 1)
              do
                if (a--, e--, 0 > e || c[a] !== d[e]) {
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
  function md(l, t) {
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
  function Ro(l) {
    try {
      var t = "", u = null;
      do
        t += md(l, u), u = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Kf = Object.prototype.hasOwnProperty, Jf = b.unstable_scheduleCallback, wf = b.unstable_cancelCallback, yd = b.unstable_shouldYield, hd = b.unstable_requestPaint, ct = b.unstable_now, gd = b.unstable_getCurrentPriorityLevel, Ho = b.unstable_ImmediatePriority, jo = b.unstable_UserBlockingPriority, rn = b.unstable_NormalPriority, Sd = b.unstable_LowPriority, po = b.unstable_IdlePriority, Td = b.log, Ed = b.unstable_setDisableYieldValue, ve = null, ot = null;
  function Eu(l) {
    if (typeof Td == "function" && Ed(l), ot && typeof ot.setStrictMode == "function")
      try {
        ot.setStrictMode(ve, l);
      } catch {
      }
  }
  var st = Math.clz32 ? Math.clz32 : _d, bd = Math.log, zd = Math.LN2;
  function _d(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (bd(l) / zd | 0) | 0;
  }
  var dn = 256, mn = 262144, yn = 4194304;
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
  function re(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function qo(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var u = l.entangledLanes;
    if (u !== 0)
      for (l = l.entanglements, u &= t; 0 < u; ) {
        var a = 31 - st(u), e = 1 << a;
        t |= l[a], u &= ~e;
      }
    return t;
  }
  function Od(l, t) {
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
  function Yo() {
    var l = yn;
    return yn <<= 1, (yn & 62914560) === 0 && (yn = 4194304), l;
  }
  function Wf(l) {
    for (var t = [], u = 0; 31 > u; u++) t.push(l);
    return t;
  }
  function de(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Nd(l, t, u, a, e, n) {
    var f = l.pendingLanes;
    l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0;
    var i = l.entanglements, c = l.expirationTimes, d = l.hiddenUpdates;
    for (u = f & ~u; 0 < u; ) {
      var g = 31 - st(u), E = 1 << g;
      i[g] = 0, c[g] = -1;
      var v = d[g];
      if (v !== null)
        for (d[g] = null, g = 0; g < v.length; g++) {
          var h = v[g];
          h !== null && (h.lane &= -536870913);
        }
      u &= ~E;
    }
    a !== 0 && Bo(l, a, 0), n !== 0 && e === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(f & ~t));
  }
  function Bo(l, t, u) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - st(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | u & 261930;
  }
  function xo(l, t) {
    var u = l.entangledLanes |= t;
    for (l = l.entanglements; u; ) {
      var a = 31 - st(u), e = 1 << a;
      e & t | l[a] & t && (l[a] |= t), u &= ~e;
    }
  }
  function Go(l, t) {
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
  function Xo() {
    var l = X.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : wr(l.type));
  }
  function Qo(l, t) {
    var u = X.p;
    try {
      return X.p = l, t();
    } finally {
      X.p = u;
    }
  }
  var uu = Math.random().toString(36).slice(2), xl = "__reactFiber$" + uu, kl = "__reactProps$" + uu, ba = "__reactContainer$" + uu, Zo = "__reactEvents$" + uu, Ad = "__reactListeners$" + uu, Dd = "__reactHandles$" + uu, Vo = "__reactResources$" + uu, me = "__reactMarker$" + uu, gn = "__reactLoad$" + uu;
  function Sn(l) {
    delete l[xl], delete l[kl], delete l[Ad], delete l[Dd];
  }
  function ku(l) {
    var t;
    if (t = l[xl]) return t;
    for (var u = l.parentNode; u; ) {
      if (t = u[ba] || u[xl]) {
        if (u = t.alternate, t.child !== null || u !== null && u.child !== null)
          for (l = Dr(l); l !== null; ) {
            if (u = l[xl]) return u;
            l = Dr(l);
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
  function ye(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(m(33));
  }
  function _a(l) {
    var t = l[Vo];
    return t || (t = l[Vo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function jl(l) {
    l[me] = !0;
  }
  function Lo(l) {
    l[gn] = void 0;
  }
  var Ko = /* @__PURE__ */ new Set(), Jo = {};
  function Iu(l, t) {
    Oa(l, t), Oa(l + "Capture", t);
  }
  function Oa(l, t) {
    for (Jo[l] = t, l = 0; l < t.length; l++)
      Ko.add(t[l]);
  }
  var Md = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), wo = {}, Wo = {};
  function Ud(l) {
    return Kf.call(Wo, l) ? !0 : Kf.call(wo, l) ? !1 : Md.test(l) ? Wo[l] = !0 : (wo[l] = !0, !1);
  }
  var ul = !1;
  function $o() {
    var l = ul;
    return ul = !1, l;
  }
  function Tn(l, t, u) {
    if (Ud(t))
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
  function Fo(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Cd(l, t, u) {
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
      var t = Fo(l) ? "checked" : "value";
      l._valueTracker = Cd(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function ko(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var u = t.getValue(), a = "";
    return l && (a = Fo(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== u ? (t.setValue(l), !0) : !1;
  }
  var Rd = /[\n"\\]/g;
  function zt(l) {
    return l.replace(
      Rd,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function If(l, t, u, a, e, n, f, i) {
    l.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.type = f : l.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + vt(t)) : l.value !== "" + vt(t) && (l.value = "" + vt(t)) : f !== "submit" && f !== "reset" || l.removeAttribute("value"), t != null ? f === "number" && l.value == t ? Pf(l, vt(l.value)) : Pf(l, vt(t)) : u != null ? Pf(l, vt(u)) : a != null && l.removeAttribute("value"), e == null && n != null && (l.defaultChecked = !!n), e != null && (l.checked = e && typeof e != "function" && typeof e != "symbol"), i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.name = "" + vt(i) : l.removeAttribute("name");
  }
  function Io(l, t, u, a, e, n, f, i) {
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
  function Na(l, t, u, a) {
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
  function Po(l, t, u) {
    if (t != null && (t = "" + vt(t), t !== l.value && (l.value = t), u == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = u != null ? "" + vt(u) : "";
  }
  function l0(l, t, u, a) {
    if (t == null) {
      if (a != null) {
        if (u != null) throw Error(m(92));
        if (el(a)) {
          if (1 < a.length) throw Error(m(93));
          a = a[0];
        }
        u = a;
      }
      u == null && (u = ""), t = u;
    }
    u = vt(t), l.defaultValue = u, a = l.textContent, a === u && a !== "" && a !== null && (l.value = a), kf(l);
  }
  function Aa(l, t) {
    if (t) {
      var u = l.firstChild;
      if (u && u === l.lastChild && u.nodeType === 3) {
        u.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Hd = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function t0(l, t, u) {
    var a = t.indexOf("--") === 0;
    u == null || typeof u == "boolean" || u === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, u) : typeof u != "number" || u === 0 || Hd.has(t) ? t === "float" ? l.cssFloat = u : l[t] = ("" + u).trim() : l[t] = u + "px";
  }
  function u0(l, t, u) {
    if (t != null && typeof t != "object")
      throw Error(m(62));
    if (l = l.style, u != null) {
      for (var a in u)
        !u.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", ul = !0);
      for (var e in t)
        a = t[e], t.hasOwnProperty(e) && u[e] !== a && (t0(l, e, a), ul = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && t0(l, n, t[n]);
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
  var jd = /* @__PURE__ */ new Map([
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
  ]), pd = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function bn(l) {
    return pd.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Vt() {
  }
  var ti = null;
  function ui(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Da = null, Ma = null;
  function a0(l) {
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
              'input[name="' + zt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < u.length; t++) {
              var a = u[t];
              if (a !== l && a.form === l.form) {
                var e = a[kl] || null;
                if (!e) throw Error(m(90));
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
              a = u[t], a.form === l.form && ko(a);
          }
          break l;
        case "textarea":
          Po(l, u.value, u.defaultValue);
          break l;
        case "select":
          t = u.value, t != null && Na(l, !!u.multiple, t, !1);
      }
    }
  }
  var ai = !1;
  function e0(l, t, u) {
    if (ai) return l(t, u);
    ai = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (ai = !1, (Da !== null || Ma !== null) && (zf(), Da && (t = Da, l = Ma, Ma = Da = null, a0(t), l)))
        for (t = 0; t < l.length; t++) a0(l[t]);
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
        m(231, t, typeof u)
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
  function n0() {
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
  function f0() {
    return !1;
  }
  function Jl(l) {
    function t(u, a, e, n, f) {
      this._reactName = u, this._targetInst = e, this.type = a, this.nativeEvent = n, this.target = f, this.currentTarget = null;
      for (var i in l)
        l.hasOwnProperty(i) && (u = l[i], this[i] = u ? u(n) : n[i]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? On : f0, this.isPropagationStopped = f0, this;
    }
    return w(t.prototype, {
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
  }, Nn = Jl(zu), Se = w({}, zu, { view: 0, detail: 0 }), qd = Jl(Se), fi, ii, Te, An = w({}, Se, {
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
  }), i0 = Jl(An), Yd = w({}, An, { dataTransfer: 0 }), Bd = Jl(Yd), xd = w({}, Se, { relatedTarget: 0 }), ci = Jl(xd), Gd = w({}, zu, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Xd = Jl(Gd), Qd = w({}, zu, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Zd = Jl(Qd), Vd = w({}, zu, { data: 0 }), c0 = Jl(Vd), Ld = {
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
  }, Kd = {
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
  }, Jd = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function wd(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Jd[l]) ? !!t[l] : !1;
  }
  function oi() {
    return wd;
  }
  var Wd = w({}, Se, {
    key: function(l) {
      if (l.key) {
        var t = Ld[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = _n(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Kd[l.keyCode] || "Unidentified" : "";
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
  }), $d = Jl(Wd), Fd = w({}, An, {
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
  }), o0 = Jl(Fd), kd = w({}, zu, { submitter: 0 }), Id = Jl(kd), Pd = w({}, Se, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: oi
  }), lm = Jl(Pd), tm = w({}, zu, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), um = Jl(tm), am = w({}, An, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), em = Jl(am), nm = w({}, zu, {
    newState: 0,
    oldState: 0,
    source: 0
  }), fm = Jl(nm), im = [9, 13, 27, 32], si = eu && "CompositionEvent" in window, Ee = null;
  eu && "documentMode" in document && (Ee = document.documentMode);
  var cm = eu && "TextEvent" in window && !Ee, s0 = eu && (!si || Ee && 8 < Ee && 11 >= Ee), v0 = " ", r0 = !1;
  function d0(l, t) {
    switch (l) {
      case "keyup":
        return im.indexOf(t.keyCode) !== -1;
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
  function m0(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Ua = !1;
  function om(l, t) {
    switch (l) {
      case "compositionend":
        return m0(t);
      case "keypress":
        return t.which !== 32 ? null : (r0 = !0, v0);
      case "textInput":
        return l = t.data, l === v0 && r0 ? null : l;
      default:
        return null;
    }
  }
  function sm(l, t) {
    if (Ua)
      return l === "compositionend" || !si && d0(l, t) ? (l = n0(), zn = ni = bu = null, Ua = !1, l) : null;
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
        return s0 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var vm = {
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
  function y0(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!vm[l.type] : t === "textarea";
  }
  function h0(l, t, u, a) {
    Da ? Ma ? Ma.push(a) : Ma = [a] : Da = a, t = Mf(t, "onChange"), 0 < t.length && (u = new Nn(
      "onChange",
      "change",
      null,
      u,
      a
    ), l.push({ event: u, listeners: t }));
  }
  var be = null, ze = null;
  function rm(l) {
    ar(l, 0);
  }
  function Dn(l) {
    var t = ye(l);
    if (ko(t)) return l;
  }
  function g0(l, t) {
    if (l === "change") return t;
  }
  var S0 = !1;
  if (eu) {
    var vi;
    if (eu) {
      var ri = "oninput" in document;
      if (!ri) {
        var T0 = document.createElement("div");
        T0.setAttribute("oninput", "return;"), ri = typeof T0.oninput == "function";
      }
      vi = ri;
    } else vi = !1;
    S0 = vi && (!document.documentMode || 9 < document.documentMode);
  }
  function E0() {
    be && (be.detachEvent("onpropertychange", b0), ze = be = null);
  }
  function b0(l) {
    if (l.propertyName === "value" && Dn(ze)) {
      var t = [];
      h0(
        t,
        ze,
        l,
        ui(l)
      ), e0(rm, t);
    }
  }
  function dm(l, t, u) {
    l === "focusin" ? (E0(), be = t, ze = u, be.attachEvent("onpropertychange", b0)) : l === "focusout" && E0();
  }
  function mm(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Dn(ze);
  }
  function ym(l, t) {
    if (l === "click") return Dn(t);
  }
  function hm(l, t) {
    if (l === "input" || l === "change")
      return Dn(t);
  }
  function gm(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var rt = typeof Object.is == "function" ? Object.is : gm;
  function _e(l, t) {
    if (rt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var u = Object.keys(l), a = Object.keys(t);
    if (u.length !== a.length) return !1;
    for (a = 0; a < u.length; a++) {
      var e = u[a];
      if (!Kf.call(t, e) || !rt(l[e], t[e]))
        return !1;
    }
    return !0;
  }
  function di(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function z0(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function _0(l, t) {
    var u = z0(l);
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
      u = z0(u);
    }
  }
  function O0(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? O0(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function N0(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = di(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var u = typeof t.contentWindow.location.href == "string";
      } catch {
        u = !1;
      }
      if (u) l = t.contentWindow;
      else break;
      t = di(l.document);
    }
    return t;
  }
  function mi(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var Sm = eu && "documentMode" in document && 11 >= document.documentMode, Ca = null, yi = null, Oe = null, hi = !1;
  function A0(l, t, u) {
    var a = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    hi || Ca == null || Ca !== di(a) || (a = Ca, "selectionStart" in a && mi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Oe && _e(Oe, a) || (Oe = a, a = Mf(yi, "onSelect"), 0 < a.length && (t = new Nn(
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
  }, gi = {}, D0 = {};
  eu && (D0 = document.createElement("div").style, "AnimationEvent" in window || (delete Ra.animationend.animation, delete Ra.animationiteration.animation, delete Ra.animationstart.animation), "TransitionEvent" in window || delete Ra.transitionend.transition);
  function la(l) {
    if (gi[l]) return gi[l];
    if (!Ra[l]) return l;
    var t = Ra[l], u;
    for (u in t)
      if (t.hasOwnProperty(u) && u in D0)
        return gi[l] = t[u];
    return l;
  }
  var M0 = la("animationend"), U0 = la("animationiteration"), C0 = la("animationstart"), Tm = la("transitionrun"), Em = la("transitionstart"), bm = la("transitioncancel"), R0 = la("transitionend"), H0 = /* @__PURE__ */ new Map(), Si = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Si.push("scrollEnd");
  function Ht(l, t) {
    H0.set(l, t), Iu(t, [l]);
  }
  var zm = 0;
  function nu(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Yt.identifierPrefix;
    var u = zm++;
    return l = "_" + l + "t_" + u.toString(32) + "_", t.autoName = l;
  }
  function j0(l) {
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
    return l = j0(l), t = j0(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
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
  }, _t = [], Ha = 0, Ti = 0;
  function Un() {
    for (var l = Ha, t = Ti = Ha = 0; t < l; ) {
      var u = _t[t];
      _t[t++] = null;
      var a = _t[t];
      _t[t++] = null;
      var e = _t[t];
      _t[t++] = null;
      var n = _t[t];
      if (_t[t++] = null, a !== null && e !== null) {
        var f = a.pending;
        f === null ? e.next = e : (e.next = f.next, f.next = e), a.pending = e;
      }
      n !== 0 && p0(u, e, n);
    }
  }
  function Cn(l, t, u, a) {
    _t[Ha++] = l, _t[Ha++] = t, _t[Ha++] = u, _t[Ha++] = a, Ti |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Ei(l, t, u, a) {
    return Cn(l, t, u, a), Rn(l);
  }
  function ta(l, t) {
    return Cn(l, null, null, t), Rn(l);
  }
  function p0(l, t, u) {
    l.lanes |= u;
    var a = l.alternate;
    a !== null && (a.lanes |= u);
    for (var e = !1, n = l.return; n !== null; )
      n.childLanes |= u, a = n.alternate, a !== null && (a.childLanes |= u), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (e = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, e && t !== null && (e = 31 - st(u), l = n.hiddenUpdates, a = l[e], a === null ? l[e] = [t] : a.push(t), t.lane = u | 536870912), n) : null;
  }
  function Rn(l) {
    if (50 < Je)
      throw Je = 0, bf = null, Error(m(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var ja = {};
  function _m(l, t, u, a) {
    this.tag = l, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Il(l, t, u, a) {
    return new _m(l, t, u, a);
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
  function q0(l, t) {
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
      f = ky(
        l,
        u,
        Zt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Rt:
          return l = Il(31, u, t, e), l.elementType = Rt, l.lanes = n, l;
        case bt:
          return ua(u.children, e, n, t);
        case it:
          f = 8, e |= 24;
          break;
        case gu:
          return l = Il(12, u, t, e | 2), l.elementType = gu, l.lanes = n, l;
        case x:
          return l = Il(13, u, t, e), l.elementType = x, l.lanes = n, l;
        case G:
          return l = Il(19, u, t, e), l.elementType = G, l.lanes = n, l;
        case lu:
        case s:
          return l = e | 32, l = Il(30, u, t, l), l.elementType = s, l.lanes = n, l.stateNode = {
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
              case D:
                f = 11;
                break l;
              case dl:
                f = 14;
                break l;
              case fl:
                f = 16, a = null;
                break l;
            }
          f = 29, u = Error(
            m(130, l === null ? "null" : typeof l, "")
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
  function Y0(l) {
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
  var B0 = /* @__PURE__ */ new WeakMap();
  function Ot(l, t) {
    if (typeof l == "object" && l !== null) {
      var u = B0.get(l);
      return u !== void 0 ? u : (t = {
        value: l,
        source: t,
        stack: Ro(t)
      }, B0.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Ro(t)
    };
  }
  var pa = [], qa = 0, jn = null, Ne = 0, Nt = [], At = 0, _u = null, Lt = 1, Kt = "";
  function cu(l, t) {
    pa[qa++] = Ne, pa[qa++] = jn, jn = l, Ne = t;
  }
  function x0(l, t, u) {
    Nt[At++] = Lt, Nt[At++] = Kt, Nt[At++] = _u, _u = l;
    var a = Lt;
    l = Kt;
    var e = 32 - st(a) - 1;
    a &= ~(1 << e), u += 1;
    var n = 32 - st(t) + e;
    if (30 < n) {
      var f = e - e % 5;
      n = (a & (1 << f) - 1).toString(32), a >>= f, e -= f, Lt = 1 << 32 - st(t) + e | u << e | a, Kt = n + l;
    } else
      Lt = 1 << n | u << e | a, Kt = l;
  }
  function pn(l) {
    l.return !== null && (cu(l, 1), x0(l, 1, 0));
  }
  function Oi(l) {
    for (; l === jn; )
      jn = pa[--qa], pa[qa] = null, Ne = pa[--qa], pa[qa] = null;
    for (; l === _u; )
      _u = Nt[--At], Nt[At] = null, Kt = Nt[--At], Nt[At] = null, Lt = Nt[--At], Nt[At] = null;
  }
  function G0(l, t) {
    Nt[At++] = Lt, Nt[At++] = Kt, Nt[At++] = _u, Lt = t.id, Kt = t.overflow, _u = l;
  }
  var pl = null, gl = null, J = !1, Ou = null, Dt = !1, Ni = Error(m(519));
  function Nu(l) {
    var t = Error(
      m(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ae(Ot(t, l)), Ni;
  }
  function X0(l) {
    var t = l.stateNode, u = l.type, a = l.memoizedProps;
    switch (t[xl] = l, t[kl] = a, u) {
      case "dialog":
        $("cancel", t), $("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        $("load", t);
        break;
      case "video":
      case "audio":
        for (u = 0; u < We.length; u++)
          $(We[u], t);
        break;
      case "source":
        $("error", t);
        break;
      case "img":
      case "image":
      case "link":
        $("error", t), $("load", t);
        break;
      case "details":
        $("toggle", t);
        break;
      case "input":
        $("invalid", t), Io(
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
        $("invalid", t);
        break;
      case "textarea":
        $("invalid", t), l0(t, a.value, a.defaultValue, a.children);
    }
    u = a.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || t.textContent === "" + u || a.suppressHydrationWarning === !0 || ir(t.textContent, u) ? (a.popover != null && ($("beforetoggle", t), $("toggle", t)), a.onScroll != null && $("scroll", t), a.onScrollEnd != null && $("scrollend", t), a.onClick != null && (t.onclick = Vt), t = !0) : t = !1, t || Nu(l, !0);
  }
  function qn(l) {
    for (pl = l.return; pl; )
      switch (pl.tag) {
        case 5:
        case 31:
        case 13:
          Dt = !1;
          return;
        case 27:
        case 3:
          Dt = !0;
          return;
        default:
          pl = pl.return;
      }
  }
  function Ya(l) {
    if (l !== pl) return !1;
    if (!J) return qn(l), J = !0, !1;
    var t = l.tag, u;
    if ((u = t !== 3 && t !== 27) && ((u = t === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || to(l.type, l.memoizedProps)), u = !u), u && gl && Nu(l), qn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(317));
      gl = Ar(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(317));
      gl = Ar(l);
    } else
      t === 27 ? (t = gl, Qu(l.type) ? (l = so, so = null, gl = l) : gl = t) : gl = pl ? Ut(l.stateNode.nextSibling) : null;
    return !0;
  }
  function aa() {
    gl = pl = null, J = !1;
  }
  function Ai() {
    var l = Ou;
    return l !== null && (tt === null ? tt = l : tt.push.apply(
      tt,
      l
    ), Ou = null), l;
  }
  function Ae(l) {
    Ou === null ? Ou = [l] : Ou.push(l);
  }
  var Di = Qt(null), ea = null, ou = null;
  function Au(l, t, u) {
    hl(Di, t._currentValue), t._currentValue = u;
  }
  function su(l) {
    l._currentValue = Di.current, Bl(Di);
  }
  function Yn(l, t, u) {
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
              n.lanes |= u, i = n.alternate, i !== null && (i.lanes |= u), Yn(
                n.return,
                u,
                l
              ), a || (f = null);
              break l;
            }
          n = i.next;
        }
      } else if (e.tag === 18) {
        if (f = e.return, f === null) throw Error(m(341));
        f.lanes |= u, n = f.alternate, n !== null && (n.lanes |= u), Yn(f, u, l), f = null;
      } else
        e.tag === 13 && e.memoizedState !== null && e.memoizedState.dehydrated === null ? (e.lanes |= u, f = e.alternate, f !== null && (f.lanes |= u), Yn(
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
        if (f === null) throw Error(m(387));
        if (f = f.memoizedProps, f !== null) {
          var i = e.type;
          rt(e.pendingProps.value, f.value) || (l !== null ? l.push(i) : l = [i]);
        }
      } else if (e === on.current) {
        if (f = e.alternate, f === null) throw Error(m(387));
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
  function Bn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!rt(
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
    return Q0(ea, l);
  }
  function xn(l, t) {
    return ea === null && fa(l), Q0(l, t);
  }
  function Q0(l, t) {
    var u = t._currentValue;
    if (t = { context: t, memoizedValue: u, next: null }, ou === null) {
      if (l === null) throw Error(m(308));
      ou = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else ou = ou.next = t;
    return u;
  }
  var Om = typeof AbortController < "u" ? AbortController : function() {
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
  }, Nm = b.unstable_scheduleCallback, Am = b.unstable_NormalPriority, Dl = {
    $$typeof: Hl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ui() {
    return {
      controller: new Om(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function De(l) {
    l.refCount--, l.refCount === 0 && Nm(Am, function() {
      l.controller.abort();
    });
  }
  function Z0(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var u = l.transitionTypes;
      for (u === null && (u = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        u.indexOf(a) === -1 && u.push(a);
      }
    }
  }
  var Me = null;
  function Dm(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Ue = null, Ci = 0, ia = 0, Ba = null;
  function Mm(l, t) {
    if (Ue === null) {
      var u = Ue = [];
      Ci = 0, ia = Jc(), Ba = {
        status: "pending",
        value: void 0,
        then: function(a) {
          u.push(a);
        }
      };
    }
    return Ci++, t.then(V0, V0), t;
  }
  function V0() {
    if (--Ci === 0 && (Me = null, Ue !== null)) {
      Ba !== null && (Ba.status = "fulfilled");
      var l = Ue;
      Ue = null, ia = 0, Ba = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Um(l, t) {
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
  var L0 = H.S;
  H.S = function(l, t) {
    if (Yv = ct(), typeof t == "object" && t !== null && typeof t.then == "function" && Mm(l, t), Me !== null)
      for (var u = te; u !== null; )
        Z0(u, Me), u = u.next;
    if (u = l.types, u !== null) {
      for (var a = te; a !== null; )
        Z0(a, u), a = a.next;
      if (ia !== 0) {
        a = Me, a === null && (a = Me = []);
        for (var e = 0; e < u.length; e++) {
          var n = u[e];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    L0 !== null && L0(l, t);
  };
  var ca = Qt(null);
  function Ri() {
    var l = ca.current;
    return l !== null ? l : ml.pooledCache;
  }
  function Gn(l, t) {
    t === null ? hl(ca, ca.current) : hl(ca, t.pool);
  }
  function K0() {
    var l = Ri();
    return l === null ? null : { parent: Dl._currentValue, pool: l };
  }
  var xa = Error(m(460)), Hi = Error(m(474)), Xn = Error(m(542)), Qn = { then: function() {
  } };
  function J0(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function w0(l, t, u) {
    switch (u = l[u], u === void 0 ? l.push(t) : u !== t && (t.then(Vt, Vt), t = u), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, $0(l), l === void 0 && !("reason" in t) ? Error(m(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Vt, Vt);
        else {
          if (l = ml, l !== null && 100 < l.shellSuspendCounter)
            throw Error(m(482));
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
            throw l = t.reason, $0(l), l;
        }
        throw sa = t, xa;
    }
  }
  function oa(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (u) {
      throw u !== null && typeof u == "object" && typeof u.then == "function" ? (sa = u, xa) : u;
    }
  }
  var sa = null;
  function W0() {
    if (sa === null) throw Error(m(459));
    var l = sa;
    return sa = null, l;
  }
  function $0(l) {
    if (l === xa || l === Xn)
      throw Error(m(483));
  }
  var Ga = null, Ce = 0;
  function Zn(l) {
    var t = Ce;
    return Ce += 1, Ga === null && (Ga = []), w0(Ga, l, t);
  }
  function Du(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Vn(l, t) {
    throw t.$$typeof === al ? Error(m(525)) : (l = Object.prototype.toString.call(t), Error(
      m(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function F0(l) {
    function t(r, o) {
      if (l) {
        var y = r.deletions;
        y === null ? (r.deletions = [o], r.flags |= 16) : y.push(o);
      }
    }
    function u(r, o) {
      if (!l) return null;
      for (; o !== null; )
        t(r, o), o = o.sibling;
      return null;
    }
    function a(r) {
      for (var o = /* @__PURE__ */ new Map(); r !== null; )
        r.key === null ? o.set(r.index, r) : o.set(r.key, r), r = r.sibling;
      return o;
    }
    function e(r, o) {
      return r = iu(r, o), r.index = 0, r.sibling = null, r;
    }
    function n(r, o, y) {
      return r.index = y, l ? (y = r.alternate, y !== null ? (y = y.index, y < o ? (r.flags |= 2, o) : y) : (r.flags |= 134217730, o)) : (r.flags |= 1048576, o);
    }
    function f(r) {
      return l && r.alternate === null && (r.flags |= 134217730), r;
    }
    function i(r, o, y, T) {
      return o === null || o.tag !== 6 ? (o = zi(y, r.mode, T), o.return = r, o) : (o = e(o, y), o.return = r, o);
    }
    function c(r, o, y, T) {
      var M = y.type;
      return M === bt ? (r = g(
        r,
        o,
        y.props.children,
        T,
        y.key
      ), Du(r, y), r) : o !== null && (o.elementType === M || typeof M == "object" && M !== null && M.$$typeof === fl && oa(M) === o.type) ? (o = e(o, y.props), Du(o, y), o.return = r, o) : (o = Hn(
        y.type,
        y.key,
        y.props,
        null,
        r.mode,
        T
      ), Du(o, y), o.return = r, o);
    }
    function d(r, o, y, T) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== y.containerInfo || o.stateNode.implementation !== y.implementation ? (o = _i(y, r.mode, T), o.return = r, o) : (o = e(o, y.children || []), o.return = r, o);
    }
    function g(r, o, y, T, M) {
      return o === null || o.tag !== 7 ? (o = ua(
        y,
        r.mode,
        T,
        M
      ), o.return = r, o) : (o = e(o, y), o.return = r, o);
    }
    function E(r, o, y) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = zi(
          "" + o,
          r.mode,
          y
        ), o.return = r, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case Xt:
            return y = Hn(
              o.type,
              o.key,
              o.props,
              null,
              r.mode,
              y
            ), Du(y, o), y.return = r, y;
          case Et:
            return o = _i(
              o,
              r.mode,
              y
            ), o.return = r, o;
          case fl:
            return o = oa(o), E(r, o, y);
        }
        if (el(o) || q(o))
          return o = ua(
            o,
            r.mode,
            y,
            null
          ), o.return = r, o;
        if (typeof o.then == "function")
          return E(r, Zn(o), y);
        if (o.$$typeof === Hl)
          return E(
            r,
            xn(r, o),
            y
          );
        Vn(r, o);
      }
      return null;
    }
    function v(r, o, y, T) {
      var M = o !== null ? o.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return M !== null ? null : i(r, o, "" + y, T);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Xt:
            return y.key === M ? c(r, o, y, T) : null;
          case Et:
            return y.key === M ? d(r, o, y, T) : null;
          case fl:
            return y = oa(y), v(r, o, y, T);
        }
        if (el(y) || q(y))
          return M !== null ? null : g(r, o, y, T, null);
        if (typeof y.then == "function")
          return v(
            r,
            o,
            Zn(y),
            T
          );
        if (y.$$typeof === Hl)
          return v(
            r,
            o,
            xn(r, y),
            T
          );
        Vn(r, y);
      }
      return null;
    }
    function h(r, o, y, T, M) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return r = r.get(y) || null, i(o, r, "" + T, M);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Xt:
            return r = r.get(
              T.key === null ? y : T.key
            ) || null, c(o, r, T, M);
          case Et:
            return r = r.get(
              T.key === null ? y : T.key
            ) || null, d(o, r, T, M);
          case fl:
            return T = oa(T), h(
              r,
              o,
              y,
              T,
              M
            );
        }
        if (el(T) || q(T))
          return r = r.get(y) || null, g(o, r, T, M, null);
        if (typeof T.then == "function")
          return h(
            r,
            o,
            y,
            Zn(T),
            M
          );
        if (T.$$typeof === Hl)
          return h(
            r,
            o,
            y,
            xn(o, T),
            M
          );
        Vn(o, T);
      }
      return null;
    }
    function O(r, o, y, T) {
      for (var M = null, k = null, j = o, B = o = 0, Cl = null; j !== null && B < y.length; B++) {
        j.index > B ? (Cl = j, j = null) : Cl = j.sibling;
        var P = v(
          r,
          j,
          y[B],
          T
        );
        if (P === null) {
          j === null && (j = Cl);
          break;
        }
        l && j && P.alternate === null && t(r, j), o = n(P, o, B), k === null ? M = P : k.sibling = P, k = P, j = Cl;
      }
      if (B === y.length)
        return u(r, j), J && cu(r, B), M;
      if (j === null) {
        for (; B < y.length; B++)
          j = E(r, y[B], T), j !== null && (o = n(
            j,
            o,
            B
          ), k === null ? M = j : k.sibling = j, k = j);
        return J && cu(r, B), M;
      }
      for (j = a(j); B < y.length; B++)
        Cl = h(
          j,
          r,
          B,
          y[B],
          T
        ), Cl !== null && (l && (P = Cl.alternate, P !== null && j.delete(P.key === null ? B : P.key)), o = n(
          Cl,
          o,
          B
        ), k === null ? M = Cl : k.sibling = Cl, k = Cl);
      return l && j.forEach(function(Ju) {
        return t(r, Ju);
      }), J && cu(r, B), M;
    }
    function U(r, o, y, T) {
      if (y == null) throw Error(m(151));
      for (var M = null, k = null, j = o, B = o = 0, Cl = null, P = y.next(); j !== null && !P.done; B++, P = y.next()) {
        j.index > B ? (Cl = j, j = null) : Cl = j.sibling;
        var Ju = v(r, j, P.value, T);
        if (Ju === null) {
          j === null && (j = Cl);
          break;
        }
        l && j && Ju.alternate === null && t(r, j), o = n(Ju, o, B), k === null ? M = Ju : k.sibling = Ju, k = Ju, j = Cl;
      }
      if (P.done)
        return u(r, j), J && cu(r, B), M;
      if (j === null) {
        for (; !P.done; B++, P = y.next())
          P = E(r, P.value, T), P !== null && (o = n(P, o, B), k === null ? M = P : k.sibling = P, k = P);
        return J && cu(r, B), M;
      }
      for (j = a(j); !P.done; B++, P = y.next())
        P = h(j, r, B, P.value, T), P !== null && (l && (Cl = P.alternate, Cl !== null && j.delete(
          Cl.key === null ? B : Cl.key
        )), o = n(P, o, B), k === null ? M = P : k.sibling = P, k = P);
      return l && j.forEach(function(o1) {
        return t(r, o1);
      }), J && cu(r, B), M;
    }
    function V(r, o, y, T) {
      if (typeof y == "object" && y !== null && y.type === bt && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Xt:
            l: {
              for (var M = y.key; o !== null; ) {
                if (o.key === M) {
                  if (M = y.type, M === bt) {
                    if (o.tag === 7) {
                      u(
                        r,
                        o.sibling
                      ), T = e(
                        o,
                        y.props.children
                      ), Du(T, y), T.return = r, r = T;
                      break l;
                    }
                  } else if (o.elementType === M || typeof M == "object" && M !== null && M.$$typeof === fl && oa(M) === o.type) {
                    u(
                      r,
                      o.sibling
                    ), T = e(o, y.props), Du(T, y), T.return = r, r = T;
                    break l;
                  }
                  u(r, o);
                  break;
                } else t(r, o);
                o = o.sibling;
              }
              y.type === bt ? (T = ua(
                y.props.children,
                r.mode,
                T,
                y.key
              ), Du(T, y), T.return = r, r = T) : (T = Hn(
                y.type,
                y.key,
                y.props,
                null,
                r.mode,
                T
              ), Du(T, y), T.return = r, r = T);
            }
            return f(r);
          case Et:
            l: {
              for (M = y.key; o !== null; ) {
                if (o.key === M)
                  if (o.tag === 4 && o.stateNode.containerInfo === y.containerInfo && o.stateNode.implementation === y.implementation) {
                    u(
                      r,
                      o.sibling
                    ), T = e(o, y.children || []), T.return = r, r = T;
                    break l;
                  } else {
                    u(r, o);
                    break;
                  }
                else t(r, o);
                o = o.sibling;
              }
              T = _i(y, r.mode, T), T.return = r, r = T;
            }
            return f(r);
          case fl:
            return y = oa(y), V(
              r,
              o,
              y,
              T
            );
        }
        if (el(y))
          return O(
            r,
            o,
            y,
            T
          );
        if (q(y)) {
          if (M = q(y), typeof M != "function") throw Error(m(150));
          return y = M.call(y), U(
            r,
            o,
            y,
            T
          );
        }
        if (typeof y.then == "function")
          return V(
            r,
            o,
            Zn(y),
            T
          );
        if (y.$$typeof === Hl)
          return V(
            r,
            o,
            xn(r, y),
            T
          );
        Vn(r, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, o !== null && o.tag === 6 ? (u(r, o.sibling), T = e(o, y), T.return = r, r = T) : (u(r, o), T = zi(y, r.mode, T), T.return = r, r = T), f(r)) : u(r, o);
    }
    return function(r, o, y, T) {
      try {
        Ce = 0;
        var M = V(
          r,
          o,
          y,
          T
        );
        return Ga = null, M;
      } catch (j) {
        if (j === xa || j === Xn) throw j;
        var k = Il(29, j, null, r.mode);
        return k.lanes = T, k.return = r, k;
      }
    };
  }
  var va = F0(!0), k0 = F0(!1), Mu = !1;
  function ji(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function pi(l, t) {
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
    if (a = a.shared, (nl & 2) !== 0) {
      var e = a.pending;
      return e === null ? t.next = t : (t.next = e.next, e.next = t), a.pending = t, t = Rn(l), p0(l, null, u), t;
    }
    return Cn(l, a, t, u), Rn(l);
  }
  function Re(l, t, u) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (u & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, xo(l, u);
    }
  }
  function qi(l, t) {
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
  var Yi = !1;
  function He() {
    if (Yi) {
      var l = Ba;
      if (l !== null) throw l;
    }
  }
  function je(l, t, u, a) {
    Yi = !1;
    var e = l.updateQueue;
    Mu = !1;
    var n = e.firstBaseUpdate, f = e.lastBaseUpdate, i = e.shared.pending;
    if (i !== null) {
      e.shared.pending = null;
      var c = i, d = c.next;
      c.next = null, f === null ? n = d : f.next = d, f = c;
      var g = l.alternate;
      g !== null && (g = g.updateQueue, i = g.lastBaseUpdate, i !== f && (i === null ? g.firstBaseUpdate = d : i.next = d, g.lastBaseUpdate = c));
    }
    if (n !== null) {
      var E = e.baseState;
      f = 0, g = d = c = null, i = n;
      do {
        var v = i.lane & -536870913, h = v !== i.lane;
        if (h ? (F & v) === v : (a & v) === v) {
          v !== 0 && v === ia && (Yi = !0), g !== null && (g = g.next = {
            lane: 0,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          });
          l: {
            var O = l, U = i;
            v = t;
            var V = u;
            switch (U.tag) {
              case 1:
                if (O = U.payload, typeof O == "function") {
                  E = O.call(V, E, v);
                  break l;
                }
                E = O;
                break l;
              case 3:
                O.flags = O.flags & -65537 | 128;
              case 0:
                if (O = U.payload, v = typeof O == "function" ? O.call(V, E, v) : O, v == null) break l;
                E = w({}, E, v);
                break l;
              case 2:
                Mu = !0;
            }
          }
          v = i.callback, v !== null && (l.flags |= 64, h && (l.flags |= 8192), h = e.callbacks, h === null ? e.callbacks = [v] : h.push(v));
        } else
          h = {
            lane: v,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null
          }, g === null ? (d = g = h, c = E) : g = g.next = h, f |= v;
        if (i = i.next, i === null) {
          if (i = e.shared.pending, i === null)
            break;
          h = i, i = h.next, h.next = null, e.lastBaseUpdate = h, e.shared.pending = null;
        }
      } while (!0);
      g === null && (c = E), e.baseState = c, e.firstBaseUpdate = d, e.lastBaseUpdate = g, n === null && (e.shared.lanes = 0), Bu |= f, l.lanes = f, l.memoizedState = E;
    }
  }
  function I0(l, t) {
    if (typeof l != "function")
      throw Error(m(191, l));
    l.call(t);
  }
  function P0(l, t) {
    var u = l.callbacks;
    if (u !== null)
      for (l.callbacks = null, l = 0; l < u.length; l++)
        I0(u[l], t);
  }
  var Ru = Qt(null), Ln = Qt(0);
  function ls(l, t) {
    l = yu, hl(Ln, l), hl(Ru, t), yu = l | t.baseLanes;
  }
  function Bi() {
    hl(Ln, yu), hl(Ru, Ru.current);
  }
  function xi() {
    yu = Ln.current, Bl(Ru), Bl(Ln);
  }
  var Xl = Qt(null), Kl = null;
  function Hu(l) {
    var t = l.alternate;
    hl(Ql, Ql.current & 1), hl(Xl, l), Kl === null && (t === null || Ru.current !== null || t.memoizedState !== null) && (Kl = l);
  }
  function Gi(l) {
    hl(Ql, Ql.current), hl(Xl, l), Kl === null && (Kl = l);
  }
  function ts(l) {
    l.tag === 22 ? (hl(Ql, Ql.current), hl(Xl, l), Kl === null && (Kl = l)) : ju();
  }
  function ju() {
    hl(Ql, Ql.current), hl(Xl, Xl.current);
  }
  function dt(l) {
    Bl(Xl), Kl === l && (Kl = null), Bl(Ql);
  }
  var Ql = Qt(0);
  function pe(l, t) {
    hl(Xl, Xl.current), hl(Ql, t);
  }
  function Xi(l) {
    Bl(Ql), Bl(Xl), Kl === l && (Kl = null);
  }
  function Kn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var u = t.memoizedState;
        if (u !== null && (u = u.dehydrated, u === null || co(u) || oo(u)))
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
  var vu = 0, Z = null, rl = null, Ml = null, Jn = !1, Xa = !1, ra = !1, wn = 0, qe = 0, Qa = null, Cm = 0;
  function Ol() {
    throw Error(m(321));
  }
  function Qi(l, t) {
    if (t === null) return !1;
    for (var u = 0; u < t.length && u < l.length; u++)
      if (!rt(l[u], t[u])) return !1;
    return !0;
  }
  function Zi(l, t, u, a, e, n) {
    return vu = n, Z = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, H.H = l === null || l.memoizedState === null ? xs : Gs, ra = !1, n = u(a, e), ra = !1, Xa && (n = as(
      t,
      u,
      a,
      e
    )), us(l), n;
  }
  function us(l) {
    H.H = lf;
    var t = rl !== null && rl.next !== null;
    if (vu = 0, Ml = rl = Z = null, Jn = !1, qe = 0, Qa = null, t) throw Error(m(300));
    l === null || Ul || (l = l.dependencies, l !== null && Bn(l) && (Ul = !0));
  }
  function as(l, t, u, a) {
    Z = l;
    var e = 0;
    do {
      if (Xa && (Qa = null), qe = 0, Xa = !1, 25 <= e) throw Error(m(301));
      if (e += 1, Ml = rl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      H.H = xm, n = t(u, a);
    } while (Xa);
    return n;
  }
  function Rm() {
    var l = H.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Ye(t) : t, l = l.useState()[0], (rl !== null ? rl.memoizedState : null) !== l && (Z.flags |= 1024), t;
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
    vu = 0, Ml = rl = Z = null, Xa = !1, qe = wn = 0, Qa = null;
  }
  function wl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ml === null ? Z.memoizedState = Ml = l : Ml = Ml.next = l, Ml;
  }
  function Al() {
    if (rl === null) {
      var l = Z.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = rl.next;
    var t = Ml === null ? Z.memoizedState : Ml.next;
    if (t !== null)
      Ml = t, rl = l;
    else {
      if (l === null)
        throw Z.alternate === null ? Error(m(467)) : Error(m(310));
      rl = l, l = {
        memoizedState: rl.memoizedState,
        baseState: rl.baseState,
        baseQueue: rl.baseQueue,
        queue: rl.queue,
        next: null
      }, Ml === null ? Z.memoizedState = Ml = l : Ml = Ml.next = l;
    }
    return Ml;
  }
  function Wn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ye(l) {
    var t = qe;
    return qe += 1, Qa === null && (Qa = []), l = w0(Qa, l, t), t = Z, (Ml === null ? t.memoizedState : Ml.next) === null && (t = t.alternate, H.H = t === null || t.memoizedState === null ? xs : Gs), l;
  }
  function $n(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Ye(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === Hl) return Gl(l);
    }
    throw Error(m(438, String(l)));
  }
  function Ji(l) {
    var t = null, u = Z.updateQueue;
    if (u !== null && (t = u.memoCache), t == null) {
      var a = Z.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(e) {
          return e.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), u === null && (u = Wn(), Z.updateQueue = u), u.memoCache = t, u = t.data[t.index], u === void 0)
      for (u = t.data[t.index] = Array(l), a = 0; a < l; a++)
        u[a] = $u;
    return t.index++, u;
  }
  function ru(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Fn(l) {
    var t = Al();
    return wi(t, rl, l);
  }
  function wi(l, t, u) {
    var a = l.queue;
    if (a === null) throw Error(m(311));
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
      var i = f = null, c = null, d = t, g = !1;
      do {
        var E = d.lane & -536870913;
        if (E !== d.lane ? (F & E) === E : (vu & E) === E) {
          var v = d.revertLane;
          if (v === 0)
            c !== null && (c = c.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null
            }), E === ia && (g = !0);
          else if ((vu & v) === v) {
            d = d.next, v === ia && (g = !0);
            continue;
          } else
            E = {
              lane: 0,
              revertLane: d.revertLane,
              gesture: null,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null
            }, c === null ? (i = c = E, f = n) : c = c.next = E, Z.lanes |= v, Bu |= v;
          E = d.action, ra && u(n, E), n = d.hasEagerState ? d.eagerState : u(n, E);
        } else
          v = {
            lane: E,
            revertLane: d.revertLane,
            gesture: d.gesture,
            action: d.action,
            hasEagerState: d.hasEagerState,
            eagerState: d.eagerState,
            next: null
          }, c === null ? (i = c = v, f = n) : c = c.next = v, Z.lanes |= E, Bu |= E;
        d = d.next;
      } while (d !== null && d !== t);
      if (c === null ? f = n : c.next = i, !rt(n, l.memoizedState) && (Ul = !0, g && (u = Ba, u !== null)))
        throw u;
      l.memoizedState = n, l.baseState = f, l.baseQueue = c, a.lastRenderedState = n;
    }
    return e === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function Wi(l) {
    var t = Al(), u = t.queue;
    if (u === null) throw Error(m(311));
    u.lastRenderedReducer = l;
    var a = u.dispatch, e = u.pending, n = t.memoizedState;
    if (e !== null) {
      u.pending = null;
      var f = e = e.next;
      do
        n = l(n, f.action), f = f.next;
      while (f !== e);
      rt(n, t.memoizedState) || (Ul = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), u.lastRenderedState = n;
    }
    return [n, a];
  }
  function es(l, t, u) {
    var a = Z, e = Al(), n = J;
    if (n) {
      if (u === void 0) throw Error(m(407));
      u = u();
    } else u = t();
    var f = !rt(
      (rl || e).memoizedState,
      u
    );
    if (f && (e.memoizedState = u, Ul = !0), e = e.queue, ki(is.bind(null, a, e, l), [
      l
    ]), l = e.getSnapshot !== t || f || Ml !== null && (Ml.memoizedState.tag & 1) !== 0, Za(
      l ? 9 : 8,
      { destroy: void 0 },
      fs.bind(null, a, e, u, t),
      null
    ), l) {
      if (a.flags |= 2048, ml === null) throw Error(m(349));
      n || (vu & 127) !== 0 || ns(a, t, u);
    }
    return u;
  }
  function ns(l, t, u) {
    l.flags |= 16384, l = { getSnapshot: t, value: u }, t = Z.updateQueue, t === null ? (t = Wn(), Z.updateQueue = t, t.stores = [l]) : (u = t.stores, u === null ? t.stores = [l] : u.push(l));
  }
  function fs(l, t, u, a) {
    t.value = u, t.getSnapshot = a, cs(t) && os(l);
  }
  function is(l, t, u) {
    return u(function() {
      cs(t) && os(l);
    });
  }
  function cs(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var u = t();
      return !rt(l, u);
    } catch {
      return !0;
    }
  }
  function os(l) {
    var t = ta(l, 2);
    t !== null && ut(t, l, 2);
  }
  function $i(l) {
    var t = wl();
    if (typeof l == "function") {
      var u = l;
      if (l = u(), ra) {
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
      lastRenderedReducer: ru,
      lastRenderedState: l
    }, t;
  }
  function ss(l, t, u, a) {
    return l.baseState = u, wi(
      l,
      rl,
      typeof a == "function" ? a : ru
    );
  }
  function Hm(l, t, u, a, e) {
    if (Pn(l)) throw Error(m(485));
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
      H.T !== null ? u(!0) : n.isTransition = !1, a(n), u = t.pending, u === null ? (n.next = t.pending = n, vs(t, n)) : (n.next = u.next, t.pending = u.next = n);
    }
  }
  function vs(l, t) {
    var u = t.action, a = t.payload, e = l.state;
    if (t.isTransition) {
      var n = H.T, f = {};
      f.types = n !== null ? n.types : null, H.T = f;
      try {
        var i = u(e, a), c = H.S;
        c !== null && c(f, i), rs(l, t, i);
      } catch (d) {
        Fi(l, t, d);
      } finally {
        n !== null && f.types !== null && (n.types = f.types), H.T = n;
      }
    } else
      try {
        n = u(e, a), rs(l, t, n);
      } catch (d) {
        Fi(l, t, d);
      }
  }
  function rs(l, t, u) {
    u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(
      function(a) {
        ds(l, t, a);
      },
      function(a) {
        return Fi(l, t, a);
      }
    ) : ds(l, t, u);
  }
  function ds(l, t, u) {
    t.status = "fulfilled", t.value = u, ms(t), l.state = u, t = l.pending, t !== null && (u = t.next, u === t ? l.pending = null : (u = u.next, t.next = u, vs(l, u)));
  }
  function Fi(l, t, u) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = u, ms(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function ms(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function ys(l, t) {
    return t;
  }
  function hs(l, t) {
    if (J) {
      var u = ml.formState;
      if (u !== null) {
        l: {
          var a = Z;
          if (J) {
            if (gl) {
              t: {
                for (var e = gl, n = Dt; e.nodeType !== 8; ) {
                  if (!n) {
                    e = null;
                    break t;
                  }
                  if (e = Ut(
                    e.nextSibling
                  ), e === null) {
                    e = null;
                    break t;
                  }
                }
                n = e.data, e = n === "F!" || n === "F" ? e : null;
              }
              if (e) {
                gl = Ut(
                  e.nextSibling
                ), a = e.data === "F!";
                break l;
              }
            }
            Nu(a);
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
      lastRenderedReducer: ys,
      lastRenderedState: t
    }, u.queue = a, u = qs.bind(
      null,
      Z,
      a
    ), a.dispatch = u, a = $i(!1), n = uc.bind(
      null,
      Z,
      !1,
      a.queue
    ), a = wl(), e = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = e, u = Hm.bind(
      null,
      Z,
      e,
      n,
      u
    ), e.dispatch = u, a.memoizedState = l, [t, u, !1];
  }
  function gs(l) {
    var t = Al();
    return Ss(t, rl, l);
  }
  function Ss(l, t, u) {
    if (t = wi(
      l,
      t,
      ys
    )[0], l = Fn(ru)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Ye(t);
      } catch (f) {
        throw f === xa ? Xn : f;
      }
    else a = t;
    t = Al();
    var e = t.queue, n = e.dispatch;
    return u !== t.memoizedState && (Z.flags |= 2048, Za(
      9,
      { destroy: void 0 },
      jm.bind(null, e, u),
      null
    )), [a, n, l];
  }
  function jm(l, t) {
    l.action = t;
  }
  function Ts(l) {
    var t = Al(), u = rl;
    if (u !== null)
      return Ss(t, u, l);
    Al(), t = t.memoizedState, u = Al();
    var a = u.queue.dispatch;
    return u.memoizedState = l, [t, a, !1];
  }
  function Za(l, t, u, a) {
    return l = { tag: l, create: u, deps: a, inst: t, next: null }, t = Z.updateQueue, t === null && (t = Wn(), Z.updateQueue = t), u = t.lastEffect, u === null ? t.lastEffect = l.next = l : (a = u.next, u.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Es() {
    return Al().memoizedState;
  }
  function kn(l, t, u, a) {
    var e = wl();
    Z.flags |= l, e.memoizedState = Za(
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
    rl !== null && a !== null && Qi(a, rl.memoizedState.deps) ? e.memoizedState = Za(t, n, u, a) : (Z.flags |= l, e.memoizedState = Za(
      1 | t,
      n,
      u,
      a
    ));
  }
  function bs(l, t) {
    kn(8390656, 8, l, t);
  }
  function ki(l, t) {
    In(2048, 8, l, t);
  }
  function pm(l) {
    Z.flags |= 4;
    var t = Z.updateQueue;
    if (t === null)
      t = Wn(), Z.updateQueue = t, t.events = [l];
    else {
      var u = t.events;
      u === null ? t.events = [l] : u.push(l);
    }
  }
  function zs(l) {
    var t = Al().memoizedState;
    return pm({ ref: t, nextImpl: l }), function() {
      if ((nl & 2) !== 0) throw Error(m(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function _s(l, t) {
    return In(4, 2, l, t);
  }
  function Os(l, t) {
    return In(4, 4, l, t);
  }
  function Ns(l, t) {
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
  function As(l, t, u) {
    u = u != null ? u.concat([l]) : null, In(4, 4, Ns.bind(null, t, l), u);
  }
  function Ii() {
  }
  function Ds(l, t) {
    var u = Al();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    return t !== null && Qi(t, a[1]) ? a[0] : (u.memoizedState = [l, t], l);
  }
  function Ms(l, t) {
    var u = Al();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    if (t !== null && Qi(t, a[1]))
      return a[0];
    if (a = l(), ra) {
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
    return u === void 0 || (vu & 1073741824) !== 0 && (F & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = u, l = xv(), Z.lanes |= l, Bu |= l, u);
  }
  function Us(l, t, u, a) {
    return rt(u, t) ? u : Ru.current !== null ? (l = Pi(l, u, a), rt(l, t) || (Ul = !0), l) : (vu & 106) === 0 || (vu & 1073741824) !== 0 && (F & 261930) === 0 ? (Ul = !0, l.memoizedState = u) : (l = xv(), Z.lanes |= l, Bu |= l, t);
  }
  function Cs(l, t, u, a, e) {
    var n = X.p;
    X.p = n !== 0 && 8 > n ? n : 8;
    var f = H.T, i = {};
    i.types = f !== null ? f.types : null, H.T = i, uc(l, !1, t, u);
    try {
      var c = e(), d = H.S;
      if (d !== null && d(i, c), c !== null && typeof c == "object" && typeof c.then == "function") {
        var g = Um(
          c,
          a
        );
        Be(
          l,
          t,
          g,
          gt(l)
        );
      } else
        Be(
          l,
          t,
          a,
          gt(l)
        );
    } catch (E) {
      Be(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: E },
        gt()
      );
    } finally {
      X.p = n, f !== null && i.types !== null && (f.types = i.types), H.T = f;
    }
  }
  function qm() {
  }
  function lc(l, t, u, a) {
    if (l.tag !== 5) throw Error(m(476));
    var e = Rs(l).queue;
    Cs(
      l,
      e,
      t,
      tu,
      u === null ? qm : function() {
        return Hs(l), u(a);
      }
    );
  }
  function Rs(l) {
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
        lastRenderedReducer: ru,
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
        lastRenderedReducer: ru,
        lastRenderedState: u
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Hs(l) {
    var t = Rs(l);
    t.next === null && (t = l.alternate.memoizedState), Be(
      l,
      t.next.queue,
      {},
      gt()
    );
  }
  function tc() {
    return Gl(ie);
  }
  function js() {
    return Al().memoizedState;
  }
  function ps() {
    return Al().memoizedState;
  }
  function Ym(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var u = gt();
          l = Uu(u);
          var a = Cu(t, l, u);
          a !== null && (ut(a, t, u), Re(a, t, u)), t = { cache: Ui() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Bm(l, t, u) {
    var a = gt();
    u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l) ? Ys(t, u) : (u = Ei(l, t, u, a), u !== null && (ut(u, l, a), Bs(u, t, a)));
  }
  function qs(l, t, u) {
    var a = gt();
    Be(l, t, u, a);
  }
  function Be(l, t, u, a) {
    var e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Pn(l)) Ys(t, e);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var f = t.lastRenderedState, i = n(f, u);
          if (e.hasEagerState = !0, e.eagerState = i, rt(i, f))
            return Cn(l, t, e, 0), ml === null && Un(), !1;
        } catch {
        }
      if (u = Ei(l, t, e, a), u !== null)
        return ut(u, l, a), Bs(u, t, a), !0;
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
      if (t) throw Error(m(479));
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
    return l === Z || t !== null && t === Z;
  }
  function Ys(l, t) {
    Xa = Jn = !0;
    var u = l.pending;
    u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t;
  }
  function Bs(l, t, u) {
    if ((u & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, xo(l, u);
    }
  }
  var lf = {
    readContext: Gl,
    use: $n,
    useCallback: Ol,
    useContext: Ol,
    useEffect: Ol,
    useImperativeHandle: Ol,
    useLayoutEffect: Ol,
    useInsertionEffect: Ol,
    useMemo: Ol,
    useReducer: Ol,
    useRef: Ol,
    useState: Ol,
    useDebugValue: Ol,
    useDeferredValue: Ol,
    useTransition: Ol,
    useSyncExternalStore: Ol,
    useId: Ol,
    useHostTransitionStatus: Ol,
    useFormState: Ol,
    useActionState: Ol,
    useOptimistic: Ol,
    useMemoCache: Ol,
    useCacheRefresh: Ol,
    useEffectEvent: Ol
  }, xs = {
    readContext: Gl,
    use: $n,
    useCallback: function(l, t) {
      return wl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Gl,
    useEffect: bs,
    useImperativeHandle: function(l, t, u) {
      u = u != null ? u.concat([l]) : null, kn(
        4194308,
        4,
        Ns.bind(null, t, l),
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
      if (ra) {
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
        if (ra) {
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
      }, a.queue = l, l = l.dispatch = Bm.bind(
        null,
        Z,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = wl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = $i(l);
      var t = l.queue, u = qs.bind(null, Z, t);
      return t.dispatch = u, [l.memoizedState, u];
    },
    useDebugValue: Ii,
    useDeferredValue: function(l, t) {
      var u = wl();
      return Pi(u, l, t);
    },
    useTransition: function() {
      var l = $i(!1);
      return l = Cs.bind(
        null,
        Z,
        l.queue,
        !0,
        !1
      ), wl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, u) {
      var a = Z, e = wl();
      if (J) {
        if (u === void 0)
          throw Error(m(407));
        u = u();
      } else {
        if (u = t(), ml === null)
          throw Error(m(349));
        (F & 127) !== 0 || ns(a, t, u);
      }
      e.memoizedState = u;
      var n = { value: u, getSnapshot: t };
      return e.queue = n, bs(is.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Za(
        9,
        { destroy: void 0 },
        fs.bind(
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
      if (J) {
        var u = Kt, a = Lt;
        u = (a & ~(1 << 32 - st(a) - 1)).toString(32) + u, t = "_" + t + "R_" + u, u = wn++, 0 < u && (t += "H" + u.toString(32)), t += "_";
      } else
        u = Cm++, t = "_" + t + "r_" + u.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: tc,
    useFormState: hs,
    useActionState: hs,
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
        Z,
        !0,
        u
      ), u.dispatch = t, [l, t];
    },
    useMemoCache: Ji,
    useCacheRefresh: function() {
      return wl().memoizedState = Ym.bind(
        null,
        Z
      );
    },
    useEffectEvent: function(l) {
      var t = wl(), u = { impl: l };
      return t.memoizedState = u, function() {
        if ((nl & 2) !== 0)
          throw Error(m(440));
        return u.impl.apply(void 0, arguments);
      };
    }
  }, Gs = {
    readContext: Gl,
    use: $n,
    useCallback: Ds,
    useContext: Gl,
    useEffect: ki,
    useImperativeHandle: As,
    useInsertionEffect: _s,
    useLayoutEffect: Os,
    useMemo: Ms,
    useReducer: Fn,
    useRef: Es,
    useState: function() {
      return Fn(ru);
    },
    useDebugValue: Ii,
    useDeferredValue: function(l, t) {
      var u = Al();
      return Us(
        u,
        rl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Fn(ru)[0], t = Al().memoizedState;
      return [
        typeof l == "boolean" ? l : Ye(l),
        t
      ];
    },
    useSyncExternalStore: es,
    useId: js,
    useHostTransitionStatus: tc,
    useFormState: gs,
    useActionState: gs,
    useOptimistic: function(l, t) {
      var u = Al();
      return ss(u, rl, l, t);
    },
    useMemoCache: Ji,
    useCacheRefresh: ps,
    useEffectEvent: zs
  }, xm = {
    readContext: Gl,
    use: $n,
    useCallback: Ds,
    useContext: Gl,
    useEffect: ki,
    useImperativeHandle: As,
    useInsertionEffect: _s,
    useLayoutEffect: Os,
    useMemo: Ms,
    useReducer: Wi,
    useRef: Es,
    useState: function() {
      return Wi(ru);
    },
    useDebugValue: Ii,
    useDeferredValue: function(l, t) {
      var u = Al();
      return rl === null ? Pi(u, l, t) : Us(
        u,
        rl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Wi(ru)[0], t = Al().memoizedState;
      return [
        typeof l == "boolean" ? l : Ye(l),
        t
      ];
    },
    useSyncExternalStore: es,
    useId: js,
    useHostTransitionStatus: tc,
    useFormState: Ts,
    useActionState: Ts,
    useOptimistic: function(l, t) {
      var u = Al();
      return rl !== null ? ss(u, rl, l, t) : (u.baseState = l, [l, u.queue.dispatch]);
    },
    useMemoCache: Ji,
    useCacheRefresh: ps,
    useEffectEvent: zs
  };
  function ac(l, t, u, a) {
    t = l.memoizedState, u = u(a, t), u = u == null ? t : w({}, t, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u);
  }
  var ec = {
    enqueueSetState: function(l, t, u) {
      l = l._reactInternals;
      var a = gt(), e = Uu(a);
      e.payload = t, u != null && (e.callback = u), t = Cu(l, e, a), t !== null && (ut(t, l, a), Re(t, l, a));
    },
    enqueueReplaceState: function(l, t, u) {
      l = l._reactInternals;
      var a = gt(), e = Uu(a);
      e.tag = 1, e.payload = t, u != null && (e.callback = u), t = Cu(l, e, a), t !== null && (ut(t, l, a), Re(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var u = gt(), a = Uu(u);
      a.tag = 2, t != null && (a.callback = t), t = Cu(l, a, u), t !== null && (ut(t, l, u), Re(t, l, u));
    }
  };
  function Xs(l, t, u, a, e, n, f) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, f) : t.prototype && t.prototype.isPureReactComponent ? !_e(u, a) || !_e(e, n) : !0;
  }
  function Qs(l, t, u, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(u, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(u, a), t.state !== l && ec.enqueueReplaceState(t, t.state, null);
  }
  function da(l, t) {
    var u = t;
    if ("ref" in t) {
      u = {};
      for (var a in t)
        a !== "ref" && (u[a] = t[a]);
    }
    if (l = l.defaultProps) {
      u === t && (u = w({}, u));
      for (var e in l)
        u[e] === void 0 && (u[e] = l[e]);
    }
    return u;
  }
  function Zs(l) {
    Mn(l);
  }
  function Vs(l) {
    console.error(l);
  }
  function Ls(l) {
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
  function Ks(l, t, u) {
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
  function Js(l) {
    return l = Uu(l), l.tag = 3, l;
  }
  function ws(l, t, u, a) {
    var e = u.type.getDerivedStateFromError;
    if (typeof e == "function") {
      var n = a.value;
      l.payload = function() {
        return e(n);
      }, l.callback = function() {
        Ks(t, u, a);
      };
    }
    var f = u.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (l.callback = function() {
      Ks(t, u, a), typeof e != "function" && (xu === null ? xu = /* @__PURE__ */ new Set([this]) : xu.add(this));
      var i = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: i !== null ? i : ""
      });
    });
  }
  function Gm(l, t, u, a, e) {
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
            return Kl === null ? _f() : u.alternate === null && Nl === 0 && (Nl = 3), u.flags &= -257, u.flags |= 65536, u.lanes = e, a === Qn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? u.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Vc(l, a, e)), !1;
          case 22:
            return u.flags |= 65536, a === Qn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, u.updateQueue = t) : (u = t.retryQueue, u === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : u.add(a)), Vc(l, a, e)), !1;
        }
        throw Error(m(435, u.tag));
      }
      return Vc(l, a, e), _f(), !1;
    }
    if (J)
      return t = Xl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = e, a !== Ni && (l = Error(m(422), { cause: a }), Ae(Ot(l, u)))) : (a !== Ni && (t = Error(m(423), {
        cause: a
      }), Ae(
        Ot(t, u)
      )), l = l.current.alternate, l.flags |= 65536, e &= -e, l.lanes |= e, a = Ot(a, u), e = nc(
        l.stateNode,
        a,
        e
      ), qi(l, e), Nl !== 4 && (Nl = 2)), !1;
    var n = Error(m(520), { cause: a });
    if (n = Ot(n, u), Ke === null ? Ke = [n] : Ke.push(n), Nl !== 4 && (Nl = 2), t === null) return !0;
    a = Ot(a, u), u = t;
    do {
      switch (u.tag) {
        case 3:
          return u.flags |= 65536, l = e & -e, u.lanes |= l, l = nc(u.stateNode, a, l), qi(u, l), !1;
        case 1:
          if (t = u.type, n = u.stateNode, (u.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (xu === null || !xu.has(n))))
            return u.flags |= 65536, e &= -e, u.lanes |= e, e = Js(e), ws(
              e,
              l,
              u,
              a
            ), qi(u, e), !1;
          break;
        case 22:
          if (u.memoizedState !== null)
            return u.flags |= 65536, !1;
      }
      u = u.return;
    } while (u !== null);
    return !1;
  }
  var fc = Error(m(461)), Ul = !1;
  function Rl(l, t, u, a) {
    t.child = l === null ? k0(t, null, u, a) : va(
      t,
      l.child,
      u,
      a
    );
  }
  function Ws(l, t, u, a, e) {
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
    ), i = Vi(), l !== null && !Ul ? (Li(l, t, e), du(l, t, e)) : (J && i && pn(t), t.flags |= 1, Rl(l, t, a, e), t.child);
  }
  function $s(l, t, u, a, e) {
    if (l === null) {
      var n = u.type;
      return typeof n == "function" && !bi(n) && n.defaultProps === void 0 && u.compare === null ? (t.tag = 15, t.type = n, Fs(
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
    if (n = l.child, !mc(l, e)) {
      var f = n.memoizedProps;
      if (u = u.compare, u = u !== null ? u : _e, u(f, a) && l.ref === t.ref)
        return du(l, t, e);
    }
    return t.flags |= 1, l = iu(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function Fs(l, t, u, a, e) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (_e(n, a) && l.ref === t.ref)
        if (Ul = !1, t.pendingProps = a = n, mc(l, e))
          (l.flags & 131072) !== 0 && (Ul = !0);
        else
          return t.lanes = l.lanes, du(l, t, e);
    }
    return ic(
      l,
      t,
      u,
      a,
      e
    );
  }
  function ks(l, t, u, a) {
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
        return Is(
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
        ), n !== null ? ls(t, n) : Bi(), ts(t);
      else
        return a = t.lanes = 536870912, Is(
          l,
          t,
          n !== null ? n.baseLanes | u : u,
          u,
          a
        );
    } else
      n !== null ? (Gn(t, n.cachePool), ls(t, n), ju(), t.memoizedState = null) : (l !== null && Gn(t, null), Bi(), ju());
    return Rl(l, t, e, u), t.child;
  }
  function xe(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Is(l, t, u, a, e) {
    var n = Ri();
    return n = n === null ? null : { parent: Dl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: u,
      cachePool: n
    }, l !== null && Gn(t, null), Bi(), ts(t), l !== null && na(l, t, a, !0), t.childLanes = e, null;
  }
  function uf(l, t) {
    return t = af(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Ps(l, t, u) {
    return va(t, l.child, null, u), l = uf(t, t.pendingProps), l.flags |= 2, dt(t), t.memoizedState = null, l;
  }
  function Xm(l, t, u) {
    var a = t.pendingProps, e = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (J) {
        if (a.mode === "hidden")
          return l = uf(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, xe(null, l);
        if (Gi(t), (l = gl) ? (l = Nr(
          l,
          Dt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: _u !== null ? { id: Lt, overflow: Kt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Y0(l), u.return = t, t.child = u, pl = t, gl = null)) : l = null, l === null) throw Nu(t);
        return t.lanes = 536870912, null;
      }
      return uf(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var f = n.dehydrated;
      if (Gi(t), e)
        if (t.flags & 256)
          t.flags &= -257, t = Ps(
            l,
            t,
            u
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(m(558));
      else if (Ul || na(l, t, u, !1), e = (u & l.childLanes) !== 0, Ul || e) {
        if (Ru.current === null) {
          if (a = ml, a !== null && (f = Go(a, u), f !== 0 && f !== n.retryLane))
            throw n.retryLane = f, ta(l, f), ut(a, l, f), fc;
          _f();
        }
        t = Ps(
          l,
          t,
          u
        );
      } else
        l = n.treeContext, gl = Ut(f.nextSibling), pl = t, J = !0, Ou = null, Dt = !1, l !== null && G0(t, l), t = uf(t, a), t.flags |= 134221824;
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
        throw Error(m(284));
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
    ), a = Vi(), l !== null && !Ul ? (Li(l, t, e), du(l, t, e)) : (J && a && pn(t), t.flags |= 1, Rl(l, t, u, e), t.child);
  }
  function lv(l, t, u, a, e, n) {
    return fa(t), t.updateQueue = null, u = as(
      t,
      a,
      u,
      e
    ), us(l), a = Vi(), l !== null && !Ul ? (Li(l, t, n), du(l, t, n)) : (J && a && pn(t), t.flags |= 1, Rl(l, t, u, n), t.child);
  }
  function tv(l, t, u, a, e) {
    if (fa(t), t.stateNode === null) {
      var n = ja, f = u.contextType;
      typeof f == "object" && f !== null && (n = Gl(f)), n = new u(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ec, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, ji(t), f = u.contextType, n.context = typeof f == "object" && f !== null ? Gl(f) : ja, n.state = t.memoizedState, f = u.getDerivedStateFromProps, typeof f == "function" && (ac(
        t,
        u,
        f,
        a
      ), n.state = t.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (f = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), f !== n.state && ec.enqueueReplaceState(n, n.state, null), je(t, a, n, e), He(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var i = t.memoizedProps, c = da(u, i);
      n.props = c;
      var d = n.context, g = u.contextType;
      f = ja, typeof g == "object" && g !== null && (f = Gl(g));
      var E = u.getDerivedStateFromProps;
      g = typeof E == "function" || typeof n.getSnapshotBeforeUpdate == "function", i = t.pendingProps !== i, g || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i || d !== f) && Qs(
        t,
        n,
        a,
        f
      ), Mu = !1;
      var v = t.memoizedState;
      n.state = v, je(t, a, n, e), He(), d = t.memoizedState, i || v !== d || Mu ? (typeof E == "function" && (ac(
        t,
        u,
        E,
        a
      ), d = t.memoizedState), (c = Mu || Xs(
        t,
        u,
        c,
        a,
        v,
        d,
        f
      )) ? (g || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = d), n.props = a, n.state = d, n.context = f, a = c) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, pi(l, t), f = t.memoizedProps, g = da(u, f), n.props = g, E = t.pendingProps, v = n.context, d = u.contextType, c = ja, typeof d == "object" && d !== null && (c = Gl(d)), i = u.getDerivedStateFromProps, (d = typeof i == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f !== E || v !== c) && Qs(
        t,
        n,
        a,
        c
      ), Mu = !1, v = t.memoizedState, n.state = v, je(t, a, n, e), He();
      var h = t.memoizedState;
      f !== E || v !== h || Mu || l !== null && l.dependencies !== null && Bn(l.dependencies) ? (typeof i == "function" && (ac(
        t,
        u,
        i,
        a
      ), h = t.memoizedState), (g = Mu || Xs(
        t,
        u,
        g,
        a,
        v,
        h,
        c
      ) || l !== null && l.dependencies !== null && Bn(l.dependencies)) ? (d || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, h, c), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        h,
        c
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = h), n.props = a, n.state = h, n.context = c, a = g) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Va(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, u = a && typeof u.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = va(
      t,
      l.child,
      null,
      e
    ), t.child = va(
      t,
      null,
      u,
      e
    )) : Rl(l, t, u, e), t.memoizedState = n.state, l = t.child) : l = du(
      l,
      t,
      e
    ), l;
  }
  function uv(l, t, u, a) {
    return aa(), t.flags |= 256, Rl(l, t, u, a), t.child;
  }
  var cc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function oc(l) {
    return { baseLanes: l, cachePool: K0() };
  }
  function sc(l, t, u) {
    return l = l !== null ? l.childLanes & ~u : 0, t && (l |= ht), l;
  }
  function av(l, t, u) {
    var a = t.pendingProps, e = !1, n = (t.flags & 128) !== 0, f;
    if ((f = n) || (f = l !== null && l.memoizedState === null ? !1 : (Ql.current & 2) !== 0), f && (e = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (J) {
        if (e ? Hu(t) : ju(), (l = gl) ? (l = Nr(
          l,
          Dt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: _u !== null ? { id: Lt, overflow: Kt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Y0(l), u.return = t, t.child = u, pl = t, gl = null)) : l = null, l === null) throw Nu(t);
        return oo(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, e ? (ju(), e = t.mode, n = af(
        { mode: "hidden", children: n },
        e
      ), a = ua(
        a,
        e,
        u,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = oc(u), a.childLanes = sc(
        l,
        f,
        u
      ), t.memoizedState = cc, xe(null, a)) : (Hu(t), vc(t, n));
    }
    var i = l.memoizedState;
    if (i !== null) {
      var c = i.dehydrated;
      if (c !== null)
        return Qm(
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
    return e ? (ju(), e = a.fallback, n = t.mode, i = l.child, c = i.sibling, a = iu(i, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = i.subtreeFlags & 1206910976, c !== null ? e = iu(c, e) : (e = ua(
      e,
      n,
      u,
      null
    ), e.flags |= 2), e.return = t, a.return = t, a.sibling = e, t.child = a, xe(null, a), a = t.child, e = l.child.memoizedState, e === null ? e = oc(u) : (n = e.cachePool, n !== null ? (i = Dl._currentValue, n = n.parent !== i ? { parent: i, pool: i } : n) : n = K0(), e = {
      baseLanes: e.baseLanes | u,
      cachePool: n
    }), a.memoizedState = e, a.childLanes = sc(
      l,
      f,
      u
    ), t.memoizedState = cc, xe(l.child, a)) : (Hu(t), u = l.child, l = u.sibling, u = iu(u, {
      mode: "visible",
      children: a.children
    }), u.return = t, u.sibling = null, l !== null && (f = t.deletions, f === null ? (t.deletions = [l], t.flags |= 16) : f.push(l)), t.child = u, t.memoizedState = null, u);
  }
  function vc(l, t) {
    return t = af(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function af(l, t) {
    return l = Il(22, l, null, t), l.lanes = 0, l;
  }
  function ef(l, t, u) {
    return va(t, l.child, null, u), l = vc(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Qm(l, t, u, a, e, n, f, i) {
    if (u)
      return t.flags & 256 ? (Hu(t), t.flags &= -257, ef(
        l,
        t,
        i
      )) : t.memoizedState !== null ? (ju(), t.child = l.child, t.flags |= 128, null) : (ju(), n = e.fallback, f = t.mode, e = af(
        { mode: "visible", children: e.children },
        f
      ), n = ua(
        n,
        f,
        i,
        null
      ), n.flags |= 2, e.return = t, n.return = t, e.sibling = n, t.child = e, va(t, l.child, null, i), e = t.child, e.memoizedState = oc(i), e.childLanes = sc(
        l,
        a,
        i
      ), t.memoizedState = cc, xe(null, e));
    if (Hu(t), oo(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var c = a.dgst;
      return a = c, a !== "" && (e = Error(m(419)), e.stack = "", e.digest = a, Ae({ value: e, source: null, stack: null })), ef(
        l,
        t,
        i
      );
    }
    if (Ul || na(l, t, i, !1), a = (i & l.childLanes) !== 0, Ul || a) {
      if (Ru.current !== null)
        return ef(
          l,
          t,
          i
        );
      if (a = ml, a !== null && (e = Go(
        a,
        i
      ), e !== 0 && e !== f.retryLane))
        throw f.retryLane = e, ta(l, e), ut(a, l, e), fc;
      return co(n) || _f(), ef(
        l,
        t,
        i
      );
    }
    return co(n) ? (t.flags |= 192, t.child = l.child, null) : (l = f.treeContext, gl = Ut(n.nextSibling), pl = t, J = !0, Ou = null, Dt = !1, l !== null && G0(t, l), t = vc(
      t,
      e.children
    ), t.flags |= 134221824, t);
  }
  function ev(l, t, u) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Yn(l.return, t, u);
  }
  function nv(l) {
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
  function rc(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var u = t.sibling;
      t.sibling = l.child, l.child = t, t = u;
    }
  }
  function dc(l, t, u) {
    var a = t.pendingProps, e = a.revealOrder, n = a.tail;
    a = a.children;
    var f = Ql.current;
    if (t.flags & 128)
      return pe(t, f), null;
    var i = (f & 2) !== 0;
    if (i ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, pe(t, f), e === "backwards" && l !== null ? (rc(l), Rl(l, t, a, u), rc(l)) : Rl(l, t, a, u), a = J ? Ne : 0, !i && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && ev(l, u, t);
        else if (l.tag === 19)
          ev(l, u, t);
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
        u = nv(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null, rc(t)), nf(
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
        u = nv(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null), nf(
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
  function fv(l, t, u) {
    var a = t.pendingProps;
    return Au(t, t.type, a.value), Rl(l, t, a.children, u), t.child;
  }
  function du(l, t, u) {
    if (l !== null && (t.dependencies = l.dependencies), Bu |= t.lanes, (u & t.childLanes) === 0)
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
      throw Error(m(153));
    if (t.child !== null) {
      for (l = t.child, u = iu(l, l.pendingProps), t.child = u, u.return = t; l.sibling !== null; )
        l = l.sibling, u = u.sibling = iu(l, l.pendingProps), u.return = t;
      u.sibling = null;
    }
    return t.child;
  }
  function mc(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Bn(l)));
  }
  function Zm(l, t, u) {
    switch (t.tag) {
      case 3:
        sn(t, t.stateNode.containerInfo), Au(t, Dl, l.memoizedState.cache), aa();
        break;
      case 27:
      case 5:
        Qf(t);
        break;
      case 4:
        sn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Au(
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
          return a || (u & e) !== 0 ? av(l, t, u) : (Hu(t), l = du(
            l,
            t,
            u
          ), l !== null ? l.sibling : null);
        }
        Hu(t);
        break;
      case 19:
        if (t.flags & 128)
          return dc(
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
            return dc(
              l,
              t,
              u
            );
          t.flags |= 128;
        }
        if (e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null, e.lastEffect = null), pe(t, Ql.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, ks(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        Au(t, Dl, l.memoizedState.cache);
    }
    return du(l, t, u);
  }
  function iv(l, t, u) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ul = !0;
      else {
        if (!mc(l, u) && (t.flags & 128) === 0)
          return Ul = !1, Zm(
            l,
            t,
            u
          );
        Ul = (l.flags & 131072) !== 0;
      }
    else
      Ul = !1, J && (t.flags & 1048576) !== 0 && x0(t, Ne, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = oa(t.elementType), t.type = l, typeof l == "function")
            bi(l) ? (a = da(l, a), t.tag = 1, t = tv(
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
              if (e === D) {
                t.tag = 11, t = Ws(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === dl) {
                t.tag = 14, t = $s(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === Hl) {
                t.tag = 10, t.type = l, t = fv(
                  null,
                  t,
                  u
                );
                break l;
              }
            }
            throw t = tl(l) || l, Error(m(306, t, ""));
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
        return a = t.type, e = da(
          a,
          t.pendingProps
        ), tv(
          l,
          t,
          a,
          e,
          u
        );
      case 3:
        l: {
          if (sn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(m(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          e = n.element, pi(l, t), je(t, a, null, u);
          var f = t.memoizedState;
          if (a = f.cache, Au(t, Dl, a), a !== n.cache && Mi(
            t,
            [Dl],
            u,
            !0
          ), He(), a = f.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = uv(
                l,
                t,
                a,
                u
              );
              break l;
            } else if (a !== e) {
              e = Ot(
                Error(m(424)),
                t
              ), Ae(e), t = uv(
                l,
                t,
                a,
                u
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, gl = Ut(l.firstChild), pl = t, J = !0, Ou = null, Dt = !0, u = k0(
                t,
                null,
                a,
                u
              ), t.child = u; u; )
                u.flags = u.flags & -3 | 134221824, u = u.sibling;
          else {
            if (aa(), a === e) {
              t = du(
                l,
                t,
                u
              );
              break l;
            }
            Rl(l, t, a, u);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Va(l, t), l === null ? (u = Hr(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = u : J || (t.stateNode = vr(
          t.type,
          t.pendingProps,
          Su.current,
          t
        )) : t.memoizedState = Hr(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Qf(t), l === null && J && (a = t.stateNode = Mr(
          t.type,
          t.pendingProps,
          Su.current
        ), pl = t, Dt = !0, e = gl, Qu(t.type) ? (so = e, gl = Ut(a.firstChild)) : gl = e), Rl(
          l,
          t,
          t.pendingProps.children,
          u
        ), Va(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && J && ((e = a = gl) && (a = Yy(
          a,
          t.type,
          t.pendingProps,
          Dt
        ), a !== null ? (t.stateNode = a, pl = t, gl = Ut(a.firstChild), Dt = !1, e = !0) : e = !1), e || Nu(t)), Qf(t), e = t.type, n = t.pendingProps, f = l !== null ? l.memoizedProps : null, a = n.children, to(e, n) ? a = null : f !== null && to(e, f) && (t.flags |= 32), t.memoizedState !== null && (e = Zi(
          l,
          t,
          Rm,
          null,
          null,
          u
        ), ie._currentValue = e), Va(l, t), Rl(l, t, a, u), t.child;
      case 6:
        return l === null && J && ((l = u = gl) && (u = By(
          u,
          t.pendingProps,
          Dt
        ), u !== null ? (t.stateNode = u, pl = t, gl = null, l = !0) : l = !1), l || Nu(t)), null;
      case 13:
        return av(l, t, u);
      case 4:
        return sn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = va(
          t,
          null,
          a,
          u
        ) : Rl(l, t, a, u), t.child;
      case 11:
        return Ws(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 7:
        return a = t.pendingProps, Va(l, t), Rl(l, t, a, u), t.child;
      case 8:
        return Rl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 12:
        return Rl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 10:
        return fv(l, t, u);
      case 9:
        return e = t.type._context, a = t.pendingProps.children, fa(t), e = Gl(e), a = a(e), t.flags |= 1, Rl(l, t, a, u), t.child;
      case 14:
        return $s(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 15:
        return Fs(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 19:
        return dc(l, t, u);
      case 31:
        return Xm(l, t, u);
      case 22:
        return ks(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        return fa(t), a = Gl(Dl), l === null ? (e = Ri(), e === null && (e = ml, n = Ui(), e.pooledCache = n, n.refCount++, n !== null && (e.pooledCacheLanes |= u), e = n), t.memoizedState = { parent: a, cache: e }, ji(t), Au(t, Dl, e)) : ((l.lanes & u) !== 0 && (pi(l, t), je(t, null, null, u), He()), e = l.memoizedState, n = t.memoizedState, e.parent !== a ? (e = { parent: a, cache: a }, t.memoizedState = e, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = e), Au(t, Dl, a)) : (a = n.cache, Au(t, Dl, a), a !== e.cache && Mi(
          t,
          [Dl],
          u,
          !0
        ))), Rl(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : J && pn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Va(l, t), Rl(l, t, a.children, u), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(m(156, t.tag));
  }
  function mu(l) {
    l.flags |= 4;
  }
  function yc(l, t, u, a, e) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = u === null ? Yr(t, a) : Yr(t, a) && (a.src !== u.src || a.srcSet !== u.srcSet)), n) {
      if (l.flags |= 16777216, (e & 335544128) === e)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Zv()) l.flags |= 8192;
        else
          throw sa = Qn, Hi;
    } else l.flags &= -16777217;
  }
  function cv(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Br(t))
      if (Zv()) l.flags |= 8192;
      else
        throw sa = Qn, Hi;
  }
  function ff(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Yo() : 536870912, l.lanes |= t, Wa |= t);
  }
  function Ge(l, t) {
    if (!J)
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
  function Vm(l, t, u) {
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
        return u = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), su(Dl), Ea(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (Ya(t) ? mu(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ai())), Sl(t), null;
      case 26:
        var e = t.type, n = t.memoizedState;
        return l === null ? (mu(t), n !== null ? (Sl(t), cv(t, n)) : (Sl(t), yc(
          t,
          e,
          null,
          a,
          u
        ))) : n ? n !== l.memoizedState ? (mu(t), Sl(t), cv(t, n)) : (Sl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && mu(t), Sl(t), yc(
          t,
          e,
          l,
          a,
          u
        )), null;
      case 27:
        if (vn(t), u = Su.current, e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && mu(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(m(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Zt.current, Ya(t) ? X0(t) : (l = Mr(e, a, u), t.stateNode = l, mu(t));
        }
        return Sl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (vn(t), e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && mu(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(m(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Zt.current, Ya(t))
            X0(t);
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
            a && mu(t);
          }
        }
        return Sl(t), t.subtreeFlags &= -33554433, yc(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          u
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && mu(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(m(166));
          if (l = Su.current, Ya(t)) {
            if (l = t.stateNode, u = t.memoizedProps, a = null, e = pl, e !== null)
              switch (e.tag) {
                case 27:
                case 5:
                  a = e.memoizedProps;
              }
            l[xl] = t, l = !!(l.nodeValue === u || a !== null && a.suppressHydrationWarning === !0 || ir(l.nodeValue, u)), l || Nu(t, !0);
          } else
            l = Fe(l).createTextNode(
              a
            ), l[xl] = t, t.stateNode = l;
        }
        return Sl(t), null;
      case 31:
        if (u = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ya(t), u !== null) {
            if (l === null) {
              if (!a) throw Error(m(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(557));
              l[xl] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), l = !1;
          } else
            u = Ai(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), l = !0;
          if (!l)
            return t.flags & 256 ? (dt(t), t) : (dt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(m(558));
        }
        return Sl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (e = Ya(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!e) throw Error(m(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(m(317));
              e[xl] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), e = !1;
          } else
            e = Ai(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), e = !0;
          if (!e)
            return t.flags & 256 ? (dt(t), t) : (dt(t), null);
        }
        return dt(t), (t.flags & 128) !== 0 ? (t.lanes = u, t) : (u = a !== null, l = l !== null && l.memoizedState !== null, u && (a = t.child, e = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (e = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== e && (a.flags |= 2048)), u !== l && u && (t.child.flags |= 8192), ff(t, t.updateQueue), Sl(t), null);
      case 4:
        return Ea(), l === null && Fc(t.stateNode.containerInfo), t.flags |= 67108864, Sl(t), null;
      case 10:
        return su(t.type), Sl(t), null;
      case 19:
        if (Xi(t), a = t.memoizedState, a === null) return Sl(t), null;
        if (e = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (e) Ge(a, !1);
          else {
            if (Nl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Kn(l), n !== null) {
                  for (t.flags |= 128, Ge(a, !1), l = n.updateQueue, t.updateQueue = l, ff(t, l), t.subtreeFlags = 0, l = u, u = t.child; u !== null; )
                    q0(u, l), u = u.sibling;
                  return pe(
                    t,
                    Ql.current & 1 | 2
                  ), J && cu(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && ct() > Tf && (t.flags |= 128, e = !0, Ge(a, !1), t.lanes = 4194304);
          }
        else {
          if (!e)
            if (l = Kn(n), l !== null) {
              if (t.flags |= 128, e = !0, l = l.updateQueue, t.updateQueue = l, ff(t, l), Ge(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !J)
                return Sl(t), null;
            } else
              2 * ct() - a.renderingStartTime > Tf && u !== 536870912 && (t.flags |= 128, e = !0, Ge(a, !1), t.lanes = 4194304);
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
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = ct(), l.sibling = null, n = Ql.current, n = e ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !u || J ? pe(t, n) : (u = n, hl(Xl, t), hl(Ql, u), Kl === null && (Kl = t)), J && cu(t, a.treeForkCount), l;
        }
        return Sl(t), null;
      case 22:
      case 23:
        return dt(t), xi(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (u & 536870912) !== 0 && (t.flags & 128) === 0 && (Sl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Sl(t), u = t.updateQueue, u !== null && ff(t, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== u && (t.flags |= 2048), l !== null && Bl(ca), null;
      case 24:
        return u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), su(Dl), Sl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Sl(t), null;
    }
    throw Error(m(156, t.tag));
  }
  function Lm(l, t) {
    switch (Oi(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return su(Dl), Ea(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return vn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (dt(t), t.alternate === null)
            throw Error(m(340));
          aa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (dt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(m(340));
          aa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Xi(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ea(), null;
      case 10:
        return su(t.type), null;
      case 22:
      case 23:
        return dt(t), xi(), l !== null && Bl(ca), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return su(Dl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ov(l, t) {
    switch (Oi(t), t.tag) {
      case 3:
        su(Dl), Ea();
        break;
      case 26:
      case 27:
      case 5:
        vn(t);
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
        su(t.type);
        break;
      case 22:
      case 23:
        dt(t), xi(), l !== null && Bl(ca);
        break;
      case 24:
        su(Dl);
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
      sl(t, t.return, i);
    }
  }
  function pu(l, t, u) {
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
              var c = u, d = i;
              try {
                d();
              } catch (g) {
                sl(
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
      sl(t, t.return, g);
    }
  }
  function sv(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var u = l.stateNode;
      try {
        P0(t, u);
      } catch (a) {
        sl(l, l.return, a);
      }
    }
  }
  function vv(l, t, u) {
    u.props = da(
      l.type,
      l.memoizedProps
    ), u.state = l.memoizedState;
    try {
      u.componentWillUnmount();
    } catch (a) {
      sl(l, t, a);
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
            (e.ref === null || e.ref.name !== n) && (e.ref = Sr(n)), a = e.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var f = new St(l);
              S(
                l.child,
                !1,
                py,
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
      sl(l, t, i);
    }
  }
  function Zl(l, t) {
    var u = l.ref, a = l.refCleanup;
    if (u !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (e) {
          sl(l, t, e);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof u == "function")
        try {
          u(null);
        } catch (e) {
          sl(l, t, e);
        }
      else u.current = null;
  }
  function cf(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var u = 0; u < t.length; u++)
        Or(
          l.stateNode,
          t[u]
        );
  }
  function rv(l) {
    for (var t = l.return; t !== null && (gc(t) && Or(l.stateNode, t.stateNode), !hc(t)); )
      t = t.return;
  }
  function Qe(l) {
    for (var t = l.return; t !== null && (gc(t) && qy(l.stateNode, t.stateNode), !hc(t)); )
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
      sl(l, l.return, e);
    }
  }
  function Tc(l, t, u) {
    try {
      var a = l.stateNode;
      hy(a, l.type, u, t), a[kl] = t;
    } catch (e) {
      sl(l, l.return, e);
    }
  }
  function dv(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Qu(l.type) || l.tag === 4;
  }
  function Ec(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || dv(l.return)) return null;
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
      e = l.stateNode, t ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(e, t) : (t = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, t.appendChild(e), u = u._reactRootContainer, u != null || t.onclick !== null || (t.onclick = Vt)), cf(l, a), ul = !0;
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
      e = l.stateNode, t ? u.insertBefore(e, t) : u.appendChild(e), cf(l, a), ul = !0;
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
  function mv(l) {
    var t = l.stateNode, u = l.memoizedProps;
    try {
      for (var a = l.type, e = t.attributes; e.length; )
        t.removeAttributeNode(e[0]);
      Vl(t, a, u), t[xl] = l, t[kl] = u;
    } catch (n) {
      sl(l, l.return, n);
    }
  }
  var sf = !1, mt = null;
  function yv(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (sf = !0);
  }
  var wt = null;
  function hv() {
    var l = wt;
    return wt = null, l;
  }
  var Pl = 0;
  function La(l, t, u, a, e) {
    return Pl = 0, gv(
      l.child,
      t,
      u,
      a,
      e
    );
  }
  function gv(l, t, u, a, e) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var f = l.stateNode;
        if (a !== null) {
          var i = eo(f);
          a.push(i), i.view && (n = !0);
        } else
          n || eo(f).view && (n = !0);
        sf = !0, hr(
          f,
          Pl === 0 ? t : t + "_" + Pl,
          u
        ), Pl++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && e || gv(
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
      l.tag === 5 ? gr(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Wt(
        l.child,
        t
      )), l = l.sibling;
  }
  function vf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (vf(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(m(544));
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
      n !== "none" ? La(l, e, n, null, !1) ? (vf(l), u.paired || t || Ia(l, a.onEnter)) : Wt(l.child, !1) : vf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        zc(l, t), l = l.sibling;
    else vf(l);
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
  function Sv(l) {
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
        (l.subtreeFlags & 33554432) !== 0 && Sv(l);
      l = l.sibling;
    }
  }
  function Nc(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, Wt(l.child, !1));
          }
          Nc(l);
        }
        l = l.sibling;
      }
  }
  function rf(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, Wt(l.child, !1), Nc(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        rf(l), l = l.sibling;
    else Nc(l);
  }
  function Tv(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? Wt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Tv(l), l = l.sibling;
  }
  function Ac(l, t, u, a, e, n, f) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (n !== null && Pl < n.length) {
          var d = n[Pl], g = eo(c);
          (d.view || g.view) && (i = !0);
          var E;
          if (E = (l.flags & 4) === 0)
            if (g.clip) E = !0;
            else {
              E = d.rect;
              var v = g.rect;
              E = E.y !== v.y || E.x !== v.x || E.height !== v.height || E.width !== v.width;
            }
          E && (l.flags |= 4), g.abs ? g = !d.abs : (d = d.rect, g = g.rect, g = d.height !== g.height || d.width !== g.width), g && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && hr(
          c,
          Pl === 0 ? u : u + "_" + Pl,
          e
        ), i && (l.flags & 4) !== 0 || (wt === null && (wt = []), wt.push(
          c,
          Pl === 0 ? a : a + "_" + Pl,
          t.memoizedProps
        )), Pl++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? l.flags |= t.flags & 32 : Ac(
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
  function Ev(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var u = l.memoizedProps, a = l.stateNode, e = nu(u, a), n = fu(u.default, u.update), f;
        f = l.memoizedState, l.memoizedState = null, a = l;
        var i = l.child;
        Pl = 0, e = Ac(
          a,
          i,
          e,
          e,
          n,
          f,
          !1
        ), (l.flags & 4) !== 0 && e && Ia(l, u.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Ev(l);
      l = l.sibling;
    }
  }
  var ql = !1, il = !1, $t = !1, Dc = !1, bv = typeof WeakSet == "function" ? WeakSet : Set, Yl = null, Ft = !1, Ze = !1, df = !1, Mc = !1;
  function Km(l, t, u) {
    if (l = l.containerInfo, Pc = ce, l = N0(l), mi(l)) {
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
            var i = 0, c = -1, d = -1, g = 0, E = 0, v = l, h = null;
            t: for (; ; ) {
              for (var O; v !== a || n !== 0 && v.nodeType !== 3 || (c = i + n), v !== f || e !== 0 && v.nodeType !== 3 || (d = i + e), v.nodeType === 3 && (i += v.nodeValue.length), (O = v.firstChild) !== null; )
                h = v, v = O;
              for (; ; ) {
                if (v === l) break t;
                if (h === a && ++g === n && (c = i), h === f && ++E === e && (d = i), (O = v.nextSibling) !== null) break;
                v = h, h = v.parentNode;
              }
              v = O;
            }
            a = c === -1 || d === -1 ? null : { start: c, end: d };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (lo = { focusedElem: l, selectionRange: a }, ce = !1, u = (u & 335544064) === u, Yl = t, t = u ? 9270 : 1024; Yl !== null; ) {
      if (l = Yl, u && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          u && Oc(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        u && yv(l), mf(u);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && u && Oc(a), mf(u);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            u && yv(l), mf(u);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Yl = a) : (u && Sv(l), mf(u));
      }
    }
    mt = null;
  }
  function mf(l) {
    for (; Yl !== null; ) {
      var t = Yl, u = l, a = t.alternate, e = t.flags;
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
              var f = da(
                t.type,
                e
              );
              u = n.getSnapshotBeforeUpdate(
                f,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = u;
            } catch (i) {
              sl(t, t.return, i);
            }
          }
          break;
        case 3:
          if ((e & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, u = a.nodeType, u === 9)
              io(a);
            else if (u === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  io(a);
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
          if ((e & 1024) !== 0) throw Error(m(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Yl = a;
        break;
      }
      Yl = t.return;
    }
  }
  function zv(l, t, u) {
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
              sl(u, u.return, f);
            }
          else {
            var e = da(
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
              sl(
                u,
                u.return,
                f
              );
            }
          }
        a & 64 && sv(u), a & 512 && Jt(u, u.return);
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
            P0(l, t);
          } catch (f) {
            sl(u, u.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && mv(u);
      case 26:
      case 5:
        kt(l, u), t === null && a & 4 && Sc(u), a & 512 && Jt(u, u.return);
        break;
      case 12:
        kt(l, u);
        break;
      case 31:
        kt(l, u), a & 4 && Av(l, u);
        break;
      case 13:
        kt(l, u), a & 4 && Dv(l, u), a & 64 && (l = u.memoizedState, l !== null && (l = l.dehydrated, l !== null && (u = ay.bind(
          null,
          u
        ), xy(l, u))));
        break;
      case 22:
        if (a = u.memoizedState !== null || ql, !a) {
          var n = t !== null && t.memoizedState !== null || il;
          t = ql, e = il, ql = a, (il = n) && !e ? (a = 2, (u.subtreeFlags & 8772) !== 0 && (a |= 1), qt(
            l,
            u,
            a
          )) : kt(l, u), ql = t, il = e;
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
      _v(l, t), l = l.sibling;
  }
  function _v(l, t) {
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
          sl(l, l.return, c);
        }
        Cc(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, ul = !0;
        } catch (c) {
          sl(l, l.return, c);
        }
        break;
      case 18:
        try {
          var i = l.stateNode;
          t ? yr(i, !0) : yr(l.stateNode, !1);
        } catch (c) {
          sl(l, l.return, c);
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
              _v(u, a);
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
  function Ov(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Ov(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Sn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var El = null, lt = !1;
  function jt(l, t, u) {
    for (u = u.child; u !== null; )
      Nv(l, t, u), u = u.sibling;
  }
  function Nv(l, t, u) {
    if (ot && typeof ot.onCommitFiberUnmount == "function")
      try {
        ot.onCommitFiberUnmount(ve, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        il || Zl(u, t), jt(
          l,
          t,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && !il && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        il || Zl(u, t), Qe(u);
        var a = El, e = lt;
        Qu(u.type) && (El = u.stateNode, lt = !1), jt(
          l,
          t,
          u
        ), Ur(
          u.stateNode,
          u.type,
          u.memoizedProps
        ), El = a, lt = e;
        break;
      case 5:
        il || Zl(u, t), Qe(u);
      case 6:
        if (u.tag === 6 && Qe(u), a = El, e = lt, El = null, jt(
          l,
          t,
          u
        ), El = a, lt = e, El !== null)
          if (lt)
            try {
              (El.nodeType === 9 ? El.body : El.nodeName === "HTML" ? El.ownerDocument.body : El).removeChild(u.stateNode), ul = !0;
            } catch (n) {
              sl(
                u,
                t,
                n
              );
            }
          else
            try {
              El.removeChild(u.stateNode), ul = !0;
            } catch (n) {
              sl(
                u,
                t,
                n
              );
            }
        break;
      case 18:
        El !== null && (lt ? (l = El, mr(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          u.stateNode
        ), oe(l)) : mr(El, u.stateNode));
        break;
      case 4:
        a = El, e = lt, El = u.stateNode.containerInfo, lt = !0, jt(
          l,
          t,
          u
        ), El = a, lt = e;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        pu(2, u, t), il || pu(4, u, t), jt(
          l,
          t,
          u
        );
        break;
      case 1:
        il || (Zl(u, t), a = u.stateNode, typeof a.componentWillUnmount == "function" && vv(
          u,
          t,
          a
        )), jt(
          l,
          t,
          u
        );
        break;
      case 21:
        jt(
          l,
          t,
          u
        );
        break;
      case 22:
        il = (a = il) || u.memoizedState !== null, jt(
          l,
          t,
          u
        ), il = a;
        break;
      case 30:
        Zl(u, t), jt(
          l,
          t,
          u
        );
        break;
      case 7:
        il || Zl(u, t), jt(
          l,
          t,
          u
        );
        break;
      default:
        jt(
          l,
          t,
          u
        );
    }
  }
  function Av(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        oe(l);
      } catch (u) {
        sl(t, t.return, u);
      }
    }
  }
  function Dv(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        oe(l);
      } catch (u) {
        sl(t, t.return, u);
      }
  }
  function Jm(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new bv()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new bv()), t;
      default:
        throw Error(m(435, l.tag));
    }
  }
  function yf(l, t) {
    var u = Jm(l);
    t.forEach(function(a) {
      if (!u.has(a)) {
        u.add(a);
        var e = ey.bind(null, l, a);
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
                El = c.stateNode, lt = !1;
                break l;
              }
              break;
            case 5:
              El = c.stateNode, lt = !1;
              break l;
            case 3:
            case 4:
              El = c.stateNode.containerInfo, lt = !0;
              break l;
          }
          c = c.return;
        }
        if (El === null) throw Error(m(160));
        Nv(f, i, n), El = null, lt = !1, f = n.alternate, f !== null && (f.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Mv(t, l, u), t = t.sibling;
  }
  var pt = null;
  function Mv(l, t, u) {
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
        Wl(t, l, u), $l(l), e & 4 && (pu(3, l, l.return), Xe(3, l), pu(5, l, l.return));
        break;
      case 1:
        Wl(t, l, u), $l(l), e & 512 && (il || a === null || Zl(a, a.return)), e & 64 && ql && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? t : u.concat(t))));
        break;
      case 26:
        if (n = pt, Wl(t, l, u), $l(l), e & 512 && (il || a === null || Zl(a, a.return)), e & 4)
          if (e = a !== null ? a.memoizedState : null, u = l.memoizedState, a === null)
            if (u === null)
              if (l.stateNode === null)
                if (ql)
                  l.stateNode = vr(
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
                        a = e.getElementsByTagName("title")[0], (!a || a[me] || a[xl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = e.createElement(t), e.head.insertBefore(
                          a,
                          e.querySelector("head > title")
                        )), Vl(a, t, u), a[xl] = l, jl(a), t = a;
                        break l;
                      case "link":
                        if (n = qr(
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
                        if (n = qr(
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
                        throw Error(m(468, t));
                    }
                    a[xl] = l, jl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                ql || yo(n, l.type, l.stateNode);
            else
              l.stateNode = pr(
                n,
                u,
                l.memoizedProps
              );
          else
            e !== u ? (e === null ? (t = a.stateNode, t === null || il || t.parentNode.removeChild(t)) : e.count--, u === null ? ql || yo(n, l.type, l.stateNode) : pr(n, u, l.memoizedProps)) : u === null && l.stateNode !== null && Tc(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Wl(t, l, u), $l(l), e & 512 && (il || a === null || Zl(a, a.return)), a !== null && e & 4 && Tc(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = $t, $t = !1, Wl(t, l, u), $t = n, $l(l), e & 512 && (il || a === null || Zl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Aa(t, ""), ul = !0;
          } catch (g) {
            sl(l, l.return, g);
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
            throw Error(m(162));
          t = l.memoizedProps, u = l.stateNode;
          try {
            u.nodeValue = t, ul = !0;
          } catch (g) {
            sl(l, l.return, g);
          }
        }
        break;
      case 3:
        if (ul = !1, Cf = null, n = pt, pt = ke(t.containerInfo), Wl(t, l, u), pt = n, $l(l), e & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            oe(t.containerInfo);
          } catch (g) {
            sl(l, l.return, g);
          }
        Dc && (Dc = !1, Uv(l)), ul = !1;
        break;
      case 4:
        e = $t, $t = ql, a = $o(), n = pt, pt = ke(
          l.stateNode.containerInfo
        ), Wl(t, l, u), $l(l), pt = n, ul && Ze && (df = !0), ul = a, $t = e;
        break;
      case 12:
        Wl(t, l, u), $l(l);
        break;
      case 31:
        Wl(t, l, u), $l(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yf(l, t)));
        break;
      case 13:
        Wl(t, l, u), $l(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Sf = ct()), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yf(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var i = ql, c = il, d = $t;
        ql = i || n, $t = d || n, il = c || f, Wl(t, l, u), il = c, $t = d, ql = i, $l(l), e & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || f || ql || il || (t = f || il, u = ql, a = il, ql = n || ql, il = t, qu(l, 2), ql = u, il = a), !n && $t || Uc(l, n)), e & 4 && (t = l.updateQueue, t !== null && (u = t.retryQueue, u !== null && (t.retryQueue = null, yf(l, u))));
        break;
      case 19:
        Wl(t, l, u), $l(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yf(l, t)));
        break;
      case 30:
        e & 512 && (il || a === null || Zl(a, a.return)), e = $o(), n = Ze, f = (u & 335544064) === u, i = l.memoizedProps, Ze = f && fu(
          i.default,
          i.update
        ) !== "none", Wl(t, l, u), $l(l), f && a !== null && ul && (l.flags |= 4), Ze = n, ul = e;
        break;
      case 21:
        break;
      case 7:
        e & 512 && (il || a === null || Zl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        Wl(t, l, u), $l(l);
    }
  }
  function $l(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var u, a = l.return; a !== null; ) {
          if (dv(a)) {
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
        if (u == null) throw Error(m(160));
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
            var d = u.stateNode;
            u.flags & 32 && (Aa(d, ""), u.flags &= -33);
            var g = Ec(l);
            of(
              l,
              g,
              d,
              f
            );
            break;
          case 3:
          case 4:
            var E = u.stateNode.containerInfo, v = Ec(l);
            bc(
              l,
              v,
              E,
              f
            );
            break;
          default:
            throw Error(m(161));
        }
      } catch (h) {
        sl(l, l.return, h);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Uv(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Uv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ce = !0, t.reset(), ce = !1), l = l.sibling;
      }
  }
  function Ka(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Cv(t, l), t = t.sibling;
    else Ev(t);
  }
  function Cv(l, t) {
    var u = l.alternate;
    if (u === null) zc(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Mc = Ft = !1, hv(), Ka(t, l), !Ft && !df) {
            if (l = wt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                u = l[a];
                var e = l[a + 1];
                gr(u, l[a + 2]), u = u.ownerDocument.documentElement, u !== null && u.animate(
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
          a = Ft, Ft = !1, Ka(t, l), Ft && (df = !0), Ft = a;
          break;
        case 22:
          l.memoizedState === null && (u.memoizedState !== null ? zc(l, !1) : Ka(t, l));
          break;
        case 30:
          a = Ft, e = hv(), Ft = !1, Ka(t, l), Ft && (l.flags |= 4);
          var n = l.memoizedProps, f = l.stateNode;
          t = nu(n, f), f = nu(u.memoizedProps, f);
          var i = fu(n.default, n.update);
          i === "none" ? t = !1 : (n = u.memoizedState, u.memoizedState = null, u = l.child, Pl = 0, t = Ac(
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
        zv(l, t.alternate, t), t = t.sibling;
  }
  function qu(l, t) {
    for (l = l.child; l !== null; ) {
      var u = l, a = t;
      switch (u.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          pu(4, u, u.return), qu(
            u,
            a
          );
          break;
        case 1:
          Zl(u, u.return);
          var e = u.stateNode;
          typeof e.componentWillUnmount == "function" && vv(
            u,
            u.return,
            e
          ), qu(
            u,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Ur(
            u.stateNode,
            u.type,
            u.memoizedProps
          );
        case 5:
          Zl(u, u.return), u.tag !== 5 && u.tag !== 27 || Qe(u), qu(
            u,
            a
          );
          break;
        case 6:
          Qe(u);
          break;
        case 26:
          Zl(u, u.return), e = u.stateNode, u.memoizedState !== null || e === null || il || e.parentNode.removeChild(e), qu(
            u,
            a
          );
          break;
        case 22:
          u.memoizedState === null && qu(
            u,
            a
          );
          break;
        case 30:
          Zl(u, u.return), qu(
            u,
            a
          );
          break;
        case 7:
          Zl(u, u.return);
        default:
          qu(
            u,
            a
          );
      }
      l = l.sibling;
    }
  }
  function qt(l, t, u) {
    for (u = (t.subtreeFlags & 8772) !== 0 ? u : u & -2, t = t.child; t !== null; ) {
      var a = t.alternate, e = l, n = t, f = n.flags, i = (u & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          qt(
            e,
            n,
            u
          ), Xe(4, n);
          break;
        case 1:
          if (qt(
            e,
            n,
            u
          ), a = n, e = a.stateNode, typeof e.componentDidMount == "function")
            try {
              e.componentDidMount();
            } catch (g) {
              sl(a, a.return, g);
            }
          if (a = n, e = a.updateQueue, e !== null) {
            var c = a.stateNode;
            try {
              var d = e.shared.hiddenCallbacks;
              if (d !== null)
                for (e.shared.hiddenCallbacks = null, e = 0; e < d.length; e++)
                  I0(d[e], c);
            } catch (g) {
              sl(a, a.return, g);
            }
          }
          i && f & 64 && sv(n), Jt(n, n.return);
          break;
        case 27:
          (u & 2) !== 0 && mv(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || rv(n), qt(
            e,
            n,
            u
          ), i && a === null && f & 4 && Sc(n), Jt(n, n.return);
          break;
        case 6:
          rv(n);
          break;
        case 26:
          c = n.stateNode, n.memoizedState !== null || c === null || ql || yo(
            ke(c.ownerDocument),
            n.type,
            c
          ), qt(
            e,
            n,
            u
          ), i && a === null && f & 4 && Sc(n), Jt(n, n.return);
          break;
        case 12:
          qt(
            e,
            n,
            u
          );
          break;
        case 31:
          qt(
            e,
            n,
            u
          ), i && f & 4 && Av(e, n);
          break;
        case 13:
          qt(
            e,
            n,
            u
          ), i && f & 4 && Dv(e, n);
          break;
        case 22:
          n.memoizedState === null && qt(
            e,
            n,
            u
          ), Jt(n, n.return);
          break;
        case 30:
          qt(
            e,
            n,
            u
          ), Jt(n, n.return);
          break;
        case 7:
          Jt(n, n.return);
        default:
          qt(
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
  function Mt(l, t, u, a) {
    var e = (u & 335544064) === u;
    if (t.subtreeFlags & (e ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Rv(
          l,
          t,
          u,
          a
        ), t = t.sibling;
    else e && Tv(t);
  }
  function Rv(l, t, u, a) {
    var e = (u & 335544064) === u;
    e && t.alternate === null && t.return !== null && t.return.alternate !== null && rf(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Mt(
          l,
          t,
          u,
          a
        ), n & 2048 && Xe(9, t);
        break;
      case 1:
        Mt(
          l,
          t,
          u,
          a
        );
        break;
      case 3:
        Mt(
          l,
          t,
          u,
          a
        ), e && Mc && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && De(n)));
        break;
      case 12:
        if (n & 2048) {
          Mt(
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
          } catch (d) {
            sl(t, t.return, d);
          }
        } else
          Mt(
            l,
            t,
            u,
            a
          );
        break;
      case 31:
        Mt(
          l,
          t,
          u,
          a
        );
        break;
      case 13:
        Mt(
          l,
          t,
          u,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, i = t.alternate, t.memoizedState !== null ? (e && i !== null && i.memoizedState === null && rf(i), f._visibility & 2 ? Mt(
          l,
          t,
          u,
          a
        ) : Ve(
          l,
          t
        )) : (e && i !== null && i.memoizedState !== null && rf(t), f._visibility & 2 ? Mt(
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
        Mt(
          l,
          t,
          u,
          a
        ), n & 2048 && Hc(t.alternate, t);
        break;
      case 30:
        e && (n = t.alternate, n !== null && (Wt(n.child, !0), Wt(t.child, !0))), Mt(
          l,
          t,
          u,
          a
        );
        break;
      default:
        Mt(
          l,
          t,
          u,
          a
        );
    }
  }
  function Ja(l, t, u, a, e) {
    for (e = e && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, f = t, i = u, c = a, d = f.flags;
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
          )), e && d & 2048 && Rc(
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
          ), e && d & 2048 && Hc(f.alternate, f);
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
  var ma = 8192;
  function ya(l, t, u) {
    if (l.subtreeFlags & ma)
      for (l = l.child; l !== null; )
        Hv(
          l,
          t,
          u
        ), l = l.sibling;
  }
  function Hv(l, t, u) {
    switch (l.tag) {
      case 26:
        ya(
          l,
          t,
          u
        ), l.flags & ma && (l.memoizedState !== null ? Iy(
          u,
          pt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Gr(u, l)));
        break;
      case 5:
        ya(
          l,
          t,
          u
        ), l.flags & ma && (l = l.stateNode, (t & 335544128) === t && Gr(u, l));
        break;
      case 3:
      case 4:
        var a = pt;
        pt = ke(l.stateNode.containerInfo), ya(
          l,
          t,
          u
        ), pt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ma, ma = 16777216, ya(
          l,
          t,
          u
        ), ma = a) : ya(
          l,
          t,
          u
        ));
        break;
      case 30:
        if ((l.flags & ma) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var e = l.stateNode;
          e.paired = null, mt === null && (mt = /* @__PURE__ */ new Map()), mt.set(a, e);
        }
        ya(
          l,
          t,
          u
        );
        break;
      default:
        ya(
          l,
          t,
          u
        );
    }
  }
  function jv(l) {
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
          Yl = a, qv(
            a,
            l
          );
        }
      jv(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        pv(l), l = l.sibling;
  }
  function pv(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Le(l), l.flags & 2048 && pu(9, l, l.return);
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
          Yl = a, qv(
            a,
            l
          );
        }
      jv(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          pu(8, t, t.return), hf(t);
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
  function qv(l, t) {
    for (; Yl !== null; ) {
      var u = Yl;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          pu(8, u, t);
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
      if (a = u.child, a !== null) a.return = u, Yl = a;
      else
        l: for (u = l; Yl !== null; ) {
          a = Yl;
          var e = a.sibling, n = a.return;
          if (Ov(a), a === u) {
            Yl = null;
            break l;
          }
          if (e !== null) {
            e.return = n, Yl = e;
            break l;
          }
          Yl = n;
        }
    }
  }
  var wm = {
    getCacheForType: function(l) {
      var t = Gl(Dl), u = t.data.get(l);
      return u === void 0 && (u = l(), t.data.set(l, u)), u;
    },
    cacheSignal: function() {
      return Gl(Dl).controller.signal;
    }
  }, Wm = typeof WeakMap == "function" ? WeakMap : Map, nl = 0, ml = null, W = null, F = 0, ol = 0, yt = null, Yu = !1, wa = !1, jc = !1, yu = 0, Nl = 0, Bu = 0, ha = 0, gf = 0, ht = 0, Wa = 0, Ke = null, tt = null, pc = !1, Sf = 0, Yv = 0, Tf = 1 / 0, Ef = null, xu = null, zl = 0, Yt = null, ga = null, It = 0, qc = 0, Yc = null, Bv = null, $a = null, Fa = null, ka = null, Je = 0, bf = null;
  function gt() {
    return (nl & 2) !== 0 && F !== 0 ? F & -F : H.T !== null ? Jc() : Xo();
  }
  function xv() {
    if (ht === 0)
      if ((F & 536870912) === 0 || J) {
        var l = mn;
        mn <<= 1, (mn & 3932160) === 0 && (mn = 262144), ht = l;
      } else ht = 536870912;
    return l = Xl.current, l !== null && (l.flags |= 32), ht;
  }
  function Ia(l, t) {
    if (t != null) {
      var u = l.stateNode, a = u.ref;
      a === null && (a = u.ref = Sr(
        nu(l.memoizedProps, u)
      )), Fa === null && (Fa = []), Fa.push(t.bind(null, a));
    }
  }
  function ut(l, t, u) {
    (l === ml && (ol === 2 || ol === 9) || l.cancelPendingCommit !== null) && (Pa(l, 0), Gu(
      l,
      F,
      ht,
      !1
    )), de(l, u), ((nl & 2) === 0 || l !== ml) && (l === ml && ((nl & 2) === 0 && (ha |= u), Nl === 4 && Gu(
      l,
      F,
      ht,
      !1
    )), Pt(l));
  }
  function Gv(l, t, u) {
    if ((nl & 6) !== 0) throw Error(m(327));
    var a = !u && (t & 127) === 0 && (t & l.expiredLanes) === 0 || re(l, t), e = a ? km(l, t) : xc(l, t, !0), n = a;
    do {
      if (e === 0) {
        wa && !a && Gu(l, t, 0, !1);
        break;
      } else {
        if (u = l.current.alternate, n && !$m(u)) {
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
                if (jc && !c) {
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
              throw Error(m(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Gu(
                a,
                t,
                ht,
                !Yu
              );
              break l;
            case 2:
              tt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(m(329));
          }
          if ((t & 62914560) === t && (e = Sf + 300 - ct(), 10 < e)) {
            if (Gu(
              a,
              t,
              ht,
              !Yu
            ), hn(a, 0, !0) !== 0) break l;
            It = t, a.timeoutHandle = ao(
              Xv.bind(
                null,
                a,
                u,
                tt,
                Ef,
                pc,
                t,
                ht,
                ha,
                Wa,
                Yu,
                n,
                "Throttled",
                -0,
                0
              ),
              e
            );
            break l;
          }
          Xv(
            a,
            u,
            tt,
            Ef,
            pc,
            t,
            ht,
            ha,
            Wa,
            Yu,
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
  function Xv(l, t, u, a, e, n, f, i, c, d, g, E, v, h) {
    l.timeoutHandle = -1;
    var O = t.subtreeFlags, U = (n & 335544064) === n;
    if (E = null, (U || O & 8192 || (O & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Vt
    }, mt = null, Hv(
      t,
      n,
      E
    ), U && (O = E, U = l.containerInfo, U = (U.nodeType === 9 ? U : U.ownerDocument).__reactViewTransition, U != null && (O.count++, O.waitingForViewTransition = !0, O = ln.bind(O), U.finished.then(O, O))), O = (n & 62914560) === n ? Sf - ct() : (n & 4194048) === n ? Yv - ct() : 0, O = Py(
      E,
      O
    ), O !== null)) {
      It = n, l.cancelPendingCommit = O(
        Wv.bind(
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
          d,
          g,
          E,
          null,
          v,
          h
        )
      ), Gu(l, n, f, !d);
      return;
    }
    Wv(
      l,
      t,
      n,
      u,
      a,
      e,
      f,
      i,
      c,
      d,
      g,
      E
    );
  }
  function $m(l) {
    for (var t = l; ; ) {
      var u = t.tag;
      if ((u === 0 || u === 11 || u === 15) && t.flags & 16384 && (u = t.updateQueue, u !== null && (u = u.stores, u !== null)))
        for (var a = 0; a < u.length; a++) {
          var e = u[a], n = e.getSnapshot;
          e = e.value;
          try {
            if (!rt(n(), e)) return !1;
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
    t = qo(l, t), t &= ~gf, t &= ~ha, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var e = t; 0 < e; ) {
      var n = 31 - st(e), f = 1 << n;
      a[n] = -1, e &= ~f;
    }
    u !== 0 && Bo(l, u, t);
  }
  function zf() {
    return (nl & 6) === 0 ? (we(0), !1) : !0;
  }
  function Bc() {
    if (W !== null) {
      if (ol === 0)
        var l = W.return;
      else
        l = W, ou = ea = null, Ki(l), Ga = null, Ce = 0, l = W;
      for (; l !== null; )
        ov(l.alternate, l), l = l.return;
      W = null;
    }
  }
  function Pa(l, t) {
    var u = l.timeoutHandle;
    return u !== -1 && (l.timeoutHandle = -1, Ty(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), It = 0, Bc(), ml = l, W = u = iu(l.current, null), F = t, ol = 0, yt = null, Yu = !1, wa = re(l, t), jc = !1, Wa = ht = gf = ha = Bu = Nl = 0, tt = Ke = null, pc = !1, yu = qo(l, t), Un(), u;
  }
  function Qv(l, t) {
    Z = null, H.H = lf, t === xa || t === Xn ? (t = W0(), ol = 3) : t === Hi ? (t = W0(), ol = 4) : ol = t === fc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, yt = t, W === null && (Nl = 1, tf(
      l,
      Ot(t, l.current)
    ));
  }
  function Zv() {
    var l = Xl.current;
    return l === null ? !0 : (F & 4194048) === F ? Kl === null : (F & 62914560) === F || (F & 536870912) !== 0 ? l === Kl : !1;
  }
  function Vv() {
    var l = H.H;
    return H.H = lf, l === null ? lf : l;
  }
  function Lv() {
    var l = H.A;
    return H.A = wm, l;
  }
  function _f() {
    Nl = 4, Yu || (F & 4194048) !== F && Xl.current !== null || (wa = !0), (Bu & 134217727) === 0 && (ha & 134217727) === 0 || ml === null || Gu(
      ml,
      F,
      ht,
      !1
    );
  }
  function xc(l, t, u) {
    var a = nl;
    nl |= 2;
    var e = Vv(), n = Lv();
    (ml !== l || F !== t) && (Ef = null, Pa(l, t)), t = !1;
    var f = Nl;
    l: do
      try {
        if (ol !== 0 && W !== null) {
          var i = W, c = yt;
          switch (ol) {
            case 8:
              Bc(), f = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Xl.current === null && (t = !0);
              var d = ol;
              if (ol = 0, yt = null, le(l, i, c, d), u && wa) {
                f = 0;
                break l;
              }
              break;
            default:
              d = ol, ol = 0, yt = null, le(l, i, c, d);
          }
        }
        Fm(), f = Nl;
        break;
      } catch (g) {
        Qv(l, g);
      }
    while (!0);
    return t && l.shellSuspendCounter++, ou = ea = null, nl = a, H.H = e, H.A = n, W === null && (ml = null, F = 0, Un()), f;
  }
  function Fm() {
    for (; W !== null; ) Kv(W);
  }
  function km(l, t) {
    var u = nl;
    nl |= 2;
    var a = Vv(), e = Lv();
    ml !== l || F !== t ? (Ef = null, Tf = ct() + 500, Pa(l, t)) : wa = re(
      l,
      t
    );
    l: do
      try {
        if (ol !== 0 && W !== null) {
          t = W;
          var n = yt;
          t: switch (ol) {
            case 1:
              ol = 0, yt = null, le(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (J0(n)) {
                ol = 0, yt = null, Jv(t);
                break;
              }
              t = function() {
                ol !== 2 && ol !== 9 || ml !== l || (ol = 7), Pt(l);
              }, n.then(t, t);
              break l;
            case 3:
              ol = 7;
              break l;
            case 4:
              ol = 5;
              break l;
            case 7:
              J0(n) ? (ol = 0, yt = null, Jv(t)) : (ol = 0, yt = null, le(l, t, n, 7));
              break;
            case 5:
              var f = null;
              switch (W.tag) {
                case 26:
                  f = W.memoizedState;
                case 5:
                case 27:
                  var i = W;
                  if (f ? Br(f) : i.stateNode.complete) {
                    ol = 0, yt = null;
                    var c = i.sibling;
                    if (c !== null) W = c;
                    else {
                      var d = i.return;
                      d !== null ? (W = d, Of(d)) : W = null;
                    }
                    break t;
                  }
              }
              ol = 0, yt = null, le(l, t, n, 5);
              break;
            case 6:
              ol = 0, yt = null, le(l, t, n, 6);
              break;
            case 8:
              Bc(), Nl = 6;
              break l;
            default:
              throw Error(m(462));
          }
        }
        Im();
        break;
      } catch (g) {
        Qv(l, g);
      }
    while (!0);
    return ou = ea = null, H.H = a, H.A = e, nl = u, W !== null ? 0 : (ml = null, F = 0, Un(), Nl);
  }
  function Im() {
    for (; W !== null && !yd(); )
      Kv(W);
  }
  function Kv(l) {
    var t = iv(l.alternate, l, yu);
    l.memoizedProps = l.pendingProps, t === null ? Of(l) : W = t;
  }
  function Jv(l) {
    var t = l, u = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = lv(
          u,
          t,
          t.pendingProps,
          t.type,
          void 0,
          F
        );
        break;
      case 11:
        t = lv(
          u,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          F
        );
        break;
      case 5:
        Ki(t);
        var a = t;
        a === pl && (J ? (qn(a), a.tag === 5 && a.stateNode != null && (gl = a.stateNode)) : (qn(a), J = !0));
      default:
        ov(u, t), t = W = q0(t, yu), t = iv(u, t, yu);
    }
    l.memoizedProps = l.pendingProps, t === null ? Of(l) : W = t;
  }
  function le(l, t, u, a) {
    ou = ea = null, Ki(t), Ga = null, Ce = 0;
    var e = t.return;
    try {
      if (Gm(
        l,
        e,
        t,
        u,
        F
      )) {
        Nl = 1, tf(
          l,
          Ot(u, l.current)
        ), W = null;
        return;
      }
    } catch (n) {
      if (e !== null) throw W = e, n;
      Nl = 1, tf(
        l,
        Ot(u, l.current)
      ), W = null;
      return;
    }
    t.flags & 32768 ? (J || a === 1 ? l = !0 : wa || (F & 536870912) !== 0 ? l = !1 : (Yu = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Xl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), wv(t, l)) : Of(t);
  }
  function Of(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        wv(
          t,
          Yu
        );
        return;
      }
      l = t.return;
      var u = Vm(
        t.alternate,
        t,
        yu
      );
      if (u !== null) {
        W = u;
        return;
      }
      if (t = t.sibling, t !== null) {
        W = t;
        return;
      }
      W = t = l;
    } while (t !== null);
    Nl === 0 && (Nl = 5);
  }
  function wv(l, t) {
    do {
      var u = Lm(l.alternate, l);
      if (u !== null) {
        u.flags &= 32767, W = u;
        return;
      }
      if (u = l.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !t && (l = l.sibling, l !== null)) {
        W = l;
        return;
      }
      W = l = u;
    } while (l !== null);
    Nl = 6, W = null;
  }
  function Wv(l, t, u, a, e, n, f, i, c, d, g, E) {
    l.cancelPendingCommit = null;
    do
      Nf();
    while (zl !== 0);
    if ((nl & 6) !== 0) throw Error(m(327));
    if (t !== null) {
      if (t === l.current) throw Error(m(177));
      l === ml && (W = ml = null, F = 0), ga = t, Yt = l, It = u, Yc = e, Bv = a, Pm(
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
  function Pm(l, t, u, a, e, n, f) {
    var i = t.lanes | t.childLanes;
    if (qc = i, i |= Ti, Nd(
      l,
      u,
      i,
      a,
      e,
      n
    ), Fa = null, (u & 335544064) === u ? (ka = Dm(l), a = 10262) : (ka = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, ny(rn, function() {
      return Zc(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), sf = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = H.T, H.T = null, e = X.p, X.p = 2, n = nl, nl |= 4;
      try {
        Km(l, t, u);
      } finally {
        nl = n, X.p = e, H.T = a;
      }
    }
    zl = 1, sf ? $a = Ny(
      f,
      l.containerInfo,
      ka,
      Gc,
      Xc,
      ty,
      Qc,
      Zc,
      ly
    ) : (Gc(), Xc(), Qc());
  }
  function ly(l) {
    if (zl !== 0) {
      var t = Yt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function ty() {
    zl === 3 && (zl = 0, Cv(ga, Yt), zl = 4);
  }
  function Gc() {
    if (zl === 1) {
      zl = 0;
      var l = Yt, t = ga, u = It, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = H.T, H.T = null;
        var e = X.p;
        X.p = 2;
        var n = nl;
        nl |= 4;
        try {
          Ze = df = !1, Mv(t, l, u), u = lo;
          var f = N0(l.containerInfo), i = u.focusedElem, c = u.selectionRange;
          if (f !== i && i && i.ownerDocument && O0(
            i.ownerDocument.documentElement,
            i
          )) {
            if (c !== null && mi(i)) {
              var d = c.start, g = c.end;
              if (g === void 0 && (g = d), "selectionStart" in i)
                i.selectionStart = d, i.selectionEnd = Math.min(
                  g,
                  i.value.length
                );
              else {
                var E = i.ownerDocument || document, v = E && E.defaultView || window;
                if (v.getSelection) {
                  var h = v.getSelection(), O = i.textContent.length, U = Math.min(c.start, O), V = c.end === void 0 ? U : Math.min(c.end, O);
                  !h.extend && U > V && (f = V, V = U, U = f);
                  var r = _0(
                    i,
                    U
                  ), o = _0(
                    i,
                    V
                  );
                  if (r && o && (h.rangeCount !== 1 || h.anchorNode !== r.node || h.anchorOffset !== r.offset || h.focusNode !== o.node || h.focusOffset !== o.offset)) {
                    var y = E.createRange();
                    y.setStart(r.node, r.offset), h.removeAllRanges(), U > V ? (h.addRange(y), h.extend(o.node, o.offset)) : (y.setEnd(o.node, o.offset), h.addRange(y));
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
          ce = !!Pc, lo = Pc = null;
        } finally {
          nl = n, X.p = e, H.T = a;
        }
      }
      l.current = t, zl = 2;
    }
  }
  function Xc() {
    if (zl === 2) {
      zl = 0;
      var l = Yt, t = ga, u = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || u) {
        u = H.T, H.T = null;
        var a = X.p;
        X.p = 2;
        var e = nl;
        nl |= 4;
        try {
          zv(l, t.alternate, t);
        } finally {
          nl = e, X.p = a, H.T = u;
        }
      }
      zl = 3;
    }
  }
  function Qc() {
    if (zl === 4 || zl === 3) {
      zl = 0;
      var l = $a;
      $a = null, hd();
      var t = Yt, u = ga, a = It, e = Bv, n = (a & 335544064) === a ? 10262 : 10256;
      if ((u.subtreeFlags & n) !== 0 || (u.flags & n) !== 0 ? zl = 5 : (zl = 0, ga = Yt = null, $v(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (xu = null), Ff(a), u = u.stateNode, ot && typeof ot.onCommitFiberRoot == "function")
        try {
          ot.onCommitFiberRoot(
            ve,
            u,
            void 0,
            (u.current.flags & 128) === 128
          );
        } catch {
        }
      if (e !== null) {
        u = H.T, n = X.p, X.p = 2, H.T = null;
        try {
          for (var f = t.onRecoverableError, i = 0; i < e.length; i++) {
            var c = e[i];
            f(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          H.T = u, X.p = n;
        }
      }
      if (e = Fa, f = ka, ka = null, e !== null && (Fa = null, f === null && (f = []), l !== null))
        for (c = 0; c < e.length; c++)
          u = (0, e[c])(
            f
          ), u !== void 0 && l.finished.finally(u);
      (It & 3) !== 0 && Nf(), Pt(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === bf ? Je++ : (Je = 0, bf = t) : (Je = 0, bf = null), we(0);
    }
  }
  function $v(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, De(t)));
  }
  function Nf() {
    return $a !== null && ($a.skipTransition(), $a = null), Gc(), Xc(), Qc(), Zc();
  }
  function Zc() {
    if (zl !== 5) return !1;
    var l = Yt, t = qc;
    qc = 0;
    var u = Ff(It), a = H.T, e = X.p;
    try {
      X.p = 32 > u ? 32 : u, H.T = null, u = Yc, Yc = null;
      var n = Yt, f = It;
      if (zl = 0, ga = Yt = null, It = 0, (nl & 6) !== 0) throw Error(m(331));
      var i = nl;
      if (nl |= 4, pv(n.current), Rv(
        n,
        n.current,
        f,
        u
      ), nl = i, we(0, !1), ot && typeof ot.onPostCommitFiberRoot == "function")
        try {
          ot.onPostCommitFiberRoot(ve, n);
        } catch {
        }
      return !0;
    } finally {
      X.p = e, H.T = a, $v(l, t);
    }
  }
  function Fv(l, t, u) {
    t = Ot(u, t), t = nc(l.stateNode, t, 2), l = Cu(l, t, 2), l !== null && (de(l, 2), Pt(l));
  }
  function sl(l, t, u) {
    if (l.tag === 3)
      Fv(l, l, u);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Fv(
            t,
            l,
            u
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (xu === null || !xu.has(a))) {
            l = Ot(u, l), u = Js(2), a = Cu(t, u, 2), a !== null && (ws(
              u,
              a,
              t,
              l
            ), de(a, 2), Pt(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Vc(l, t, u) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new Wm();
      var e = /* @__PURE__ */ new Set();
      a.set(t, e);
    } else
      e = a.get(t), e === void 0 && (e = /* @__PURE__ */ new Set(), a.set(t, e));
    e.has(u) || (jc = !0, e.add(u), l = uy.bind(null, l, t, u), t.then(l, l));
  }
  function uy(l, t, u) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, ml === l && (F & u) === u && ((Nl === 4 || Nl === 3 && (F & 62914560) === F && 300 > ct() - Sf) && (nl & 2) === 0 ? Pa(l, 0) : gf |= u, Wa === F && (Wa = 0)), Pt(l);
  }
  function kv(l, t) {
    t === 0 && (t = Yo()), l = ta(l, t), l !== null && (de(l, t), Pt(l));
  }
  function ay(l) {
    var t = l.memoizedState, u = 0;
    t !== null && (u = t.retryLane), kv(l, u);
  }
  function ey(l, t) {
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
        throw Error(m(314));
    }
    a !== null && a.delete(t), kv(l, u);
  }
  function ny(l, t) {
    return Jf(l, t);
  }
  var te = null, ue = null, Lc = !1, Af = !1, Kc = !1, Xu = 0;
  function Pt(l) {
    l !== ue && l.next === null && (ue === null ? te = ue = l : ue = ue.next = l), Af = !0, Lc || (Lc = !0, iy());
  }
  function we(l, t) {
    if (!Kc && Af) {
      Kc = !0;
      do
        for (var u = !1, a = te; a !== null; ) {
          if (l !== 0) {
            var e = a.pendingLanes;
            if (e === 0) var n = 0;
            else {
              var f = a.suspendedLanes, i = a.pingedLanes;
              n = (1 << 31 - st(42 | l) + 1) - 1, n &= e & ~(f & ~i), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (u = !0, tr(a, n));
          } else
            n = F, n = hn(
              a,
              a === ml ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || re(a, n) || (u = !0, tr(a, n));
          a = a.next;
        }
      while (u);
      Kc = !1;
    }
  }
  function fy() {
    Iv();
  }
  function Iv() {
    Af = Lc = !1;
    var l = 0;
    Xu !== 0 && Sy() && (l = Xu);
    for (var t = ct(), u = null, a = te; a !== null; ) {
      var e = a.next, n = Pv(a, t);
      n === 0 ? (a.next = null, u === null ? te = e : u.next = e, e === null && (ue = u)) : (u = a, (l !== 0 || (n & 3) !== 0) && (Af = !0)), a = e;
    }
    zl !== 0 && zl !== 5 || we(l), Xu !== 0 && (Xu = 0);
  }
  function Pv(l, t) {
    for (var u = l.suspendedLanes, a = l.pingedLanes, e = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var f = 31 - st(n), i = 1 << f, c = e[f];
      c === -1 ? ((i & u) === 0 || (i & a) !== 0) && (e[f] = Od(i, t)) : c <= t && (l.expiredLanes |= i), n &= ~i;
    }
    if (t = ml, u = F, u = hn(
      l,
      l === t ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, u === 0 || l === t && (ol === 2 || ol === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && wf(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((u & 3) === 0 || re(l, u)) {
      if (t = u & -u, t === l.callbackPriority) return t;
      switch (a !== null && wf(a), Ff(u)) {
        case 2:
        case 8:
          u = jo;
          break;
        case 32:
          u = rn;
          break;
        case 268435456:
          u = po;
          break;
        default:
          u = rn;
      }
      return a = lr.bind(null, l), u = Jf(u, a), l.callbackPriority = t, l.callbackNode = u, t;
    }
    return a !== null && a !== null && wf(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function lr(l, t) {
    if (zl !== 0 && zl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var u = l.callbackNode;
    if (Nf() && l.callbackNode !== u)
      return null;
    var a = F;
    return a = hn(
      l,
      l === ml ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Gv(l, a, t), Pv(l, ct()), l.callbackNode != null && l.callbackNode === u ? lr.bind(null, l) : null);
  }
  function tr(l, t) {
    if (Nf()) return null;
    Gv(l, t, !0);
  }
  function iy() {
    Ey(function() {
      (nl & 6) !== 0 ? Jf(
        Ho,
        fy
      ) : Iv();
    });
  }
  function Jc() {
    if (Xu === 0) {
      var l = ia;
      l === 0 && (l = dn, dn <<= 1, (dn & 261888) === 0 && (dn = 256)), Xu = l;
    }
    return Xu;
  }
  function ur(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : bn(l);
  }
  function cy(l, t, u, a, e) {
    if (t === "submit" && u && u.stateNode === e) {
      var n = ur(
        (e[kl] || null).action
      ), f = a.submitter;
      f && (t = (t = f[kl] || null) ? ur(t.formAction) : f.getAttribute("formAction"), t !== null && (n = t, f = null));
      var i = new Nn(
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
    var Wc = Si[wc], oy = Wc.toLowerCase(), sy = Wc[0].toUpperCase() + Wc.slice(1);
    Ht(
      oy,
      "on" + sy
    );
  }
  Ht(M0, "onAnimationEnd"), Ht(U0, "onAnimationIteration"), Ht(C0, "onAnimationStart"), Ht("dblclick", "onDoubleClick"), Ht("focusin", "onFocus"), Ht("focusout", "onBlur"), Ht(Tm, "onTransitionRun"), Ht(Em, "onTransitionStart"), Ht(bm, "onTransitionCancel"), Ht(R0, "onTransitionEnd"), Oa("onMouseEnter", ["mouseout", "mouseover"]), Oa("onMouseLeave", ["mouseout", "mouseover"]), Oa("onPointerEnter", ["pointerout", "pointerover"]), Oa("onPointerLeave", ["pointerout", "pointerover"]), Iu(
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
  ), vy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(We)
  );
  function ar(l, t) {
    t = (t & 4) !== 0;
    for (var u = 0; u < l.length; u++) {
      var a = l[u], e = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var i = a[f], c = i.instance, d = i.currentTarget;
            if (i = i.listener, c !== n && e.isPropagationStopped())
              break l;
            n = i, e.currentTarget = d;
            try {
              n(e);
            } catch (g) {
              Mn(g);
            }
            e.currentTarget = null, n = c;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (i = a[f], c = i.instance, d = i.currentTarget, i = i.listener, c !== n && e.isPropagationStopped())
              break l;
            n = i, e.currentTarget = d;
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
  function $(l, t) {
    var u = t[Zo];
    u === void 0 && (u = t[Zo] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    u.has(a) || (er(t, l, 2, !1), u.add(a));
  }
  function $c(l, t, u) {
    var a = 0;
    t && (a |= 4), er(
      u,
      l,
      a,
      t
    );
  }
  var Df = "_reactListening" + Math.random().toString(36).slice(2);
  function Fc(l) {
    if (!l[Df]) {
      l[Df] = !0, Ko.forEach(function(u) {
        u !== "selectionchange" && (vy.has(u) || $c(u, !1, l), $c(u, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Df] || (t[Df] = !0, $c("selectionchange", !1, t));
    }
  }
  function er(l, t, u, a) {
    switch (wr(t)) {
      case 2:
        var e = a1;
        break;
      case 8:
        e = e1;
        break;
      default:
        e = go;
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
    e0(function() {
      var d = n, g = ui(u), E = [];
      l: {
        var v = H0.get(l);
        if (v !== void 0) {
          var h = Nn, O = l;
          switch (l) {
            case "keypress":
              if (_n(u) === 0) break l;
            case "keydown":
            case "keyup":
              h = $d;
              break;
            case "focusin":
              O = "focus", h = ci;
              break;
            case "focusout":
              O = "blur", h = ci;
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
              h = i0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              h = Bd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              h = lm;
              break;
            case M0:
            case U0:
            case C0:
              h = Xd;
              break;
            case R0:
              h = um;
              break;
            case "scroll":
            case "scrollend":
              h = qd;
              break;
            case "wheel":
              h = em;
              break;
            case "copy":
            case "cut":
            case "paste":
              h = Zd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              h = o0;
              break;
            case "submit":
              h = Id;
              break;
            case "toggle":
            case "beforetoggle":
              h = fm;
          }
          var U = (t & 4) !== 0, V = !U && (l === "scroll" || l === "scrollend"), r = U ? v !== null ? v + "Capture" : null : v;
          U = [];
          for (var o = d, y; o !== null; ) {
            var T = o;
            if (y = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || y === null || r === null || (T = he(o, r), T != null && U.push(
              $e(o, T, y)
            )), V) break;
            o = o.return;
          }
          0 < U.length && (v = new h(
            v,
            O,
            null,
            u,
            g
          ), E.push({ event: v, listeners: U }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (h = l === "mouseover" || l === "pointerover", v = l === "mouseout" || l === "pointerout", h && u !== ti && (O = u.relatedTarget || u.fromElement) && (ku(O) || O[ba]))
            break l;
          (v || h) && (O = g.window === g ? g : (h = g.ownerDocument) ? h.defaultView || h.parentWindow : window, v ? (h = u.relatedTarget || u.toElement, v = d, h = h ? ku(h) : null, h !== null && (V = L(h), U = h.tag, h !== V || U !== 5 && U !== 27 && U !== 6) && (h = null)) : (v = null, h = d), v !== h && (U = i0, T = "onMouseLeave", r = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (U = o0, T = "onPointerLeave", r = "onPointerEnter", o = "pointer"), V = v == null ? O : ye(v), y = h == null ? O : ye(h), O = new U(
            T,
            o + "leave",
            v,
            u,
            g
          ), O.target = V, O.relatedTarget = y, T = null, ku(g) === d && (U = new U(
            r,
            o + "enter",
            h,
            u,
            g
          ), U.target = y, U.relatedTarget = V, T = U), V = T, U = v && h ? ft(
            v,
            h,
            ry
          ) : null, v !== null && nr(
            E,
            O,
            v,
            U,
            !1
          ), h !== null && V !== null && nr(
            E,
            V,
            h,
            U,
            !0
          )));
        }
        l: {
          if (v = d ? ye(d) : window, h = v.nodeName && v.nodeName.toLowerCase(), h === "select" || h === "input" && v.type === "file")
            var M = g0;
          else if (y0(v))
            if (S0)
              M = hm;
            else {
              M = mm;
              var k = dm;
            }
          else
            h = v.nodeName, !h || h.toLowerCase() !== "input" || v.type !== "checkbox" && v.type !== "radio" ? d && li(d.elementType) && (M = g0) : M = ym;
          if (M && (M = M(l, d))) {
            h0(
              E,
              M,
              u,
              g
            );
            break l;
          }
          k && k(l, v, d);
        }
        switch (k = d ? ye(d) : window, l) {
          case "focusin":
            (y0(k) || k.contentEditable === "true") && (Ca = k, yi = d, Oe = null);
            break;
          case "focusout":
            Oe = yi = Ca = null;
            break;
          case "mousedown":
            hi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            hi = !1, A0(E, u, g);
            break;
          case "selectionchange":
            if (Sm) break;
          case "keydown":
          case "keyup":
            A0(E, u, g);
        }
        var j;
        if (si)
          l: {
            switch (l) {
              case "compositionstart":
                var B = "onCompositionStart";
                break l;
              case "compositionend":
                B = "onCompositionEnd";
                break l;
              case "compositionupdate":
                B = "onCompositionUpdate";
                break l;
            }
            B = void 0;
          }
        else
          Ua ? d0(l, u) && (B = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (B = "onCompositionStart");
        B && (s0 && u.locale !== "ko" && (Ua || B !== "onCompositionStart" ? B === "onCompositionEnd" && Ua && (j = n0()) : (bu = g, ni = "value" in bu ? bu.value : bu.textContent, Ua = !0)), k = Mf(d, B), 0 < k.length && (B = new c0(
          B,
          l,
          null,
          u,
          g
        ), E.push({ event: B, listeners: k }), j ? B.data = j : (j = m0(u), j !== null && (B.data = j)))), (j = cm ? om(l, u) : sm(l, u)) && (B = Mf(d, "onBeforeInput"), 0 < B.length && (k = new c0(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          g
        ), E.push({
          event: k,
          listeners: B
        }), k.data = j)), cy(
          E,
          l,
          d,
          u,
          g
        );
      }
      ar(E, t);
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
  function ry(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function nr(l, t, u, a, e) {
    for (var n = t._reactName, f = []; u !== null && u !== a; ) {
      var i = u, c = i.alternate, d = i.stateNode;
      if (i = i.tag, c !== null && c === a) break;
      i !== 5 && i !== 26 && i !== 27 || d === null || (c = d, e ? (d = he(u, n), d != null && f.unshift(
        $e(u, d, c)
      )) : e || (d = he(u, n), d != null && f.push(
        $e(u, d, c)
      ))), u = u.return;
    }
    f.length !== 0 && l.push({ event: t, listeners: f });
  }
  var dy = /\r\n?/g, my = /\u0000|\uFFFD/g;
  function fr(l) {
    return (typeof l == "string" ? l : "" + l).replace(dy, `
`).replace(my, "");
  }
  function ir(l, t) {
    return t = fr(t), fr(l) === t;
  }
  function vl(l, t, u, a, e, n) {
    switch (u) {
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
        En(l, u, a);
        break;
      case "style":
        u0(l, a, n);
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
          typeof n == "function" && (u === "formAction" ? (t !== "input" && vl(l, t, "name", e.name, e, null), vl(
            l,
            t,
            "formEncType",
            e.formEncType,
            e,
            null
          ), vl(
            l,
            t,
            "formMethod",
            e.formMethod,
            e,
            null
          ), vl(
            l,
            t,
            "formTarget",
            e.formTarget,
            e,
            null
          )) : (vl(l, t, "encType", e.encType, e, null), vl(l, t, "method", e.method, e, null), vl(l, t, "target", e.target, e, null)));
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
        a != null && $("scroll", l);
        return;
      case "onScrollEnd":
        a != null && $("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(m(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(m(60));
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
        $("beforetoggle", l), $("toggle", l), Tn(l, "popover", a);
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
          u = jd.get(u) || u, Tn(l, u, a);
        else return;
    }
    ul = !0;
  }
  function Ic(l, t, u, a, e, n) {
    switch (u) {
      case "style":
        u0(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(m(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(m(60));
            n?.__html !== u && (l.innerHTML = u);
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
        a != null && $("scroll", l);
        return;
      case "onScrollEnd":
        a != null && $("scrollend", l);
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
        if (!Jo.hasOwnProperty(u))
          l: {
            if (u[0] === "o" && u[1] === "n" && (e = u.endsWith("Capture"), n = u.slice(2, e ? u.length - 7 : void 0), t = l[kl] || null, t = t != null ? t[u] : null, typeof t == "function" && l.removeEventListener(n, t, e), typeof a == "function")) {
              typeof t != "function" && t !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, a, e);
              break l;
            }
            ul = !0, u in l ? l[u] = a : a === !0 ? l.setAttribute(u, "") : Tn(l, u, a);
          }
        return;
    }
    ul = !0;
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
        $("error", l), $("load", l);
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
                  throw Error(m(137, t));
                default:
                  vl(l, t, n, f, u, null);
              }
          }
        e && vl(l, t, "srcSet", u.srcSet, u, null), a && vl(l, t, "src", u.src, u, null);
        return;
      case "input":
        $("invalid", l);
        var i = n = f = e = null, c = null, d = null;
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
                  d = g;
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
                    throw Error(m(137, t));
                  break;
                default:
                  vl(l, t, a, g, u, null);
              }
          }
        Io(
          l,
          n,
          i,
          c,
          d,
          f,
          e,
          !1
        );
        return;
      case "select":
        $("invalid", l), a = f = n = null;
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
                vl(l, t, e, i, u, null);
            }
        t = n, u = f, l.multiple = !!a, t != null ? Na(l, !!a, t, !1) : u != null && Na(l, !!a, u, !0);
        return;
      case "textarea":
        $("invalid", l), n = e = a = null;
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
                if (i != null) throw Error(m(91));
                break;
              default:
                vl(l, t, f, i, u, null);
            }
        l0(l, a, e, n);
        return;
      case "option":
        for (c in u)
          u.hasOwnProperty(c) && (a = u[c], a != null) && (c === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : vl(l, t, c, a, u, null));
        return;
      case "dialog":
        $("beforetoggle", l), $("toggle", l), $("cancel", l), $("close", l);
        break;
      case "iframe":
      case "object":
        $("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < We.length; a++)
          $(We[a], l);
        break;
      case "image":
        $("error", l), $("load", l);
        break;
      case "details":
        $("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        $("error", l), $("load", l);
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
        for (d in u)
          if (u.hasOwnProperty(d) && (a = u[d], a != null))
            switch (d) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(m(137, t));
              default:
                vl(l, t, d, a, u, null);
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
      u.hasOwnProperty(i) && (a = u[i], a != null && vl(l, t, i, a, u, null));
  }
  var yy = {};
  function hy(l, t, u, a) {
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
        var e = null, n = null, f = null, i = null, c = null, d = null, g = null;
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
                a.hasOwnProperty(h) || vl(l, t, h, null, a, E);
            }
        }
        for (var v in a) {
          var h = a[v];
          if (E = u[v], a.hasOwnProperty(v) && (h != null || E != null))
            switch (v) {
              case "type":
                h !== E && (ul = !0), n = h;
                break;
              case "name":
                h !== E && (ul = !0), e = h;
                break;
              case "checked":
                h !== E && (ul = !0), d = h;
                break;
              case "defaultChecked":
                h !== E && (ul = !0), g = h;
                break;
              case "value":
                h !== E && (ul = !0), f = h;
                break;
              case "defaultValue":
                h !== E && (ul = !0), i = h;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(m(137, t));
                break;
              default:
                h !== E && vl(
                  l,
                  t,
                  v,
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
          d,
          g,
          n,
          e
        );
        return;
      case "select":
        h = f = i = v = null;
        for (n in u)
          if (c = u[n], u.hasOwnProperty(n) && c != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                h = c;
              default:
                a.hasOwnProperty(n) || vl(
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
                n !== c && (ul = !0), v = n;
                break;
              case "defaultValue":
                n !== c && (ul = !0), i = n;
                break;
              case "multiple":
                n !== c && (ul = !0), f = n;
              default:
                n !== c && vl(
                  l,
                  t,
                  e,
                  n,
                  a,
                  c
                );
            }
        t = i, u = f, a = h, v != null ? Na(l, !!u, v, !1) : !!a != !!u && (t != null ? Na(l, !!u, t, !0) : Na(l, !!u, u ? [] : "", !1));
        return;
      case "textarea":
        h = v = null;
        for (i in u)
          if (e = u[i], u.hasOwnProperty(i) && e != null && !a.hasOwnProperty(i))
            switch (i) {
              case "value":
                break;
              case "children":
                break;
              default:
                vl(l, t, i, null, a, e);
            }
        for (f in a)
          if (e = a[f], n = u[f], a.hasOwnProperty(f) && (e != null || n != null))
            switch (f) {
              case "value":
                e !== n && (ul = !0), v = e;
                break;
              case "defaultValue":
                e !== n && (ul = !0), h = e;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (e != null) throw Error(m(91));
                break;
              default:
                e !== n && vl(l, t, f, e, a, n);
            }
        Po(l, v, h);
        return;
      case "option":
        for (var O in u)
          v = u[O], u.hasOwnProperty(O) && v != null && !a.hasOwnProperty(O) && (O === "selected" ? l.selected = !1 : vl(
            l,
            t,
            O,
            null,
            a,
            v
          ));
        for (c in a)
          v = a[c], h = u[c], a.hasOwnProperty(c) && v !== h && (v != null || h != null) && (c === "selected" ? (v !== h && (ul = !0), l.selected = v && typeof v != "function" && typeof v != "symbol") : vl(
            l,
            t,
            c,
            v,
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
        for (var U in u)
          v = u[U], u.hasOwnProperty(U) && v != null && !a.hasOwnProperty(U) && vl(l, t, U, null, a, v);
        for (d in a)
          if (v = a[d], h = u[d], a.hasOwnProperty(d) && v !== h && (v != null || h != null))
            switch (d) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(m(137, t));
                break;
              default:
                vl(
                  l,
                  t,
                  d,
                  v,
                  a,
                  h
                );
            }
        return;
      default:
        if (li(t)) {
          for (var V in u)
            v = u[V], u.hasOwnProperty(V) && v !== void 0 && !a.hasOwnProperty(V) && Ic(
              l,
              t,
              V,
              void 0,
              a,
              v
            );
          for (g in a)
            v = a[g], h = u[g], !a.hasOwnProperty(g) || v === h || v === void 0 && h === void 0 || Ic(
              l,
              t,
              g,
              v,
              a,
              h
            );
          return;
        }
    }
    for (var r in u)
      v = u[r], u.hasOwnProperty(r) && v != null && !a.hasOwnProperty(r) && vl(l, t, r, null, a, v);
    for (E in a)
      v = a[E], h = u[E], !a.hasOwnProperty(E) || v === h || v == null && h == null || vl(l, t, E, v, a, h);
  }
  function cr(l) {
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
  function gy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, u = performance.getEntriesByType("resource"), a = 0; a < u.length; a++) {
        var e = u[a], n = e.transferSize, f = e.initiatorType, i = e.duration;
        if (n && i && cr(f)) {
          for (f = 0, i = e.responseEnd, a += 1; a < u.length; a++) {
            var c = u[a], d = c.startTime;
            if (d > i) break;
            var g = c.transferSize, E = c.initiatorType;
            g && cr(E) && (c = c.responseEnd, f += g * (c < i ? 1 : (i - d) / (c - d)));
          }
          if (--a, t += 8 * (n + f) / (e.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var Pc = null, lo = null;
  function Fe(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function or(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function sr(l, t) {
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
  function vr(l, t, u, a) {
    return u = Fe(
      u
    ).createElement(l), u[xl] = a, u[kl] = t, Vl(u, l, t), jl(u), u;
  }
  function to(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var uo = null;
  function Sy() {
    var l = window.event;
    return l && l.type === "popstate" ? l === uo ? !1 : (uo = l, !0) : (uo = null, !1);
  }
  var ao = typeof setTimeout == "function" ? setTimeout : void 0, Ty = typeof clearTimeout == "function" ? clearTimeout : void 0, rr = typeof Promise == "function" ? Promise : void 0, dr = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ao, Ey = typeof queueMicrotask == "function" ? queueMicrotask : typeof rr < "u" ? function(l) {
    return rr.resolve(null).then(l).catch(by);
  } : ao;
  function by(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Qu(l) {
    return l === "head";
  }
  function mr(l, t) {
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
          vo(
            l.ownerDocument.documentElement
          );
        else if (u === "head") {
          u = l.ownerDocument.head, vo(u);
          for (var n = u.firstChild; n; ) {
            var f = n.nextSibling, i = n.nodeName;
            n[me] || i === "SCRIPT" || i === "STYLE" || i === "LINK" && n.rel.toLowerCase() === "stylesheet" || u.removeChild(n), n = f;
          }
        } else
          u === "body" && vo(l.ownerDocument.body);
      u = e;
    } while (u);
    oe(t);
  }
  function yr(l, t) {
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
  function hr(l, t, u) {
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
  function gr(l, t) {
    l = l.style, t = t.style;
    var u = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), u = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (u = t.display, l.display = u == null || typeof u == "boolean" ? "" : u, u = t.margin, u != null ? l.margin = u : (u = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = u == null || typeof u == "boolean" ? "" : u, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function zy(l, t, u) {
    return u = u.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= u.innerHeight && l.left <= u.innerWidth
    };
  }
  function eo(l) {
    var t = l.getBoundingClientRect(), u = getComputedStyle(l);
    return zy(t, u, l);
  }
  function _y(l) {
    return l.documentElement.clientHeight;
  }
  function Oy(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Ny(l, t, u, a, e, n, f, i, c) {
    var d = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var g = d.startViewTransition({
        update: function() {
          var v = d.defaultView, h = v.navigation && v.navigation.transition, O = d.fonts.status;
          a();
          var U = [];
          if (O === "loaded" && (_y(d), d.fonts.status === "loading" && U.push(d.fonts.ready)), O = U.length, l !== null)
            for (var V = l.suspenseyImages, r = 0, o = 0; o < V.length; o++) {
              var y = V[o];
              if (!y.complete) {
                var T = y.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < v.innerHeight && T.left < v.innerWidth) {
                  if (r += xr(y), r > Rf) {
                    U.length = O;
                    break;
                  }
                  y = new Promise(
                    Oy.bind(y)
                  ), U.push(y);
                }
              }
            }
          if (0 < U.length)
            return v = Promise.race([
              Promise.all(U),
              new Promise(function(M) {
                return setTimeout(M, 500);
              })
            ]).then(e, e), (h ? Promise.allSettled([h.finished, v]) : v).then(n, n);
          if (e(), h)
            return h.finished.then(
              n,
              n
            );
          n();
        },
        types: u
      });
      d.__reactViewTransition = g;
      var E = [];
      return g.ready.then(
        function() {
          for (var v = d.documentElement.getAnimations({
            subtree: !0
          }), h = 0; h < v.length; h++) {
            var O = v[h], U = O.effect, V = U.pseudoElement;
            if (V != null && V.startsWith("::view-transition")) {
              E.push(O), O = U.getKeyframes();
              for (var r = V = void 0, o = !0, y = 0; y < O.length; y++) {
                var T = O[y], M = T.width;
                if (V === void 0) V = M;
                else if (V !== M) {
                  o = !1;
                  break;
                }
                if (M = T.height, r === void 0) r = M;
                else if (r !== M) {
                  o = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              o && V !== void 0 && r !== void 0 && (U.setKeyframes(O), o = getComputedStyle(
                U.target,
                U.pseudoElement
              ), o.width !== V || o.height !== r) && (o = O[0], o.width = V, o.height = r, o = O[O.length - 1], o.width = V, o.height = r, U.setKeyframes(O));
            }
          }
          f();
        },
        function(v) {
          d.__reactViewTransition === g && (d.__reactViewTransition = null);
          try {
            typeof v == "object" && v !== null && v.name === "InvalidStateError" && (v.message === "View transition was skipped because document visibility state is hidden." || v.message === "Skipping view transition because document visibility state has become hidden." || v.message === "Skipping view transition because viewport size changed." || v.message === "Transition was aborted because of invalid state") && (v = null), v !== null && c(v);
          } finally {
            a(), e(), f();
          }
        }
      ), g.finished.finally(function() {
        for (var v = 0; v < E.length; v++)
          E[v].cancel();
        d.__reactViewTransition === g && (d.__reactViewTransition = null), i();
      }), g;
    } catch {
      return a(), e(), f(), null;
    }
  }
  function Sa(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  Sa.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : w({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, Sa.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, u = l.getAnimations({ subtree: !0 }), a = [], e = 0; e < u.length; e++) {
      var n = u[e].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(u[e]);
    }
    return a;
  }, Sa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Sr(l) {
    return {
      name: l,
      group: new Sa("group", l),
      imagePair: new Sa("image-pair", l),
      old: new Sa("old", l),
      new: new Sa("new", l)
    };
  }
  function St(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  St.prototype.addEventListener = function(l, t, u) {
    var a = null, e = null;
    if (!(u != null && typeof u != "boolean" && (a = u.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Er(n, l, t, u) === -1) {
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
          Ay,
          l,
          i,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function Ay(l, t, u, a) {
    return yl(l).addEventListener(
      t,
      u,
      a
    ), !1;
  }
  St.prototype.removeEventListener = function(l, t, u) {
    var a = this._eventListeners;
    if (a !== null && (t = Er(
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
        Dy,
        l,
        u,
        e
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function Dy(l, t, u, a) {
    return yl(l).removeEventListener(
      t,
      u,
      a
    ), !1;
  }
  function ae(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Tr(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Er(l, t, u, a) {
    if (l.length === 0) return -1;
    a = Tr(a);
    for (var e = 0; e < l.length; e++) {
      var n = l[e];
      if (n.type === t && n.listener === u && Tr(n.optionsOrUseCapture) === a)
        return e;
    }
    return -1;
  }
  St.prototype.dispatchEvent = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = yl(t);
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
  }, St.prototype.focus = function(l) {
    S(
      this._fragmentFiber.child,
      !0,
      br,
      l,
      void 0,
      void 0
    );
  };
  function br(l, t) {
    return l.tag === 6 ? !1 : (l = yl(l), Gy(l, t));
  }
  St.prototype.focusLast = function(l) {
    var t = [];
    S(
      this._fragmentFiber.child,
      !0,
      no,
      t,
      void 0,
      void 0
    );
    for (var u = t.length - 1; 0 <= u && !br(t[u], l); u--) ;
  };
  function no(l, t) {
    return t.push(l), !1;
  }
  St.prototype.blur = function() {
    var l = R(
      this._fragmentFiber
    );
    l !== null && (l = yl(l), l = Fe(l).activeElement, l !== null && S(
      this._fragmentFiber.child,
      !1,
      My,
      l,
      void 0,
      void 0
    ));
  };
  function My(l, t) {
    return l.tag === 6 ? !1 : (l = yl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  St.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), S(
      this._fragmentFiber.child,
      !1,
      Uy,
      l,
      void 0,
      void 0
    );
  };
  function Uy(l, t) {
    return l.tag === 6 || (l = yl(l), t.observe(l)), !1;
  }
  St.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), S(
        this._fragmentFiber.child,
        !1,
        Cy,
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
  function Cy(l, t) {
    return l.tag === 6 || (l = yl(l), t.unobserve(l)), !1;
  }
  var Bt = [], fo = !1;
  function Ry(l, t, u) {
    Bt.push({
      fragmentInstance: l,
      observer: t,
      instance: u
    }), fo || (fo = !0, Xy(function() {
      fo = !1;
      var a = Bt;
      Bt = [];
      for (var e = 0; e < a.length; e++) {
        var n = a[e];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  St.prototype.getClientRects = function() {
    var l = [];
    return S(
      this._fragmentFiber.child,
      !1,
      Hy,
      l,
      void 0,
      void 0
    ), l;
  };
  function Hy(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var u = l.ownerDocument.createRange();
      u.selectNodeContents(l), t.push.apply(t, u.getClientRects());
    } else
      l = yl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  St.prototype.getRootNode = function(l) {
    var t = R(
      this._fragmentFiber
    );
    return t === null ? this : yl(t).getRootNode(l);
  }, St.prototype.compareDocumentPosition = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var u = [];
    S(
      this._fragmentFiber.child,
      !1,
      no,
      u,
      void 0,
      void 0
    );
    var a = yl(t);
    if (u.length === 0) {
      if (u = a, bl(this._fragmentFiber)) {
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
      return u === l ? e = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = et(t)[1], u === null ? e = Node.DOCUMENT_POSITION_PRECEDING : (l = yl(u).compareDocumentPosition(
        l
      ), e = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), e |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = yl(u[0]), e = yl(u[u.length - 1]);
    var n = bl(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(l), i = e.compareDocumentPosition(l), c = f & Node.DOCUMENT_POSITION_CONTAINED_BY || i & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return i = a && n && f & Node.DOCUMENT_POSITION_FOLLOWING && i & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && e === l || c || i ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && e === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || jy(
      t,
      this._fragmentFiber,
      u[0],
      u[u.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function jy(l, t, u, a, e) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === u) && (t = ft(
      u,
      n,
      Gt
    ), t === null ? t = !1 : (S(
      t,
      !0,
      wu,
      n,
      u
    ), n = Tt, Tt = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = ft(
      a,
      n,
      Gt
    ), t === null ? t = !1 : (S(
      t,
      !0,
      xt,
      n,
      a
    ), n = Tt, nt = Tt = null, t = n !== null)), t) : !1;
  }
  function zr(l, t) {
    var u = l.ownerDocument.createRange();
    u.selectNodeContents(l), l = u.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  St.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(m(566));
    var t = [];
    S(
      this._fragmentFiber.child,
      !1,
      no,
      t,
      void 0,
      void 0
    );
    var u = l !== !1;
    if (t.length === 0) {
      var a = et(
        this._fragmentFiber
      );
      if (a = u ? a[1] || a[0] || R(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = yl(a), zr(l, u);
        return;
      }
      if (a = yl(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          u = "host" in a ? a.host : null, u !== null && u.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = u ? t.length - 1 : 0; a !== (u ? -1 : t.length); ) {
      var e = t[a];
      e.tag === 6 ? (e = yl(e), zr(e, u)) : yl(e).scrollIntoView(l), a += u ? -1 : 1;
    }
  };
  function py(l, t) {
    return l = yl(l), _r(l, t), !1;
  }
  function _r(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Or(l, t) {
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
    }), _r(l, t));
  }
  function qy(l, t) {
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
      typeof n.rootMargin == "string" ? Ry(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function io(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var u = t;
      switch (t = t.nextSibling, u.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          io(u), Sn(u);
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
  function Yy(l, t, u, a) {
    for (; l.nodeType === 1; ) {
      var e = u;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[me])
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
      if (l = Ut(l.nextSibling), l === null) break;
    }
    return null;
  }
  function By(l, t, u) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = Ut(l.nextSibling), l === null)) return null;
    return l;
  }
  function Nr(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ut(l.nextSibling), l === null)) return null;
    return l;
  }
  function co(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function oo(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function xy(l, t) {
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
  function Ut(l) {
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
  var so = null;
  function Ar(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "/$" || u === "/&") {
          if (t === 0)
            return Ut(l.nextSibling);
          t--;
        } else
          u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Dr(l) {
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
  function Gy(l, t) {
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
  function Xy(l) {
    dr(function() {
      dr(function(t) {
        return l(t);
      });
    });
  }
  function Mr(l, t, u) {
    switch (t = Fe(u), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(m(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(m(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(m(454));
        return l;
      default:
        throw Error(m(451));
    }
  }
  function Ur(l, t, u) {
    for (var a in u) {
      var e = u[a];
      u.hasOwnProperty(a) && e != null && vl(l, t, a, null, yy, e);
    }
    u.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Vt && (l.onclick = null), Sn(l);
  }
  function vo(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Sn(l);
  }
  var Ct = /* @__PURE__ */ new Map(), Cr = /* @__PURE__ */ new Set();
  function ke(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var hu = X.d;
  X.d = {
    f: Qy,
    r: Zy,
    D: Vy,
    C: Ly,
    L: Ky,
    m: Jy,
    X: Wy,
    S: wy,
    M: $y
  };
  function Qy() {
    var l = hu.f(), t = zf();
    return l || t;
  }
  function Zy(l) {
    var t = za(l);
    t !== null && t.tag === 5 && t.type === "form" ? Hs(t) : hu.r(l);
  }
  var ee = typeof document > "u" ? null : document;
  function Rr(l, t, u) {
    var a = ee;
    if (a && typeof t == "string" && t) {
      var e = zt(t);
      e = 'link[rel="' + l + '"][href="' + e + '"]', typeof u == "string" && (e += '[crossorigin="' + u + '"]'), Cr.has(e) || (Cr.add(e), l = { rel: l, crossOrigin: u, href: t }, a.querySelector(e) === null && (t = a.createElement("link"), Vl(t, "link", l), jl(t), a.head.appendChild(t)));
    }
  }
  function Vy(l) {
    hu.D(l), Rr("dns-prefetch", l, null);
  }
  function Ly(l, t) {
    hu.C(l, t), Rr("preconnect", l, t);
  }
  function Ky(l, t, u) {
    hu.L(l, t, u);
    var a = ee;
    if (a && l && t) {
      var e = 'link[rel="preload"][as="' + zt(t) + '"]';
      t === "image" && u && u.imageSrcSet ? (e += '[imagesrcset="' + zt(
        u.imageSrcSet
      ) + '"]', typeof u.imageSizes == "string" && (e += '[imagesizes="' + zt(
        u.imageSizes
      ) + '"]')) : e += '[href="' + zt(l) + '"]';
      var n = e;
      switch (t) {
        case "style":
          n = ne(l);
          break;
        case "script":
          n = fe(l);
      }
      if (!(Ct.has(n) || (l = w(
        {
          rel: "preload",
          href: t === "image" && u && u.imageSrcSet ? void 0 : l,
          as: t
        },
        u
      ), Ct.set(n, l), a.querySelector(e) !== null || t === "style" && a.querySelector(Ie(n)) || t === "script" && a.querySelector(Pe(n))))) {
        var f = a.createElement("link");
        Vl(f, "link", l), t === "style" && (f[gn] = !0, f.onload = f.onerror = function() {
          Lo(f);
        }), jl(f), a.head.appendChild(f);
      }
    }
  }
  function Jy(l, t) {
    hu.m(l, t);
    var u = ee;
    if (u && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", e = 'link[rel="modulepreload"][as="' + zt(a) + '"][href="' + zt(l) + '"]', n = e;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = fe(l);
      }
      if (!Ct.has(n) && (l = w({ rel: "modulepreload", href: l }, t), Ct.set(n, l), u.querySelector(e) === null)) {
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
        a = u.createElement("link"), Vl(a, "link", l), jl(a), u.head.appendChild(a);
      }
    }
  }
  function wy(l, t, u) {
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
          l = w(
            { rel: "stylesheet", href: l, "data-precedence": t },
            u
          ), (u = Ct.get(n)) && ro(l, u);
          var c = f = a.createElement("link");
          jl(c), Vl(c, "link", l), c._p = new Promise(function(d, g) {
            c.onload = d, c.onerror = g;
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
  function Wy(l, t) {
    hu.X(l, t);
    var u = ee;
    if (u && l) {
      var a = _a(u).hoistableScripts, e = fe(l), n = a.get(e);
      n || (n = u.querySelector(Pe(e)), n || (l = w({ src: l, async: !0 }, t), (t = Ct.get(e)) && mo(l, t), n = u.createElement("script"), jl(n), Vl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function $y(l, t) {
    hu.M(l, t);
    var u = ee;
    if (u && l) {
      var a = _a(u).hoistableScripts, e = fe(l), n = a.get(e);
      n || (n = u.querySelector(Pe(e)), n || (l = w({ src: l, async: !0, type: "module" }, t), (t = Ct.get(e)) && mo(l, t), n = u.createElement("script"), jl(n), Vl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function Hr(l, t, u, a) {
    var e = (e = Su.current) ? ke(e) : null;
    if (!e) throw Error(m(446));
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
          )) ? n._p || (f.instance = n, f.state.loading = 5) : (n = Ct.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, Ct.set(l, n)), Fy(
            e,
            l,
            n,
            f.state
          ))), t && a === null)
            throw Error(m(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(m(529, ""));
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
        throw Error(m(444, l));
    }
  }
  function ne(l) {
    return 'href="' + zt(l) + '"';
  }
  function Ie(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function jr(l) {
    return w({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Fy(l, t, u, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[gn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[gn] = !0, t.onload = t.onerror = Lo.bind(null, t), Vl(t, "link", u), jl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function fe(l) {
    return '[src="' + zt(l) + '"]';
  }
  function Pe(l) {
    return "script[async]" + l;
  }
  function pr(l, t, u) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + zt(u.href) + '"]'
          );
          if (a)
            return t.instance = a, jl(a), a;
          var e = w({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), jl(a), Vl(a, "style", e), Uf(a, u.precedence, l), t.instance = a;
        case "stylesheet":
          e = ne(u.href);
          var n = l.querySelector(
            Ie(e)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, jl(n), n;
          a = jr(u), (e = Ct.get(e)) && ro(a, e), n = (l.ownerDocument || l).createElement("link"), jl(n);
          var f = n;
          return f._p = new Promise(function(i, c) {
            f.onload = i, f.onerror = c;
          }), Vl(n, "link", a), t.state.loading |= 4, Uf(n, u.precedence, l), t.instance = n;
        case "script":
          return n = fe(u.src), (e = l.querySelector(
            Pe(n)
          )) ? (t.instance = e, jl(e), e) : (a = u, (e = Ct.get(n)) && (a = w({}, u), mo(a, e)), l = l.ownerDocument || l, e = l.createElement("script"), jl(e), Vl(e, "link", a), l.head.appendChild(e), t.instance = e);
        case "void":
          return null;
        default:
          throw Error(m(443, t.type));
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
  function ro(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function mo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Cf = null;
  function qr(l, t, u) {
    if (Cf === null) {
      var a = /* @__PURE__ */ new Map(), e = Cf = /* @__PURE__ */ new Map();
      e.set(u, a);
    } else
      e = Cf, a = e.get(u), a || (a = /* @__PURE__ */ new Map(), e.set(u, a));
    if (a.has(l)) return a;
    for (a.set(l, null), u = u.getElementsByTagName(l), e = 0; e < u.length; e++) {
      var n = u[e];
      if (!(n[me] || n[xl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = n.getAttribute(t) || "";
        f = l + f;
        var i = a.get(f);
        i ? i.push(n) : a.set(f, [n]);
      }
    }
    return a;
  }
  function yo(l, t, u) {
    l = l.ownerDocument || l, l.head.insertBefore(
      u,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function ky(l, t, u) {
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
  function Yr(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Br(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function xr(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Gr(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += xr(t), l.suspenseyImages.push(t)), l = l1.bind(l), t.decode().then(l, l));
  }
  function Iy(l, t, u, a) {
    if (u.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (u.state.loading & 4) === 0) {
      if (u.instance === null) {
        var e = ne(a.href), n = t.querySelector(
          Ie(e)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), u.state.loading |= 4, u.instance = n, jl(n);
          return;
        }
        n = t.ownerDocument || t, a = jr(a), (e = Ct.get(e)) && ro(a, e), n = n.createElement("link"), jl(n);
        var f = n;
        f._p = new Promise(function(i, c) {
          f.onload = i, f.onerror = c;
        }), Vl(n, "link", a), u.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(u, t), (t = u.state.preload) && (u.state.loading & 3) === 0 && (l.count++, u = ln.bind(l), t.addEventListener("load", u), t.addEventListener("error", u));
    }
  }
  var Rf = 0;
  function Py(l, t) {
    return l.stylesheets && l.count === 0 && jf(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(u) {
      var a = setTimeout(function() {
        if (l.stylesheets && jf(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Rf === 0 && (Rf = 62500 * gy());
      var e = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && jf(l, l.stylesheets), l.unsuspend)) {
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
  function Xr(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) jf(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ln() {
    this.count--, Xr(this);
  }
  function l1() {
    this.imgCount--, Xr(this);
  }
  var Hf = null;
  function jf(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Hf = /* @__PURE__ */ new Map(), t.forEach(t1, l), Hf = null, ln.call(l));
  }
  function t1(l, t) {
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
  function u1(l, t, u, a, e, n, f, i, c) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Wf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Wf(0), this.hiddenUpdates = Wf(null), this.identifierPrefix = a, this.onUncaughtError = e, this.onCaughtError = n, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Qr(l, t, u, a, e, n, f, i, c, d, g, E) {
    return l = new u1(
      l,
      t,
      u,
      f,
      c,
      d,
      g,
      E,
      i
    ), t = 1, n === !0 && (t |= 24), n = Il(3, null, null, t), l.current = n, n.stateNode = l, t = Ui(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: u,
      cache: t
    }, ji(n), l;
  }
  function Zr(l) {
    return l ? (l = ja, l) : ja;
  }
  function Vr(l, t, u, a, e, n) {
    e = Zr(e), a.context === null ? a.context = e : a.pendingContext = e, a = Uu(t), a.payload = { element: u }, n = n === void 0 ? null : n, n !== null && (a.callback = n), u = Cu(l, a, t), u !== null && (ut(u, l, t), Re(u, l, t));
  }
  function Lr(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var u = l.retryLane;
      l.retryLane = u !== 0 && u < t ? u : t;
    }
  }
  function ho(l, t) {
    Lr(l, t), (l = l.alternate) && Lr(l, t);
  }
  function Kr(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = ta(l, 67108864);
      t !== null && ut(t, l, 67108864), ho(l, 67108864);
    }
  }
  function Jr(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = gt();
      t = $f(t);
      var u = ta(l, t);
      u !== null && ut(u, l, t), ho(l, t);
    }
  }
  var ce = !0;
  function a1(l, t, u, a) {
    var e = H.T;
    H.T = null;
    var n = X.p;
    try {
      X.p = 2, go(l, t, u, a);
    } finally {
      X.p = n, H.T = e;
    }
  }
  function e1(l, t, u, a) {
    var e = H.T;
    H.T = null;
    var n = X.p;
    try {
      X.p = 8, go(l, t, u, a);
    } finally {
      X.p = n, H.T = e;
    }
  }
  function go(l, t, u, a) {
    if (ce) {
      var e = So(a);
      if (e === null)
        kc(
          l,
          t,
          a,
          pf,
          u
        ), Wr(l, a);
      else if (f1(
        e,
        l,
        t,
        u,
        a
      ))
        a.stopPropagation();
      else if (Wr(l, a), t & 4 && -1 < n1.indexOf(l)) {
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
                      var c = 1 << 31 - st(f);
                      i.entanglements[1] |= c, f &= ~c;
                    }
                    Pt(n), (nl & 6) === 0 && (Tf = ct() + 500, we(0));
                  }
                }
                break;
              case 31:
              case 13:
                i = ta(n, 2), i !== null && ut(i, n, 2), zf(), ho(n, 2);
            }
          if (n = So(a), n === null && kc(
            l,
            t,
            a,
            pf,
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
  function So(l) {
    return l = ui(l), To(l);
  }
  var pf = null;
  function To(l) {
    if (pf = null, l = ku(l), l !== null) {
      var t = L(l);
      if (t === null) l = null;
      else {
        var u = t.tag;
        if (u === 13) {
          if (l = cl(t), l !== null) return l;
          l = null;
        } else if (u === 31) {
          if (l = I(t), l !== null) return l;
          l = null;
        } else if (u === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return pf = l, null;
  }
  function wr(l) {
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
        switch (gd()) {
          case Ho:
            return 2;
          case jo:
            return 8;
          case rn:
          case Sd:
            return 32;
          case po:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Eo = !1, Zu = null, Vu = null, Lu = null, tn = /* @__PURE__ */ new Map(), un = /* @__PURE__ */ new Map(), Ku = [], n1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Wr(l, t) {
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
    }, t !== null && (t = za(t), t !== null && Kr(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, e !== null && t.indexOf(e) === -1 && t.push(e), l);
  }
  function f1(l, t, u, a, e) {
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
  function $r(l) {
    var t = ku(l.target);
    if (t !== null) {
      var u = L(t);
      if (u !== null) {
        if (t = u.tag, t === 13) {
          if (t = cl(u), t !== null) {
            l.blockedOn = t, Qo(l.priority, function() {
              Jr(u);
            });
            return;
          }
        } else if (t === 31) {
          if (t = I(u), t !== null) {
            l.blockedOn = t, Qo(l.priority, function() {
              Jr(u);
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
  function qf(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var u = So(l.nativeEvent);
      if (u === null) {
        u = l.nativeEvent;
        var a = new u.constructor(
          u.type,
          u
        );
        ti = a, u.target.dispatchEvent(a), ti = null;
      } else
        return t = za(u), t !== null && Kr(t), l.blockedOn = u, !1;
      t.shift();
    }
    return !0;
  }
  function Fr(l, t, u) {
    qf(l) && u.delete(t);
  }
  function i1() {
    Eo = !1, Zu !== null && qf(Zu) && (Zu = null), Vu !== null && qf(Vu) && (Vu = null), Lu !== null && qf(Lu) && (Lu = null), tn.forEach(Fr), un.forEach(Fr);
  }
  function Yf(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Eo || (Eo = !0, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      i1
    )));
  }
  var Bf = null;
  function kr(l) {
    Bf !== l && (Bf = l, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      function() {
        Bf === l && (Bf = null);
        for (var t = 0; t < l.length; t += 3) {
          var u = l[t], a = l[t + 1], e = l[t + 2];
          if (typeof a != "function") {
            if (To(a || u) === null)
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
      return Yf(c, l);
    }
    Zu !== null && Yf(Zu, l), Vu !== null && Yf(Vu, l), Lu !== null && Yf(Lu, l), tn.forEach(t), un.forEach(t);
    for (var u = 0; u < Ku.length; u++) {
      var a = Ku[u];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < Ku.length && (u = Ku[0], u.blockedOn === null); )
      $r(u), u.blockedOn === null && Ku.shift();
    if (u = (l.ownerDocument || l).$$reactFormReplay, u != null)
      for (a = 0; a < u.length; a += 3) {
        var e = u[a], n = u[a + 1], f = e[kl] || null;
        if (typeof n == "function")
          f || kr(u);
        else if (f) {
          var i = null;
          if (n && n.hasAttribute("formAction")) {
            if (e = n, f = n[kl] || null)
              i = f.formAction;
            else if (To(e) !== null) continue;
          } else i = f.action;
          typeof i == "function" ? u[a + 1] = i : (u.splice(a, 3), a -= 3), kr(u);
        }
      }
  }
  function Ir() {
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
  function bo(l) {
    this._internalRoot = l;
  }
  xf.prototype.render = bo.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(m(409));
    var u = t.current, a = gt();
    Vr(u, a, l, t, null, null);
  }, xf.prototype.unmount = bo.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Vr(l.current, 2, null, l, null, null), zf(), t[ba] = null;
    }
  };
  function xf(l) {
    this._internalRoot = l;
  }
  xf.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Xo();
      l = { blockedOn: null, target: l, priority: t };
      for (var u = 0; u < Ku.length && t !== 0 && t < Ku[u].priority; u++) ;
      Ku.splice(u, 0, l), u === 0 && $r(l);
    }
  };
  var Pr = C.version;
  if (Pr !== "19.3.1")
    throw Error(
      m(
        527,
        Pr,
        "19.3.1"
      )
    );
  X.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(m(188)) : (l = Object.keys(l).join(","), Error(m(268, l)));
    return l = Tl(t), l = l !== null ? N(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var c1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: H,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gf = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gf.isDisabled && Gf.supportsFiber)
      try {
        ve = Gf.inject(
          c1
        ), ot = Gf;
      } catch {
      }
  }
  return nn.createRoot = function(l, t) {
    if (!Y(l)) throw Error(m(299));
    var u = !1, a = "", e = Zs, n = Vs, f = Ls;
    return t != null && (t.unstable_strictMode === !0 && (u = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (e = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = Qr(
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
      Ir
    ), l[ba] = t.current, Fc(l), new bo(t);
  }, nn.hydrateRoot = function(l, t, u) {
    if (!Y(l)) throw Error(m(299));
    var a = !1, e = "", n = Zs, f = Vs, i = Ls, c = null;
    return u != null && (u.unstable_strictMode === !0 && (a = !0), u.identifierPrefix !== void 0 && (e = u.identifierPrefix), u.onUncaughtError !== void 0 && (n = u.onUncaughtError), u.onCaughtError !== void 0 && (f = u.onCaughtError), u.onRecoverableError !== void 0 && (i = u.onRecoverableError), u.formState !== void 0 && (c = u.formState)), t = Qr(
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
      Ir
    ), t.context = Zr(null), u = t.current, a = gt(), a = $f(a), e = Uu(a), e.callback = null, Cu(u, e, a), u = a, t.current.lanes = u, de(t, u), Pt(t), l[ba] = t.current, Fc(l), new xf(t);
  }, nn.version = "19.3.1", nn;
}
var od;
function S1() {
  if (od) return Oo.exports;
  od = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (C) {
        console.error(C);
      }
  }
  return b(), Oo.exports = g1(), Oo.exports;
}
var T1 = S1();
const E1 = (b) => b.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), vd = (...b) => b.filter((C, A, m) => !!C && C.trim() !== "" && m.indexOf(C) === A).join(" ").trim();
var b1 = {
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
const z1 = _l.forwardRef(
  ({
    color: b = "currentColor",
    size: C = 24,
    strokeWidth: A = 2,
    absoluteStrokeWidth: m,
    className: Y = "",
    children: L,
    iconNode: cl,
    ...I
  }, K) => _l.createElement(
    "svg",
    {
      ref: K,
      ...b1,
      width: C,
      height: C,
      stroke: b,
      strokeWidth: m ? Number(A) * 24 / Number(C) : A,
      className: vd("lucide", Y),
      ...I
    },
    [
      ...cl.map(([Tl, N]) => _l.createElement(Tl, N)),
      ...Array.isArray(L) ? L : [L]
    ]
  )
);
const cn = (b, C) => {
  const A = _l.forwardRef(
    ({ className: m, ...Y }, L) => _l.createElement(z1, {
      ref: L,
      iconNode: C,
      className: vd(`lucide-${E1(b)}`, m),
      ...Y
    })
  );
  return A.displayName = `${b}`, A;
};
const _1 = cn("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const O1 = cn("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const N1 = cn("CircleX", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
]);
const A1 = cn("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
const D1 = cn("Wallet", [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
]), at = {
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
}, rd = "westbridge-wallet:profile:v1", M1 = {
  name: at.student.name,
  reference: at.student.cards[0].reference
};
function U1() {
  try {
    const b = localStorage.getItem(rd);
    if (b) {
      const C = JSON.parse(b);
      if (typeof C?.name == "string" && C.name.trim() && typeof C.reference == "string" && C.reference.trim()) {
        const A = typeof C.portrait == "string" && C.portrait.startsWith("data:image/jpeg;base64,") ? C.portrait : void 0;
        return { name: C.name, reference: C.reference, portrait: A };
      }
    }
  } catch {
  }
  return M1;
}
function C1(b) {
  localStorage.setItem(rd, JSON.stringify(b));
}
async function R1(b) {
  const C = URL.createObjectURL(b);
  try {
    const A = new Image();
    A.src = C, await A.decode();
    const m = Math.min(1, 640 / Math.max(A.naturalWidth, A.naturalHeight)), Y = document.createElement("canvas");
    Y.width = Math.max(1, Math.round(A.naturalWidth * m)), Y.height = Math.max(1, Math.round(A.naturalHeight * m));
    const L = Y.getContext("2d");
    if (!L) throw new Error("Image processing unavailable");
    return L.fillStyle = "#fff", L.fillRect(0, 0, Y.width, Y.height), L.drawImage(A, 0, 0, Y.width, Y.height), Y.toDataURL("image/jpeg", 0.85);
  } finally {
    URL.revokeObjectURL(C);
  }
}
function H1({ profile: b, onSave: C }) {
  const [A, m] = _l.useState(b), [Y, L] = _l.useState(!1), [cl, I] = _l.useState("");
  async function K(N) {
    const S = N.currentTarget.files?.[0];
    if (S) {
      N.currentTarget.value = "", I(""), L(!0);
      try {
        const R = await R1(S);
        m((bl) => ({ ...bl, portrait: R }));
      } catch {
        I("This photo could not be opened. Try a JPEG or PNG.");
      } finally {
        L(!1);
      }
    }
  }
  function Tl(N) {
    if (N.preventDefault(), Y) return;
    const S = A.name.trim(), R = A.reference.trim();
    if (!S || !R) {
      I("Enter a name and UIN.");
      return;
    }
    try {
      C({ name: S, reference: R, portrait: A.portrait }), I("Card saved on this device.");
    } catch {
      I("This browser could not save the card. Check that site storage is available.");
    }
  }
  return /* @__PURE__ */ _.jsxs("form", { className: "card-editor", "aria-labelledby": "edit-card-title", onSubmit: Tl, children: [
    /* @__PURE__ */ _.jsx("h2", { id: "edit-card-title", children: "Edit student card" }),
    /* @__PURE__ */ _.jsxs("label", { children: [
      /* @__PURE__ */ _.jsx("span", { children: "Name on card" }),
      /* @__PURE__ */ _.jsx(
        "input",
        {
          required: !0,
          maxLength: 80,
          value: A.name,
          onChange: (N) => m({ ...A, name: N.target.value })
        }
      )
    ] }),
    /* @__PURE__ */ _.jsxs("label", { children: [
      /* @__PURE__ */ _.jsx("span", { children: "UIN" }),
      /* @__PURE__ */ _.jsx(
        "input",
        {
          required: !0,
          inputMode: "numeric",
          maxLength: 32,
          value: A.reference,
          onChange: (N) => m({ ...A, reference: N.target.value })
        }
      )
    ] }),
    /* @__PURE__ */ _.jsxs("div", { className: "card-editor-photo", children: [
      /* @__PURE__ */ _.jsx("img", { src: A.portrait ?? at.student.portrait, alt: "Card photo preview", width: 56, height: 56 }),
      /* @__PURE__ */ _.jsxs("label", { children: [
        /* @__PURE__ */ _.jsx("span", { children: "Card photo" }),
        /* @__PURE__ */ _.jsx("input", { type: "file", accept: "image/*", disabled: Y, onChange: K })
      ] })
    ] }),
    A.portrait && /* @__PURE__ */ _.jsx(
      "button",
      {
        className: "card-photo-reset",
        type: "button",
        disabled: Y,
        onClick: () => m({ ...A, portrait: void 0 }),
        children: "Use sample photo"
      }
    ),
    /* @__PURE__ */ _.jsx("button", { className: "open-button", type: "submit", disabled: Y, children: "Save changes" }),
    /* @__PURE__ */ _.jsx("span", { role: "status", children: Y ? "Preparing photo…" : cl })
  ] });
}
const [Mo, sd] = at.student.cards, fn = [
  { label: "Bus Pass" },
  { label: Mo.label, card: Mo },
  { label: "Meal Plan" },
  { label: "My Digital Business Card" },
  { label: sd.label, card: sd }
];
function dd() {
  return /* @__PURE__ */ _.jsx("span", { className: "university-emblem", "aria-hidden": "true", children: /* @__PURE__ */ _.jsx("img", { src: at.university.lettermark, alt: "" }) });
}
function j1({ onClose: b }) {
  const { copy: C } = at;
  return /* @__PURE__ */ _.jsxs("header", { className: "wallet-header", children: [
    /* @__PURE__ */ _.jsx("h1", { id: "wallet-title", tabIndex: -1, children: C.walletTitle }),
    /* @__PURE__ */ _.jsx("button", { className: "close-button", type: "button", "aria-label": C.closeWallet, onClick: b, children: /* @__PURE__ */ _.jsx(N1, { size: 26, strokeWidth: 2.1, "aria-hidden": "true" }) })
  ] });
}
function p1({ cardIndex: b, onChange: C }) {
  const { copy: A } = at, [m, Y] = _l.useState(!1), L = _l.useRef(null), cl = _l.useRef([]), I = _l.useId();
  _l.useLayoutEffect(() => {
    m && cl.current[b]?.focus();
  }, [m, b]);
  function K() {
    Y(!1), L.current?.focus({ preventScroll: !0 });
  }
  function Tl(N) {
    if (N.key === "Escape" || N.key === "Tab") {
      N.key === "Escape" && N.preventDefault(), K();
      return;
    }
    const S = cl.current.indexOf(document.activeElement), R = fn.length - 1, bl = {
      ArrowDown: Math.min(S + 1, R),
      ArrowUp: Math.max(S - 1, 0),
      Home: 0,
      End: R
    }[N.key];
    bl !== void 0 && (N.preventDefault(), cl.current[bl]?.focus());
  }
  return /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    m && /* @__PURE__ */ _.jsx("div", { className: "card-selector-scrim", onClick: K, "aria-hidden": "true" }),
    /* @__PURE__ */ _.jsxs("div", { className: "card-selector", children: [
      /* @__PURE__ */ _.jsxs(
        "button",
        {
          className: "card-trigger",
          type: "button",
          ref: L,
          "aria-label": `${A.cardSelector}: ${fn[b].label}`,
          "aria-haspopup": "listbox",
          "aria-expanded": m,
          "aria-controls": m ? I : void 0,
          onClick: () => Y(!m),
          onKeyDown: (N) => {
            N.key === "ArrowDown" || N.key === "ArrowUp" ? (N.preventDefault(), Y(!0), cl.current[b]?.focus()) : m && N.key === "Escape" && (N.preventDefault(), K());
          },
          children: [
            /* @__PURE__ */ _.jsx("span", { children: fn[b].label }),
            /* @__PURE__ */ _.jsx(O1, { size: 19, strokeWidth: 2, "aria-hidden": "true" })
          ]
        }
      ),
      m && /* @__PURE__ */ _.jsx("ul", { className: "card-options", id: I, role: "listbox", "aria-label": A.cardSelector, onKeyDown: Tl, children: fn.map(({ label: N }, S) => /* @__PURE__ */ _.jsx("li", { role: "presentation", children: /* @__PURE__ */ _.jsxs(
        "button",
        {
          type: "button",
          role: "option",
          "aria-selected": S === b,
          tabIndex: -1,
          ref: (R) => {
            cl.current[S] = R;
          },
          onClick: () => {
            C(S), K();
          },
          children: [
            /* @__PURE__ */ _.jsx("span", { children: N }),
            S === b && /* @__PURE__ */ _.jsx(_1, { size: 20, strokeWidth: 2, "aria-hidden": "true" })
          ]
        }
      ) }, N)) })
    ] })
  ] });
}
function q1() {
  return /* @__PURE__ */ _.jsx("div", { className: "diagonal-background", "aria-hidden": "true" });
}
function Y1({ customPortrait: b }) {
  const { portrait: C, portraitAlt: A } = at.student;
  return /* @__PURE__ */ _.jsxs("div", { className: "portrait", children: [
    /* @__PURE__ */ _.jsx("div", { className: "portrait-ring", children: /* @__PURE__ */ _.jsx("img", { src: b ?? C, alt: b ? "Custom student portrait" : A, width: "640", height: "640" }) }),
    /* @__PURE__ */ _.jsx(dd, {})
  ] });
}
function B1({ name: b }) {
  const { academicStatus: C } = at.student;
  return /* @__PURE__ */ _.jsxs("div", { className: "student-information", children: [
    /* @__PURE__ */ _.jsx("h2", { children: b }),
    /* @__PURE__ */ _.jsx("p", { children: C })
  ] });
}
function x1() {
  const { copy: b } = at;
  return /* @__PURE__ */ _.jsx("img", { className: "services-code", src: b.servicesCode, alt: b.servicesCodeAlt, width: "136", height: "136" });
}
const G1 = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }), X1 = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });
function Q1() {
  const [b, C] = _l.useState(() => /* @__PURE__ */ new Date());
  return _l.useEffect(() => {
    let A;
    function m() {
      const Y = /* @__PURE__ */ new Date();
      C(Y), A = window.setTimeout(m, 6e4 - Y.getTime() % 6e4);
    }
    return m(), () => window.clearTimeout(A);
  }, []), /* @__PURE__ */ _.jsxs("time", { className: "display-timestamp", dateTime: b.toISOString(), children: [
    G1.format(b),
    " ",
    X1.format(b)
  ] });
}
function Z1({ reference: b, expires: C }) {
  const { copy: A } = at;
  return /* @__PURE__ */ _.jsxs("div", { className: "reference-details", children: [
    /* @__PURE__ */ _.jsx(Q1, {}),
    /* @__PURE__ */ _.jsxs("div", { "aria-live": "polite", children: [
      /* @__PURE__ */ _.jsx("p", { className: "reference-number", children: b }),
      /* @__PURE__ */ _.jsxs("p", { className: "expiration", children: [
        A.expires,
        " ",
        /* @__PURE__ */ _.jsx("time", { dateTime: C, children: C })
      ] })
    ] })
  ] });
}
function V1() {
  const { copy: b } = at;
  return /* @__PURE__ */ _.jsxs("footer", { className: "wallet-footer", children: [
    /* @__PURE__ */ _.jsx("p", { children: b.disclaimer }),
    /* @__PURE__ */ _.jsxs("a", { href: b.contactUrl, target: "_blank", rel: "noopener noreferrer", children: [
      /* @__PURE__ */ _.jsx(A1, { size: 15, strokeWidth: 1.8, "aria-hidden": "true" }),
      /* @__PURE__ */ _.jsx("span", { children: b.contact })
    ] })
  ] });
}
function L1({ open: b, onClose: C, profile: A }) {
  const m = _l.useRef(null), Y = _l.useRef(null), [L, cl] = _l.useState(1), I = fn[L].card;
  return _l.useLayoutEffect(() => {
    const K = m.current;
    K && (b && !K.open ? (K.showModal(), Y.current && (Y.current.scrollTop = 0), K.querySelector("#wallet-title")?.focus({ preventScroll: !0 })) : !b && K.open && K.close());
  }, [b]), /* @__PURE__ */ _.jsxs(
    "dialog",
    {
      className: "wallet-modal",
      "aria-labelledby": "wallet-title",
      ref: m,
      onCancel: (K) => {
        K.preventDefault(), C();
      },
      children: [
        /* @__PURE__ */ _.jsx(j1, { onClose: C }),
        /* @__PURE__ */ _.jsxs("div", { className: "wallet-content", ref: Y, tabIndex: 0, role: "region", "aria-labelledby": "wallet-title", children: [
          I && /* @__PURE__ */ _.jsx(q1, {}),
          b && /* @__PURE__ */ _.jsx(p1, { cardIndex: L, onChange: cl }),
          I ? /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
            /* @__PURE__ */ _.jsx(Y1, { customPortrait: A.portrait }),
            /* @__PURE__ */ _.jsx(B1, { name: A.name }),
            /* @__PURE__ */ _.jsx(x1, {}),
            /* @__PURE__ */ _.jsx(Z1, { reference: I === Mo ? A.reference : I.reference, expires: I.expires }),
            /* @__PURE__ */ _.jsx(V1, {})
          ] }) : /* @__PURE__ */ _.jsx("p", { className: "card-placeholder", children: at.copy.cardUnavailable })
        ] })
      ]
    }
  );
}
function K1() {
  const [b, C] = _l.useState(!0), [A, m] = _l.useState(U1), Y = _l.useRef(null), { university: L, student: cl, copy: I } = at, K = new URLSearchParams(window.location.search).get("view") === "student-services", Tl = A.name === cl.name ? cl.givenName : A.name;
  return _l.useLayoutEffect(() => {
    b || Y.current?.focus({ preventScroll: !0 });
  }, [b]), /* @__PURE__ */ _.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ _.jsxs("main", { className: "dashboard", children: [
      /* @__PURE__ */ _.jsxs("div", { className: "dashboard-brand", children: [
        /* @__PURE__ */ _.jsx(dd, {}),
        /* @__PURE__ */ _.jsx("span", { children: L.name })
      ] }),
      K ? /* @__PURE__ */ _.jsxs("div", { className: "dashboard-content", children: [
        /* @__PURE__ */ _.jsx("h1", { children: I.servicesTitle }),
        /* @__PURE__ */ _.jsx("p", { children: I.servicesDescription })
      ] }) : /* @__PURE__ */ _.jsxs("div", { className: "dashboard-content", children: [
        /* @__PURE__ */ _.jsxs("h1", { children: [
          I.dashboardGreeting,
          " ",
          Tl
        ] }),
        /* @__PURE__ */ _.jsxs("button", { ref: Y, className: "open-button", type: "button", onClick: () => C(!0), children: [
          /* @__PURE__ */ _.jsx(D1, { size: 20, "aria-hidden": "true" }),
          I.openWallet
        ] }),
        !b && /* @__PURE__ */ _.jsx(H1, { profile: A, onSave: (N) => {
          C1(N), m(N);
        } })
      ] })
    ] }),
    !K && /* @__PURE__ */ _.jsx(L1, { open: b, onClose: () => C(!1), profile: A })
  ] });
}
T1.createRoot(document.getElementById("root")).render(/* @__PURE__ */ _.jsx(K1, {}));
"serviceWorker" in navigator && window.addEventListener("load", async () => {
  try {
    await navigator.serviceWorker.register("./sw.js");
  } catch (b) {
    console.warn("Service worker registration failed:", b);
  }
});
