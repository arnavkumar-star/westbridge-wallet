var zo = { exports: {} }, en = {};
var ud;
function dh() {
  if (ud) return en;
  ud = 1;
  var E = /* @__PURE__ */ Symbol.for("react.transitional.element"), U = /* @__PURE__ */ Symbol.for("react.fragment");
  function N(d, q, J) {
    var vl = null;
    if (J !== void 0 && (vl = "" + J), q.key !== void 0 && (vl = "" + q.key), "key" in q) {
      J = {};
      for (var w in q)
        w !== "key" && (J[w] = q[w]);
    } else J = q;
    return q = J.ref, {
      $$typeof: E,
      type: d,
      key: vl,
      ref: q !== void 0 ? q : null,
      props: J
    };
  }
  return en.Fragment = U, en.jsx = N, en.jsxs = N, en;
}
var ad;
function mh() {
  return ad || (ad = 1, zo.exports = dh()), zo.exports;
}
var z = mh(), Oo = { exports: {} }, Z = {};
var ed;
function yh() {
  if (ed) return Z;
  ed = 1;
  var E = /* @__PURE__ */ Symbol.for("react.transitional.element"), U = /* @__PURE__ */ Symbol.for("react.portal"), N = /* @__PURE__ */ Symbol.for("react.fragment"), d = /* @__PURE__ */ Symbol.for("react.strict_mode"), q = /* @__PURE__ */ Symbol.for("react.profiler"), J = /* @__PURE__ */ Symbol.for("react.consumer"), vl = /* @__PURE__ */ Symbol.for("react.context"), w = /* @__PURE__ */ Symbol.for("react.forward_ref"), V = /* @__PURE__ */ Symbol.for("react.suspense"), Tl = /* @__PURE__ */ Symbol.for("react.memo"), A = /* @__PURE__ */ Symbol.for("react.lazy"), S = /* @__PURE__ */ Symbol.for("react.activity"), H = /* @__PURE__ */ Symbol.for("react.view_transition"), _l = Symbol.iterator;
  function Yl(s) {
    return s === null || typeof s != "object" ? null : (s = _l && s[_l] || s["@@iterator"], typeof s == "function" ? s : null);
  }
  var Ll = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, dl = Object.assign, ut = {};
  function Bl(s, O, j) {
    this.props = s, this.context = O, this.refs = ut, this.updater = j || Ll;
  }
  Bl.prototype.isReactComponent = {}, Bl.prototype.setState = function(s, O) {
    if (typeof s != "object" && typeof s != "function" && s != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, s, O, "setState");
  }, Bl.prototype.forceUpdate = function(s) {
    this.updater.enqueueForceUpdate(this, s, "forceUpdate");
  };
  function Nt() {
  }
  Nt.prototype = Bl.prototype;
  function Dl(s, O, j) {
    this.props = s, this.context = O, this.refs = ut, this.updater = j || Ll;
  }
  var At = Dl.prototype = new Nt();
  At.constructor = Dl, dl(At, Bl.prototype), At.isPureReactComponent = !0;
  var lt = Array.isArray;
  function W() {
  }
  var tl = { H: null, A: null, T: null, S: null }, Dt = Object.prototype.hasOwnProperty;
  function G(s, O, j) {
    var x = j.ref;
    return {
      $$typeof: E,
      type: s,
      key: O,
      ref: x !== void 0 ? x : null,
      props: j
    };
  }
  function al(s, O) {
    return G(s.type, O, s.props);
  }
  function cl(s) {
    return typeof s == "object" && s !== null && s.$$typeof === E;
  }
  function at(s) {
    var O = { "=": "=0", ":": "=2" };
    return "$" + s.replace(/[=:]/g, function(j) {
      return O[j];
    });
  }
  var Gl = /\/+/g;
  function Ml(s, O) {
    return typeof s == "object" && s !== null && s.key != null ? at("" + s.key) : O.toString(36);
  }
  function D(s) {
    switch (s.status) {
      case "fulfilled":
        return s.value;
      case "rejected":
        throw s.reason;
      default:
        switch (typeof s.status == "string" ? s.then(W, W) : (s.status = "pending", s.then(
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
  function B(s, O, j, x, ul) {
    var el = typeof s;
    (el === "undefined" || el === "boolean") && (s = null);
    var il = !1;
    if (s === null) il = !0;
    else
      switch (el) {
        case "bigint":
        case "string":
        case "number":
          il = !0;
          break;
        case "object":
          switch (s.$$typeof) {
            case E:
            case U:
              il = !0;
              break;
            case A:
              return il = s._init, B(
                il(s._payload),
                O,
                j,
                x,
                ul
              );
          }
      }
    if (il)
      return ul = ul(s), il = x === "" ? "." + Ml(s, 0) : x, lt(ul) ? (j = "", il != null && (j = il.replace(Gl, "$&/") + "/"), B(ul, O, j, "", function(eu) {
        return eu;
      })) : ul != null && (cl(ul) && (ul = al(
        ul,
        j + (ul.key == null || s && s.key === ul.key ? "" : ("" + ul.key).replace(
          Gl,
          "$&/"
        ) + "/") + il
      )), O.push(ul)), 1;
    il = 0;
    var R = x === "" ? "." : x + ":";
    if (lt(s))
      for (var Q = 0; Q < s.length; Q++)
        x = s[Q], el = R + Ml(x, Q), il += B(
          x,
          O,
          j,
          el,
          ul
        );
    else if (Q = Yl(s), typeof Q == "function")
      for (s = Q.call(s), Q = 0; !(x = s.next()).done; )
        x = x.value, el = R + Ml(x, Q++), il += B(
          x,
          O,
          j,
          el,
          ul
        );
    else if (el === "object") {
      if (typeof s.then == "function")
        return B(
          D(s),
          O,
          j,
          x,
          ul
        );
      throw O = String(s), Error(
        "Objects are not valid as a React child (found: " + (O === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : O) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return il;
  }
  function X(s, O, j) {
    if (s == null) return s;
    var x = [], ul = 0;
    return B(s, x, "", "", function(el) {
      return O.call(j, el, ul++);
    }), x;
  }
  function Sl(s) {
    if (s._status === -1) {
      var O = s._result, j = O();
      j.then(
        function(x) {
          (s._status === 0 || s._status === -1) && (s._status = 1, s._result = x, j.status === void 0 && (j.status = "fulfilled", j.value = x));
        },
        function(x) {
          (s._status === 0 || s._status === -1) && (s._status = 2, s._result = x, j.status === void 0 && (j.status = "rejected", j.reason = x));
        }
      ), s._status === -1 && (s._status = 0, s._result = j);
    }
    if (s._status === 1) return s._result.default;
    throw s._result;
  }
  var ol = typeof reportError == "function" ? reportError : function(s) {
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
  function Yt(s) {
    var O = tl.T, j = {};
    j.types = O !== null ? O.types : null, tl.T = j;
    try {
      var x = s(), ul = tl.S;
      ul !== null && ul(j, x), typeof x == "object" && x !== null && typeof x.then == "function" && x.then(W, ol);
    } catch (el) {
      ol(el);
    } finally {
      O !== null && j.types !== null && (O.types = j.types), tl.T = O;
    }
  }
  function au(s) {
    var O = tl.T;
    if (O !== null) {
      var j = O.types;
      j === null ? O.types = [s] : j.indexOf(s) === -1 && j.push(s);
    } else Yt(au.bind(null, s));
  }
  var $u = {
    map: X,
    forEach: function(s, O, j) {
      X(
        s,
        function() {
          O.apply(this, arguments);
        },
        j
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
      if (!cl(s))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return s;
    }
  };
  return Z.Activity = S, Z.Children = $u, Z.Component = Bl, Z.Fragment = N, Z.Profiler = q, Z.PureComponent = Dl, Z.StrictMode = d, Z.Suspense = V, Z.ViewTransition = H, Z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = tl, Z.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(s) {
      return tl.H.useMemoCache(s);
    }
  }, Z.addTransitionType = au, Z.cache = function(s) {
    return function() {
      return s.apply(null, arguments);
    };
  }, Z.cacheSignal = function() {
    return null;
  }, Z.cloneElement = function(s, O, j) {
    if (s == null)
      throw Error(
        "The argument must be a React element, but you passed " + s + "."
      );
    var x = dl({}, s.props), ul = s.key;
    if (O != null)
      for (el in O.key !== void 0 && (ul = "" + O.key), O)
        !Dt.call(O, el) || el === "key" || el === "__self" || el === "__source" || el === "ref" && O.ref === void 0 || (x[el] = O[el]);
    var el = arguments.length - 2;
    if (el === 1) x.children = j;
    else if (1 < el) {
      for (var il = Array(el), R = 0; R < el; R++)
        il[R] = arguments[R + 2];
      x.children = il;
    }
    return G(s.type, ul, x);
  }, Z.createContext = function(s) {
    return s = {
      $$typeof: vl,
      _currentValue: s,
      _currentValue2: s,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, s.Provider = s, s.Consumer = {
      $$typeof: J,
      _context: s
    }, s;
  }, Z.createElement = function(s, O, j) {
    var x, ul = {}, el = null;
    if (O != null)
      for (x in O.key !== void 0 && (el = "" + O.key), O)
        Dt.call(O, x) && x !== "key" && x !== "__self" && x !== "__source" && (ul[x] = O[x]);
    var il = arguments.length - 2;
    if (il === 1) ul.children = j;
    else if (1 < il) {
      for (var R = Array(il), Q = 0; Q < il; Q++)
        R[Q] = arguments[Q + 2];
      ul.children = R;
    }
    if (s && s.defaultProps)
      for (x in il = s.defaultProps, il)
        ul[x] === void 0 && (ul[x] = il[x]);
    return G(s, el, ul);
  }, Z.createRef = function() {
    return { current: null };
  }, Z.forwardRef = function(s) {
    return { $$typeof: w, render: s };
  }, Z.isValidElement = cl, Z.lazy = function(s) {
    return {
      $$typeof: A,
      _payload: { _status: -1, _result: s },
      _init: Sl
    };
  }, Z.memo = function(s, O) {
    return {
      $$typeof: Tl,
      type: s,
      compare: O === void 0 ? null : O
    };
  }, Z.startTransition = Yt, Z.unstable_useCacheRefresh = function() {
    return tl.H.useCacheRefresh();
  }, Z.use = function(s) {
    return tl.H.use(s);
  }, Z.useActionState = function(s, O, j) {
    return tl.H.useActionState(s, O, j);
  }, Z.useCallback = function(s, O) {
    return tl.H.useCallback(s, O);
  }, Z.useContext = function(s) {
    return tl.H.useContext(s);
  }, Z.useDebugValue = function() {
  }, Z.useDeferredValue = function(s, O) {
    return tl.H.useDeferredValue(s, O);
  }, Z.useEffect = function(s, O) {
    return tl.H.useEffect(s, O);
  }, Z.useEffectEvent = function(s) {
    return tl.H.useEffectEvent(s);
  }, Z.useId = function() {
    return tl.H.useId();
  }, Z.useImperativeHandle = function(s, O, j) {
    return tl.H.useImperativeHandle(s, O, j);
  }, Z.useInsertionEffect = function(s, O) {
    return tl.H.useInsertionEffect(s, O);
  }, Z.useLayoutEffect = function(s, O) {
    return tl.H.useLayoutEffect(s, O);
  }, Z.useMemo = function(s, O) {
    return tl.H.useMemo(s, O);
  }, Z.useOptimistic = function(s, O) {
    return tl.H.useOptimistic(s, O);
  }, Z.useReducer = function(s, O, j) {
    return tl.H.useReducer(s, O, j);
  }, Z.useRef = function(s) {
    return tl.H.useRef(s);
  }, Z.useState = function(s) {
    return tl.H.useState(s);
  }, Z.useSyncExternalStore = function(s, O, j) {
    return tl.H.useSyncExternalStore(
      s,
      O,
      j
    );
  }, Z.useTransition = function() {
    return tl.H.useTransition();
  }, Z.version = "19.3.1", Z;
}
var nd;
function Ro() {
  return nd || (nd = 1, Oo.exports = yh()), Oo.exports;
}
var rl = Ro(), _o = { exports: {} }, nn = {}, No = { exports: {} }, Ao = {};
var id;
function hh() {
  return id || (id = 1, (function(E) {
    function U(D, B) {
      var X = D.length;
      D.push(B);
      l: for (; 0 < X; ) {
        var Sl = X - 1 >>> 1, ol = D[Sl];
        if (0 < q(ol, B))
          D[Sl] = B, D[X] = ol, X = Sl;
        else break l;
      }
    }
    function N(D) {
      return D.length === 0 ? null : D[0];
    }
    function d(D) {
      if (D.length === 0) return null;
      var B = D[0], X = D.pop();
      if (X !== B) {
        D[0] = X;
        l: for (var Sl = 0, ol = D.length, Yt = ol >>> 1; Sl < Yt; ) {
          var au = 2 * (Sl + 1) - 1, $u = D[au], s = au + 1, O = D[s];
          if (0 > q($u, X))
            s < ol && 0 > q(O, $u) ? (D[Sl] = O, D[s] = X, Sl = s) : (D[Sl] = $u, D[au] = X, Sl = au);
          else if (s < ol && 0 > q(O, X))
            D[Sl] = O, D[s] = X, Sl = s;
          else break l;
        }
      }
      return B;
    }
    function q(D, B) {
      var X = D.sortIndex - B.sortIndex;
      return X !== 0 ? X : D.id - B.id;
    }
    if (E.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var J = performance;
      E.unstable_now = function() {
        return J.now();
      };
    } else {
      var vl = Date, w = vl.now();
      E.unstable_now = function() {
        return vl.now() - w;
      };
    }
    var V = [], Tl = [], A = 1, S = null, H = 3, _l = !1, Yl = !1, Ll = !1, dl = !1, ut = typeof setTimeout == "function" ? setTimeout : null, Bl = typeof clearTimeout == "function" ? clearTimeout : null, Nt = typeof setImmediate < "u" ? setImmediate : null;
    function Dl(D) {
      for (var B = N(Tl); B !== null; ) {
        if (B.callback === null) d(Tl);
        else if (B.startTime <= D)
          d(Tl), B.sortIndex = B.expirationTime, U(V, B);
        else break;
        B = N(Tl);
      }
    }
    function At(D) {
      if (Ll = !1, Dl(D), !Yl)
        if (N(V) !== null)
          Yl = !0, lt || (lt = !0, cl());
        else {
          var B = N(Tl);
          B !== null && Ml(At, B.startTime - D);
        }
    }
    var lt = !1, W = -1, tl = 5, Dt = -1;
    function G() {
      return dl ? !0 : !(E.unstable_now() - Dt < tl);
    }
    function al() {
      if (dl = !1, lt) {
        var D = E.unstable_now();
        Dt = D;
        var B = !0;
        try {
          l: {
            Yl = !1, Ll && (Ll = !1, Bl(W), W = -1), _l = !0;
            var X = H;
            try {
              t: {
                for (Dl(D), S = N(V); S !== null && !(S.expirationTime > D && G()); ) {
                  var Sl = S.callback;
                  if (typeof Sl == "function") {
                    S.callback = null, H = S.priorityLevel;
                    var ol = Sl(
                      S.expirationTime <= D
                    );
                    if (D = E.unstable_now(), typeof ol == "function") {
                      S.callback = ol, Dl(D), B = !0;
                      break t;
                    }
                    S === N(V) && d(V), Dl(D);
                  } else d(V);
                  S = N(V);
                }
                if (S !== null) B = !0;
                else {
                  var Yt = N(Tl);
                  Yt !== null && Ml(
                    At,
                    Yt.startTime - D
                  ), B = !1;
                }
              }
              break l;
            } finally {
              S = null, H = X, _l = !1;
            }
            B = void 0;
          }
        } finally {
          B ? cl() : lt = !1;
        }
      }
    }
    var cl;
    if (typeof Nt == "function")
      cl = function() {
        Nt(al);
      };
    else if (typeof MessageChannel < "u") {
      var at = new MessageChannel(), Gl = at.port2;
      at.port1.onmessage = al, cl = function() {
        Gl.postMessage(null);
      };
    } else
      cl = function() {
        ut(al, 0);
      };
    function Ml(D, B) {
      W = ut(function() {
        D(E.unstable_now());
      }, B);
    }
    E.unstable_IdlePriority = 5, E.unstable_ImmediatePriority = 1, E.unstable_LowPriority = 4, E.unstable_NormalPriority = 3, E.unstable_Profiling = null, E.unstable_UserBlockingPriority = 2, E.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, E.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : tl = 0 < D ? Math.floor(1e3 / D) : 5;
    }, E.unstable_getCurrentPriorityLevel = function() {
      return H;
    }, E.unstable_next = function(D) {
      switch (H) {
        case 1:
        case 2:
        case 3:
          var B = 3;
          break;
        default:
          B = H;
      }
      var X = H;
      H = B;
      try {
        return D();
      } finally {
        H = X;
      }
    }, E.unstable_requestPaint = function() {
      dl = !0;
    }, E.unstable_runWithPriority = function(D, B) {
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
      var X = H;
      H = D;
      try {
        return B();
      } finally {
        H = X;
      }
    }, E.unstable_scheduleCallback = function(D, B, X) {
      var Sl = E.unstable_now();
      switch (typeof X == "object" && X !== null ? (X = X.delay, X = typeof X == "number" && 0 < X ? Sl + X : Sl) : X = Sl, D) {
        case 1:
          var ol = -1;
          break;
        case 2:
          ol = 250;
          break;
        case 5:
          ol = 1073741823;
          break;
        case 4:
          ol = 1e4;
          break;
        default:
          ol = 5e3;
      }
      return ol = X + ol, D = {
        id: A++,
        callback: B,
        priorityLevel: D,
        startTime: X,
        expirationTime: ol,
        sortIndex: -1
      }, X > Sl ? (D.sortIndex = X, U(Tl, D), N(V) === null && D === N(Tl) && (Ll ? (Bl(W), W = -1) : Ll = !0, Ml(At, X - Sl))) : (D.sortIndex = ol, U(V, D), Yl || _l || (Yl = !0, lt || (lt = !0, cl()))), D;
    }, E.unstable_shouldYield = G, E.unstable_wrapCallback = function(D) {
      var B = H;
      return function() {
        var X = H;
        H = B;
        try {
          return D.apply(this, arguments);
        } finally {
          H = X;
        }
      };
    };
  })(Ao)), Ao;
}
var fd;
function gh() {
  return fd || (fd = 1, No.exports = hh()), No.exports;
}
var Do = { exports: {} }, Il = {};
var cd;
function Sh() {
  if (cd) return Il;
  cd = 1;
  var E = Ro();
  function U(A) {
    var S = "https://react.dev/errors/" + A;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var H = 2; H < arguments.length; H++)
        S += "&args[]=" + encodeURIComponent(arguments[H]);
    }
    return "Minified React error #" + A + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function N() {
  }
  var d = {
    d: {
      f: N,
      r: function() {
        throw Error(U(522));
      },
      D: N,
      C: N,
      L: N,
      m: N,
      X: N,
      S: N,
      M: N
    },
    p: 0,
    findDOMNode: null
  }, q = /* @__PURE__ */ Symbol.for("react.portal"), J = /* @__PURE__ */ Symbol.for("react.recoverable"), vl = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function w(A, S, H) {
    var _l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: q,
      key: _l == null ? null : _l === vl ? vl : "" + _l,
      children: A,
      containerInfo: S,
      implementation: H
    };
  }
  var V = E.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Tl(A, S) {
    if (A === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return Il.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = d, Il.browser = function(A) {
    return { $$typeof: J, _reason: A };
  }, Il.createPortal = function(A, S) {
    var H = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(U(299));
    return w(A, S, null, H);
  }, Il.flushSync = function(A) {
    var S = V.T, H = d.p;
    try {
      if (V.T = null, d.p = 2, A) return A();
    } finally {
      V.T = S, d.p = H, d.d.f();
    }
  }, Il.preconnect = function(A, S) {
    typeof A == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, d.d.C(A, S));
  }, Il.prefetchDNS = function(A) {
    typeof A == "string" && d.d.D(A);
  }, Il.preinit = function(A, S) {
    if (typeof A == "string" && S && typeof S.as == "string") {
      var H = S.as, _l = Tl(H, S.crossOrigin), Yl = typeof S.integrity == "string" ? S.integrity : void 0, Ll = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      H === "style" ? d.d.S(
        A,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: _l,
          integrity: Yl,
          fetchPriority: Ll
        }
      ) : H === "script" && d.d.X(A, {
        crossOrigin: _l,
        integrity: Yl,
        fetchPriority: Ll,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, Il.preinitModule = function(A, S) {
    if (typeof A == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var H = Tl(
            S.as,
            S.crossOrigin
          );
          d.d.M(A, {
            crossOrigin: H,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && d.d.M(A);
  }, Il.preload = function(A, S) {
    if (typeof A == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var H = S.as, _l = Tl(H, S.crossOrigin);
      d.d.L(A, H, {
        crossOrigin: _l,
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
  }, Il.preloadModule = function(A, S) {
    if (typeof A == "string")
      if (S) {
        var H = Tl(S.as, S.crossOrigin);
        d.d.m(A, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: H,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else d.d.m(A);
  }, Il.requestFormReset = function(A) {
    d.d.r(A);
  }, Il.unstable_batchedUpdates = function(A, S) {
    return A(S);
  }, Il.useFormState = function(A, S, H) {
    return V.H.useFormState(A, S, H);
  }, Il.useFormStatus = function() {
    return V.H.useHostTransitionStatus();
  }, Il.version = "19.3.1", Il;
}
var od;
function bh() {
  if (od) return Do.exports;
  od = 1;
  function E() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(E);
      } catch (U) {
        console.error(U);
      }
  }
  return E(), Do.exports = Sh(), Do.exports;
}
var sd;
function Th() {
  if (sd) return nn;
  sd = 1;
  var E = gh(), U = Ro(), N = bh();
  function d(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var u = 2; u < arguments.length; u++)
        t += "&args[]=" + encodeURIComponent(arguments[u]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function q(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function J(l) {
    for (var t = l, u = t; u && !u.alternate; )
      t = u, (t.flags & 4098) !== 0 && (l = t.return), u = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function vl(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function w(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function V(l) {
    if (J(l) !== l)
      throw Error(d(188));
  }
  function Tl(l) {
    var t = l.alternate;
    if (!t) {
      if (t = J(l), t === null) throw Error(d(188));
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
          if (n === u) return V(e), l;
          if (n === a) return V(e), t;
          n = n.sibling;
        }
        throw Error(d(188));
      }
      if (u.return !== a.return) u = e, a = n;
      else {
        for (var i = !1, f = e.child; f; ) {
          if (f === u) {
            i = !0, u = e, a = n;
            break;
          }
          if (f === a) {
            i = !0, a = e, u = n;
            break;
          }
          f = f.sibling;
        }
        if (!i) {
          for (f = n.child; f; ) {
            if (f === u) {
              i = !0, u = n, a = e;
              break;
            }
            if (f === a) {
              i = !0, a = n, u = e;
              break;
            }
            f = f.sibling;
          }
          if (!i) throw Error(d(189));
        }
      }
      if (u.alternate !== a) throw Error(d(190));
    }
    if (u.tag !== 3) throw Error(d(188));
    return u.stateNode.current === u ? l : t;
  }
  function A(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = A(l), t !== null) return t;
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
  function H(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function _l(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function Yl(l) {
    var t = [null, null], u = H(l);
    return u === null || Ll(
      t,
      l,
      u.child,
      { foundSelf: !1 }
    ), t;
  }
  function Ll(l, t, u, a) {
    for (; u !== null; ) {
      if (u === t) a.foundSelf = !0;
      else if (u.tag === 5 || u.tag === 27 || u.tag === 6) {
        if (a.foundSelf) return l[1] = u, !0;
        l[0] = u;
      } else if ((u.tag !== 22 || u.memoizedState === null) && Ll(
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
  function dl(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(d(559));
    }
  }
  var ut = null, Bl = null;
  function Nt(l, t, u) {
    return l === u ? !0 : l === t ? (ut = l, !0) : !1;
  }
  function Dl(l, t, u) {
    return l === u ? (Bl = l, !1) : l === t ? (Bl !== null && (ut = l), !0) : !1;
  }
  function At(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function lt(l, t, u) {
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
  var W = Object.assign, tl = /* @__PURE__ */ Symbol.for("react.element"), Dt = /* @__PURE__ */ Symbol.for("react.transitional.element"), G = /* @__PURE__ */ Symbol.for("react.portal"), al = /* @__PURE__ */ Symbol.for("react.fragment"), cl = /* @__PURE__ */ Symbol.for("react.strict_mode"), at = /* @__PURE__ */ Symbol.for("react.profiler"), Gl = /* @__PURE__ */ Symbol.for("react.consumer"), Ml = /* @__PURE__ */ Symbol.for("react.context"), D = /* @__PURE__ */ Symbol.for("react.forward_ref"), B = /* @__PURE__ */ Symbol.for("react.suspense"), X = /* @__PURE__ */ Symbol.for("react.suspense_list"), Sl = /* @__PURE__ */ Symbol.for("react.memo"), ol = /* @__PURE__ */ Symbol.for("react.lazy"), Yt = /* @__PURE__ */ Symbol.for("react.activity"), au = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), $u = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), s = /* @__PURE__ */ Symbol.for("react.view_transition"), O = /* @__PURE__ */ Symbol.for("react.recoverable"), j = Symbol.iterator;
  function x(l) {
    return l === null || typeof l != "object" ? null : (l = j && l[j] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var ul = /* @__PURE__ */ Symbol.for("react.client.reference");
  function el(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === ul ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case al:
        return "Fragment";
      case at:
        return "Profiler";
      case cl:
        return "StrictMode";
      case B:
        return "Suspense";
      case X:
        return "SuspenseList";
      case Yt:
        return "Activity";
      case s:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case G:
          return "Portal";
        case Ml:
          return l.displayName || "Context";
        case Gl:
          return (l._context.displayName || "Context") + ".Consumer";
        case D:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case Sl:
          return t = l.displayName || null, t !== null ? t : el(l.type) || "Memo";
        case ol:
          t = l._payload, l = l._init;
          try {
            return el(l(t));
          } catch {
          }
      }
    return null;
  }
  var il = Array.isArray, R = U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Q = N.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, eu = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Gi = [], ba = -1;
  function Lt(l) {
    return { current: l };
  }
  function Kl(l) {
    0 > ba || (l.current = Gi[ba], Gi[ba] = null, ba--);
  }
  function El(l, t) {
    ba++, Gi[ba] = l.current, l.current = t;
  }
  var Kt = Lt(null), se = Lt(null), Tu = Lt(null), on = Lt(null);
  function sn(l, t) {
    switch (El(Tu, t), El(se, l), El(Kt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? rv(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = rv(t), l = vv(t, l);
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
    Kl(Kt), El(Kt, l);
  }
  function Ta() {
    Kl(Kt), Kl(se), Kl(Tu);
  }
  function Xi(l) {
    var t = l.memoizedState;
    t !== null && (fe._currentValue = t.memoizedState, El(on, l)), t = Kt.current;
    var u = vv(t, l.type);
    t !== u && (El(se, l), El(Kt, u));
  }
  function rn(l) {
    se.current === l && (Kl(Kt), Kl(se)), on.current === l && (Kl(on), fe._currentValue = eu);
  }
  var Qi, po;
  function Eu(l) {
    if (Qi === void 0)
      try {
        throw Error();
      } catch (u) {
        var t = u.stack.trim().match(/\n( *(at )?)/);
        Qi = t && t[1] || "", po = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Qi + l + po;
  }
  var Zi = !1;
  function Vi(l, t) {
    if (!l || Zi) return "";
    Zi = !0;
    var u = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var T = function() {
                throw Error();
              };
              if (Object.defineProperty(T.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(T, []);
                } catch (_) {
                  var r = _;
                }
                Reflect.construct(l, [], T);
              } else {
                try {
                  T.call();
                } catch (_) {
                  r = _;
                }
                T = !1;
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
                  }), T = !0, new l();
                } finally {
                  T && (h !== void 0 ? Object.defineProperty(l.prototype, "props", h) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (_) {
                r = _;
              }
              (T = l()) && typeof T.catch == "function" && T.catch(function() {
              });
            }
          } catch (_) {
            if (_ && r && typeof _.stack == "string")
              return [_.stack, r.stack];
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
      var n = a.DetermineComponentFrameRoot(), i = n[0], f = n[1];
      if (i && f) {
        var c = i.split(`
`), m = f.split(`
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
      Zi = !1, Error.prepareStackTrace = u;
    }
    return (u = l ? l.displayName || l.name : "") ? Eu(u) : "";
  }
  function gd(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Eu(l.type);
      case 16:
        return Eu("Lazy");
      case 13:
        return l.child !== t && t !== null ? Eu("Suspense Fallback") : Eu("Suspense");
      case 19:
        return Eu("SuspenseList");
      case 0:
      case 15:
        return Vi(l.type, !1);
      case 11:
        return Vi(l.type.render, !1);
      case 1:
        return Vi(l.type, !0);
      case 31:
        return Eu("Activity");
      case 30:
        return Eu("ViewTransition");
      default:
        return "";
    }
  }
  function Ho(l) {
    try {
      var t = "", u = null;
      do
        t += gd(l, u), u = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Li = Object.prototype.hasOwnProperty, Ki = E.unstable_scheduleCallback, Ji = E.unstable_cancelCallback, Sd = E.unstable_shouldYield, bd = E.unstable_requestPaint, mt = E.unstable_now, Td = E.unstable_getCurrentPriorityLevel, jo = E.unstable_ImmediatePriority, xo = E.unstable_UserBlockingPriority, vn = E.unstable_NormalPriority, Ed = E.unstable_LowPriority, qo = E.unstable_IdlePriority, zd = E.log, Od = E.unstable_setDisableYieldValue, re = null, yt = null;
  function zu(l) {
    if (typeof zd == "function" && Od(l), yt && typeof yt.setStrictMode == "function")
      try {
        yt.setStrictMode(re, l);
      } catch {
      }
  }
  var ht = Math.clz32 ? Math.clz32 : Ad, _d = Math.log, Nd = Math.LN2;
  function Ad(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (_d(l) / Nd | 0) | 0;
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
    var e = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~n, a !== 0 ? e = Fu(a) : (i &= f, i !== 0 ? e = Fu(i) : u || (u = f & ~l, u !== 0 && (e = Fu(u))))) : (f = a & ~n, f !== 0 ? e = Fu(f) : i !== 0 ? e = Fu(i) : u || (u = a & ~l, u !== 0 && (e = Fu(u)))), e === 0 ? 0 : t !== 0 && t !== e && (t & n) === 0 && (n = e & -e, u = t & -t, n >= u || n === 32 && (u & 4194048) !== 0) ? t : e;
  }
  function ve(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Yo(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var u = l.entangledLanes;
    if (u !== 0)
      for (l = l.entanglements, u &= t; 0 < u; ) {
        var a = 31 - ht(u), e = 1 << a;
        t |= l[a], u &= ~e;
      }
    return t;
  }
  function Dd(l, t) {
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
    var l = yn;
    return yn <<= 1, (yn & 62914560) === 0 && (yn = 4194304), l;
  }
  function wi(l) {
    for (var t = [], u = 0; 31 > u; u++) t.push(l);
    return t;
  }
  function de(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Md(l, t, u, a, e, n) {
    var i = l.pendingLanes;
    l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0;
    var f = l.entanglements, c = l.expirationTimes, m = l.hiddenUpdates;
    for (u = i & ~u; 0 < u; ) {
      var g = 31 - ht(u), T = 1 << g;
      f[g] = 0, c[g] = -1;
      var r = m[g];
      if (r !== null)
        for (m[g] = null, g = 0; g < r.length; g++) {
          var h = r[g];
          h !== null && (h.lane &= -536870913);
        }
      u &= ~T;
    }
    a !== 0 && Go(l, a, 0), n !== 0 && e === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Go(l, t, u) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - ht(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | u & 261930;
  }
  function Xo(l, t) {
    var u = l.entangledLanes |= t;
    for (l = l.entanglements; u; ) {
      var a = 31 - ht(u), e = 1 << a;
      e & t | l[a] & t && (l[a] |= t), u &= ~e;
    }
  }
  function Qo(l, t) {
    var u = t & -t;
    return u = (u & 42) !== 0 ? 1 : Wi(u), (u & (l.suspendedLanes | t)) !== 0 ? 0 : u;
  }
  function Wi(l) {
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
  function $i(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Zo() {
    var l = Q.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : $v(l.type));
  }
  function Vo(l, t) {
    var u = Q.p;
    try {
      return Q.p = l, t();
    } finally {
      Q.p = u;
    }
  }
  var nu = Math.random().toString(36).slice(2), Jl = "__reactFiber$" + nu, ct = "__reactProps$" + nu, Ea = "__reactContainer$" + nu, Lo = "__reactEvents$" + nu, Ud = "__reactListeners$" + nu, Cd = "__reactHandles$" + nu, Ko = "__reactResources$" + nu, me = "__reactMarker$" + nu, gn = "__reactLoad$" + nu;
  function Sn(l) {
    delete l[Jl], delete l[ct], delete l[Ud], delete l[Cd];
  }
  function ku(l) {
    var t;
    if (t = l[Jl]) return t;
    for (var u = l.parentNode; u; ) {
      if (t = u[Ea] || u[Jl]) {
        if (u = t.alternate, t.child !== null || u !== null && u.child !== null)
          for (l = Uv(l); l !== null; ) {
            if (u = l[Jl]) return u;
            l = Uv(l);
          }
        return t;
      }
      l = u, u = l.parentNode;
    }
    return null;
  }
  function za(l) {
    if (l = l[Jl] || l[Ea]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function ye(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(d(33));
  }
  function Oa(l) {
    var t = l[Ko];
    return t || (t = l[Ko] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Xl(l) {
    l[me] = !0;
  }
  function Jo(l) {
    l[gn] = void 0;
  }
  var wo = /* @__PURE__ */ new Set(), Wo = {};
  function Iu(l, t) {
    _a(l, t), _a(l + "Capture", t);
  }
  function _a(l, t) {
    for (Wo[l] = t, l = 0; l < t.length; l++)
      wo.add(t[l]);
  }
  var Rd = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), $o = {}, Fo = {};
  function pd(l) {
    return Li.call(Fo, l) ? !0 : Li.call($o, l) ? !1 : Rd.test(l) ? Fo[l] = !0 : ($o[l] = !0, !1);
  }
  var nl = !1;
  function ko() {
    var l = nl;
    return nl = !1, l;
  }
  function bn(l, t, u) {
    if (pd(t))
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
  function Tn(l, t, u) {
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
  function iu(l, t, u, a) {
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
  function gt(l) {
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
  function Hd(l, t, u) {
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
        set: function(i) {
          u = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return u;
        },
        setValue: function(i) {
          u = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function Fi(l) {
    if (!l._valueTracker) {
      var t = Io(l) ? "checked" : "value";
      l._valueTracker = Hd(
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
    var u = t.getValue(), a = "";
    return l && (a = Io(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== u ? (t.setValue(l), !0) : !1;
  }
  var jd = /[\n"\\]/g;
  function Mt(l) {
    return l.replace(
      jd,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ki(l, t, u, a, e, n, i, f) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + gt(t)) : l.value !== "" + gt(t) && (l.value = "" + gt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? Ii(l, gt(l.value)) : Ii(l, gt(t)) : u != null ? Ii(l, gt(u)) : a != null && l.removeAttribute("value"), e == null && n != null && (l.defaultChecked = !!n), e != null && (l.checked = e && typeof e != "function" && typeof e != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + gt(f) : l.removeAttribute("name");
  }
  function ls(l, t, u, a, e, n, i, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || u != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Fi(l);
        return;
      }
      u = u != null ? "" + gt(u) : "", t = t != null ? "" + gt(t) : u, f || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? e, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = f ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), Fi(l);
  }
  function Ii(l, t) {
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
      for (u = "" + gt(u), t = null, e = 0; e < l.length; e++) {
        if (l[e].value === u) {
          l[e].selected = !0, a && (l[e].defaultSelected = !0);
          return;
        }
        t !== null || l[e].disabled || (t = l[e]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ts(l, t, u) {
    if (t != null && (t = "" + gt(t), t !== l.value && (l.value = t), u == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = u != null ? "" + gt(u) : "";
  }
  function us(l, t, u, a) {
    if (t == null) {
      if (a != null) {
        if (u != null) throw Error(d(92));
        if (il(a)) {
          if (1 < a.length) throw Error(d(93));
          a = a[0];
        }
        u = a;
      }
      u == null && (u = ""), t = u;
    }
    u = gt(t), l.defaultValue = u, a = l.textContent, a === u && a !== "" && a !== null && (l.value = a), Fi(l);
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
  var xd = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function as(l, t, u) {
    var a = t.indexOf("--") === 0;
    u == null || typeof u == "boolean" || u === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, u) : typeof u != "number" || u === 0 || xd.has(t) ? t === "float" ? l.cssFloat = u : l[t] = ("" + u).trim() : l[t] = u + "px";
  }
  function es(l, t, u) {
    if (t != null && typeof t != "object")
      throw Error(d(62));
    if (l = l.style, u != null) {
      for (var a in u)
        !u.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", nl = !0);
      for (var e in t)
        a = t[e], t.hasOwnProperty(e) && u[e] !== a && (as(l, e, a), nl = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && as(l, n, t[n]);
  }
  function Pi(l) {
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
  var qd = /* @__PURE__ */ new Map([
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
  ]), Yd = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function En(l) {
    return Yd.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Jt() {
  }
  var lf = null;
  function tf(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Da = null, Ma = null;
  function ns(l) {
    var t = za(l);
    if (t && (l = t.stateNode)) {
      var u = l[ct] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (ki(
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
              'input[name="' + Mt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < u.length; t++) {
              var a = u[t];
              if (a !== l && a.form === l.form) {
                var e = a[ct] || null;
                if (!e) throw Error(d(90));
                ki(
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
              a = u[t], a.form === l.form && Po(a);
          }
          break l;
        case "textarea":
          ts(l, u.value, u.defaultValue);
          break l;
        case "select":
          t = u.value, t != null && Na(l, !!u.multiple, t, !1);
      }
    }
  }
  var uf = !1;
  function is(l, t, u) {
    if (uf) return l(t, u);
    uf = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (uf = !1, (Da !== null || Ma !== null) && (Ei(), Da && (t = Da, l = Ma, Ma = Da = null, ns(t), l)))
        for (t = 0; t < l.length; t++) ns(l[t]);
    }
  }
  function he(l, t) {
    var u = l.stateNode;
    if (u === null) return null;
    var a = u[ct] || null;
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
        d(231, t, typeof u)
      );
    return u;
  }
  var fu = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), af = !1;
  if (fu)
    try {
      var ge = {};
      Object.defineProperty(ge, "passive", {
        get: function() {
          af = !0;
        }
      }), window.addEventListener("test", ge, ge), window.removeEventListener("test", ge, ge);
    } catch {
      af = !1;
    }
  var Ou = null, ef = null, zn = null;
  function fs() {
    if (zn) return zn;
    var l, t = ef, u = t.length, a, e = "value" in Ou ? Ou.value : Ou.textContent, n = e.length;
    for (l = 0; l < u && t[l] === e[l]; l++) ;
    var i = u - l;
    for (a = 1; a <= i && t[u - a] === e[n - a]; a++) ;
    return zn = e.slice(l, 1 < a ? 1 - a : void 0);
  }
  function On(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function _n() {
    return !0;
  }
  function cs() {
    return !1;
  }
  function et(l) {
    function t(u, a, e, n, i) {
      this._reactName = u, this._targetInst = e, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var f in l)
        l.hasOwnProperty(f) && (u = l[f], this[f] = u ? u(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? _n : cs, this.isPropagationStopped = cs, this;
    }
    return W(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var u = this.nativeEvent;
        u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = _n);
      },
      stopPropagation: function() {
        var u = this.nativeEvent;
        u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = _n);
      },
      persist: function() {
      },
      isPersistent: _n
    }), t;
  }
  var _u = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Nn = et(_u), Se = W({}, _u, { view: 0, detail: 0 }), Bd = et(Se), nf, ff, be, An = W({}, Se, {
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
    getModifierState: of,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== be && (be && l.type === "mousemove" ? (nf = l.screenX - be.screenX, ff = l.screenY - be.screenY) : ff = nf = 0, be = l), nf);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : ff;
    }
  }), os = et(An), Gd = W({}, An, { dataTransfer: 0 }), Xd = et(Gd), Qd = W({}, Se, { relatedTarget: 0 }), cf = et(Qd), Zd = W({}, _u, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Vd = et(Zd), Ld = W({}, _u, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Kd = et(Ld), Jd = W({}, _u, { data: 0 }), ss = et(Jd), wd = {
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
  }, Wd = {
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
  }, $d = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Fd(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = $d[l]) ? !!t[l] : !1;
  }
  function of() {
    return Fd;
  }
  var kd = W({}, Se, {
    key: function(l) {
      if (l.key) {
        var t = wd[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = On(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Wd[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: of,
    charCode: function(l) {
      return l.type === "keypress" ? On(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? On(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), Id = et(kd), Pd = W({}, An, {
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
  }), rs = et(Pd), lm = W({}, _u, { submitter: 0 }), tm = et(lm), um = W({}, Se, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: of
  }), am = et(um), em = W({}, _u, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), nm = et(em), im = W({}, An, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), fm = et(im), cm = W({}, _u, {
    newState: 0,
    oldState: 0,
    source: 0
  }), om = et(cm), sm = [9, 13, 27, 32], sf = fu && "CompositionEvent" in window, Te = null;
  fu && "documentMode" in document && (Te = document.documentMode);
  var rm = fu && "TextEvent" in window && !Te, vs = fu && (!sf || Te && 8 < Te && 11 >= Te), ds = " ", ms = !1;
  function ys(l, t) {
    switch (l) {
      case "keyup":
        return sm.indexOf(t.keyCode) !== -1;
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
  var Ua = !1;
  function vm(l, t) {
    switch (l) {
      case "compositionend":
        return hs(t);
      case "keypress":
        return t.which !== 32 ? null : (ms = !0, ds);
      case "textInput":
        return l = t.data, l === ds && ms ? null : l;
      default:
        return null;
    }
  }
  function dm(l, t) {
    if (Ua)
      return l === "compositionend" || !sf && ys(l, t) ? (l = fs(), zn = ef = Ou = null, Ua = !1, l) : null;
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
        return vs && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var mm = {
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
    return t === "input" ? !!mm[l.type] : t === "textarea";
  }
  function Ss(l, t, u, a) {
    Da ? Ma ? Ma.push(a) : Ma = [a] : Da = a, t = Di(t, "onChange"), 0 < t.length && (u = new Nn(
      "onChange",
      "change",
      null,
      u,
      a
    ), l.push({ event: u, listeners: t }));
  }
  var Ee = null, ze = null;
  function ym(l) {
    nv(l, 0);
  }
  function Dn(l) {
    var t = ye(l);
    if (Po(t)) return l;
  }
  function bs(l, t) {
    if (l === "change") return t;
  }
  var Ts = !1;
  if (fu) {
    var rf;
    if (fu) {
      var vf = "oninput" in document;
      if (!vf) {
        var Es = document.createElement("div");
        Es.setAttribute("oninput", "return;"), vf = typeof Es.oninput == "function";
      }
      rf = vf;
    } else rf = !1;
    Ts = rf && (!document.documentMode || 9 < document.documentMode);
  }
  function zs() {
    Ee && (Ee.detachEvent("onpropertychange", Os), ze = Ee = null);
  }
  function Os(l) {
    if (l.propertyName === "value" && Dn(ze)) {
      var t = [];
      Ss(
        t,
        ze,
        l,
        tf(l)
      ), is(ym, t);
    }
  }
  function hm(l, t, u) {
    l === "focusin" ? (zs(), Ee = t, ze = u, Ee.attachEvent("onpropertychange", Os)) : l === "focusout" && zs();
  }
  function gm(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Dn(ze);
  }
  function Sm(l, t) {
    if (l === "click") return Dn(t);
  }
  function bm(l, t) {
    if (l === "input" || l === "change")
      return Dn(t);
  }
  function Tm(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var St = typeof Object.is == "function" ? Object.is : Tm;
  function Oe(l, t) {
    if (St(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var u = Object.keys(l), a = Object.keys(t);
    if (u.length !== a.length) return !1;
    for (a = 0; a < u.length; a++) {
      var e = u[a];
      if (!Li.call(t, e) || !St(l[e], t[e]))
        return !1;
    }
    return !0;
  }
  function df(l) {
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
    var u = _s(l);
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
      u = _s(u);
    }
  }
  function As(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? As(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ds(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = df(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var u = typeof t.contentWindow.location.href == "string";
      } catch {
        u = !1;
      }
      if (u) l = t.contentWindow;
      else break;
      t = df(l.document);
    }
    return t;
  }
  function mf(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var Em = fu && "documentMode" in document && 11 >= document.documentMode, Ca = null, yf = null, _e = null, hf = !1;
  function Ms(l, t, u) {
    var a = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    hf || Ca == null || Ca !== df(a) || (a = Ca, "selectionStart" in a && mf(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), _e && Oe(_e, a) || (_e = a, a = Di(yf, "onSelect"), 0 < a.length && (t = new Nn(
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
  }, gf = {}, Us = {};
  fu && (Us = document.createElement("div").style, "AnimationEvent" in window || (delete Ra.animationend.animation, delete Ra.animationiteration.animation, delete Ra.animationstart.animation), "TransitionEvent" in window || delete Ra.transitionend.transition);
  function la(l) {
    if (gf[l]) return gf[l];
    if (!Ra[l]) return l;
    var t = Ra[l], u;
    for (u in t)
      if (t.hasOwnProperty(u) && u in Us)
        return gf[l] = t[u];
    return l;
  }
  var Cs = la("animationend"), Rs = la("animationiteration"), ps = la("animationstart"), zm = la("transitionrun"), Om = la("transitionstart"), _m = la("transitioncancel"), Hs = la("transitionend"), js = /* @__PURE__ */ new Map(), Sf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Sf.push("scrollEnd");
  function Bt(l, t) {
    js.set(l, t), Iu(t, [l]);
  }
  var Nm = 0;
  function cu(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Zt.identifierPrefix;
    var u = Nm++;
    return l = "_" + l + "t_" + u.toString(32) + "_", t.autoName = l;
  }
  function xs(l) {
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
  function ou(l, t) {
    return l = xs(l), t = xs(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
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
  }, Ut = [], pa = 0, bf = 0;
  function Un() {
    for (var l = pa, t = bf = pa = 0; t < l; ) {
      var u = Ut[t];
      Ut[t++] = null;
      var a = Ut[t];
      Ut[t++] = null;
      var e = Ut[t];
      Ut[t++] = null;
      var n = Ut[t];
      if (Ut[t++] = null, a !== null && e !== null) {
        var i = a.pending;
        i === null ? e.next = e : (e.next = i.next, i.next = e), a.pending = e;
      }
      n !== 0 && qs(u, e, n);
    }
  }
  function Cn(l, t, u, a) {
    Ut[pa++] = l, Ut[pa++] = t, Ut[pa++] = u, Ut[pa++] = a, bf |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Tf(l, t, u, a) {
    return Cn(l, t, u, a), Rn(l);
  }
  function ta(l, t) {
    return Cn(l, null, null, t), Rn(l);
  }
  function qs(l, t, u) {
    l.lanes |= u;
    var a = l.alternate;
    a !== null && (a.lanes |= u);
    for (var e = !1, n = l.return; n !== null; )
      n.childLanes |= u, a = n.alternate, a !== null && (a.childLanes |= u), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (e = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, e && t !== null && (e = 31 - ht(u), l = n.hiddenUpdates, a = l[e], a === null ? l[e] = [t] : a.push(t), t.lane = u | 536870912), n) : null;
  }
  function Rn(l) {
    if (50 < Je)
      throw Je = 0, Ti = null, Error(d(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ha = {};
  function Am(l, t, u, a) {
    this.tag = l, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ot(l, t, u, a) {
    return new Am(l, t, u, a);
  }
  function Ef(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function su(l, t) {
    var u = l.alternate;
    return u === null ? (u = ot(
      l.tag,
      t,
      l.key,
      l.mode
    ), u.elementType = l.elementType, u.type = l.type, u.stateNode = l.stateNode, u.alternate = l, l.alternate = u) : (u.pendingProps = t, u.type = l.type, u.flags = 0, u.subtreeFlags = 0, u.deletions = null), u.flags = l.flags & 1206910976, u.childLanes = l.childLanes, u.lanes = l.lanes, u.child = l.child, u.memoizedProps = l.memoizedProps, u.memoizedState = l.memoizedState, u.updateQueue = l.updateQueue, t = l.dependencies, u.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, u.sibling = l.sibling, u.index = l.index, u.ref = l.ref, u.refCleanup = l.refCleanup, u;
  }
  function Ys(l, t) {
    l.flags &= 1206910978;
    var u = l.alternate;
    return u === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = u.childLanes, l.lanes = u.lanes, l.child = u.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = u.memoizedProps, l.memoizedState = u.memoizedState, l.updateQueue = u.updateQueue, l.type = u.type, t = u.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function pn(l, t, u, a, e, n) {
    var i = 0;
    if (a = l, typeof a == "function") Ef(a) && (i = 1);
    else if (typeof a == "string")
      i = lh(
        l,
        u,
        Kt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Yt:
          return l = ot(31, u, t, e), l.elementType = Yt, l.lanes = n, l;
        case al:
          return ua(u.children, e, n, t);
        case cl:
          i = 8, e |= 24;
          break;
        case at:
          return l = ot(12, u, t, e | 2), l.elementType = at, l.lanes = n, l;
        case B:
          return l = ot(13, u, t, e), l.elementType = B, l.lanes = n, l;
        case X:
          return l = ot(19, u, t, e), l.elementType = X, l.lanes = n, l;
        case au:
        case s:
          return l = e | 32, l = ot(30, u, t, l), l.elementType = s, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Ml:
                i = 10;
                break l;
              case Gl:
                i = 9;
                break l;
              case D:
                i = 11;
                break l;
              case Sl:
                i = 14;
                break l;
              case ol:
                i = 16, a = null;
                break l;
            }
          i = 29, u = Error(
            d(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = ot(i, u, t, e), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ua(l, t, u, a) {
    return l = ot(7, l, a, t), l.lanes = u, l;
  }
  function zf(l, t, u) {
    return l = ot(6, l, null, t), l.lanes = u, l;
  }
  function Bs(l) {
    var t = ot(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Of(l, t, u) {
    return t = ot(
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
  var Gs = /* @__PURE__ */ new WeakMap();
  function Ct(l, t) {
    if (typeof l == "object" && l !== null) {
      var u = Gs.get(l);
      return u !== void 0 ? u : (t = {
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
  var ja = [], xa = 0, Hn = null, Ne = 0, Rt = [], pt = 0, Nu = null, wt = 1, Wt = "";
  function ru(l, t) {
    ja[xa++] = Ne, ja[xa++] = Hn, Hn = l, Ne = t;
  }
  function Xs(l, t, u) {
    Rt[pt++] = wt, Rt[pt++] = Wt, Rt[pt++] = Nu, Nu = l;
    var a = wt;
    l = Wt;
    var e = 32 - ht(a) - 1;
    a &= ~(1 << e), u += 1;
    var n = 32 - ht(t) + e;
    if (30 < n) {
      var i = e - e % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, e -= i, wt = 1 << 32 - ht(t) + e | u << e | a, Wt = n + l;
    } else
      wt = 1 << n | u << e | a, Wt = l;
  }
  function jn(l) {
    l.return !== null && (ru(l, 1), Xs(l, 1, 0));
  }
  function _f(l) {
    for (; l === Hn; )
      Hn = ja[--xa], ja[xa] = null, Ne = ja[--xa], ja[xa] = null;
    for (; l === Nu; )
      Nu = Rt[--pt], Rt[pt] = null, Wt = Rt[--pt], Rt[pt] = null, wt = Rt[--pt], Rt[pt] = null;
  }
  function Qs(l, t) {
    Rt[pt++] = wt, Rt[pt++] = Wt, Rt[pt++] = Nu, wt = t.id, Wt = t.overflow, Nu = l;
  }
  var Ql = null, zl = null, $ = !1, Au = null, Ht = !1, Nf = Error(d(519));
  function Du(l) {
    var t = Error(
      d(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ae(Ct(t, l)), Nf;
  }
  function Zs(l) {
    var t = l.stateNode, u = l.type, a = l.memoizedProps;
    switch (t[Jl] = l, t[ct] = a, u) {
      case "dialog":
        k("cancel", t), k("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        k("load", t);
        break;
      case "video":
      case "audio":
        for (u = 0; u < We.length; u++)
          k(We[u], t);
        break;
      case "source":
        k("error", t);
        break;
      case "img":
      case "image":
      case "link":
        k("error", t), k("load", t);
        break;
      case "details":
        k("toggle", t);
        break;
      case "input":
        k("invalid", t), ls(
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
        k("invalid", t);
        break;
      case "textarea":
        k("invalid", t), us(t, a.value, a.defaultValue, a.children);
    }
    u = a.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || t.textContent === "" + u || a.suppressHydrationWarning === !0 || ov(t.textContent, u) ? (a.popover != null && (k("beforetoggle", t), k("toggle", t)), a.onScroll != null && k("scroll", t), a.onScrollEnd != null && k("scrollend", t), a.onClick != null && (t.onclick = Jt), t = !0) : t = !1, t || Du(l, !0);
  }
  function xn(l) {
    for (Ql = l.return; Ql; )
      switch (Ql.tag) {
        case 5:
        case 31:
        case 13:
          Ht = !1;
          return;
        case 27:
        case 3:
          Ht = !0;
          return;
        default:
          Ql = Ql.return;
      }
  }
  function qa(l) {
    if (l !== Ql) return !1;
    if (!$) return xn(l), $ = !0, !1;
    var t = l.tag, u;
    if ((u = t !== 3 && t !== 27) && ((u = t === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || to(l.type, l.memoizedProps)), u = !u), u && zl && Du(l), xn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(d(317));
      zl = Mv(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(d(317));
      zl = Mv(l);
    } else
      t === 27 ? (t = zl, Vu(l.type) ? (l = so, so = null, zl = l) : zl = t) : zl = Ql ? xt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function aa() {
    zl = Ql = null, $ = !1;
  }
  function Af() {
    var l = Au;
    return l !== null && (vt === null ? vt = l : vt.push.apply(
      vt,
      l
    ), Au = null), l;
  }
  function Ae(l) {
    Au === null ? Au = [l] : Au.push(l);
  }
  var Df = Lt(null), ea = null, vu = null;
  function Mu(l, t, u) {
    El(Df, t._currentValue), t._currentValue = u;
  }
  function du(l) {
    l._currentValue = Df.current, Kl(Df);
  }
  function qn(l, t, u) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === u) break;
      l = l.return;
    }
  }
  function Mf(l, t, u, a) {
    var e = l.child;
    for (e !== null && (e.return = l); e !== null; ) {
      var n = e.dependencies;
      if (n !== null) {
        var i = e.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var f = n;
          n = e;
          for (var c = 0; c < t.length; c++)
            if (f.context === t[c]) {
              n.lanes |= u, f = n.alternate, f !== null && (f.lanes |= u), qn(
                n.return,
                u,
                l
              ), a || (i = null);
              break l;
            }
          n = f.next;
        }
      } else if (e.tag === 18) {
        if (i = e.return, i === null) throw Error(d(341));
        i.lanes |= u, n = i.alternate, n !== null && (n.lanes |= u), qn(i, u, l), i = null;
      } else
        e.tag === 13 && e.memoizedState !== null && e.memoizedState.dehydrated === null ? (e.lanes |= u, i = e.alternate, i !== null && (i.lanes |= u), qn(
          e.return,
          u,
          l
        ), i = e.child, i = i !== null ? i.sibling : null) : i = e.child;
      if (i !== null) i.return = e;
      else
        for (i = e; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (e = i.sibling, e !== null) {
            e.return = i.return, i = e;
            break;
          }
          i = i.return;
        }
      e = i;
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
        var i = e.alternate;
        if (i === null) throw Error(d(387));
        if (i = i.memoizedProps, i !== null) {
          var f = e.type;
          St(e.pendingProps.value, i.value) || (l !== null ? l.push(f) : l = [f]);
        }
      } else if (e === on.current) {
        if (i = e.alternate, i === null) throw Error(d(387));
        i.memoizedState.memoizedState !== e.memoizedState.memoizedState && (l !== null ? l.push(fe) : l = [fe]);
      }
      e = e.return;
    }
    return l !== null && Mf(
      t,
      l,
      u,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Yn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!St(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function ia(l) {
    ea = l, vu = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function wl(l) {
    return Vs(ea, l);
  }
  function Bn(l, t) {
    return ea === null && ia(l), Vs(l, t);
  }
  function Vs(l, t) {
    var u = t._currentValue;
    if (t = { context: t, memoizedValue: u, next: null }, vu === null) {
      if (l === null) throw Error(d(308));
      vu = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else vu = vu.next = t;
    return u;
  }
  var Dm = typeof AbortController < "u" ? AbortController : function() {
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
  }, Mm = E.unstable_scheduleCallback, Um = E.unstable_NormalPriority, pl = {
    $$typeof: Ml,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Uf() {
    return {
      controller: new Dm(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function De(l) {
    l.refCount--, l.refCount === 0 && Mm(Um, function() {
      l.controller.abort();
    });
  }
  function Ls(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var u = l.transitionTypes;
      for (u === null && (u = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        u.indexOf(a) === -1 && u.push(a);
      }
    }
  }
  var Me = null;
  function Cm(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Ue = null, Cf = 0, fa = 0, Ya = null;
  function Rm(l, t) {
    if (Ue === null) {
      var u = Ue = [];
      Cf = 0, fa = Jc(), Ya = {
        status: "pending",
        value: void 0,
        then: function(a) {
          u.push(a);
        }
      };
    }
    return Cf++, t.then(Ks, Ks), t;
  }
  function Ks() {
    if (--Cf === 0 && (Me = null, Ue !== null)) {
      Ya !== null && (Ya.status = "fulfilled");
      var l = Ue;
      Ue = null, fa = 0, Ya = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function pm(l, t) {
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
  var Js = R.S;
  R.S = function(l, t) {
    if (B0 = mt(), typeof t == "object" && t !== null && typeof t.then == "function" && Rm(l, t), Me !== null)
      for (var u = te; u !== null; )
        Ls(u, Me), u = u.next;
    if (u = l.types, u !== null) {
      for (var a = te; a !== null; )
        Ls(a, u), a = a.next;
      if (fa !== 0) {
        a = Me, a === null && (a = Me = []);
        for (var e = 0; e < u.length; e++) {
          var n = u[e];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Js !== null && Js(l, t);
  };
  var ca = Lt(null);
  function Rf() {
    var l = ca.current;
    return l !== null ? l : bl.pooledCache;
  }
  function Gn(l, t) {
    t === null ? El(ca, ca.current) : El(ca, t.pool);
  }
  function ws() {
    var l = Rf();
    return l === null ? null : { parent: pl._currentValue, pool: l };
  }
  var Ba = Error(d(460)), pf = Error(d(474)), Xn = Error(d(542)), Qn = { then: function() {
  } };
  function Ws(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function $s(l, t, u) {
    switch (u = l[u], u === void 0 ? l.push(t) : u !== t && (t.then(Jt, Jt), t = u), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, ks(l), l === void 0 && !("reason" in t) ? Error(d(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Jt, Jt);
        else {
          if (l = bl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(d(482));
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
            throw l = t.reason, ks(l), l;
        }
        throw sa = t, Ba;
    }
  }
  function oa(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (u) {
      throw u !== null && typeof u == "object" && typeof u.then == "function" ? (sa = u, Ba) : u;
    }
  }
  var sa = null;
  function Fs() {
    if (sa === null) throw Error(d(459));
    var l = sa;
    return sa = null, l;
  }
  function ks(l) {
    if (l === Ba || l === Xn)
      throw Error(d(483));
  }
  var Ga = null, Ce = 0;
  function Zn(l) {
    var t = Ce;
    return Ce += 1, Ga === null && (Ga = []), $s(Ga, l, t);
  }
  function Uu(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Vn(l, t) {
    throw t.$$typeof === tl ? Error(d(525)) : (l = Object.prototype.toString.call(t), Error(
      d(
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
    function u(v, o) {
      if (!l) return null;
      for (; o !== null; )
        t(v, o), o = o.sibling;
      return null;
    }
    function a(v) {
      for (var o = /* @__PURE__ */ new Map(); v !== null; )
        v.key === null ? o.set(v.index, v) : o.set(v.key, v), v = v.sibling;
      return o;
    }
    function e(v, o) {
      return v = su(v, o), v.index = 0, v.sibling = null, v;
    }
    function n(v, o, y) {
      return v.index = y, l ? (y = v.alternate, y !== null ? (y = y.index, y < o ? (v.flags |= 2, o) : y) : (v.flags |= 134217730, o)) : (v.flags |= 1048576, o);
    }
    function i(v) {
      return l && v.alternate === null && (v.flags |= 134217730), v;
    }
    function f(v, o, y, b) {
      return o === null || o.tag !== 6 ? (o = zf(y, v.mode, b), o.return = v, o) : (o = e(o, y), o.return = v, o);
    }
    function c(v, o, y, b) {
      var M = y.type;
      return M === al ? (v = g(
        v,
        o,
        y.props.children,
        b,
        y.key
      ), Uu(v, y), v) : o !== null && (o.elementType === M || typeof M == "object" && M !== null && M.$$typeof === ol && oa(M) === o.type) ? (o = e(o, y.props), Uu(o, y), o.return = v, o) : (o = pn(
        y.type,
        y.key,
        y.props,
        null,
        v.mode,
        b
      ), Uu(o, y), o.return = v, o);
    }
    function m(v, o, y, b) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== y.containerInfo || o.stateNode.implementation !== y.implementation ? (o = Of(y, v.mode, b), o.return = v, o) : (o = e(o, y.children || []), o.return = v, o);
    }
    function g(v, o, y, b, M) {
      return o === null || o.tag !== 7 ? (o = ua(
        y,
        v.mode,
        b,
        M
      ), o.return = v, o) : (o = e(o, y), o.return = v, o);
    }
    function T(v, o, y) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = zf(
          "" + o,
          v.mode,
          y
        ), o.return = v, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case Dt:
            return y = pn(
              o.type,
              o.key,
              o.props,
              null,
              v.mode,
              y
            ), Uu(y, o), y.return = v, y;
          case G:
            return o = Of(
              o,
              v.mode,
              y
            ), o.return = v, o;
          case ol:
            return o = oa(o), T(v, o, y);
        }
        if (il(o) || x(o))
          return o = ua(
            o,
            v.mode,
            y,
            null
          ), o.return = v, o;
        if (typeof o.then == "function")
          return T(v, Zn(o), y);
        if (o.$$typeof === Ml)
          return T(
            v,
            Bn(v, o),
            y
          );
        Vn(v, o);
      }
      return null;
    }
    function r(v, o, y, b) {
      var M = o !== null ? o.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return M !== null ? null : f(v, o, "" + y, b);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Dt:
            return y.key === M ? c(v, o, y, b) : null;
          case G:
            return y.key === M ? m(v, o, y, b) : null;
          case ol:
            return y = oa(y), r(v, o, y, b);
        }
        if (il(y) || x(y))
          return M !== null ? null : g(v, o, y, b, null);
        if (typeof y.then == "function")
          return r(
            v,
            o,
            Zn(y),
            b
          );
        if (y.$$typeof === Ml)
          return r(
            v,
            o,
            Bn(v, y),
            b
          );
        Vn(v, y);
      }
      return null;
    }
    function h(v, o, y, b, M) {
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return v = v.get(y) || null, f(o, v, "" + b, M);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Dt:
            return v = v.get(
              b.key === null ? y : b.key
            ) || null, c(o, v, b, M);
          case G:
            return v = v.get(
              b.key === null ? y : b.key
            ) || null, m(o, v, b, M);
          case ol:
            return b = oa(b), h(
              v,
              o,
              y,
              b,
              M
            );
        }
        if (il(b) || x(b))
          return v = v.get(y) || null, g(o, v, b, M, null);
        if (typeof b.then == "function")
          return h(
            v,
            o,
            y,
            Zn(b),
            M
          );
        if (b.$$typeof === Ml)
          return h(
            v,
            o,
            y,
            Bn(o, b),
            M
          );
        Vn(o, b);
      }
      return null;
    }
    function _(v, o, y, b) {
      for (var M = null, P = null, p = o, Y = o = 0, xl = null; p !== null && Y < y.length; Y++) {
        p.index > Y ? (xl = p, p = null) : xl = p.sibling;
        var ll = r(
          v,
          p,
          y[Y],
          b
        );
        if (ll === null) {
          p === null && (p = xl);
          break;
        }
        l && p && ll.alternate === null && t(v, p), o = n(ll, o, Y), P === null ? M = ll : P.sibling = ll, P = ll, p = xl;
      }
      if (Y === y.length)
        return u(v, p), $ && ru(v, Y), M;
      if (p === null) {
        for (; Y < y.length; Y++)
          p = T(v, y[Y], b), p !== null && (o = n(
            p,
            o,
            Y
          ), P === null ? M = p : P.sibling = p, P = p);
        return $ && ru(v, Y), M;
      }
      for (p = a(p); Y < y.length; Y++)
        xl = h(
          p,
          v,
          Y,
          y[Y],
          b
        ), xl !== null && (l && (ll = xl.alternate, ll !== null && p.delete(ll.key === null ? Y : ll.key)), o = n(
          xl,
          o,
          Y
        ), P === null ? M = xl : P.sibling = xl, P = xl);
      return l && p.forEach(function(Wu) {
        return t(v, Wu);
      }), $ && ru(v, Y), M;
    }
    function C(v, o, y, b) {
      if (y == null) throw Error(d(151));
      for (var M = null, P = null, p = o, Y = o = 0, xl = null, ll = y.next(); p !== null && !ll.done; Y++, ll = y.next()) {
        p.index > Y ? (xl = p, p = null) : xl = p.sibling;
        var Wu = r(v, p, ll.value, b);
        if (Wu === null) {
          p === null && (p = xl);
          break;
        }
        l && p && Wu.alternate === null && t(v, p), o = n(Wu, o, Y), P === null ? M = Wu : P.sibling = Wu, P = Wu, p = xl;
      }
      if (ll.done)
        return u(v, p), $ && ru(v, Y), M;
      if (p === null) {
        for (; !ll.done; Y++, ll = y.next())
          ll = T(v, ll.value, b), ll !== null && (o = n(ll, o, Y), P === null ? M = ll : P.sibling = ll, P = ll);
        return $ && ru(v, Y), M;
      }
      for (p = a(p); !ll.done; Y++, ll = y.next())
        ll = h(p, v, Y, ll.value, b), ll !== null && (l && (xl = ll.alternate, xl !== null && p.delete(
          xl.key === null ? Y : xl.key
        )), o = n(ll, o, Y), P === null ? M = ll : P.sibling = ll, P = ll);
      return l && p.forEach(function(vh) {
        return t(v, vh);
      }), $ && ru(v, Y), M;
    }
    function K(v, o, y, b) {
      if (typeof y == "object" && y !== null && y.type === al && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Dt:
            l: {
              for (var M = y.key; o !== null; ) {
                if (o.key === M) {
                  if (M = y.type, M === al) {
                    if (o.tag === 7) {
                      u(
                        v,
                        o.sibling
                      ), b = e(
                        o,
                        y.props.children
                      ), Uu(b, y), b.return = v, v = b;
                      break l;
                    }
                  } else if (o.elementType === M || typeof M == "object" && M !== null && M.$$typeof === ol && oa(M) === o.type) {
                    u(
                      v,
                      o.sibling
                    ), b = e(o, y.props), Uu(b, y), b.return = v, v = b;
                    break l;
                  }
                  u(v, o);
                  break;
                } else t(v, o);
                o = o.sibling;
              }
              y.type === al ? (b = ua(
                y.props.children,
                v.mode,
                b,
                y.key
              ), Uu(b, y), b.return = v, v = b) : (b = pn(
                y.type,
                y.key,
                y.props,
                null,
                v.mode,
                b
              ), Uu(b, y), b.return = v, v = b);
            }
            return i(v);
          case G:
            l: {
              for (M = y.key; o !== null; ) {
                if (o.key === M)
                  if (o.tag === 4 && o.stateNode.containerInfo === y.containerInfo && o.stateNode.implementation === y.implementation) {
                    u(
                      v,
                      o.sibling
                    ), b = e(o, y.children || []), b.return = v, v = b;
                    break l;
                  } else {
                    u(v, o);
                    break;
                  }
                else t(v, o);
                o = o.sibling;
              }
              b = Of(y, v.mode, b), b.return = v, v = b;
            }
            return i(v);
          case ol:
            return y = oa(y), K(
              v,
              o,
              y,
              b
            );
        }
        if (il(y))
          return _(
            v,
            o,
            y,
            b
          );
        if (x(y)) {
          if (M = x(y), typeof M != "function") throw Error(d(150));
          return y = M.call(y), C(
            v,
            o,
            y,
            b
          );
        }
        if (typeof y.then == "function")
          return K(
            v,
            o,
            Zn(y),
            b
          );
        if (y.$$typeof === Ml)
          return K(
            v,
            o,
            Bn(v, y),
            b
          );
        Vn(v, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, o !== null && o.tag === 6 ? (u(v, o.sibling), b = e(o, y), b.return = v, v = b) : (u(v, o), b = zf(y, v.mode, b), b.return = v, v = b), i(v)) : u(v, o);
    }
    return function(v, o, y, b) {
      try {
        Ce = 0;
        var M = K(
          v,
          o,
          y,
          b
        );
        return Ga = null, M;
      } catch (p) {
        if (p === Ba || p === Xn) throw p;
        var P = ot(29, p, null, v.mode);
        return P.lanes = b, P.return = v, P;
      }
    };
  }
  var ra = Is(!0), Ps = Is(!1), Cu = !1;
  function Hf(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function jf(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Ru(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function pu(l, t, u) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (fl & 2) !== 0) {
      var e = a.pending;
      return e === null ? t.next = t : (t.next = e.next, e.next = t), a.pending = t, t = Rn(l), qs(l, null, u), t;
    }
    return Cn(l, a, t, u), Rn(l);
  }
  function Re(l, t, u) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (u & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, Xo(l, u);
    }
  }
  function xf(l, t) {
    var u = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, u === a)) {
      var e = null, n = null;
      if (u = u.firstBaseUpdate, u !== null) {
        do {
          var i = {
            lane: u.lane,
            tag: u.tag,
            payload: u.payload,
            callback: null,
            next: null
          };
          n === null ? e = n = i : n = n.next = i, u = u.next;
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
  var qf = !1;
  function pe() {
    if (qf) {
      var l = Ya;
      if (l !== null) throw l;
    }
  }
  function He(l, t, u, a) {
    qf = !1;
    var e = l.updateQueue;
    Cu = !1;
    var n = e.firstBaseUpdate, i = e.lastBaseUpdate, f = e.shared.pending;
    if (f !== null) {
      e.shared.pending = null;
      var c = f, m = c.next;
      c.next = null, i === null ? n = m : i.next = m, i = c;
      var g = l.alternate;
      g !== null && (g = g.updateQueue, f = g.lastBaseUpdate, f !== i && (f === null ? g.firstBaseUpdate = m : f.next = m, g.lastBaseUpdate = c));
    }
    if (n !== null) {
      var T = e.baseState;
      i = 0, g = m = c = null, f = n;
      do {
        var r = f.lane & -536870913, h = r !== f.lane;
        if (h ? (I & r) === r : (a & r) === r) {
          r !== 0 && r === fa && (qf = !0), g !== null && (g = g.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          l: {
            var _ = l, C = f;
            r = t;
            var K = u;
            switch (C.tag) {
              case 1:
                if (_ = C.payload, typeof _ == "function") {
                  T = _.call(K, T, r);
                  break l;
                }
                T = _;
                break l;
              case 3:
                _.flags = _.flags & -65537 | 128;
              case 0:
                if (_ = C.payload, r = typeof _ == "function" ? _.call(K, T, r) : _, r == null) break l;
                T = W({}, T, r);
                break l;
              case 2:
                Cu = !0;
            }
          }
          r = f.callback, r !== null && (l.flags |= 64, h && (l.flags |= 8192), h = e.callbacks, h === null ? e.callbacks = [r] : h.push(r));
        } else
          h = {
            lane: r,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, g === null ? (m = g = h, c = T) : g = g.next = h, i |= r;
        if (f = f.next, f === null) {
          if (f = e.shared.pending, f === null)
            break;
          h = f, f = h.next, h.next = null, e.lastBaseUpdate = h, e.shared.pending = null;
        }
      } while (!0);
      g === null && (c = T), e.baseState = c, e.firstBaseUpdate = m, e.lastBaseUpdate = g, n === null && (e.shared.lanes = 0), Gu |= i, l.lanes = i, l.memoizedState = T;
    }
  }
  function lr(l, t) {
    if (typeof l != "function")
      throw Error(d(191, l));
    l.call(t);
  }
  function tr(l, t) {
    var u = l.callbacks;
    if (u !== null)
      for (l.callbacks = null, l = 0; l < u.length; l++)
        lr(u[l], t);
  }
  var Hu = Lt(null), Ln = Lt(0);
  function ur(l, t) {
    l = Su, El(Ln, l), El(Hu, t), Su = l | t.baseLanes;
  }
  function Yf() {
    El(Ln, Su), El(Hu, Hu.current);
  }
  function Bf() {
    Su = Ln.current, Kl(Hu), Kl(Ln);
  }
  var Wl = Lt(null), tt = null;
  function ju(l) {
    var t = l.alternate;
    El($l, $l.current & 1), El(Wl, l), tt === null && (t === null || Hu.current !== null || t.memoizedState !== null) && (tt = l);
  }
  function Gf(l) {
    El($l, $l.current), El(Wl, l), tt === null && (tt = l);
  }
  function ar(l) {
    l.tag === 22 ? (El($l, $l.current), El(Wl, l), tt === null && (tt = l)) : xu();
  }
  function xu() {
    El($l, $l.current), El(Wl, Wl.current);
  }
  function bt(l) {
    Kl(Wl), tt === l && (tt = null), Kl($l);
  }
  var $l = Lt(0);
  function je(l, t) {
    El(Wl, Wl.current), El($l, t);
  }
  function Xf(l) {
    Kl($l), Kl(Wl), tt === l && (tt = null);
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
  var mu = 0, L = null, gl = null, Hl = null, Jn = !1, Xa = !1, va = !1, wn = 0, xe = 0, Qa = null, Hm = 0;
  function Ul() {
    throw Error(d(321));
  }
  function Qf(l, t) {
    if (t === null) return !1;
    for (var u = 0; u < t.length && u < l.length; u++)
      if (!St(l[u], t[u])) return !1;
    return !0;
  }
  function Zf(l, t, u, a, e, n) {
    return mu = n, L = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, R.H = l === null || l.memoizedState === null ? Xr : Qr, va = !1, n = u(a, e), va = !1, Xa && (n = nr(
      t,
      u,
      a,
      e
    )), er(l), n;
  }
  function er(l) {
    R.H = li;
    var t = gl !== null && gl.next !== null;
    if (mu = 0, Hl = gl = L = null, Jn = !1, xe = 0, Qa = null, t) throw Error(d(300));
    l === null || jl || (l = l.dependencies, l !== null && Yn(l) && (jl = !0));
  }
  function nr(l, t, u, a) {
    L = l;
    var e = 0;
    do {
      if (Xa && (Qa = null), xe = 0, Xa = !1, 25 <= e) throw Error(d(301));
      if (e += 1, Hl = gl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      R.H = Qm, n = t(u, a);
    } while (Xa);
    return n;
  }
  function jm() {
    var l = R.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? qe(t) : t, l = l.useState()[0], (gl !== null ? gl.memoizedState : null) !== l && (L.flags |= 1024), t;
  }
  function Vf() {
    var l = wn !== 0;
    return wn = 0, l;
  }
  function Lf(l, t, u) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~u;
  }
  function Kf(l) {
    if (Jn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Jn = !1;
    }
    mu = 0, Hl = gl = L = null, Xa = !1, xe = wn = 0, Qa = null;
  }
  function nt() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Hl === null ? L.memoizedState = Hl = l : Hl = Hl.next = l, Hl;
  }
  function Rl() {
    if (gl === null) {
      var l = L.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = gl.next;
    var t = Hl === null ? L.memoizedState : Hl.next;
    if (t !== null)
      Hl = t, gl = l;
    else {
      if (l === null)
        throw L.alternate === null ? Error(d(467)) : Error(d(310));
      gl = l, l = {
        memoizedState: gl.memoizedState,
        baseState: gl.baseState,
        baseQueue: gl.baseQueue,
        queue: gl.queue,
        next: null
      }, Hl === null ? L.memoizedState = Hl = l : Hl = Hl.next = l;
    }
    return Hl;
  }
  function Wn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function qe(l) {
    var t = xe;
    return xe += 1, Qa === null && (Qa = []), l = $s(Qa, l, t), t = L, (Hl === null ? t.memoizedState : Hl.next) === null && (t = t.alternate, R.H = t === null || t.memoizedState === null ? Xr : Qr), l;
  }
  function $n(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return qe(l);
      if (l.$$typeof === O) return;
      if (l.$$typeof === Ml) return wl(l);
    }
    throw Error(d(438, String(l)));
  }
  function Jf(l) {
    var t = null, u = L.updateQueue;
    if (u !== null && (t = u.memoCache), t == null) {
      var a = L.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(e) {
          return e.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), u === null && (u = Wn(), L.updateQueue = u), u.memoCache = t, u = t.data[t.index], u === void 0)
      for (u = t.data[t.index] = Array(l), a = 0; a < l; a++)
        u[a] = $u;
    return t.index++, u;
  }
  function yu(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Fn(l) {
    var t = Rl();
    return wf(t, gl, l);
  }
  function wf(l, t, u) {
    var a = l.queue;
    if (a === null) throw Error(d(311));
    a.lastRenderedReducer = u;
    var e = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (e !== null) {
        var i = e.next;
        e.next = n.next, n.next = i;
      }
      t.baseQueue = e = n, a.pending = null;
    }
    if (n = l.baseState, e === null) l.memoizedState = n;
    else {
      t = e.next;
      var f = i = null, c = null, m = t, g = !1;
      do {
        var T = m.lane & -536870913;
        if (T !== m.lane ? (I & T) === T : (mu & T) === T) {
          var r = m.revertLane;
          if (r === 0)
            c !== null && (c = c.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }), T === fa && (g = !0);
          else if ((mu & r) === r) {
            m = m.next, r === fa && (g = !0);
            continue;
          } else
            T = {
              lane: 0,
              revertLane: m.revertLane,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }, c === null ? (f = c = T, i = n) : c = c.next = T, L.lanes |= r, Gu |= r;
          T = m.action, va && u(n, T), n = m.hasEagerState ? m.eagerState : u(n, T);
        } else
          r = {
            lane: T,
            revertLane: m.revertLane,
            gesture: m.gesture,
            action: m.action,
            hasEagerState: m.hasEagerState,
            eagerState: m.eagerState,
            next: null
          }, c === null ? (f = c = r, i = n) : c = c.next = r, L.lanes |= T, Gu |= T;
        m = m.next;
      } while (m !== null && m !== t);
      if (c === null ? i = n : c.next = f, !St(n, l.memoizedState) && (jl = !0, g && (u = Ya, u !== null)))
        throw u;
      l.memoizedState = n, l.baseState = i, l.baseQueue = c, a.lastRenderedState = n;
    }
    return e === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function Wf(l) {
    var t = Rl(), u = t.queue;
    if (u === null) throw Error(d(311));
    u.lastRenderedReducer = l;
    var a = u.dispatch, e = u.pending, n = t.memoizedState;
    if (e !== null) {
      u.pending = null;
      var i = e = e.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== e);
      St(n, t.memoizedState) || (jl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), u.lastRenderedState = n;
    }
    return [n, a];
  }
  function ir(l, t, u) {
    var a = L, e = Rl(), n = $;
    if (n) {
      if (u === void 0) throw Error(d(407));
      u = u();
    } else u = t();
    var i = !St(
      (gl || e).memoizedState,
      u
    );
    if (i && (e.memoizedState = u, jl = !0), e = e.queue, kf(or.bind(null, a, e, l), [
      l
    ]), l = e.getSnapshot !== t || i || Hl !== null && (Hl.memoizedState.tag & 1) !== 0, Za(
      l ? 9 : 8,
      { destroy: void 0 },
      cr.bind(null, a, e, u, t),
      null
    ), l) {
      if (a.flags |= 2048, bl === null) throw Error(d(349));
      n || (mu & 127) !== 0 || fr(a, t, u);
    }
    return u;
  }
  function fr(l, t, u) {
    l.flags |= 16384, l = { getSnapshot: t, value: u }, t = L.updateQueue, t === null ? (t = Wn(), L.updateQueue = t, t.stores = [l]) : (u = t.stores, u === null ? t.stores = [l] : u.push(l));
  }
  function cr(l, t, u, a) {
    t.value = u, t.getSnapshot = a, sr(t) && rr(l);
  }
  function or(l, t, u) {
    return u(function() {
      sr(t) && rr(l);
    });
  }
  function sr(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var u = t();
      return !St(l, u);
    } catch {
      return !0;
    }
  }
  function rr(l) {
    var t = ta(l, 2);
    t !== null && dt(t, l, 2);
  }
  function $f(l) {
    var t = nt();
    if (typeof l == "function") {
      var u = l;
      if (l = u(), va) {
        zu(!0);
        try {
          u();
        } finally {
          zu(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: yu,
      lastRenderedState: l
    }, t;
  }
  function vr(l, t, u, a) {
    return l.baseState = u, wf(
      l,
      gl,
      typeof a == "function" ? a : yu
    );
  }
  function xm(l, t, u, a, e) {
    if (Pn(l)) throw Error(d(485));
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
        then: function(i) {
          n.listeners.push(i);
        }
      };
      R.T !== null ? u(!0) : n.isTransition = !1, a(n), u = t.pending, u === null ? (n.next = t.pending = n, dr(t, n)) : (n.next = u.next, t.pending = u.next = n);
    }
  }
  function dr(l, t) {
    var u = t.action, a = t.payload, e = l.state;
    if (t.isTransition) {
      var n = R.T, i = {};
      i.types = n !== null ? n.types : null, R.T = i;
      try {
        var f = u(e, a), c = R.S;
        c !== null && c(i, f), mr(l, t, f);
      } catch (m) {
        Ff(l, t, m);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), R.T = n;
      }
    } else
      try {
        n = u(e, a), mr(l, t, n);
      } catch (m) {
        Ff(l, t, m);
      }
  }
  function mr(l, t, u) {
    u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(
      function(a) {
        yr(l, t, a);
      },
      function(a) {
        return Ff(l, t, a);
      }
    ) : yr(l, t, u);
  }
  function yr(l, t, u) {
    t.status = "fulfilled", t.value = u, hr(t), l.state = u, t = l.pending, t !== null && (u = t.next, u === t ? l.pending = null : (u = u.next, t.next = u, dr(l, u)));
  }
  function Ff(l, t, u) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = u, hr(t), t = t.next;
      while (t !== a);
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
    if ($) {
      var u = bl.formState;
      if (u !== null) {
        l: {
          var a = L;
          if ($) {
            if (zl) {
              t: {
                for (var e = zl, n = Ht; e.nodeType !== 8; ) {
                  if (!n) {
                    e = null;
                    break t;
                  }
                  if (e = xt(
                    e.nextSibling
                  ), e === null) {
                    e = null;
                    break t;
                  }
                }
                n = e.data, e = n === "F!" || n === "F" ? e : null;
              }
              if (e) {
                zl = xt(
                  e.nextSibling
                ), a = e.data === "F!";
                break l;
              }
            }
            Du(a);
          }
          a = !1;
        }
        a && (t = u[0]);
      }
    }
    return u = nt(), u.memoizedState = u.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: gr,
      lastRenderedState: t
    }, u.queue = a, u = Yr.bind(
      null,
      L,
      a
    ), a.dispatch = u, a = $f(!1), n = uc.bind(
      null,
      L,
      !1,
      a.queue
    ), a = nt(), e = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = e, u = xm.bind(
      null,
      L,
      e,
      n,
      u
    ), e.dispatch = u, a.memoizedState = l, [t, u, !1];
  }
  function br(l) {
    var t = Rl();
    return Tr(t, gl, l);
  }
  function Tr(l, t, u) {
    if (t = wf(
      l,
      t,
      gr
    )[0], l = Fn(yu)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = qe(t);
      } catch (i) {
        throw i === Ba ? Xn : i;
      }
    else a = t;
    t = Rl();
    var e = t.queue, n = e.dispatch;
    return u !== t.memoizedState && (L.flags |= 2048, Za(
      9,
      { destroy: void 0 },
      qm.bind(null, e, u),
      null
    )), [a, n, l];
  }
  function qm(l, t) {
    l.action = t;
  }
  function Er(l) {
    var t = Rl(), u = gl;
    if (u !== null)
      return Tr(t, u, l);
    Rl(), t = t.memoizedState, u = Rl();
    var a = u.queue.dispatch;
    return u.memoizedState = l, [t, a, !1];
  }
  function Za(l, t, u, a) {
    return l = { tag: l, create: u, deps: a, inst: t, next: null }, t = L.updateQueue, t === null && (t = Wn(), L.updateQueue = t), u = t.lastEffect, u === null ? t.lastEffect = l.next = l : (a = u.next, u.next = l, l.next = a, t.lastEffect = l), l;
  }
  function zr() {
    return Rl().memoizedState;
  }
  function kn(l, t, u, a) {
    var e = nt();
    L.flags |= l, e.memoizedState = Za(
      1 | t,
      { destroy: void 0 },
      u,
      a === void 0 ? null : a
    );
  }
  function In(l, t, u, a) {
    var e = Rl();
    a = a === void 0 ? null : a;
    var n = e.memoizedState.inst;
    gl !== null && a !== null && Qf(a, gl.memoizedState.deps) ? e.memoizedState = Za(t, n, u, a) : (L.flags |= l, e.memoizedState = Za(
      1 | t,
      n,
      u,
      a
    ));
  }
  function Or(l, t) {
    kn(8390656, 8, l, t);
  }
  function kf(l, t) {
    In(2048, 8, l, t);
  }
  function Ym(l) {
    L.flags |= 4;
    var t = L.updateQueue;
    if (t === null)
      t = Wn(), L.updateQueue = t, t.events = [l];
    else {
      var u = t.events;
      u === null ? t.events = [l] : u.push(l);
    }
  }
  function _r(l) {
    var t = Rl().memoizedState;
    return Ym({ ref: t, nextImpl: l }), function() {
      if ((fl & 2) !== 0) throw Error(d(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Nr(l, t) {
    return In(4, 2, l, t);
  }
  function Ar(l, t) {
    return In(4, 4, l, t);
  }
  function Dr(l, t) {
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
  function Mr(l, t, u) {
    u = u != null ? u.concat([l]) : null, In(4, 4, Dr.bind(null, t, l), u);
  }
  function If() {
  }
  function Ur(l, t) {
    var u = Rl();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    return t !== null && Qf(t, a[1]) ? a[0] : (u.memoizedState = [l, t], l);
  }
  function Cr(l, t) {
    var u = Rl();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    if (t !== null && Qf(t, a[1]))
      return a[0];
    if (a = l(), va) {
      zu(!0);
      try {
        l();
      } finally {
        zu(!1);
      }
    }
    return u.memoizedState = [a, t], a;
  }
  function Pf(l, t, u) {
    return u === void 0 || (mu & 1073741824) !== 0 && (I & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = u, l = X0(), L.lanes |= l, Gu |= l, u);
  }
  function Rr(l, t, u, a) {
    return St(u, t) ? u : Hu.current !== null ? (l = Pf(l, u, a), St(l, t) || (jl = !0), l) : (mu & 106) === 0 || (mu & 1073741824) !== 0 && (I & 261930) === 0 ? (jl = !0, l.memoizedState = u) : (l = X0(), L.lanes |= l, Gu |= l, t);
  }
  function pr(l, t, u, a, e) {
    var n = Q.p;
    Q.p = n !== 0 && 8 > n ? n : 8;
    var i = R.T, f = {};
    f.types = i !== null ? i.types : null, R.T = f, uc(l, !1, t, u);
    try {
      var c = e(), m = R.S;
      if (m !== null && m(f, c), c !== null && typeof c == "object" && typeof c.then == "function") {
        var g = pm(
          c,
          a
        );
        Ye(
          l,
          t,
          g,
          Ot(l)
        );
      } else
        Ye(
          l,
          t,
          a,
          Ot(l)
        );
    } catch (T) {
      Ye(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: T },
        Ot()
      );
    } finally {
      Q.p = n, i !== null && f.types !== null && (i.types = f.types), R.T = i;
    }
  }
  function Bm() {
  }
  function lc(l, t, u, a) {
    if (l.tag !== 5) throw Error(d(476));
    var e = Hr(l).queue;
    pr(
      l,
      e,
      t,
      eu,
      u === null ? Bm : function() {
        return jr(l), u(a);
      }
    );
  }
  function Hr(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: eu,
      baseState: eu,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: yu,
        lastRenderedState: eu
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
        lastRenderedReducer: yu,
        lastRenderedState: u
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function jr(l) {
    var t = Hr(l);
    t.next === null && (t = l.alternate.memoizedState), Ye(
      l,
      t.next.queue,
      {},
      Ot()
    );
  }
  function tc() {
    return wl(fe);
  }
  function xr() {
    return Rl().memoizedState;
  }
  function qr() {
    return Rl().memoizedState;
  }
  function Gm(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var u = Ot();
          l = Ru(u);
          var a = pu(t, l, u);
          a !== null && (dt(a, t, u), Re(a, t, u)), t = { cache: Uf() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Xm(l, t, u) {
    var a = Ot();
    u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l) ? Br(t, u) : (u = Tf(l, t, u, a), u !== null && (dt(u, l, a), Gr(u, t, a)));
  }
  function Yr(l, t, u) {
    var a = Ot();
    Ye(l, t, u, a);
  }
  function Ye(l, t, u, a) {
    var e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Pn(l)) Br(t, e);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, f = n(i, u);
          if (e.hasEagerState = !0, e.eagerState = f, St(f, i))
            return Cn(l, t, e, 0), bl === null && Un(), !1;
        } catch {
        }
      if (u = Tf(l, t, e, a), u !== null)
        return dt(u, l, a), Gr(u, t, a), !0;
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
      if (t) throw Error(d(479));
    } else
      t = Tf(
        l,
        u,
        a,
        2
      ), t !== null && dt(t, l, 2);
  }
  function Pn(l) {
    var t = l.alternate;
    return l === L || t !== null && t === L;
  }
  function Br(l, t) {
    Xa = Jn = !0;
    var u = l.pending;
    u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t;
  }
  function Gr(l, t, u) {
    if ((u & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, Xo(l, u);
    }
  }
  var li = {
    readContext: wl,
    use: $n,
    useCallback: Ul,
    useContext: Ul,
    useEffect: Ul,
    useImperativeHandle: Ul,
    useLayoutEffect: Ul,
    useInsertionEffect: Ul,
    useMemo: Ul,
    useReducer: Ul,
    useRef: Ul,
    useState: Ul,
    useDebugValue: Ul,
    useDeferredValue: Ul,
    useTransition: Ul,
    useSyncExternalStore: Ul,
    useId: Ul,
    useHostTransitionStatus: Ul,
    useFormState: Ul,
    useActionState: Ul,
    useOptimistic: Ul,
    useMemoCache: Ul,
    useCacheRefresh: Ul,
    useEffectEvent: Ul
  }, Xr = {
    readContext: wl,
    use: $n,
    useCallback: function(l, t) {
      return nt().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: wl,
    useEffect: Or,
    useImperativeHandle: function(l, t, u) {
      u = u != null ? u.concat([l]) : null, kn(
        4194308,
        4,
        Dr.bind(null, t, l),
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
      var u = nt();
      t = t === void 0 ? null : t;
      var a = l();
      if (va) {
        zu(!0);
        try {
          l();
        } finally {
          zu(!1);
        }
      }
      return u.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, u) {
      var a = nt();
      if (u !== void 0) {
        var e = u(t);
        if (va) {
          zu(!0);
          try {
            u(t);
          } finally {
            zu(!1);
          }
        }
      } else e = t;
      return a.memoizedState = a.baseState = e, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: e
      }, a.queue = l, l = l.dispatch = Xm.bind(
        null,
        L,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = nt();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = $f(l);
      var t = l.queue, u = Yr.bind(null, L, t);
      return t.dispatch = u, [l.memoizedState, u];
    },
    useDebugValue: If,
    useDeferredValue: function(l, t) {
      var u = nt();
      return Pf(u, l, t);
    },
    useTransition: function() {
      var l = $f(!1);
      return l = pr.bind(
        null,
        L,
        l.queue,
        !0,
        !1
      ), nt().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, u) {
      var a = L, e = nt();
      if ($) {
        if (u === void 0)
          throw Error(d(407));
        u = u();
      } else {
        if (u = t(), bl === null)
          throw Error(d(349));
        (I & 127) !== 0 || fr(a, t, u);
      }
      e.memoizedState = u;
      var n = { value: u, getSnapshot: t };
      return e.queue = n, Or(or.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Za(
        9,
        { destroy: void 0 },
        cr.bind(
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
      var l = nt(), t = bl.identifierPrefix;
      if ($) {
        var u = Wt, a = wt;
        u = (a & ~(1 << 32 - ht(a) - 1)).toString(32) + u, t = "_" + t + "R_" + u, u = wn++, 0 < u && (t += "H" + u.toString(32)), t += "_";
      } else
        u = Hm++, t = "_" + t + "r_" + u.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: tc,
    useFormState: Sr,
    useActionState: Sr,
    useOptimistic: function(l) {
      var t = nt();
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
        L,
        !0,
        u
      ), u.dispatch = t, [l, t];
    },
    useMemoCache: Jf,
    useCacheRefresh: function() {
      return nt().memoizedState = Gm.bind(
        null,
        L
      );
    },
    useEffectEvent: function(l) {
      var t = nt(), u = { impl: l };
      return t.memoizedState = u, function() {
        if ((fl & 2) !== 0)
          throw Error(d(440));
        return u.impl.apply(void 0, arguments);
      };
    }
  }, Qr = {
    readContext: wl,
    use: $n,
    useCallback: Ur,
    useContext: wl,
    useEffect: kf,
    useImperativeHandle: Mr,
    useInsertionEffect: Nr,
    useLayoutEffect: Ar,
    useMemo: Cr,
    useReducer: Fn,
    useRef: zr,
    useState: function() {
      return Fn(yu);
    },
    useDebugValue: If,
    useDeferredValue: function(l, t) {
      var u = Rl();
      return Rr(
        u,
        gl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Fn(yu)[0], t = Rl().memoizedState;
      return [
        typeof l == "boolean" ? l : qe(l),
        t
      ];
    },
    useSyncExternalStore: ir,
    useId: xr,
    useHostTransitionStatus: tc,
    useFormState: br,
    useActionState: br,
    useOptimistic: function(l, t) {
      var u = Rl();
      return vr(u, gl, l, t);
    },
    useMemoCache: Jf,
    useCacheRefresh: qr,
    useEffectEvent: _r
  }, Qm = {
    readContext: wl,
    use: $n,
    useCallback: Ur,
    useContext: wl,
    useEffect: kf,
    useImperativeHandle: Mr,
    useInsertionEffect: Nr,
    useLayoutEffect: Ar,
    useMemo: Cr,
    useReducer: Wf,
    useRef: zr,
    useState: function() {
      return Wf(yu);
    },
    useDebugValue: If,
    useDeferredValue: function(l, t) {
      var u = Rl();
      return gl === null ? Pf(u, l, t) : Rr(
        u,
        gl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Wf(yu)[0], t = Rl().memoizedState;
      return [
        typeof l == "boolean" ? l : qe(l),
        t
      ];
    },
    useSyncExternalStore: ir,
    useId: xr,
    useHostTransitionStatus: tc,
    useFormState: Er,
    useActionState: Er,
    useOptimistic: function(l, t) {
      var u = Rl();
      return gl !== null ? vr(u, gl, l, t) : (u.baseState = l, [l, u.queue.dispatch]);
    },
    useMemoCache: Jf,
    useCacheRefresh: qr,
    useEffectEvent: _r
  };
  function ac(l, t, u, a) {
    t = l.memoizedState, u = u(a, t), u = u == null ? t : W({}, t, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u);
  }
  var ec = {
    enqueueSetState: function(l, t, u) {
      l = l._reactInternals;
      var a = Ot(), e = Ru(a);
      e.payload = t, u != null && (e.callback = u), t = pu(l, e, a), t !== null && (dt(t, l, a), Re(t, l, a));
    },
    enqueueReplaceState: function(l, t, u) {
      l = l._reactInternals;
      var a = Ot(), e = Ru(a);
      e.tag = 1, e.payload = t, u != null && (e.callback = u), t = pu(l, e, a), t !== null && (dt(t, l, a), Re(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var u = Ot(), a = Ru(u);
      a.tag = 2, t != null && (a.callback = t), t = pu(l, a, u), t !== null && (dt(t, l, u), Re(t, l, u));
    }
  };
  function Zr(l, t, u, a, e, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !Oe(u, a) || !Oe(e, n) : !0;
  }
  function Vr(l, t, u, a) {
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
      u === t && (u = W({}, u));
      for (var e in l)
        u[e] === void 0 && (u[e] = l[e]);
    }
    return u;
  }
  function Lr(l) {
    Mn(l);
  }
  function Kr(l) {
    console.error(l);
  }
  function Jr(l) {
    Mn(l);
  }
  function ti(l, t) {
    try {
      var u = l.onUncaughtError;
      u(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function wr(l, t, u) {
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
    return u = Ru(u), u.tag = 3, u.payload = { element: null }, u.callback = function() {
      ti(l, t);
    }, u;
  }
  function Wr(l) {
    return l = Ru(l), l.tag = 3, l;
  }
  function $r(l, t, u, a) {
    var e = u.type.getDerivedStateFromError;
    if (typeof e == "function") {
      var n = a.value;
      l.payload = function() {
        return e(n);
      }, l.callback = function() {
        wr(t, u, a);
      };
    }
    var i = u.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      wr(t, u, a), typeof e != "function" && (Xu === null ? Xu = /* @__PURE__ */ new Set([this]) : Xu.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function Zm(l, t, u, a, e) {
    if (u.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = u.alternate, t !== null && na(
        t,
        u,
        e,
        !0
      ), u = Wl.current, u !== null) {
        switch (u.tag) {
          case 31:
          case 13:
          case 19:
            return tt === null ? zi() : u.alternate === null && Cl === 0 && (Cl = 3), u.flags &= -257, u.flags |= 65536, u.lanes = e, a === Qn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? u.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Vc(l, a, e)), !1;
          case 22:
            return u.flags |= 65536, a === Qn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, u.updateQueue = t) : (u = t.retryQueue, u === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : u.add(a)), Vc(l, a, e)), !1;
        }
        throw Error(d(435, u.tag));
      }
      return Vc(l, a, e), zi(), !1;
    }
    if ($)
      return t = Wl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = e, a !== Nf && (l = Error(d(422), { cause: a }), Ae(Ct(l, u)))) : (a !== Nf && (t = Error(d(423), {
        cause: a
      }), Ae(
        Ct(t, u)
      )), l = l.current.alternate, l.flags |= 65536, e &= -e, l.lanes |= e, a = Ct(a, u), e = nc(
        l.stateNode,
        a,
        e
      ), xf(l, e), Cl !== 4 && (Cl = 2)), !1;
    var n = Error(d(520), { cause: a });
    if (n = Ct(n, u), Ke === null ? Ke = [n] : Ke.push(n), Cl !== 4 && (Cl = 2), t === null) return !0;
    a = Ct(a, u), u = t;
    do {
      switch (u.tag) {
        case 3:
          return u.flags |= 65536, l = e & -e, u.lanes |= l, l = nc(u.stateNode, a, l), xf(u, l), !1;
        case 1:
          if (t = u.type, n = u.stateNode, (u.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Xu === null || !Xu.has(n))))
            return u.flags |= 65536, e &= -e, u.lanes |= e, e = Wr(e), $r(
              e,
              l,
              u,
              a
            ), xf(u, e), !1;
          break;
        case 22:
          if (u.memoizedState !== null)
            return u.flags |= 65536, !1;
      }
      u = u.return;
    } while (u !== null);
    return !1;
  }
  var ic = Error(d(461)), jl = !1;
  function ql(l, t, u, a) {
    t.child = l === null ? Ps(t, null, u, a) : ra(
      t,
      l.child,
      u,
      a
    );
  }
  function Fr(l, t, u, a, e) {
    u = u.render;
    var n = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var f in a)
        f !== "ref" && (i[f] = a[f]);
    } else i = a;
    return ia(t), a = Zf(
      l,
      t,
      u,
      i,
      n,
      e
    ), f = Vf(), l !== null && !jl ? (Lf(l, t, e), hu(l, t, e)) : ($ && f && jn(t), t.flags |= 1, ql(l, t, a, e), t.child);
  }
  function kr(l, t, u, a, e) {
    if (l === null) {
      var n = u.type;
      return typeof n == "function" && !Ef(n) && n.defaultProps === void 0 && u.compare === null ? (t.tag = 15, t.type = n, Ir(
        l,
        t,
        n,
        a,
        e
      )) : (l = pn(
        u.type,
        null,
        a,
        t,
        t.mode,
        e
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !mc(l, e)) {
      var i = n.memoizedProps;
      if (u = u.compare, u = u !== null ? u : Oe, u(i, a) && l.ref === t.ref)
        return hu(l, t, e);
    }
    return t.flags |= 1, l = su(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function Ir(l, t, u, a, e) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Oe(n, a) && l.ref === t.ref)
        if (jl = !1, t.pendingProps = a = n, mc(l, e))
          (l.flags & 131072) !== 0 && (jl = !0);
        else
          return t.lanes = l.lanes, hu(l, t, e);
    }
    return fc(
      l,
      t,
      u,
      a,
      e
    );
  }
  function Pr(l, t, u, a) {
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
        return l0(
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
        ), n !== null ? ur(t, n) : Yf(), ar(t);
      else
        return a = t.lanes = 536870912, l0(
          l,
          t,
          n !== null ? n.baseLanes | u : u,
          u,
          a
        );
    } else
      n !== null ? (Gn(t, n.cachePool), ur(t, n), xu(), t.memoizedState = null) : (l !== null && Gn(t, null), Yf(), xu());
    return ql(l, t, e, u), t.child;
  }
  function Be(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function l0(l, t, u, a, e) {
    var n = Rf();
    return n = n === null ? null : { parent: pl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: u,
      cachePool: n
    }, l !== null && Gn(t, null), Yf(), ar(t), l !== null && na(l, t, a, !0), t.childLanes = e, null;
  }
  function ui(l, t) {
    return t = ai(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function t0(l, t, u) {
    return ra(t, l.child, null, u), l = ui(t, t.pendingProps), l.flags |= 2, bt(t), t.memoizedState = null, l;
  }
  function Vm(l, t, u) {
    var a = t.pendingProps, e = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if ($) {
        if (a.mode === "hidden")
          return l = ui(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Be(null, l);
        if (Gf(t), (l = zl) ? (l = Dv(
          l,
          Ht
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Nu !== null ? { id: wt, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Bs(l), u.return = t, t.child = u, Ql = t, zl = null)) : l = null, l === null) throw Du(t);
        return t.lanes = 536870912, null;
      }
      return ui(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Gf(t), e)
        if (t.flags & 256)
          t.flags &= -257, t = t0(
            l,
            t,
            u
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(d(558));
      else if (jl || na(l, t, u, !1), e = (u & l.childLanes) !== 0, jl || e) {
        if (Hu.current === null) {
          if (a = bl, a !== null && (i = Qo(a, u), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, ta(l, i), dt(a, l, i), ic;
          zi();
        }
        t = t0(
          l,
          t,
          u
        );
      } else
        l = n.treeContext, zl = xt(i.nextSibling), Ql = t, $ = !0, Au = null, Ht = !1, l !== null && Qs(t, l), t = ui(t, a), t.flags |= 134221824;
      return t;
    }
    return l = su(l.child, {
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
        throw Error(d(284));
      (l === null || l.ref !== u) && (t.flags |= 4194816);
    }
  }
  function fc(l, t, u, a, e) {
    return ia(t), u = Zf(
      l,
      t,
      u,
      a,
      void 0,
      e
    ), a = Vf(), l !== null && !jl ? (Lf(l, t, e), hu(l, t, e)) : ($ && a && jn(t), t.flags |= 1, ql(l, t, u, e), t.child);
  }
  function u0(l, t, u, a, e, n) {
    return ia(t), t.updateQueue = null, u = nr(
      t,
      a,
      u,
      e
    ), er(l), a = Vf(), l !== null && !jl ? (Lf(l, t, n), hu(l, t, n)) : ($ && a && jn(t), t.flags |= 1, ql(l, t, u, n), t.child);
  }
  function a0(l, t, u, a, e) {
    if (ia(t), t.stateNode === null) {
      var n = Ha, i = u.contextType;
      typeof i == "object" && i !== null && (n = wl(i)), n = new u(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ec, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Hf(t), i = u.contextType, n.context = typeof i == "object" && i !== null ? wl(i) : Ha, n.state = t.memoizedState, i = u.getDerivedStateFromProps, typeof i == "function" && (ac(
        t,
        u,
        i,
        a
      ), n.state = t.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && ec.enqueueReplaceState(n, n.state, null), He(t, a, n, e), pe(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var f = t.memoizedProps, c = da(u, f);
      n.props = c;
      var m = n.context, g = u.contextType;
      i = Ha, typeof g == "object" && g !== null && (i = wl(g));
      var T = u.getDerivedStateFromProps;
      g = typeof T == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, g || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || m !== i) && Vr(
        t,
        n,
        a,
        i
      ), Cu = !1;
      var r = t.memoizedState;
      n.state = r, He(t, a, n, e), pe(), m = t.memoizedState, f || r !== m || Cu ? (typeof T == "function" && (ac(
        t,
        u,
        T,
        a
      ), m = t.memoizedState), (c = Cu || Zr(
        t,
        u,
        c,
        a,
        r,
        m,
        i
      )) ? (g || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = m), n.props = a, n.state = m, n.context = i, a = c) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, jf(l, t), i = t.memoizedProps, g = da(u, i), n.props = g, T = t.pendingProps, r = n.context, m = u.contextType, c = Ha, typeof m == "object" && m !== null && (c = wl(m)), f = u.getDerivedStateFromProps, (m = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== T || r !== c) && Vr(
        t,
        n,
        a,
        c
      ), Cu = !1, r = t.memoizedState, n.state = r, He(t, a, n, e), pe();
      var h = t.memoizedState;
      i !== T || r !== h || Cu || l !== null && l.dependencies !== null && Yn(l.dependencies) ? (typeof f == "function" && (ac(
        t,
        u,
        f,
        a
      ), h = t.memoizedState), (g = Cu || Zr(
        t,
        u,
        g,
        a,
        r,
        h,
        c
      ) || l !== null && l.dependencies !== null && Yn(l.dependencies)) ? (m || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, h, c), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        h,
        c
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && r === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && r === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = h), n.props = a, n.state = h, n.context = c, a = g) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && r === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && r === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Va(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, u = a && typeof u.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = ra(
      t,
      l.child,
      null,
      e
    ), t.child = ra(
      t,
      null,
      u,
      e
    )) : ql(l, t, u, e), t.memoizedState = n.state, l = t.child) : l = hu(
      l,
      t,
      e
    ), l;
  }
  function e0(l, t, u, a) {
    return aa(), t.flags |= 256, ql(l, t, u, a), t.child;
  }
  var cc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function oc(l) {
    return { baseLanes: l, cachePool: ws() };
  }
  function sc(l, t, u) {
    return l = l !== null ? l.childLanes & ~u : 0, t && (l |= zt), l;
  }
  function n0(l, t, u) {
    var a = t.pendingProps, e = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : ($l.current & 2) !== 0), i && (e = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if ($) {
        if (e ? ju(t) : xu(), (l = zl) ? (l = Dv(
          l,
          Ht
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Nu !== null ? { id: wt, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Bs(l), u.return = t, t.child = u, Ql = t, zl = null)) : l = null, l === null) throw Du(t);
        return oo(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, e ? (xu(), e = t.mode, n = ai(
        { mode: "hidden", children: n },
        e
      ), a = ua(
        a,
        e,
        u,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = oc(u), a.childLanes = sc(
        l,
        i,
        u
      ), t.memoizedState = cc, Be(null, a)) : (ju(t), rc(t, n));
    }
    var f = l.memoizedState;
    if (f !== null) {
      var c = f.dehydrated;
      if (c !== null)
        return Lm(
          l,
          t,
          n,
          i,
          a,
          c,
          f,
          u
        );
    }
    return e ? (xu(), e = a.fallback, n = t.mode, f = l.child, c = f.sibling, a = su(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, c !== null ? e = su(c, e) : (e = ua(
      e,
      n,
      u,
      null
    ), e.flags |= 2), e.return = t, a.return = t, a.sibling = e, t.child = a, Be(null, a), a = t.child, e = l.child.memoizedState, e === null ? e = oc(u) : (n = e.cachePool, n !== null ? (f = pl._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = ws(), e = {
      baseLanes: e.baseLanes | u,
      cachePool: n
    }), a.memoizedState = e, a.childLanes = sc(
      l,
      i,
      u
    ), t.memoizedState = cc, Be(l.child, a)) : (ju(t), u = l.child, l = u.sibling, u = su(u, {
      mode: "visible",
      children: a.children
    }), u.return = t, u.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = u, t.memoizedState = null, u);
  }
  function rc(l, t) {
    return t = ai(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ai(l, t) {
    return l = ot(22, l, null, t), l.lanes = 0, l;
  }
  function ei(l, t, u) {
    return ra(t, l.child, null, u), l = rc(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Lm(l, t, u, a, e, n, i, f) {
    if (u)
      return t.flags & 256 ? (ju(t), t.flags &= -257, ei(
        l,
        t,
        f
      )) : t.memoizedState !== null ? (xu(), t.child = l.child, t.flags |= 128, null) : (xu(), n = e.fallback, i = t.mode, e = ai(
        { mode: "visible", children: e.children },
        i
      ), n = ua(
        n,
        i,
        f,
        null
      ), n.flags |= 2, e.return = t, n.return = t, e.sibling = n, t.child = e, ra(t, l.child, null, f), e = t.child, e.memoizedState = oc(f), e.childLanes = sc(
        l,
        a,
        f
      ), t.memoizedState = cc, Be(null, e));
    if (ju(t), oo(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var c = a.dgst;
      return a = c, a !== "" && (e = Error(d(419)), e.stack = "", e.digest = a, Ae({ value: e, source: null, stack: null })), ei(
        l,
        t,
        f
      );
    }
    if (jl || na(l, t, f, !1), a = (f & l.childLanes) !== 0, jl || a) {
      if (Hu.current !== null)
        return ei(
          l,
          t,
          f
        );
      if (a = bl, a !== null && (e = Qo(
        a,
        f
      ), e !== 0 && e !== i.retryLane))
        throw i.retryLane = e, ta(l, e), dt(a, l, e), ic;
      return co(n) || zi(), ei(
        l,
        t,
        f
      );
    }
    return co(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, zl = xt(n.nextSibling), Ql = t, $ = !0, Au = null, Ht = !1, l !== null && Qs(t, l), t = rc(
      t,
      e.children
    ), t.flags |= 134221824, t);
  }
  function i0(l, t, u) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), qn(l.return, t, u);
  }
  function f0(l) {
    for (var t = null; l !== null; ) {
      var u = l.alternate;
      u !== null && Kn(u) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ni(l, t, u, a, e, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: u,
      tailMode: e,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = u, i.tailMode = e, i.treeForkCount = n);
  }
  function vc(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var u = t.sibling;
      t.sibling = l.child, l.child = t, t = u;
    }
  }
  function dc(l, t, u) {
    var a = t.pendingProps, e = a.revealOrder, n = a.tail;
    a = a.children;
    var i = $l.current;
    if (t.flags & 128)
      return je(t, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, je(t, i), e === "backwards" && l !== null ? (vc(l), ql(l, t, a, u), vc(l)) : ql(l, t, a, u), a = $ ? Ne : 0, !f && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && i0(l, u, t);
        else if (l.tag === 19)
          i0(l, u, t);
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
        u = f0(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null, vc(t)), ni(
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
        ni(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "together":
        ni(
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
        u = f0(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null), ni(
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
  function c0(l, t, u) {
    var a = t.pendingProps;
    return Mu(t, t.type, a.value), ql(l, t, a.children, u), t.child;
  }
  function hu(l, t, u) {
    if (l !== null && (t.dependencies = l.dependencies), Gu |= t.lanes, (u & t.childLanes) === 0)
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
      throw Error(d(153));
    if (t.child !== null) {
      for (l = t.child, u = su(l, l.pendingProps), t.child = u, u.return = t; l.sibling !== null; )
        l = l.sibling, u = u.sibling = su(l, l.pendingProps), u.return = t;
      u.sibling = null;
    }
    return t.child;
  }
  function mc(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Yn(l)));
  }
  function Km(l, t, u) {
    switch (t.tag) {
      case 3:
        sn(t, t.stateNode.containerInfo), Mu(t, pl, l.memoizedState.cache), aa();
        break;
      case 27:
      case 5:
        Xi(t);
        break;
      case 4:
        sn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Mu(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Gf(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return ju(t), t.flags |= 128, null;
          a = na(
            l,
            t,
            u,
            !1
          );
          var e = t.child.childLanes;
          return a || (u & e) !== 0 ? n0(l, t, u) : (ju(t), l = hu(
            l,
            t,
            u
          ), l !== null ? l.sibling : null);
        }
        ju(t);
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
        if (e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null, e.lastEffect = null), je(t, $l.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Pr(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        Mu(t, pl, l.memoizedState.cache);
    }
    return hu(l, t, u);
  }
  function o0(l, t, u) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        jl = !0;
      else {
        if (!mc(l, u) && (t.flags & 128) === 0)
          return jl = !1, Km(
            l,
            t,
            u
          );
        jl = (l.flags & 131072) !== 0;
      }
    else
      jl = !1, $ && (t.flags & 1048576) !== 0 && Xs(t, Ne, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = oa(t.elementType), t.type = l, typeof l == "function")
            Ef(l) ? (a = da(l, a), t.tag = 1, t = a0(
              null,
              t,
              l,
              a,
              u
            )) : (t.tag = 0, t = fc(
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
                t.tag = 11, t = Fr(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === Sl) {
                t.tag = 14, t = kr(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === Ml) {
                t.tag = 10, t.type = l, t = c0(
                  null,
                  t,
                  u
                );
                break l;
              }
            }
            throw t = el(l) || l, Error(d(306, t, ""));
          }
        }
        return t;
      case 0:
        return fc(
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
        ), a0(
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
          ), l === null) throw Error(d(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          e = n.element, jf(l, t), He(t, a, null, u);
          var i = t.memoizedState;
          if (a = i.cache, Mu(t, pl, a), a !== n.cache && Mf(
            t,
            [pl],
            u,
            !0
          ), pe(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = e0(
                l,
                t,
                a,
                u
              );
              break l;
            } else if (a !== e) {
              e = Ct(
                Error(d(424)),
                t
              ), Ae(e), t = e0(
                l,
                t,
                a,
                u
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, zl = xt(l.firstChild), Ql = t, $ = !0, Au = null, Ht = !0, u = Ps(
                t,
                null,
                a,
                u
              ), t.child = u; u; )
                u.flags = u.flags & -3 | 134221824, u = u.sibling;
          else {
            if (aa(), a === e) {
              t = hu(
                l,
                t,
                u
              );
              break l;
            }
            ql(l, t, a, u);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Va(l, t), l === null ? (u = jv(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = u : $ || (t.stateNode = dv(
          t.type,
          t.pendingProps,
          Tu.current,
          t
        )) : t.memoizedState = jv(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Xi(t), l === null && $ && (a = t.stateNode = Cv(
          t.type,
          t.pendingProps,
          Tu.current
        ), Ql = t, Ht = !0, e = zl, Vu(t.type) ? (so = e, zl = xt(a.firstChild)) : zl = e), ql(
          l,
          t,
          t.pendingProps.children,
          u
        ), Va(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && $ && ((e = a = zl) && (a = Gy(
          a,
          t.type,
          t.pendingProps,
          Ht
        ), a !== null ? (t.stateNode = a, Ql = t, zl = xt(a.firstChild), Ht = !1, e = !0) : e = !1), e || Du(t)), Xi(t), e = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, to(e, n) ? a = null : i !== null && to(e, i) && (t.flags |= 32), t.memoizedState !== null && (e = Zf(
          l,
          t,
          jm,
          null,
          null,
          u
        ), fe._currentValue = e), Va(l, t), ql(l, t, a, u), t.child;
      case 6:
        return l === null && $ && ((l = u = zl) && (u = Xy(
          u,
          t.pendingProps,
          Ht
        ), u !== null ? (t.stateNode = u, Ql = t, zl = null, l = !0) : l = !1), l || Du(t)), null;
      case 13:
        return n0(l, t, u);
      case 4:
        return sn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = ra(
          t,
          null,
          a,
          u
        ) : ql(l, t, a, u), t.child;
      case 11:
        return Fr(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 7:
        return a = t.pendingProps, Va(l, t), ql(l, t, a, u), t.child;
      case 8:
        return ql(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 12:
        return ql(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 10:
        return c0(l, t, u);
      case 9:
        return e = t.type._context, a = t.pendingProps.children, ia(t), e = wl(e), a = a(e), t.flags |= 1, ql(l, t, a, u), t.child;
      case 14:
        return kr(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 15:
        return Ir(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 19:
        return dc(l, t, u);
      case 31:
        return Vm(l, t, u);
      case 22:
        return Pr(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        return ia(t), a = wl(pl), l === null ? (e = Rf(), e === null && (e = bl, n = Uf(), e.pooledCache = n, n.refCount++, n !== null && (e.pooledCacheLanes |= u), e = n), t.memoizedState = { parent: a, cache: e }, Hf(t), Mu(t, pl, e)) : ((l.lanes & u) !== 0 && (jf(l, t), He(t, null, null, u), pe()), e = l.memoizedState, n = t.memoizedState, e.parent !== a ? (e = { parent: a, cache: a }, t.memoizedState = e, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = e), Mu(t, pl, a)) : (a = n.cache, Mu(t, pl, a), a !== e.cache && Mf(
          t,
          [pl],
          u,
          !0
        ))), ql(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : $ && jn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Va(l, t), ql(l, t, a.children, u), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(d(156, t.tag));
  }
  function gu(l) {
    l.flags |= 4;
  }
  function yc(l, t, u, a, e) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = u === null ? Bv(t, a) : Bv(t, a) && (a.src !== u.src || a.srcSet !== u.srcSet)), n) {
      if (l.flags |= 16777216, (e & 335544128) === e)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (L0()) l.flags |= 8192;
        else
          throw sa = Qn, pf;
    } else l.flags &= -16777217;
  }
  function s0(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Gv(t))
      if (L0()) l.flags |= 8192;
      else
        throw sa = Qn, pf;
  }
  function ii(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Bo() : 536870912, l.lanes |= t, Wa |= t);
  }
  function Ge(l, t) {
    if (!$)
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
  function Ol(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, u = 0, a = 0;
    if (t)
      for (var e = l.child; e !== null; )
        u |= e.lanes | e.childLanes, a |= e.subtreeFlags & 1206910976, a |= e.flags & 1206910976, e.return = l, e = e.sibling;
    else
      for (e = l.child; e !== null; )
        u |= e.lanes | e.childLanes, a |= e.subtreeFlags, a |= e.flags, e.return = l, e = e.sibling;
    return l.subtreeFlags |= a, l.childLanes = u, t;
  }
  function Jm(l, t, u) {
    var a = t.pendingProps;
    switch (_f(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ol(t), null;
      case 1:
        return Ol(t), null;
      case 3:
        return u = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), du(pl), Ta(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (qa(t) ? gu(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Af())), Ol(t), null;
      case 26:
        var e = t.type, n = t.memoizedState;
        return l === null ? (gu(t), n !== null ? (Ol(t), s0(t, n)) : (Ol(t), yc(
          t,
          e,
          null,
          a,
          u
        ))) : n ? n !== l.memoizedState ? (gu(t), Ol(t), s0(t, n)) : (Ol(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && gu(t), Ol(t), yc(
          t,
          e,
          l,
          a,
          u
        )), null;
      case 27:
        if (rn(t), u = Tu.current, e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && gu(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(d(166));
            return Ol(t), t.subtreeFlags &= -33554433, null;
          }
          l = Kt.current, qa(t) ? Zs(t) : (l = Cv(e, a, u), t.stateNode = l, gu(t));
        }
        return Ol(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (rn(t), e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && gu(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(d(166));
            return Ol(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Kt.current, qa(t))
            Zs(t);
          else {
            var i = Fe(
              Tu.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  e
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  e
                );
                break;
              default:
                switch (e) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      e
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      e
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
                    n = typeof a.is == "string" ? i.createElement(e, { is: a.is }) : i.createElement(e);
                }
            }
            n[Jl] = t, n[ct] = a;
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
            l: switch (kl(n, e, a), e) {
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
            a && gu(t);
          }
        }
        return Ol(t), t.subtreeFlags &= -33554433, yc(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          u
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && gu(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(d(166));
          if (l = Tu.current, qa(t)) {
            if (l = t.stateNode, u = t.memoizedProps, a = null, e = Ql, e !== null)
              switch (e.tag) {
                case 27:
                case 5:
                  a = e.memoizedProps;
              }
            l[Jl] = t, l = !!(l.nodeValue === u || a !== null && a.suppressHydrationWarning === !0 || ov(l.nodeValue, u)), l || Du(t, !0);
          } else
            l = Fe(l).createTextNode(
              a
            ), l[Jl] = t, t.stateNode = l;
        }
        return Ol(t), null;
      case 31:
        if (u = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = qa(t), u !== null) {
            if (l === null) {
              if (!a) throw Error(d(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(d(557));
              l[Jl] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ol(t), l = !1;
          } else
            u = Af(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), l = !0;
          if (!l)
            return t.flags & 256 ? (bt(t), t) : (bt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(d(558));
        }
        return Ol(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (e = qa(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!e) throw Error(d(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(317));
              e[Jl] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ol(t), e = !1;
          } else
            e = Af(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), e = !0;
          if (!e)
            return t.flags & 256 ? (bt(t), t) : (bt(t), null);
        }
        return bt(t), (t.flags & 128) !== 0 ? (t.lanes = u, t) : (u = a !== null, l = l !== null && l.memoizedState !== null, u && (a = t.child, e = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (e = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== e && (a.flags |= 2048)), u !== l && u && (t.child.flags |= 8192), ii(t, t.updateQueue), Ol(t), null);
      case 4:
        return Ta(), l === null && Fc(t.stateNode.containerInfo), t.flags |= 67108864, Ol(t), null;
      case 10:
        return du(t.type), Ol(t), null;
      case 19:
        if (Xf(t), a = t.memoizedState, a === null) return Ol(t), null;
        if (e = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (e) Ge(a, !1);
          else {
            if (Cl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Kn(l), n !== null) {
                  for (t.flags |= 128, Ge(a, !1), l = n.updateQueue, t.updateQueue = l, ii(t, l), t.subtreeFlags = 0, l = u, u = t.child; u !== null; )
                    Ys(u, l), u = u.sibling;
                  return je(
                    t,
                    $l.current & 1 | 2
                  ), $ && ru(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && mt() > Si && (t.flags |= 128, e = !0, Ge(a, !1), t.lanes = 4194304);
          }
        else {
          if (!e)
            if (l = Kn(n), l !== null) {
              if (t.flags |= 128, e = !0, l = l.updateQueue, t.updateQueue = l, ii(t, l), Ge(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !$)
                return Ol(t), null;
            } else
              2 * mt() - a.renderingStartTime > Si && u !== 536870912 && (t.flags |= 128, e = !0, Ge(a, !1), t.lanes = 4194304);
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
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = mt(), l.sibling = null, n = $l.current, n = e ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !u || $ ? je(t, n) : (u = n, El(Wl, t), El($l, u), tt === null && (tt = t)), $ && ru(t, a.treeForkCount), l;
        }
        return Ol(t), null;
      case 22:
      case 23:
        return bt(t), Bf(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (u & 536870912) !== 0 && (t.flags & 128) === 0 && (Ol(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ol(t), u = t.updateQueue, u !== null && ii(t, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== u && (t.flags |= 2048), l !== null && Kl(ca), null;
      case 24:
        return u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), du(pl), Ol(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ol(t), null;
    }
    throw Error(d(156, t.tag));
  }
  function wm(l, t) {
    switch (_f(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return du(pl), Ta(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return rn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (bt(t), t.alternate === null)
            throw Error(d(340));
          aa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (bt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(d(340));
          aa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Xf(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ta(), null;
      case 10:
        return du(t.type), null;
      case 22:
      case 23:
        return bt(t), Bf(), l !== null && Kl(ca), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return du(pl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function r0(l, t) {
    switch (_f(t), t.tag) {
      case 3:
        du(pl), Ta();
        break;
      case 26:
      case 27:
      case 5:
        rn(t);
        break;
      case 4:
        Ta();
        break;
      case 31:
        t.memoizedState !== null && bt(t);
        break;
      case 13:
        bt(t);
        break;
      case 19:
        Xf(t);
        break;
      case 10:
        du(t.type);
        break;
      case 22:
      case 23:
        bt(t), Bf(), l !== null && Kl(ca);
        break;
      case 24:
        du(pl);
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
            var n = u.create, i = u.inst;
            a = n(), i.destroy = a;
          }
          u = u.next;
        } while (u !== e);
      }
    } catch (f) {
      yl(t, t.return, f);
    }
  }
  function qu(l, t, u) {
    try {
      var a = t.updateQueue, e = a !== null ? a.lastEffect : null;
      if (e !== null) {
        var n = e.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var i = a.inst, f = i.destroy;
            if (f !== void 0) {
              i.destroy = void 0, e = t;
              var c = u, m = f;
              try {
                m();
              } catch (g) {
                yl(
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
      yl(t, t.return, g);
    }
  }
  function v0(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var u = l.stateNode;
      try {
        tr(t, u);
      } catch (a) {
        yl(l, l.return, a);
      }
    }
  }
  function d0(l, t, u) {
    u.props = da(
      l.type,
      l.memoizedProps
    ), u.state = l.memoizedState;
    try {
      u.componentWillUnmount();
    } catch (a) {
      yl(l, t, a);
    }
  }
  function $t(l, t) {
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
            var e = l.stateNode, n = cu(l.memoizedProps, e);
            (e.ref === null || e.ref.name !== n) && (e.ref = Tv(n)), a = e.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new _t(l);
              S(
                l.child,
                !1,
                Yy,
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
        typeof u == "function" ? l.refCleanup = u(a) : u.current = a;
      }
    } catch (f) {
      yl(l, t, f);
    }
  }
  function Fl(l, t) {
    var u = l.ref, a = l.refCleanup;
    if (u !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (e) {
          yl(l, t, e);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof u == "function")
        try {
          u(null);
        } catch (e) {
          yl(l, t, e);
        }
      else u.current = null;
  }
  function fi(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var u = 0; u < t.length; u++)
        Av(
          l.stateNode,
          t[u]
        );
  }
  function m0(l) {
    for (var t = l.return; t !== null && (gc(t) && Av(l.stateNode, t.stateNode), !hc(t)); )
      t = t.return;
  }
  function Qe(l) {
    for (var t = l.return; t !== null && (gc(t) && By(l.stateNode, t.stateNode), !hc(t)); )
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
      yl(l, l.return, e);
    }
  }
  function bc(l, t, u) {
    try {
      var a = l.stateNode;
      by(a, l.type, u, t), a[ct] = t;
    } catch (e) {
      yl(l, l.return, e);
    }
  }
  function y0(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Vu(l.type) || l.tag === 4;
  }
  function Tc(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || y0(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Vu(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Ec(l, t, u, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(e, t) : (t = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, t.appendChild(e), u = u._reactRootContainer, u != null || t.onclick !== null || (t.onclick = Jt)), fi(l, a), nl = !0;
    else if (e !== 4 && (e === 27 && (fi(l, a), a = null, Vu(l.type) && (u = l.stateNode, t = null)), l = l.child, l !== null))
      for (Ec(
        l,
        t,
        u,
        a
      ), l = l.sibling; l !== null; )
        Ec(
          l,
          t,
          u,
          a
        ), l = l.sibling;
  }
  function ci(l, t, u, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? u.insertBefore(e, t) : u.appendChild(e), fi(l, a), nl = !0;
    else if (e !== 4 && (e === 27 && (fi(l, a), a = null, Vu(l.type) && (u = l.stateNode)), l = l.child, l !== null))
      for (ci(
        l,
        t,
        u,
        a
      ), l = l.sibling; l !== null; )
        ci(
          l,
          t,
          u,
          a
        ), l = l.sibling;
  }
  function h0(l) {
    var t = l.stateNode, u = l.memoizedProps;
    try {
      for (var a = l.type, e = t.attributes; e.length; )
        t.removeAttributeNode(e[0]);
      kl(t, a, u), t[Jl] = l, t[ct] = u;
    } catch (n) {
      yl(l, l.return, n);
    }
  }
  var oi = !1, Tt = null;
  function g0(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (oi = !0);
  }
  var Ft = null;
  function S0() {
    var l = Ft;
    return Ft = null, l;
  }
  var st = 0;
  function La(l, t, u, a, e) {
    return st = 0, b0(
      l.child,
      t,
      u,
      a,
      e
    );
  }
  function b0(l, t, u, a, e) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (a !== null) {
          var f = eo(i);
          a.push(f), f.view && (n = !0);
        } else
          n || eo(i).view && (n = !0);
        oi = !0, Sv(
          i,
          st === 0 ? t : t + "_" + st,
          u
        ), st++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && e || b0(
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
  function kt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? bv(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || kt(
        l.child,
        t
      )), l = l.sibling;
  }
  function si(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (si(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(d(544));
          var u = t.name;
          t = ou(t.default, t.share), t !== "none" && (La(
            l,
            u,
            t,
            null,
            !1
          ) || kt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function zc(l, t) {
    if (l.tag === 30) {
      var u = l.stateNode, a = l.memoizedProps, e = cu(a, u), n = ou(
        a.default,
        u.paired ? a.share : a.enter
      );
      n !== "none" ? La(l, e, n, null, !1) ? (si(l), u.paired || t || Ia(l, a.onEnter)) : kt(l.child, !1) : si(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        zc(l, t), l = l.sibling;
    else si(l);
  }
  function Oc(l) {
    if (Tt !== null && Tt.size !== 0) {
      var t = Tt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var u = l.memoizedProps, a = u.name;
              if (a != null && a !== "auto") {
                var e = t.get(a);
                if (e !== void 0) {
                  var n = ou(
                    u.default,
                    u.share
                  );
                  if (n !== "none" && (La(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, e.paired = n, n.paired = e, Ia(l, u.onShare)) : kt(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Oc(l);
          }
          l = l.sibling;
        }
    }
  }
  function _c(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, u = cu(t, l.stateNode), a = Tt !== null ? Tt.get(u) : void 0, e = ou(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      e !== "none" && (La(l, u, e, null, !1) ? a !== void 0 ? (e = l.stateNode, a.paired = e, e.paired = a, Tt.delete(u), Ia(l, t.onShare)) : Ia(l, t.onExit) : kt(l.child, !1)), Tt !== null && Oc(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        _c(l), l = l.sibling;
    else
      Tt !== null && Oc(l);
  }
  function T0(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, u = cu(t, l.stateNode);
        t = ou(t.default, t.update), l.flags &= -5, t !== "none" && La(
          l,
          u,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && T0(l);
      l = l.sibling;
    }
  }
  function Nc(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, kt(l.child, !1));
          }
          Nc(l);
        }
        l = l.sibling;
      }
  }
  function ri(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, kt(l.child, !1), Nc(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        ri(l), l = l.sibling;
    else Nc(l);
  }
  function E0(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? kt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && E0(l), l = l.sibling;
  }
  function Ac(l, t, u, a, e, n, i) {
    for (var f = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (n !== null && st < n.length) {
          var m = n[st], g = eo(c);
          (m.view || g.view) && (f = !0);
          var T;
          if (T = (l.flags & 4) === 0)
            if (g.clip) T = !0;
            else {
              T = m.rect;
              var r = g.rect;
              T = T.y !== r.y || T.x !== r.x || T.height !== r.height || T.width !== r.width;
            }
          T && (l.flags |= 4), g.abs ? g = !m.abs : (m = m.rect, g = g.rect, g = m.height !== g.height || m.width !== g.width), g && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && Sv(
          c,
          st === 0 ? u : u + "_" + st,
          e
        ), f && (l.flags & 4) !== 0 || (Ft === null && (Ft = []), Ft.push(
          c,
          st === 0 ? a : a + "_" + st,
          t.memoizedProps
        )), st++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : Ac(
        l,
        t.child,
        u,
        a,
        e,
        n,
        i
      ) && (f = !0));
      t = t.sibling;
    }
    return f;
  }
  function z0(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var u = l.memoizedProps, a = l.stateNode, e = cu(u, a), n = ou(u.default, u.update), i;
        i = l.memoizedState, l.memoizedState = null, a = l;
        var f = l.child;
        st = 0, e = Ac(
          a,
          f,
          e,
          e,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && e && Ia(l, u.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && z0(l);
      l = l.sibling;
    }
  }
  var Zl = !1, sl = !1, It = !1, Dc = !1, O0 = typeof WeakSet == "function" ? WeakSet : Set, Vl = null, Pt = !1, Ze = !1, vi = !1, Mc = !1;
  function Wm(l, t, u) {
    if (l = l.containerInfo, Pc = ce, l = Ds(l), mf(l)) {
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
            var n = e.anchorOffset, i = e.focusNode;
            e = e.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break l;
            }
            var f = 0, c = -1, m = -1, g = 0, T = 0, r = l, h = null;
            t: for (; ; ) {
              for (var _; r !== a || n !== 0 && r.nodeType !== 3 || (c = f + n), r !== i || e !== 0 && r.nodeType !== 3 || (m = f + e), r.nodeType === 3 && (f += r.nodeValue.length), (_ = r.firstChild) !== null; )
                h = r, r = _;
              for (; ; ) {
                if (r === l) break t;
                if (h === a && ++g === n && (c = f), h === i && ++T === e && (m = f), (_ = r.nextSibling) !== null) break;
                r = h, h = r.parentNode;
              }
              r = _;
            }
            a = c === -1 || m === -1 ? null : { start: c, end: m };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (lo = { focusedElem: l, selectionRange: a }, ce = !1, u = (u & 335544064) === u, Vl = t, t = u ? 9270 : 1024; Vl !== null; ) {
      if (l = Vl, u && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          u && _c(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        u && g0(l), di(u);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && u && _c(a), di(u);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            u && g0(l), di(u);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Vl = a) : (u && T0(l), di(u));
      }
    }
    Tt = null;
  }
  function di(l) {
    for (; Vl !== null; ) {
      var t = Vl, u = l, a = t.alternate, e = t.flags;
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
              var i = da(
                t.type,
                e
              );
              u = n.getSnapshotBeforeUpdate(
                i,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = u;
            } catch (f) {
              yl(t, t.return, f);
            }
          }
          break;
        case 3:
          if ((e & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, u = a.nodeType, u === 9)
              fo(a);
            else if (u === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  fo(a);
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
          u && a !== null && (u = cu(
            a.memoizedProps,
            a.stateNode
          ), e = t.memoizedProps, e = ou(e.default, e.update), e !== "none" && La(
            a,
            u,
            e,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((e & 1024) !== 0) throw Error(d(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Vl = a;
        break;
      }
      Vl = t.return;
    }
  }
  function _0(l, t, u) {
    var a = u.flags;
    switch (u.tag) {
      case 0:
      case 11:
      case 15:
        lu(l, u), a & 4 && Xe(5, u);
        break;
      case 1:
        if (lu(l, u), a & 4)
          if (l = u.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              yl(u, u.return, i);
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
            } catch (i) {
              yl(
                u,
                u.return,
                i
              );
            }
          }
        a & 64 && v0(u), a & 512 && $t(u, u.return);
        break;
      case 3:
        if (lu(l, u), a & 64 && (l = u.updateQueue, l !== null)) {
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
            tr(l, t);
          } catch (i) {
            yl(u, u.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && h0(u);
      case 26:
      case 5:
        lu(l, u), t === null && a & 4 && Sc(u), a & 512 && $t(u, u.return);
        break;
      case 12:
        lu(l, u);
        break;
      case 31:
        lu(l, u), a & 4 && M0(l, u);
        break;
      case 13:
        lu(l, u), a & 4 && U0(l, u), a & 64 && (l = u.memoizedState, l !== null && (l = l.dehydrated, l !== null && (u = iy.bind(
          null,
          u
        ), Qy(l, u))));
        break;
      case 22:
        if (a = u.memoizedState !== null || Zl, !a) {
          var n = t !== null && t.memoizedState !== null || sl;
          t = Zl, e = sl, Zl = a, (sl = n) && !e ? (a = 2, (u.subtreeFlags & 8772) !== 0 && (a |= 1), Qt(
            l,
            u,
            a
          )) : lu(l, u), Zl = t, sl = e;
        }
        break;
      case 30:
        lu(l, u), a & 512 && $t(u, u.return);
        break;
      case 7:
        a & 512 && $t(u, u.return);
      default:
        lu(l, u);
    }
  }
  function Uc(l, t) {
    for (l = l.child; l !== null; )
      N0(l, t), l = l.sibling;
  }
  function N0(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var u = l.stateNode;
          if (t) {
            var a = u.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var e = l.stateNode, n = l.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            e.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (c) {
          yl(l, l.return, c);
        }
        Cc(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, nl = !0;
        } catch (c) {
          yl(l, l.return, c);
        }
        break;
      case 18:
        try {
          var f = l.stateNode;
          t ? gv(f, !0) : gv(l.stateNode, !1);
        } catch (c) {
          yl(l, l.return, c);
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
              N0(u, a);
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
  function A0(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, A0(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Sn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Nl = null, rt = !1;
  function Gt(l, t, u) {
    for (u = u.child; u !== null; )
      D0(l, t, u), u = u.sibling;
  }
  function D0(l, t, u) {
    if (yt && typeof yt.onCommitFiberUnmount == "function")
      try {
        yt.onCommitFiberUnmount(re, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        sl || Fl(u, t), Gt(
          l,
          t,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && !sl && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        sl || Fl(u, t), Qe(u);
        var a = Nl, e = rt;
        Vu(u.type) && (Nl = u.stateNode, rt = !1), Gt(
          l,
          t,
          u
        ), Rv(
          u.stateNode,
          u.type,
          u.memoizedProps
        ), Nl = a, rt = e;
        break;
      case 5:
        sl || Fl(u, t), Qe(u);
      case 6:
        if (u.tag === 6 && Qe(u), a = Nl, e = rt, Nl = null, Gt(
          l,
          t,
          u
        ), Nl = a, rt = e, Nl !== null)
          if (rt)
            try {
              (Nl.nodeType === 9 ? Nl.body : Nl.nodeName === "HTML" ? Nl.ownerDocument.body : Nl).removeChild(u.stateNode), nl = !0;
            } catch (n) {
              yl(
                u,
                t,
                n
              );
            }
          else
            try {
              Nl.removeChild(u.stateNode), nl = !0;
            } catch (n) {
              yl(
                u,
                t,
                n
              );
            }
        break;
      case 18:
        Nl !== null && (rt ? (l = Nl, hv(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          u.stateNode
        ), oe(l)) : hv(Nl, u.stateNode));
        break;
      case 4:
        a = Nl, e = rt, Nl = u.stateNode.containerInfo, rt = !0, Gt(
          l,
          t,
          u
        ), Nl = a, rt = e;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        qu(2, u, t), sl || qu(4, u, t), Gt(
          l,
          t,
          u
        );
        break;
      case 1:
        sl || (Fl(u, t), a = u.stateNode, typeof a.componentWillUnmount == "function" && d0(
          u,
          t,
          a
        )), Gt(
          l,
          t,
          u
        );
        break;
      case 21:
        Gt(
          l,
          t,
          u
        );
        break;
      case 22:
        sl = (a = sl) || u.memoizedState !== null, Gt(
          l,
          t,
          u
        ), sl = a;
        break;
      case 30:
        Fl(u, t), Gt(
          l,
          t,
          u
        );
        break;
      case 7:
        sl || Fl(u, t), Gt(
          l,
          t,
          u
        );
        break;
      default:
        Gt(
          l,
          t,
          u
        );
    }
  }
  function M0(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        oe(l);
      } catch (u) {
        yl(t, t.return, u);
      }
    }
  }
  function U0(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        oe(l);
      } catch (u) {
        yl(t, t.return, u);
      }
  }
  function $m(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new O0()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new O0()), t;
      default:
        throw Error(d(435, l.tag));
    }
  }
  function mi(l, t) {
    var u = $m(l);
    t.forEach(function(a) {
      if (!u.has(a)) {
        u.add(a);
        var e = fy.bind(null, l, a);
        a.then(e, e);
      }
    });
  }
  function it(l, t, u) {
    var a = t.deletions;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var n = a[e], i = l, f = t, c = f;
        l: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Vu(c.type)) {
                Nl = c.stateNode, rt = !1;
                break l;
              }
              break;
            case 5:
              Nl = c.stateNode, rt = !1;
              break l;
            case 3:
            case 4:
              Nl = c.stateNode.containerInfo, rt = !0;
              break l;
          }
          c = c.return;
        }
        if (Nl === null) throw Error(d(160));
        D0(i, f, n), Nl = null, rt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        C0(t, l, u), t = t.sibling;
  }
  var Xt = null;
  function C0(l, t, u) {
    var a = l.alternate, e = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (e & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var i = a[n];
            i.ref.impl = i.nextImpl;
          }
        it(t, l, u), ft(l), e & 4 && (qu(3, l, l.return), Xe(3, l), qu(5, l, l.return));
        break;
      case 1:
        it(t, l, u), ft(l), e & 512 && (sl || a === null || Fl(a, a.return)), e & 64 && Zl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? t : u.concat(t))));
        break;
      case 26:
        if (n = Xt, it(t, l, u), ft(l), e & 512 && (sl || a === null || Fl(a, a.return)), e & 4)
          if (e = a !== null ? a.memoizedState : null, u = l.memoizedState, a === null)
            if (u === null)
              if (l.stateNode === null)
                if (Zl)
                  l.stateNode = dv(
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
                        a = e.getElementsByTagName("title")[0], (!a || a[me] || a[Jl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = e.createElement(t), e.head.insertBefore(
                          a,
                          e.querySelector("head > title")
                        )), kl(a, t, u), a[Jl] = l, Xl(a), t = a;
                        break l;
                      case "link":
                        if (n = Yv(
                          "link",
                          "href",
                          e
                        ).get(t + (u.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("href") === (u.href == null || u.href === "" ? null : u.href) && a.getAttribute("rel") === (u.rel == null ? null : u.rel) && a.getAttribute("title") === (u.title == null ? null : u.title) && a.getAttribute("crossorigin") === (u.crossOrigin == null ? null : u.crossOrigin)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = e.createElement(t), kl(a, t, u), e.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = Yv(
                          "meta",
                          "content",
                          e
                        ).get(t + (u.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("content") === (u.content == null ? null : "" + u.content) && a.getAttribute("name") === (u.name == null ? null : u.name) && a.getAttribute("property") === (u.property == null ? null : u.property) && a.getAttribute("http-equiv") === (u.httpEquiv == null ? null : u.httpEquiv) && a.getAttribute("charset") === (u.charSet == null ? null : u.charSet)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = e.createElement(t), kl(a, t, u), e.head.appendChild(a);
                        break;
                      default:
                        throw Error(d(468, t));
                    }
                    a[Jl] = l, Xl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Zl || yo(n, l.type, l.stateNode);
            else
              l.stateNode = qv(
                n,
                u,
                l.memoizedProps
              );
          else
            e !== u ? (e === null ? (t = a.stateNode, t === null || sl || t.parentNode.removeChild(t)) : e.count--, u === null ? Zl || yo(n, l.type, l.stateNode) : qv(n, u, l.memoizedProps)) : u === null && l.stateNode !== null && bc(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        it(t, l, u), ft(l), e & 512 && (sl || a === null || Fl(a, a.return)), a !== null && e & 4 && bc(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = It, It = !1, it(t, l, u), It = n, ft(l), e & 512 && (sl || a === null || Fl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Aa(t, ""), nl = !0;
          } catch (g) {
            yl(l, l.return, g);
          }
        }
        e & 4 && l.stateNode != null && (t = l.memoizedProps, bc(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), e & 1024 && (Dc = !0);
        break;
      case 6:
        if (it(t, l, u), ft(l), e & 4) {
          if (l.stateNode === null)
            throw Error(d(162));
          t = l.memoizedProps, u = l.stateNode;
          try {
            u.nodeValue = t, nl = !0;
          } catch (g) {
            yl(l, l.return, g);
          }
        }
        break;
      case 3:
        if (nl = !1, Ui = null, n = Xt, Xt = ke(t.containerInfo), it(t, l, u), Xt = n, ft(l), e & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            oe(t.containerInfo);
          } catch (g) {
            yl(l, l.return, g);
          }
        Dc && (Dc = !1, R0(l)), nl = !1;
        break;
      case 4:
        e = It, It = Zl, a = ko(), n = Xt, Xt = ke(
          l.stateNode.containerInfo
        ), it(t, l, u), ft(l), Xt = n, nl && Ze && (vi = !0), nl = a, It = e;
        break;
      case 12:
        it(t, l, u), ft(l);
        break;
      case 31:
        it(t, l, u), ft(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mi(l, t)));
        break;
      case 13:
        it(t, l, u), ft(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (gi = mt()), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mi(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var f = Zl, c = sl, m = It;
        Zl = f || n, It = m || n, sl = c || i, it(t, l, u), sl = c, It = m, Zl = f, ft(l), e & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || i || Zl || sl || (t = i || sl, u = Zl, a = sl, Zl = n || Zl, sl = t, Yu(l, 2), Zl = u, sl = a), !n && It || Uc(l, n)), e & 4 && (t = l.updateQueue, t !== null && (u = t.retryQueue, u !== null && (t.retryQueue = null, mi(l, u))));
        break;
      case 19:
        it(t, l, u), ft(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mi(l, t)));
        break;
      case 30:
        e & 512 && (sl || a === null || Fl(a, a.return)), e = ko(), n = Ze, i = (u & 335544064) === u, f = l.memoizedProps, Ze = i && ou(
          f.default,
          f.update
        ) !== "none", it(t, l, u), ft(l), i && a !== null && nl && (l.flags |= 4), Ze = n, nl = e;
        break;
      case 21:
        break;
      case 7:
        e & 512 && (sl || a === null || Fl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        it(t, l, u), ft(l);
    }
  }
  function ft(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var u, a = l.return; a !== null; ) {
          if (y0(a)) {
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
        var i = a;
        if (u == null) throw Error(d(160));
        switch (u.tag) {
          case 27:
            var f = u.stateNode, c = Tc(l);
            ci(
              l,
              c,
              f,
              i
            );
            break;
          case 5:
            var m = u.stateNode;
            u.flags & 32 && (Aa(m, ""), u.flags &= -33);
            var g = Tc(l);
            ci(
              l,
              g,
              m,
              i
            );
            break;
          case 3:
          case 4:
            var T = u.stateNode.containerInfo, r = Tc(l);
            Ec(
              l,
              r,
              T,
              i
            );
            break;
          default:
            throw Error(d(161));
        }
      } catch (h) {
        yl(l, l.return, h);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function R0(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        R0(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ce = !0, t.reset(), ce = !1), l = l.sibling;
      }
  }
  function Ka(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        p0(t, l), t = t.sibling;
    else z0(t);
  }
  function p0(l, t) {
    var u = l.alternate;
    if (u === null) zc(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Mc = Pt = !1, S0(), Ka(t, l), !Pt && !vi) {
            if (l = Ft, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                u = l[a];
                var e = l[a + 1];
                bv(u, l[a + 2]), u = u.ownerDocument.documentElement, u !== null && u.animate(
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
          Ft = null;
          break;
        case 5:
          Ka(t, l);
          break;
        case 4:
          a = Pt, Pt = !1, Ka(t, l), Pt && (vi = !0), Pt = a;
          break;
        case 22:
          l.memoizedState === null && (u.memoizedState !== null ? zc(l, !1) : Ka(t, l));
          break;
        case 30:
          a = Pt, e = S0(), Pt = !1, Ka(t, l), Pt && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = cu(n, i), i = cu(u.memoizedProps, i);
          var f = ou(n.default, n.update);
          f === "none" ? t = !1 : (n = u.memoizedState, u.memoizedState = null, u = l.child, st = 0, t = Ac(
            l,
            u,
            t,
            i,
            f,
            n,
            !0
          ), st !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (Ia(
            l,
            l.memoizedProps.onUpdate
          ), Ft = e) : e !== null && (e.push.apply(e, Ft), Ft = e), Pt = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ka(t, l);
      }
  }
  function lu(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        _0(l, t.alternate, t), t = t.sibling;
  }
  function Yu(l, t) {
    for (l = l.child; l !== null; ) {
      var u = l, a = t;
      switch (u.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          qu(4, u, u.return), Yu(
            u,
            a
          );
          break;
        case 1:
          Fl(u, u.return);
          var e = u.stateNode;
          typeof e.componentWillUnmount == "function" && d0(
            u,
            u.return,
            e
          ), Yu(
            u,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Rv(
            u.stateNode,
            u.type,
            u.memoizedProps
          );
        case 5:
          Fl(u, u.return), u.tag !== 5 && u.tag !== 27 || Qe(u), Yu(
            u,
            a
          );
          break;
        case 6:
          Qe(u);
          break;
        case 26:
          Fl(u, u.return), e = u.stateNode, u.memoizedState !== null || e === null || sl || e.parentNode.removeChild(e), Yu(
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
          Fl(u, u.return), Yu(
            u,
            a
          );
          break;
        case 7:
          Fl(u, u.return);
        default:
          Yu(
            u,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Qt(l, t, u) {
    for (u = (t.subtreeFlags & 8772) !== 0 ? u : u & -2, t = t.child; t !== null; ) {
      var a = t.alternate, e = l, n = t, i = n.flags, f = (u & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Qt(
            e,
            n,
            u
          ), Xe(4, n);
          break;
        case 1:
          if (Qt(
            e,
            n,
            u
          ), a = n, e = a.stateNode, typeof e.componentDidMount == "function")
            try {
              e.componentDidMount();
            } catch (g) {
              yl(a, a.return, g);
            }
          if (a = n, e = a.updateQueue, e !== null) {
            var c = a.stateNode;
            try {
              var m = e.shared.hiddenCallbacks;
              if (m !== null)
                for (e.shared.hiddenCallbacks = null, e = 0; e < m.length; e++)
                  lr(m[e], c);
            } catch (g) {
              yl(a, a.return, g);
            }
          }
          f && i & 64 && v0(n), $t(n, n.return);
          break;
        case 27:
          (u & 2) !== 0 && h0(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || m0(n), Qt(
            e,
            n,
            u
          ), f && a === null && i & 4 && Sc(n), $t(n, n.return);
          break;
        case 6:
          m0(n);
          break;
        case 26:
          c = n.stateNode, n.memoizedState !== null || c === null || Zl || yo(
            ke(c.ownerDocument),
            n.type,
            c
          ), Qt(
            e,
            n,
            u
          ), f && a === null && i & 4 && Sc(n), $t(n, n.return);
          break;
        case 12:
          Qt(
            e,
            n,
            u
          );
          break;
        case 31:
          Qt(
            e,
            n,
            u
          ), f && i & 4 && M0(e, n);
          break;
        case 13:
          Qt(
            e,
            n,
            u
          ), f && i & 4 && U0(e, n);
          break;
        case 22:
          n.memoizedState === null && Qt(
            e,
            n,
            u
          ), $t(n, n.return);
          break;
        case 30:
          Qt(
            e,
            n,
            u
          ), $t(n, n.return);
          break;
        case 7:
          $t(n, n.return);
        default:
          Qt(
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
  function pc(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && De(l));
  }
  function jt(l, t, u, a) {
    var e = (u & 335544064) === u;
    if (t.subtreeFlags & (e ? 10262 : 10256))
      for (t = t.child; t !== null; )
        H0(
          l,
          t,
          u,
          a
        ), t = t.sibling;
    else e && E0(t);
  }
  function H0(l, t, u, a) {
    var e = (u & 335544064) === u;
    e && t.alternate === null && t.return !== null && t.return.alternate !== null && ri(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        jt(
          l,
          t,
          u,
          a
        ), n & 2048 && Xe(9, t);
        break;
      case 1:
        jt(
          l,
          t,
          u,
          a
        );
        break;
      case 3:
        jt(
          l,
          t,
          u,
          a
        ), e && Mc && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && De(n)));
        break;
      case 12:
        if (n & 2048) {
          jt(
            l,
            t,
            u,
            a
          ), n = t.stateNode;
          try {
            var i = t.memoizedProps, f = i.id, c = i.onPostCommit;
            typeof c == "function" && c(
              f,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (m) {
            yl(t, t.return, m);
          }
        } else
          jt(
            l,
            t,
            u,
            a
          );
        break;
      case 31:
        jt(
          l,
          t,
          u,
          a
        );
        break;
      case 13:
        jt(
          l,
          t,
          u,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, f = t.alternate, t.memoizedState !== null ? (e && f !== null && f.memoizedState === null && ri(f), i._visibility & 2 ? jt(
          l,
          t,
          u,
          a
        ) : Ve(
          l,
          t
        )) : (e && f !== null && f.memoizedState !== null && ri(t), i._visibility & 2 ? jt(
          l,
          t,
          u,
          a
        ) : (i._visibility |= 2, Ja(
          l,
          t,
          u,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Rc(f, t);
        break;
      case 24:
        jt(
          l,
          t,
          u,
          a
        ), n & 2048 && pc(t.alternate, t);
        break;
      case 30:
        e && (n = t.alternate, n !== null && (kt(n.child, !0), kt(t.child, !0))), jt(
          l,
          t,
          u,
          a
        );
        break;
      default:
        jt(
          l,
          t,
          u,
          a
        );
    }
  }
  function Ja(l, t, u, a, e) {
    for (e = e && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, f = u, c = a, m = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ja(
            n,
            i,
            f,
            c,
            e
          ), Xe(8, i);
          break;
        case 23:
          break;
        case 22:
          var g = i.stateNode;
          i.memoizedState !== null ? g._visibility & 2 ? Ja(
            n,
            i,
            f,
            c,
            e
          ) : Ve(
            n,
            i
          ) : (g._visibility |= 2, Ja(
            n,
            i,
            f,
            c,
            e
          )), e && m & 2048 && Rc(
            i.alternate,
            i
          );
          break;
        case 24:
          Ja(
            n,
            i,
            f,
            c,
            e
          ), e && m & 2048 && pc(i.alternate, i);
          break;
        default:
          Ja(
            n,
            i,
            f,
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
            Ve(u, a), e & 2048 && pc(a.alternate, a);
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
        j0(
          l,
          t,
          u
        ), l = l.sibling;
  }
  function j0(l, t, u) {
    switch (l.tag) {
      case 26:
        ya(
          l,
          t,
          u
        ), l.flags & ma && (l.memoizedState !== null ? th(
          u,
          Xt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Qv(u, l)));
        break;
      case 5:
        ya(
          l,
          t,
          u
        ), l.flags & ma && (l = l.stateNode, (t & 335544128) === t && Qv(u, l));
        break;
      case 3:
      case 4:
        var a = Xt;
        Xt = ke(l.stateNode.containerInfo), ya(
          l,
          t,
          u
        ), Xt = a;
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
          e.paired = null, Tt === null && (Tt = /* @__PURE__ */ new Map()), Tt.set(a, e);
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
  function x0(l) {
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
          Vl = a, Y0(
            a,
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
        Le(l), l.flags & 2048 && qu(9, l, l.return);
        break;
      case 3:
        Le(l);
        break;
      case 12:
        Le(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, yi(l)) : Le(l);
        break;
      default:
        Le(l);
    }
  }
  function yi(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var a = t[u];
          Vl = a, Y0(
            a,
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
          qu(8, t, t.return), yi(t);
          break;
        case 22:
          u = t.stateNode, u._visibility & 2 && (u._visibility &= -3, yi(t));
          break;
        default:
          yi(t);
      }
      l = l.sibling;
    }
  }
  function Y0(l, t) {
    for (; Vl !== null; ) {
      var u = Vl;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          qu(8, u, t);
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
      if (a = u.child, a !== null) a.return = u, Vl = a;
      else
        l: for (u = l; Vl !== null; ) {
          a = Vl;
          var e = a.sibling, n = a.return;
          if (A0(a), a === u) {
            Vl = null;
            break l;
          }
          if (e !== null) {
            e.return = n, Vl = e;
            break l;
          }
          Vl = n;
        }
    }
  }
  var Fm = {
    getCacheForType: function(l) {
      var t = wl(pl), u = t.data.get(l);
      return u === void 0 && (u = l(), t.data.set(l, u)), u;
    },
    cacheSignal: function() {
      return wl(pl).controller.signal;
    }
  }, km = typeof WeakMap == "function" ? WeakMap : Map, fl = 0, bl = null, F = null, I = 0, ml = 0, Et = null, Bu = !1, wa = !1, Hc = !1, Su = 0, Cl = 0, Gu = 0, ha = 0, hi = 0, zt = 0, Wa = 0, Ke = null, vt = null, jc = !1, gi = 0, B0 = 0, Si = 1 / 0, bi = null, Xu = null, Al = 0, Zt = null, ga = null, tu = 0, xc = 0, qc = null, G0 = null, $a = null, Fa = null, ka = null, Je = 0, Ti = null;
  function Ot() {
    return (fl & 2) !== 0 && I !== 0 ? I & -I : R.T !== null ? Jc() : Zo();
  }
  function X0() {
    if (zt === 0)
      if ((I & 536870912) === 0 || $) {
        var l = mn;
        mn <<= 1, (mn & 3932160) === 0 && (mn = 262144), zt = l;
      } else zt = 536870912;
    return l = Wl.current, l !== null && (l.flags |= 32), zt;
  }
  function Ia(l, t) {
    if (t != null) {
      var u = l.stateNode, a = u.ref;
      a === null && (a = u.ref = Tv(
        cu(l.memoizedProps, u)
      )), Fa === null && (Fa = []), Fa.push(t.bind(null, a));
    }
  }
  function dt(l, t, u) {
    (l === bl && (ml === 2 || ml === 9) || l.cancelPendingCommit !== null) && (Pa(l, 0), Qu(
      l,
      I,
      zt,
      !1
    )), de(l, u), ((fl & 2) === 0 || l !== bl) && (l === bl && ((fl & 2) === 0 && (ha |= u), Cl === 4 && Qu(
      l,
      I,
      zt,
      !1
    )), uu(l));
  }
  function Q0(l, t, u) {
    if ((fl & 6) !== 0) throw Error(d(327));
    var a = !u && (t & 127) === 0 && (t & l.expiredLanes) === 0 || ve(l, t), e = a ? ly(l, t) : Bc(l, t, !0), n = a;
    do {
      if (e === 0) {
        wa && !a && Qu(l, t, 0, !1);
        break;
      } else {
        if (u = l.current.alternate, n && !Im(u)) {
          e = Bc(l, t, !1), n = !1;
          continue;
        }
        if (e === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var f = l;
              e = Ke;
              var c = f.current.memoizedState.isDehydrated;
              if (c && (Pa(f, i).flags |= 256), i = Bc(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Hc && !c) {
                  f.errorRecoveryDisabledLanes |= n, ha |= n, e = 4;
                  break l;
                }
                n = vt, vt = e, n !== null && (vt === null ? vt = n : vt.push.apply(
                  vt,
                  n
                ));
              }
              e = i;
            }
            if (n = !1, e !== 2) continue;
          }
        }
        if (e === 1) {
          Pa(l, 0), Qu(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = e, n) {
            case 0:
            case 1:
              throw Error(d(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Qu(
                a,
                t,
                zt,
                !Bu
              );
              break l;
            case 2:
              vt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(d(329));
          }
          if ((t & 62914560) === t && (e = gi + 300 - mt(), 10 < e)) {
            if (Qu(
              a,
              t,
              zt,
              !Bu
            ), hn(a, 0, !0) !== 0) break l;
            tu = t, a.timeoutHandle = ao(
              Z0.bind(
                null,
                a,
                u,
                vt,
                bi,
                jc,
                t,
                zt,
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
          Z0(
            a,
            u,
            vt,
            bi,
            jc,
            t,
            zt,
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
    uu(l);
  }
  function Z0(l, t, u, a, e, n, i, f, c, m, g, T, r, h) {
    l.timeoutHandle = -1;
    var _ = t.subtreeFlags, C = (n & 335544064) === n;
    if (T = null, (C || _ & 8192 || (_ & 16785408) === 16785408) && (T = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Jt
    }, Tt = null, j0(
      t,
      n,
      T
    ), C && (_ = T, C = l.containerInfo, C = (C.nodeType === 9 ? C : C.ownerDocument).__reactViewTransition, C != null && (_.count++, _.waitingForViewTransition = !0, _ = ln.bind(_), C.finished.then(_, _))), _ = (n & 62914560) === n ? gi - mt() : (n & 4194048) === n ? B0 - mt() : 0, _ = uh(
      T,
      _
    ), _ !== null)) {
      tu = n, l.cancelPendingCommit = _(
        F0.bind(
          null,
          l,
          t,
          n,
          u,
          a,
          e,
          i,
          f,
          c,
          m,
          g,
          T,
          null,
          r,
          h
        )
      ), Qu(l, n, i, !m);
      return;
    }
    F0(
      l,
      t,
      n,
      u,
      a,
      e,
      i,
      f,
      c,
      m,
      g,
      T
    );
  }
  function Im(l) {
    for (var t = l; ; ) {
      var u = t.tag;
      if ((u === 0 || u === 11 || u === 15) && t.flags & 16384 && (u = t.updateQueue, u !== null && (u = u.stores, u !== null)))
        for (var a = 0; a < u.length; a++) {
          var e = u[a], n = e.getSnapshot;
          e = e.value;
          try {
            if (!St(n(), e)) return !1;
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
  function Qu(l, t, u, a) {
    t = Yo(l, t), t &= ~hi, t &= ~ha, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var e = t; 0 < e; ) {
      var n = 31 - ht(e), i = 1 << n;
      a[n] = -1, e &= ~i;
    }
    u !== 0 && Go(l, u, t);
  }
  function Ei() {
    return (fl & 6) === 0 ? (we(0), !1) : !0;
  }
  function Yc() {
    if (F !== null) {
      if (ml === 0)
        var l = F.return;
      else
        l = F, vu = ea = null, Kf(l), Ga = null, Ce = 0, l = F;
      for (; l !== null; )
        r0(l.alternate, l), l = l.return;
      F = null;
    }
  }
  function Pa(l, t) {
    var u = l.timeoutHandle;
    return u !== -1 && (l.timeoutHandle = -1, zy(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), tu = 0, Yc(), bl = l, F = u = su(l.current, null), I = t, ml = 0, Et = null, Bu = !1, wa = ve(l, t), Hc = !1, Wa = zt = hi = ha = Gu = Cl = 0, vt = Ke = null, jc = !1, Su = Yo(l, t), Un(), u;
  }
  function V0(l, t) {
    L = null, R.H = li, t === Ba || t === Xn ? (t = Fs(), ml = 3) : t === pf ? (t = Fs(), ml = 4) : ml = t === ic ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Et = t, F === null && (Cl = 1, ti(
      l,
      Ct(t, l.current)
    ));
  }
  function L0() {
    var l = Wl.current;
    return l === null ? !0 : (I & 4194048) === I ? tt === null : (I & 62914560) === I || (I & 536870912) !== 0 ? l === tt : !1;
  }
  function K0() {
    var l = R.H;
    return R.H = li, l === null ? li : l;
  }
  function J0() {
    var l = R.A;
    return R.A = Fm, l;
  }
  function zi() {
    Cl = 4, Bu || (I & 4194048) !== I && Wl.current !== null || (wa = !0), (Gu & 134217727) === 0 && (ha & 134217727) === 0 || bl === null || Qu(
      bl,
      I,
      zt,
      !1
    );
  }
  function Bc(l, t, u) {
    var a = fl;
    fl |= 2;
    var e = K0(), n = J0();
    (bl !== l || I !== t) && (bi = null, Pa(l, t)), t = !1;
    var i = Cl;
    l: do
      try {
        if (ml !== 0 && F !== null) {
          var f = F, c = Et;
          switch (ml) {
            case 8:
              Yc(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Wl.current === null && (t = !0);
              var m = ml;
              if (ml = 0, Et = null, le(l, f, c, m), u && wa) {
                i = 0;
                break l;
              }
              break;
            default:
              m = ml, ml = 0, Et = null, le(l, f, c, m);
          }
        }
        Pm(), i = Cl;
        break;
      } catch (g) {
        V0(l, g);
      }
    while (!0);
    return t && l.shellSuspendCounter++, vu = ea = null, fl = a, R.H = e, R.A = n, F === null && (bl = null, I = 0, Un()), i;
  }
  function Pm() {
    for (; F !== null; ) w0(F);
  }
  function ly(l, t) {
    var u = fl;
    fl |= 2;
    var a = K0(), e = J0();
    bl !== l || I !== t ? (bi = null, Si = mt() + 500, Pa(l, t)) : wa = ve(
      l,
      t
    );
    l: do
      try {
        if (ml !== 0 && F !== null) {
          t = F;
          var n = Et;
          t: switch (ml) {
            case 1:
              ml = 0, Et = null, le(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Ws(n)) {
                ml = 0, Et = null, W0(t);
                break;
              }
              t = function() {
                ml !== 2 && ml !== 9 || bl !== l || (ml = 7), uu(l);
              }, n.then(t, t);
              break l;
            case 3:
              ml = 7;
              break l;
            case 4:
              ml = 5;
              break l;
            case 7:
              Ws(n) ? (ml = 0, Et = null, W0(t)) : (ml = 0, Et = null, le(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (F.tag) {
                case 26:
                  i = F.memoizedState;
                case 5:
                case 27:
                  var f = F;
                  if (i ? Gv(i) : f.stateNode.complete) {
                    ml = 0, Et = null;
                    var c = f.sibling;
                    if (c !== null) F = c;
                    else {
                      var m = f.return;
                      m !== null ? (F = m, Oi(m)) : F = null;
                    }
                    break t;
                  }
              }
              ml = 0, Et = null, le(l, t, n, 5);
              break;
            case 6:
              ml = 0, Et = null, le(l, t, n, 6);
              break;
            case 8:
              Yc(), Cl = 6;
              break l;
            default:
              throw Error(d(462));
          }
        }
        ty();
        break;
      } catch (g) {
        V0(l, g);
      }
    while (!0);
    return vu = ea = null, R.H = a, R.A = e, fl = u, F !== null ? 0 : (bl = null, I = 0, Un(), Cl);
  }
  function ty() {
    for (; F !== null && !Sd(); )
      w0(F);
  }
  function w0(l) {
    var t = o0(l.alternate, l, Su);
    l.memoizedProps = l.pendingProps, t === null ? Oi(l) : F = t;
  }
  function W0(l) {
    var t = l, u = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = u0(
          u,
          t,
          t.pendingProps,
          t.type,
          void 0,
          I
        );
        break;
      case 11:
        t = u0(
          u,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          I
        );
        break;
      case 5:
        Kf(t);
        var a = t;
        a === Ql && ($ ? (xn(a), a.tag === 5 && a.stateNode != null && (zl = a.stateNode)) : (xn(a), $ = !0));
      default:
        r0(u, t), t = F = Ys(t, Su), t = o0(u, t, Su);
    }
    l.memoizedProps = l.pendingProps, t === null ? Oi(l) : F = t;
  }
  function le(l, t, u, a) {
    vu = ea = null, Kf(t), Ga = null, Ce = 0;
    var e = t.return;
    try {
      if (Zm(
        l,
        e,
        t,
        u,
        I
      )) {
        Cl = 1, ti(
          l,
          Ct(u, l.current)
        ), F = null;
        return;
      }
    } catch (n) {
      if (e !== null) throw F = e, n;
      Cl = 1, ti(
        l,
        Ct(u, l.current)
      ), F = null;
      return;
    }
    t.flags & 32768 ? ($ || a === 1 ? l = !0 : wa || (I & 536870912) !== 0 ? l = !1 : (Bu = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Wl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), $0(t, l)) : Oi(t);
  }
  function Oi(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        $0(
          t,
          Bu
        );
        return;
      }
      l = t.return;
      var u = Jm(
        t.alternate,
        t,
        Su
      );
      if (u !== null) {
        F = u;
        return;
      }
      if (t = t.sibling, t !== null) {
        F = t;
        return;
      }
      F = t = l;
    } while (t !== null);
    Cl === 0 && (Cl = 5);
  }
  function $0(l, t) {
    do {
      var u = wm(l.alternate, l);
      if (u !== null) {
        u.flags &= 32767, F = u;
        return;
      }
      if (u = l.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !t && (l = l.sibling, l !== null)) {
        F = l;
        return;
      }
      F = l = u;
    } while (l !== null);
    Cl = 6, F = null;
  }
  function F0(l, t, u, a, e, n, i, f, c, m, g, T) {
    l.cancelPendingCommit = null;
    do
      _i();
    while (Al !== 0);
    if ((fl & 6) !== 0) throw Error(d(327));
    if (t !== null) {
      if (t === l.current) throw Error(d(177));
      l === bl && (F = bl = null, I = 0), ga = t, Zt = l, tu = u, qc = e, G0 = a, uy(
        l,
        t,
        u,
        i,
        f,
        c,
        T
      );
    }
  }
  function uy(l, t, u, a, e, n, i) {
    var f = t.lanes | t.childLanes;
    if (xc = f, f |= bf, Md(
      l,
      u,
      f,
      a,
      e,
      n
    ), Fa = null, (u & 335544064) === u ? (ka = Cm(l), a = 10262) : (ka = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, cy(vn, function() {
      return Zc(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), oi = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = R.T, R.T = null, e = Q.p, Q.p = 2, n = fl, fl |= 4;
      try {
        Wm(l, t, u);
      } finally {
        fl = n, Q.p = e, R.T = a;
      }
    }
    Al = 1, oi ? $a = My(
      i,
      l.containerInfo,
      ka,
      Gc,
      Xc,
      ey,
      Qc,
      Zc,
      ay
    ) : (Gc(), Xc(), Qc());
  }
  function ay(l) {
    if (Al !== 0) {
      var t = Zt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function ey() {
    Al === 3 && (Al = 0, p0(ga, Zt), Al = 4);
  }
  function Gc() {
    if (Al === 1) {
      Al = 0;
      var l = Zt, t = ga, u = tu, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = R.T, R.T = null;
        var e = Q.p;
        Q.p = 2;
        var n = fl;
        fl |= 4;
        try {
          Ze = vi = !1, C0(t, l, u), u = lo;
          var i = Ds(l.containerInfo), f = u.focusedElem, c = u.selectionRange;
          if (i !== f && f && f.ownerDocument && As(
            f.ownerDocument.documentElement,
            f
          )) {
            if (c !== null && mf(f)) {
              var m = c.start, g = c.end;
              if (g === void 0 && (g = m), "selectionStart" in f)
                f.selectionStart = m, f.selectionEnd = Math.min(
                  g,
                  f.value.length
                );
              else {
                var T = f.ownerDocument || document, r = T && T.defaultView || window;
                if (r.getSelection) {
                  var h = r.getSelection(), _ = f.textContent.length, C = Math.min(c.start, _), K = c.end === void 0 ? C : Math.min(c.end, _);
                  !h.extend && C > K && (i = K, K = C, C = i);
                  var v = Ns(
                    f,
                    C
                  ), o = Ns(
                    f,
                    K
                  );
                  if (v && o && (h.rangeCount !== 1 || h.anchorNode !== v.node || h.anchorOffset !== v.offset || h.focusNode !== o.node || h.focusOffset !== o.offset)) {
                    var y = T.createRange();
                    y.setStart(v.node, v.offset), h.removeAllRanges(), C > K ? (h.addRange(y), h.extend(o.node, o.offset)) : (y.setEnd(o.node, o.offset), h.addRange(y));
                  }
                }
              }
            }
            for (T = [], h = f; h = h.parentNode; )
              h.nodeType === 1 && T.push({
                element: h,
                left: h.scrollLeft,
                top: h.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < T.length; f++) {
              var b = T[f];
              b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
            }
          }
          ce = !!Pc, lo = Pc = null;
        } finally {
          fl = n, Q.p = e, R.T = a;
        }
      }
      l.current = t, Al = 2;
    }
  }
  function Xc() {
    if (Al === 2) {
      Al = 0;
      var l = Zt, t = ga, u = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || u) {
        u = R.T, R.T = null;
        var a = Q.p;
        Q.p = 2;
        var e = fl;
        fl |= 4;
        try {
          _0(l, t.alternate, t);
        } finally {
          fl = e, Q.p = a, R.T = u;
        }
      }
      Al = 3;
    }
  }
  function Qc() {
    if (Al === 4 || Al === 3) {
      Al = 0;
      var l = $a;
      $a = null, bd();
      var t = Zt, u = ga, a = tu, e = G0, n = (a & 335544064) === a ? 10262 : 10256;
      if ((u.subtreeFlags & n) !== 0 || (u.flags & n) !== 0 ? Al = 5 : (Al = 0, ga = Zt = null, k0(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Xu = null), $i(a), u = u.stateNode, yt && typeof yt.onCommitFiberRoot == "function")
        try {
          yt.onCommitFiberRoot(
            re,
            u,
            void 0,
            (u.current.flags & 128) === 128
          );
        } catch {
        }
      if (e !== null) {
        u = R.T, n = Q.p, Q.p = 2, R.T = null;
        try {
          for (var i = t.onRecoverableError, f = 0; f < e.length; f++) {
            var c = e[f];
            i(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          R.T = u, Q.p = n;
        }
      }
      if (e = Fa, i = ka, ka = null, e !== null && (Fa = null, i === null && (i = []), l !== null))
        for (c = 0; c < e.length; c++)
          u = (0, e[c])(
            i
          ), u !== void 0 && l.finished.finally(u);
      (tu & 3) !== 0 && _i(), uu(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Ti ? Je++ : (Je = 0, Ti = t) : (Je = 0, Ti = null), we(0);
    }
  }
  function k0(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, De(t)));
  }
  function _i() {
    return $a !== null && ($a.skipTransition(), $a = null), Gc(), Xc(), Qc(), Zc();
  }
  function Zc() {
    if (Al !== 5) return !1;
    var l = Zt, t = xc;
    xc = 0;
    var u = $i(tu), a = R.T, e = Q.p;
    try {
      Q.p = 32 > u ? 32 : u, R.T = null, u = qc, qc = null;
      var n = Zt, i = tu;
      if (Al = 0, ga = Zt = null, tu = 0, (fl & 6) !== 0) throw Error(d(331));
      var f = fl;
      if (fl |= 4, q0(n.current), H0(
        n,
        n.current,
        i,
        u
      ), fl = f, we(0, !1), yt && typeof yt.onPostCommitFiberRoot == "function")
        try {
          yt.onPostCommitFiberRoot(re, n);
        } catch {
        }
      return !0;
    } finally {
      Q.p = e, R.T = a, k0(l, t);
    }
  }
  function I0(l, t, u) {
    t = Ct(u, t), t = nc(l.stateNode, t, 2), l = pu(l, t, 2), l !== null && (de(l, 2), uu(l));
  }
  function yl(l, t, u) {
    if (l.tag === 3)
      I0(l, l, u);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          I0(
            t,
            l,
            u
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Xu === null || !Xu.has(a))) {
            l = Ct(u, l), u = Wr(2), a = pu(t, u, 2), a !== null && ($r(
              u,
              a,
              t,
              l
            ), de(a, 2), uu(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Vc(l, t, u) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new km();
      var e = /* @__PURE__ */ new Set();
      a.set(t, e);
    } else
      e = a.get(t), e === void 0 && (e = /* @__PURE__ */ new Set(), a.set(t, e));
    e.has(u) || (Hc = !0, e.add(u), l = ny.bind(null, l, t, u), t.then(l, l));
  }
  function ny(l, t, u) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, bl === l && (I & u) === u && ((Cl === 4 || Cl === 3 && (I & 62914560) === I && 300 > mt() - gi) && (fl & 2) === 0 ? Pa(l, 0) : hi |= u, Wa === I && (Wa = 0)), uu(l);
  }
  function P0(l, t) {
    t === 0 && (t = Bo()), l = ta(l, t), l !== null && (de(l, t), uu(l));
  }
  function iy(l) {
    var t = l.memoizedState, u = 0;
    t !== null && (u = t.retryLane), P0(l, u);
  }
  function fy(l, t) {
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
        throw Error(d(314));
    }
    a !== null && a.delete(t), P0(l, u);
  }
  function cy(l, t) {
    return Ki(l, t);
  }
  var te = null, ue = null, Lc = !1, Ni = !1, Kc = !1, Zu = 0;
  function uu(l) {
    l !== ue && l.next === null && (ue === null ? te = ue = l : ue = ue.next = l), Ni = !0, Lc || (Lc = !0, sy());
  }
  function we(l, t) {
    if (!Kc && Ni) {
      Kc = !0;
      do
        for (var u = !1, a = te; a !== null; ) {
          if (l !== 0) {
            var e = a.pendingLanes;
            if (e === 0) var n = 0;
            else {
              var i = a.suspendedLanes, f = a.pingedLanes;
              n = (1 << 31 - ht(42 | l) + 1) - 1, n &= e & ~(i & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (u = !0, av(a, n));
          } else
            n = I, n = hn(
              a,
              a === bl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || ve(a, n) || (u = !0, av(a, n));
          a = a.next;
        }
      while (u);
      Kc = !1;
    }
  }
  function oy() {
    lv();
  }
  function lv() {
    Ni = Lc = !1;
    var l = 0;
    Zu !== 0 && Ey() && (l = Zu);
    for (var t = mt(), u = null, a = te; a !== null; ) {
      var e = a.next, n = tv(a, t);
      n === 0 ? (a.next = null, u === null ? te = e : u.next = e, e === null && (ue = u)) : (u = a, (l !== 0 || (n & 3) !== 0) && (Ni = !0)), a = e;
    }
    Al !== 0 && Al !== 5 || we(l), Zu !== 0 && (Zu = 0);
  }
  function tv(l, t) {
    for (var u = l.suspendedLanes, a = l.pingedLanes, e = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - ht(n), f = 1 << i, c = e[i];
      c === -1 ? ((f & u) === 0 || (f & a) !== 0) && (e[i] = Dd(f, t)) : c <= t && (l.expiredLanes |= f), n &= ~f;
    }
    if (t = bl, u = I, u = hn(
      l,
      l === t ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, u === 0 || l === t && (ml === 2 || ml === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Ji(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((u & 3) === 0 || ve(l, u)) {
      if (t = u & -u, t === l.callbackPriority) return t;
      switch (a !== null && Ji(a), $i(u)) {
        case 2:
        case 8:
          u = xo;
          break;
        case 32:
          u = vn;
          break;
        case 268435456:
          u = qo;
          break;
        default:
          u = vn;
      }
      return a = uv.bind(null, l), u = Ki(u, a), l.callbackPriority = t, l.callbackNode = u, t;
    }
    return a !== null && a !== null && Ji(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function uv(l, t) {
    if (Al !== 0 && Al !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var u = l.callbackNode;
    if (_i() && l.callbackNode !== u)
      return null;
    var a = I;
    return a = hn(
      l,
      l === bl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Q0(l, a, t), tv(l, mt()), l.callbackNode != null && l.callbackNode === u ? uv.bind(null, l) : null);
  }
  function av(l, t) {
    if (_i()) return null;
    Q0(l, t, !0);
  }
  function sy() {
    Oy(function() {
      (fl & 6) !== 0 ? Ki(
        jo,
        oy
      ) : lv();
    });
  }
  function Jc() {
    if (Zu === 0) {
      var l = fa;
      l === 0 && (l = dn, dn <<= 1, (dn & 261888) === 0 && (dn = 256)), Zu = l;
    }
    return Zu;
  }
  function ev(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : En(l);
  }
  function ry(l, t, u, a, e) {
    if (t === "submit" && u && u.stateNode === e) {
      var n = ev(
        (e[ct] || null).action
      ), i = a.submitter;
      i && (t = (t = i[ct] || null) ? ev(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var f = new Nn(
        "action",
        "action",
        null,
        a,
        e
      );
      l.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Zu !== 0) {
                  var c = new FormData(e, i);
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
                typeof n == "function" && (f.preventDefault(), c = new FormData(e, i), lc(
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
  for (var wc = 0; wc < Sf.length; wc++) {
    var Wc = Sf[wc], vy = Wc.toLowerCase(), dy = Wc[0].toUpperCase() + Wc.slice(1);
    Bt(
      vy,
      "on" + dy
    );
  }
  Bt(Cs, "onAnimationEnd"), Bt(Rs, "onAnimationIteration"), Bt(ps, "onAnimationStart"), Bt("dblclick", "onDoubleClick"), Bt("focusin", "onFocus"), Bt("focusout", "onBlur"), Bt(zm, "onTransitionRun"), Bt(Om, "onTransitionStart"), Bt(_m, "onTransitionCancel"), Bt(Hs, "onTransitionEnd"), _a("onMouseEnter", ["mouseout", "mouseover"]), _a("onMouseLeave", ["mouseout", "mouseover"]), _a("onPointerEnter", ["pointerout", "pointerover"]), _a("onPointerLeave", ["pointerout", "pointerover"]), Iu(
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
  ), my = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(We)
  );
  function nv(l, t) {
    t = (t & 4) !== 0;
    for (var u = 0; u < l.length; u++) {
      var a = l[u], e = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var f = a[i], c = f.instance, m = f.currentTarget;
            if (f = f.listener, c !== n && e.isPropagationStopped())
              break l;
            n = f, e.currentTarget = m;
            try {
              n(e);
            } catch (g) {
              Mn(g);
            }
            e.currentTarget = null, n = c;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (f = a[i], c = f.instance, m = f.currentTarget, f = f.listener, c !== n && e.isPropagationStopped())
              break l;
            n = f, e.currentTarget = m;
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
  function k(l, t) {
    var u = t[Lo];
    u === void 0 && (u = t[Lo] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    u.has(a) || (iv(t, l, 2, !1), u.add(a));
  }
  function $c(l, t, u) {
    var a = 0;
    t && (a |= 4), iv(
      u,
      l,
      a,
      t
    );
  }
  var Ai = "_reactListening" + Math.random().toString(36).slice(2);
  function Fc(l) {
    if (!l[Ai]) {
      l[Ai] = !0, wo.forEach(function(u) {
        u !== "selectionchange" && (my.has(u) || $c(u, !1, l), $c(u, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Ai] || (t[Ai] = !0, $c("selectionchange", !1, t));
    }
  }
  function iv(l, t, u, a) {
    switch ($v(t)) {
      case 2:
        var e = ih;
        break;
      case 8:
        e = fh;
        break;
      default:
        e = go;
    }
    u = e.bind(
      null,
      t,
      u,
      l
    ), e = void 0, !af || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (e = !0), a ? e !== void 0 ? l.addEventListener(t, u, {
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
        var i = a.tag;
        if (i === 3 || i === 4) {
          var f = a.stateNode.containerInfo;
          if (f === e) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var c = i.tag;
              if ((c === 3 || c === 4) && i.stateNode.containerInfo === e)
                return;
              i = i.return;
            }
          for (; f !== null; ) {
            if (i = ku(f), i === null) return;
            if (c = i.tag, c === 5 || c === 6 || c === 26 || c === 27) {
              a = n = i;
              continue l;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    is(function() {
      var m = n, g = tf(u), T = [];
      l: {
        var r = js.get(l);
        if (r !== void 0) {
          var h = Nn, _ = l;
          switch (l) {
            case "keypress":
              if (On(u) === 0) break l;
            case "keydown":
            case "keyup":
              h = Id;
              break;
            case "focusin":
              _ = "focus", h = cf;
              break;
            case "focusout":
              _ = "blur", h = cf;
              break;
            case "beforeblur":
            case "afterblur":
              h = cf;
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
              h = Xd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              h = am;
              break;
            case Cs:
            case Rs:
            case ps:
              h = Vd;
              break;
            case Hs:
              h = nm;
              break;
            case "scroll":
            case "scrollend":
              h = Bd;
              break;
            case "wheel":
              h = fm;
              break;
            case "copy":
            case "cut":
            case "paste":
              h = Kd;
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
              h = tm;
              break;
            case "toggle":
            case "beforetoggle":
              h = om;
          }
          var C = (t & 4) !== 0, K = !C && (l === "scroll" || l === "scrollend"), v = C ? r !== null ? r + "Capture" : null : r;
          C = [];
          for (var o = m, y; o !== null; ) {
            var b = o;
            if (y = b.stateNode, b = b.tag, b !== 5 && b !== 26 && b !== 27 || y === null || v === null || (b = he(o, v), b != null && C.push(
              $e(o, b, y)
            )), K) break;
            o = o.return;
          }
          0 < C.length && (r = new h(
            r,
            _,
            null,
            u,
            g
          ), T.push({ event: r, listeners: C }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (h = l === "mouseover" || l === "pointerover", r = l === "mouseout" || l === "pointerout", h && u !== lf && (_ = u.relatedTarget || u.fromElement) && (ku(_) || _[Ea]))
            break l;
          (r || h) && (_ = g.window === g ? g : (h = g.ownerDocument) ? h.defaultView || h.parentWindow : window, r ? (h = u.relatedTarget || u.toElement, r = m, h = h ? ku(h) : null, h !== null && (K = J(h), C = h.tag, h !== K || C !== 5 && C !== 27 && C !== 6) && (h = null)) : (r = null, h = m), r !== h && (C = os, b = "onMouseLeave", v = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (C = rs, b = "onPointerLeave", v = "onPointerEnter", o = "pointer"), K = r == null ? _ : ye(r), y = h == null ? _ : ye(h), _ = new C(
            b,
            o + "leave",
            r,
            u,
            g
          ), _.target = K, _.relatedTarget = y, b = null, ku(g) === m && (C = new C(
            v,
            o + "enter",
            h,
            u,
            g
          ), C.target = y, C.relatedTarget = K, b = C), K = b, C = r && h ? lt(
            r,
            h,
            yy
          ) : null, r !== null && fv(
            T,
            _,
            r,
            C,
            !1
          ), h !== null && K !== null && fv(
            T,
            K,
            h,
            C,
            !0
          )));
        }
        l: {
          if (r = m ? ye(m) : window, h = r.nodeName && r.nodeName.toLowerCase(), h === "select" || h === "input" && r.type === "file")
            var M = bs;
          else if (gs(r))
            if (Ts)
              M = bm;
            else {
              M = gm;
              var P = hm;
            }
          else
            h = r.nodeName, !h || h.toLowerCase() !== "input" || r.type !== "checkbox" && r.type !== "radio" ? m && Pi(m.elementType) && (M = bs) : M = Sm;
          if (M && (M = M(l, m))) {
            Ss(
              T,
              M,
              u,
              g
            );
            break l;
          }
          P && P(l, r, m);
        }
        switch (P = m ? ye(m) : window, l) {
          case "focusin":
            (gs(P) || P.contentEditable === "true") && (Ca = P, yf = m, _e = null);
            break;
          case "focusout":
            _e = yf = Ca = null;
            break;
          case "mousedown":
            hf = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            hf = !1, Ms(T, u, g);
            break;
          case "selectionchange":
            if (Em) break;
          case "keydown":
          case "keyup":
            Ms(T, u, g);
        }
        var p;
        if (sf)
          l: {
            switch (l) {
              case "compositionstart":
                var Y = "onCompositionStart";
                break l;
              case "compositionend":
                Y = "onCompositionEnd";
                break l;
              case "compositionupdate":
                Y = "onCompositionUpdate";
                break l;
            }
            Y = void 0;
          }
        else
          Ua ? ys(l, u) && (Y = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (Y = "onCompositionStart");
        Y && (vs && u.locale !== "ko" && (Ua || Y !== "onCompositionStart" ? Y === "onCompositionEnd" && Ua && (p = fs()) : (Ou = g, ef = "value" in Ou ? Ou.value : Ou.textContent, Ua = !0)), P = Di(m, Y), 0 < P.length && (Y = new ss(
          Y,
          l,
          null,
          u,
          g
        ), T.push({ event: Y, listeners: P }), p ? Y.data = p : (p = hs(u), p !== null && (Y.data = p)))), (p = rm ? vm(l, u) : dm(l, u)) && (Y = Di(m, "onBeforeInput"), 0 < Y.length && (P = new ss(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          g
        ), T.push({
          event: P,
          listeners: Y
        }), P.data = p)), ry(
          T,
          l,
          m,
          u,
          g
        );
      }
      nv(T, t);
    });
  }
  function $e(l, t, u) {
    return {
      instance: l,
      listener: t,
      currentTarget: u
    };
  }
  function Di(l, t) {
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
  function yy(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function fv(l, t, u, a, e) {
    for (var n = t._reactName, i = []; u !== null && u !== a; ) {
      var f = u, c = f.alternate, m = f.stateNode;
      if (f = f.tag, c !== null && c === a) break;
      f !== 5 && f !== 26 && f !== 27 || m === null || (c = m, e ? (m = he(u, n), m != null && i.unshift(
        $e(u, m, c)
      )) : e || (m = he(u, n), m != null && i.push(
        $e(u, m, c)
      ))), u = u.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var hy = /\r\n?/g, gy = /\u0000|\uFFFD/g;
  function cv(l) {
    return (typeof l == "string" ? l : "" + l).replace(hy, `
`).replace(gy, "");
  }
  function ov(l, t) {
    return t = cv(t), cv(l) === t;
  }
  function hl(l, t, u, a, e, n) {
    switch (u) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Aa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Aa(l, "" + a);
        else return;
        break;
      case "className":
        Tn(l, "class", a);
        break;
      case "tabIndex":
        Tn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Tn(l, u, a);
        break;
      case "style":
        es(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          Tn(l, "data", a);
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
        a = En(a), l.setAttribute(u, a);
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
          typeof n == "function" && (u === "formAction" ? (t !== "input" && hl(l, t, "name", e.name, e, null), hl(
            l,
            t,
            "formEncType",
            e.formEncType,
            e,
            null
          ), hl(
            l,
            t,
            "formMethod",
            e.formMethod,
            e,
            null
          ), hl(
            l,
            t,
            "formTarget",
            e.formTarget,
            e,
            null
          )) : (hl(l, t, "encType", e.encType, e, null), hl(l, t, "method", e.method, e, null), hl(l, t, "target", e.target, e, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(u);
          break;
        }
        a = En(a), l.setAttribute(u, a);
        break;
      case "onClick":
        a != null && (l.onclick = Jt);
        return;
      case "onScroll":
        a != null && k("scroll", l);
        return;
      case "onScrollEnd":
        a != null && k("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(d(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(d(60));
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
        u = En(a), l.setAttributeNS(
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
        k("beforetoggle", l), k("toggle", l), bn(l, "popover", a);
        break;
      case "xlinkActuate":
        iu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        iu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        iu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        iu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        iu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        iu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        iu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        iu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        iu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        bn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N")
          u = qd.get(u) || u, bn(l, u, a);
        else return;
    }
    nl = !0;
  }
  function Ic(l, t, u, a, e, n) {
    switch (u) {
      case "style":
        es(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(d(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(d(60));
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
        a != null && k("scroll", l);
        return;
      case "onScrollEnd":
        a != null && k("scrollend", l);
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
        if (!Wo.hasOwnProperty(u))
          l: {
            if (u[0] === "o" && u[1] === "n" && (e = u.endsWith("Capture"), n = u.slice(2, e ? u.length - 7 : void 0), t = l[ct] || null, t = t != null ? t[u] : null, typeof t == "function" && l.removeEventListener(n, t, e), typeof a == "function")) {
              typeof t != "function" && t !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, a, e);
              break l;
            }
            nl = !0, u in l ? l[u] = a : a === !0 ? l.setAttribute(u, "") : bn(l, u, a);
          }
        return;
    }
    nl = !0;
  }
  function kl(l, t, u) {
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
        k("error", l), k("load", l);
        var a = !1, e = !1, n;
        for (n in u)
          if (u.hasOwnProperty(n)) {
            var i = u[n];
            if (i != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  e = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(d(137, t));
                default:
                  hl(l, t, n, i, u, null);
              }
          }
        e && hl(l, t, "srcSet", u.srcSet, u, null), a && hl(l, t, "src", u.src, u, null);
        return;
      case "input":
        k("invalid", l);
        var f = n = i = e = null, c = null, m = null;
        for (a in u)
          if (u.hasOwnProperty(a)) {
            var g = u[a];
            if (g != null)
              switch (a) {
                case "name":
                  e = g;
                  break;
                case "type":
                  i = g;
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
                  f = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null)
                    throw Error(d(137, t));
                  break;
                default:
                  hl(l, t, a, g, u, null);
              }
          }
        ls(
          l,
          n,
          f,
          c,
          m,
          i,
          e,
          !1
        );
        return;
      case "select":
        k("invalid", l), a = i = n = null;
        for (e in u)
          if (u.hasOwnProperty(e) && (f = u[e], f != null))
            switch (e) {
              case "value":
                n = f;
                break;
              case "defaultValue":
                i = f;
                break;
              case "multiple":
                a = f;
              default:
                hl(l, t, e, f, u, null);
            }
        t = n, u = i, l.multiple = !!a, t != null ? Na(l, !!a, t, !1) : u != null && Na(l, !!a, u, !0);
        return;
      case "textarea":
        k("invalid", l), n = e = a = null;
        for (i in u)
          if (u.hasOwnProperty(i) && (f = u[i], f != null))
            switch (i) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                e = f;
                break;
              case "children":
                n = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(d(91));
                break;
              default:
                hl(l, t, i, f, u, null);
            }
        us(l, a, e, n);
        return;
      case "option":
        for (c in u)
          u.hasOwnProperty(c) && (a = u[c], a != null) && (c === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : hl(l, t, c, a, u, null));
        return;
      case "dialog":
        k("beforetoggle", l), k("toggle", l), k("cancel", l), k("close", l);
        break;
      case "iframe":
      case "object":
        k("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < We.length; a++)
          k(We[a], l);
        break;
      case "image":
        k("error", l), k("load", l);
        break;
      case "details":
        k("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        k("error", l), k("load", l);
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
                throw Error(d(137, t));
              default:
                hl(l, t, m, a, u, null);
            }
        return;
      default:
        if (Pi(t)) {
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
    for (f in u)
      u.hasOwnProperty(f) && (a = u[f], a != null && hl(l, t, f, a, u, null));
  }
  var Sy = {};
  function by(l, t, u, a) {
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
        var e = null, n = null, i = null, f = null, c = null, m = null, g = null;
        for (h in u) {
          var T = u[h];
          if (u.hasOwnProperty(h) && T != null)
            switch (h) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                c = T;
              default:
                a.hasOwnProperty(h) || hl(l, t, h, null, a, T);
            }
        }
        for (var r in a) {
          var h = a[r];
          if (T = u[r], a.hasOwnProperty(r) && (h != null || T != null))
            switch (r) {
              case "type":
                h !== T && (nl = !0), n = h;
                break;
              case "name":
                h !== T && (nl = !0), e = h;
                break;
              case "checked":
                h !== T && (nl = !0), m = h;
                break;
              case "defaultChecked":
                h !== T && (nl = !0), g = h;
                break;
              case "value":
                h !== T && (nl = !0), i = h;
                break;
              case "defaultValue":
                h !== T && (nl = !0), f = h;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(d(137, t));
                break;
              default:
                h !== T && hl(
                  l,
                  t,
                  r,
                  h,
                  a,
                  T
                );
            }
        }
        ki(
          l,
          i,
          f,
          c,
          m,
          g,
          n,
          e
        );
        return;
      case "select":
        h = i = f = r = null;
        for (n in u)
          if (c = u[n], u.hasOwnProperty(n) && c != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                h = c;
              default:
                a.hasOwnProperty(n) || hl(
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
                n !== c && (nl = !0), r = n;
                break;
              case "defaultValue":
                n !== c && (nl = !0), f = n;
                break;
              case "multiple":
                n !== c && (nl = !0), i = n;
              default:
                n !== c && hl(
                  l,
                  t,
                  e,
                  n,
                  a,
                  c
                );
            }
        t = f, u = i, a = h, r != null ? Na(l, !!u, r, !1) : !!a != !!u && (t != null ? Na(l, !!u, t, !0) : Na(l, !!u, u ? [] : "", !1));
        return;
      case "textarea":
        h = r = null;
        for (f in u)
          if (e = u[f], u.hasOwnProperty(f) && e != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                hl(l, t, f, null, a, e);
            }
        for (i in a)
          if (e = a[i], n = u[i], a.hasOwnProperty(i) && (e != null || n != null))
            switch (i) {
              case "value":
                e !== n && (nl = !0), r = e;
                break;
              case "defaultValue":
                e !== n && (nl = !0), h = e;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (e != null) throw Error(d(91));
                break;
              default:
                e !== n && hl(l, t, i, e, a, n);
            }
        ts(l, r, h);
        return;
      case "option":
        for (var _ in u)
          r = u[_], u.hasOwnProperty(_) && r != null && !a.hasOwnProperty(_) && (_ === "selected" ? l.selected = !1 : hl(
            l,
            t,
            _,
            null,
            a,
            r
          ));
        for (c in a)
          r = a[c], h = u[c], a.hasOwnProperty(c) && r !== h && (r != null || h != null) && (c === "selected" ? (r !== h && (nl = !0), l.selected = r && typeof r != "function" && typeof r != "symbol") : hl(
            l,
            t,
            c,
            r,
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
        for (var C in u)
          r = u[C], u.hasOwnProperty(C) && r != null && !a.hasOwnProperty(C) && hl(l, t, C, null, a, r);
        for (m in a)
          if (r = a[m], h = u[m], a.hasOwnProperty(m) && r !== h && (r != null || h != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (r != null)
                  throw Error(d(137, t));
                break;
              default:
                hl(
                  l,
                  t,
                  m,
                  r,
                  a,
                  h
                );
            }
        return;
      default:
        if (Pi(t)) {
          for (var K in u)
            r = u[K], u.hasOwnProperty(K) && r !== void 0 && !a.hasOwnProperty(K) && Ic(
              l,
              t,
              K,
              void 0,
              a,
              r
            );
          for (g in a)
            r = a[g], h = u[g], !a.hasOwnProperty(g) || r === h || r === void 0 && h === void 0 || Ic(
              l,
              t,
              g,
              r,
              a,
              h
            );
          return;
        }
    }
    for (var v in u)
      r = u[v], u.hasOwnProperty(v) && r != null && !a.hasOwnProperty(v) && hl(l, t, v, null, a, r);
    for (T in a)
      r = a[T], h = u[T], !a.hasOwnProperty(T) || r === h || r == null && h == null || hl(l, t, T, r, a, h);
  }
  function sv(l) {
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
  function Ty() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, u = performance.getEntriesByType("resource"), a = 0; a < u.length; a++) {
        var e = u[a], n = e.transferSize, i = e.initiatorType, f = e.duration;
        if (n && f && sv(i)) {
          for (i = 0, f = e.responseEnd, a += 1; a < u.length; a++) {
            var c = u[a], m = c.startTime;
            if (m > f) break;
            var g = c.transferSize, T = c.initiatorType;
            g && sv(T) && (c = c.responseEnd, i += g * (c < f ? 1 : (f - m) / (c - m)));
          }
          if (--a, t += 8 * (n + i) / (e.duration / 1e3), l++, 10 < l) break;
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
  function rv(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function vv(l, t) {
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
  function dv(l, t, u, a) {
    return u = Fe(
      u
    ).createElement(l), u[Jl] = a, u[ct] = t, kl(u, l, t), Xl(u), u;
  }
  function to(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var uo = null;
  function Ey() {
    var l = window.event;
    return l && l.type === "popstate" ? l === uo ? !1 : (uo = l, !0) : (uo = null, !1);
  }
  var ao = typeof setTimeout == "function" ? setTimeout : void 0, zy = typeof clearTimeout == "function" ? clearTimeout : void 0, mv = typeof Promise == "function" ? Promise : void 0, yv = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ao, Oy = typeof queueMicrotask == "function" ? queueMicrotask : typeof mv < "u" ? function(l) {
    return mv.resolve(null).then(l).catch(_y);
  } : ao;
  function _y(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Vu(l) {
    return l === "head";
  }
  function hv(l, t) {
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
          ro(
            l.ownerDocument.documentElement
          );
        else if (u === "head") {
          u = l.ownerDocument.head, ro(u);
          for (var n = u.firstChild; n; ) {
            var i = n.nextSibling, f = n.nodeName;
            n[me] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || u.removeChild(n), n = i;
          }
        } else
          u === "body" && ro(l.ownerDocument.body);
      u = e;
    } while (u);
    oe(t);
  }
  function gv(l, t) {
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
  function Sv(l, t, u) {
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
  function bv(l, t) {
    l = l.style, t = t.style;
    var u = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), u = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (u = t.display, l.display = u == null || typeof u == "boolean" ? "" : u, u = t.margin, u != null ? l.margin = u : (u = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = u == null || typeof u == "boolean" ? "" : u, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Ny(l, t, u) {
    return u = u.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= u.innerHeight && l.left <= u.innerWidth
    };
  }
  function eo(l) {
    var t = l.getBoundingClientRect(), u = getComputedStyle(l);
    return Ny(t, u, l);
  }
  function Ay(l) {
    return l.documentElement.clientHeight;
  }
  function Dy(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function My(l, t, u, a, e, n, i, f, c) {
    var m = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var g = m.startViewTransition({
        update: function() {
          var r = m.defaultView, h = r.navigation && r.navigation.transition, _ = m.fonts.status;
          a();
          var C = [];
          if (_ === "loaded" && (Ay(m), m.fonts.status === "loading" && C.push(m.fonts.ready)), _ = C.length, l !== null)
            for (var K = l.suspenseyImages, v = 0, o = 0; o < K.length; o++) {
              var y = K[o];
              if (!y.complete) {
                var b = y.getBoundingClientRect();
                if (0 < b.bottom && 0 < b.right && b.top < r.innerHeight && b.left < r.innerWidth) {
                  if (v += Xv(y), v > Ci) {
                    C.length = _;
                    break;
                  }
                  y = new Promise(
                    Dy.bind(y)
                  ), C.push(y);
                }
              }
            }
          if (0 < C.length)
            return r = Promise.race([
              Promise.all(C),
              new Promise(function(M) {
                return setTimeout(M, 500);
              })
            ]).then(e, e), (h ? Promise.allSettled([h.finished, r]) : r).then(n, n);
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
      var T = [];
      return g.ready.then(
        function() {
          for (var r = m.documentElement.getAnimations({
            subtree: !0
          }), h = 0; h < r.length; h++) {
            var _ = r[h], C = _.effect, K = C.pseudoElement;
            if (K != null && K.startsWith("::view-transition")) {
              T.push(_), _ = C.getKeyframes();
              for (var v = K = void 0, o = !0, y = 0; y < _.length; y++) {
                var b = _[y], M = b.width;
                if (K === void 0) K = M;
                else if (K !== M) {
                  o = !1;
                  break;
                }
                if (M = b.height, v === void 0) v = M;
                else if (v !== M) {
                  o = !1;
                  break;
                }
                delete b.width, delete b.height, b.transform === "none" && delete b.transform;
              }
              o && K !== void 0 && v !== void 0 && (C.setKeyframes(_), o = getComputedStyle(
                C.target,
                C.pseudoElement
              ), o.width !== K || o.height !== v) && (o = _[0], o.width = K, o.height = v, o = _[_.length - 1], o.width = K, o.height = v, C.setKeyframes(_));
            }
          }
          i();
        },
        function(r) {
          m.__reactViewTransition === g && (m.__reactViewTransition = null);
          try {
            typeof r == "object" && r !== null && r.name === "InvalidStateError" && (r.message === "View transition was skipped because document visibility state is hidden." || r.message === "Skipping view transition because document visibility state has become hidden." || r.message === "Skipping view transition because viewport size changed." || r.message === "Transition was aborted because of invalid state") && (r = null), r !== null && c(r);
          } finally {
            a(), e(), i();
          }
        }
      ), g.finished.finally(function() {
        for (var r = 0; r < T.length; r++)
          T[r].cancel();
        m.__reactViewTransition === g && (m.__reactViewTransition = null), f();
      }), g;
    } catch {
      return a(), e(), i(), null;
    }
  }
  function Sa(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  Sa.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : W({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, Sa.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, u = l.getAnimations({ subtree: !0 }), a = [], e = 0; e < u.length; e++) {
      var n = u[e].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(u[e]);
    }
    return a;
  }, Sa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Tv(l) {
    return {
      name: l,
      group: new Sa("group", l),
      imagePair: new Sa("image-pair", l),
      old: new Sa("old", l),
      new: new Sa("new", l)
    };
  }
  function _t(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  _t.prototype.addEventListener = function(l, t, u) {
    var a = null, e = null;
    if (!(u != null && typeof u != "boolean" && (a = u.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (zv(n, l, t, u) === -1) {
        var i = this, f = t;
        u != null && typeof u != "boolean" && u.once === !0 && (f = function(c) {
          i.removeEventListener(
            l,
            t,
            u
          ), typeof t == "function" ? t.call(this, c) : t.handleEvent(c);
        }), a !== null && (e = i.removeEventListener.bind(
          i,
          l,
          t,
          u
        ), a.addEventListener("abort", e, { once: !0 }), e = a.removeEventListener.bind(a, "abort", e)), a = ae(u), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: u,
          attachedListener: f,
          cleanup: e
        }), S(
          this._fragmentFiber.child,
          !1,
          Uy,
          l,
          f,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function Uy(l, t, u, a) {
    return dl(l).addEventListener(
      t,
      u,
      a
    ), !1;
  }
  _t.prototype.removeEventListener = function(l, t, u) {
    var a = this._eventListeners;
    if (a !== null && (t = zv(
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
        Cy,
        l,
        u,
        e
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function Cy(l, t, u, a) {
    return dl(l).removeEventListener(
      t,
      u,
      a
    ), !1;
  }
  function ae(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Ev(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function zv(l, t, u, a) {
    if (l.length === 0) return -1;
    a = Ev(a);
    for (var e = 0; e < l.length; e++) {
      var n = l[e];
      if (n.type === t && n.listener === u && Ev(n.optionsOrUseCapture) === a)
        return e;
    }
    return -1;
  }
  _t.prototype.dispatchEvent = function(l) {
    var t = H(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = dl(t);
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
  }, _t.prototype.focus = function(l) {
    S(
      this._fragmentFiber.child,
      !0,
      Ov,
      l,
      void 0,
      void 0
    );
  };
  function Ov(l, t) {
    return l.tag === 6 ? !1 : (l = dl(l), Zy(l, t));
  }
  _t.prototype.focusLast = function(l) {
    var t = [];
    S(
      this._fragmentFiber.child,
      !0,
      no,
      t,
      void 0,
      void 0
    );
    for (var u = t.length - 1; 0 <= u && !Ov(t[u], l); u--) ;
  };
  function no(l, t) {
    return t.push(l), !1;
  }
  _t.prototype.blur = function() {
    var l = H(
      this._fragmentFiber
    );
    l !== null && (l = dl(l), l = Fe(l).activeElement, l !== null && S(
      this._fragmentFiber.child,
      !1,
      Ry,
      l,
      void 0,
      void 0
    ));
  };
  function Ry(l, t) {
    return l.tag === 6 ? !1 : (l = dl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  _t.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), S(
      this._fragmentFiber.child,
      !1,
      py,
      l,
      void 0,
      void 0
    );
  };
  function py(l, t) {
    return l.tag === 6 || (l = dl(l), t.observe(l)), !1;
  }
  _t.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), S(
        this._fragmentFiber.child,
        !1,
        Hy,
        l,
        void 0,
        void 0
      );
      for (var u = t = 0; u < Vt.length; u++) {
        var a = Vt[u];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Vt[t++] = a;
      }
      Vt.length = t;
    }
  };
  function Hy(l, t) {
    return l.tag === 6 || (l = dl(l), t.unobserve(l)), !1;
  }
  var Vt = [], io = !1;
  function jy(l, t, u) {
    Vt.push({
      fragmentInstance: l,
      observer: t,
      instance: u
    }), io || (io = !0, Vy(function() {
      io = !1;
      var a = Vt;
      Vt = [];
      for (var e = 0; e < a.length; e++) {
        var n = a[e];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  _t.prototype.getClientRects = function() {
    var l = [];
    return S(
      this._fragmentFiber.child,
      !1,
      xy,
      l,
      void 0,
      void 0
    ), l;
  };
  function xy(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var u = l.ownerDocument.createRange();
      u.selectNodeContents(l), t.push.apply(t, u.getClientRects());
    } else
      l = dl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  _t.prototype.getRootNode = function(l) {
    var t = H(
      this._fragmentFiber
    );
    return t === null ? this : dl(t).getRootNode(l);
  }, _t.prototype.compareDocumentPosition = function(l) {
    var t = H(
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
    var a = dl(t);
    if (u.length === 0) {
      if (u = a, _l(this._fragmentFiber)) {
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
      return u === l ? e = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = Yl(t)[1], u === null ? e = Node.DOCUMENT_POSITION_PRECEDING : (l = dl(u).compareDocumentPosition(
        l
      ), e = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), e |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = dl(u[0]), e = dl(u[u.length - 1]);
    var n = _l(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), f = e.compareDocumentPosition(l), c = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && e === l || c || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && e === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || qy(
      t,
      this._fragmentFiber,
      u[0],
      u[u.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function qy(l, t, u, a, e) {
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
        for (n = t, t = H(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === u) && (t = lt(
      u,
      n,
      At
    ), t === null ? t = !1 : (S(
      t,
      !0,
      Nt,
      n,
      u
    ), n = ut, ut = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = lt(
      a,
      n,
      At
    ), t === null ? t = !1 : (S(
      t,
      !0,
      Dl,
      n,
      a
    ), n = ut, Bl = ut = null, t = n !== null)), t) : !1;
  }
  function _v(l, t) {
    var u = l.ownerDocument.createRange();
    u.selectNodeContents(l), l = u.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  _t.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(d(566));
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
      var a = Yl(
        this._fragmentFiber
      );
      if (a = u ? a[1] || a[0] || H(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = dl(a), _v(l, u);
        return;
      }
      if (a = dl(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          u = "host" in a ? a.host : null, u !== null && u.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = u ? t.length - 1 : 0; a !== (u ? -1 : t.length); ) {
      var e = t[a];
      e.tag === 6 ? (e = dl(e), _v(e, u)) : dl(e).scrollIntoView(l), a += u ? -1 : 1;
    }
  };
  function Yy(l, t) {
    return l = dl(l), Nv(l, t), !1;
  }
  function Nv(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Av(l, t) {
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
      for (var i = 0, f = 0; f < Vt.length; f++) {
        var c = Vt[f];
        (c.fragmentInstance !== t || c.observer !== n || c.instance !== l) && (Vt[i++] = c);
      }
      Vt.length = i, n.observe(l);
    }), Nv(l, t));
  }
  function By(l, t) {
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
      typeof n.rootMargin == "string" ? jy(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function fo(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var u = t;
      switch (t = t.nextSibling, u.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          fo(u), Sn(u);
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
  function Gy(l, t, u, a) {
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
      if (l = xt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Xy(l, t, u) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = xt(l.nextSibling), l === null)) return null;
    return l;
  }
  function Dv(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = xt(l.nextSibling), l === null)) return null;
    return l;
  }
  function co(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function oo(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Qy(l, t) {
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
  function xt(l) {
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
  function Mv(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "/$" || u === "/&") {
          if (t === 0)
            return xt(l.nextSibling);
          t--;
        } else
          u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Uv(l) {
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
  function Zy(l, t) {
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
  function Vy(l) {
    yv(function() {
      yv(function(t) {
        return l(t);
      });
    });
  }
  function Cv(l, t, u) {
    switch (t = Fe(u), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(d(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(d(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(d(454));
        return l;
      default:
        throw Error(d(451));
    }
  }
  function Rv(l, t, u) {
    for (var a in u) {
      var e = u[a];
      u.hasOwnProperty(a) && e != null && hl(l, t, a, null, Sy, e);
    }
    u.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Jt && (l.onclick = null), Sn(l);
  }
  function ro(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Sn(l);
  }
  var qt = /* @__PURE__ */ new Map(), pv = /* @__PURE__ */ new Set();
  function ke(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var bu = Q.d;
  Q.d = {
    f: Ly,
    r: Ky,
    D: Jy,
    C: wy,
    L: Wy,
    m: $y,
    X: ky,
    S: Fy,
    M: Iy
  };
  function Ly() {
    var l = bu.f(), t = Ei();
    return l || t;
  }
  function Ky(l) {
    var t = za(l);
    t !== null && t.tag === 5 && t.type === "form" ? jr(t) : bu.r(l);
  }
  var ee = typeof document > "u" ? null : document;
  function Hv(l, t, u) {
    var a = ee;
    if (a && typeof t == "string" && t) {
      var e = Mt(t);
      e = 'link[rel="' + l + '"][href="' + e + '"]', typeof u == "string" && (e += '[crossorigin="' + u + '"]'), pv.has(e) || (pv.add(e), l = { rel: l, crossOrigin: u, href: t }, a.querySelector(e) === null && (t = a.createElement("link"), kl(t, "link", l), Xl(t), a.head.appendChild(t)));
    }
  }
  function Jy(l) {
    bu.D(l), Hv("dns-prefetch", l, null);
  }
  function wy(l, t) {
    bu.C(l, t), Hv("preconnect", l, t);
  }
  function Wy(l, t, u) {
    bu.L(l, t, u);
    var a = ee;
    if (a && l && t) {
      var e = 'link[rel="preload"][as="' + Mt(t) + '"]';
      t === "image" && u && u.imageSrcSet ? (e += '[imagesrcset="' + Mt(
        u.imageSrcSet
      ) + '"]', typeof u.imageSizes == "string" && (e += '[imagesizes="' + Mt(
        u.imageSizes
      ) + '"]')) : e += '[href="' + Mt(l) + '"]';
      var n = e;
      switch (t) {
        case "style":
          n = ne(l);
          break;
        case "script":
          n = ie(l);
      }
      if (!(qt.has(n) || (l = W(
        {
          rel: "preload",
          href: t === "image" && u && u.imageSrcSet ? void 0 : l,
          as: t
        },
        u
      ), qt.set(n, l), a.querySelector(e) !== null || t === "style" && a.querySelector(Ie(n)) || t === "script" && a.querySelector(Pe(n))))) {
        var i = a.createElement("link");
        kl(i, "link", l), t === "style" && (i[gn] = !0, i.onload = i.onerror = function() {
          Jo(i);
        }), Xl(i), a.head.appendChild(i);
      }
    }
  }
  function $y(l, t) {
    bu.m(l, t);
    var u = ee;
    if (u && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", e = 'link[rel="modulepreload"][as="' + Mt(a) + '"][href="' + Mt(l) + '"]', n = e;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = ie(l);
      }
      if (!qt.has(n) && (l = W({ rel: "modulepreload", href: l }, t), qt.set(n, l), u.querySelector(e) === null)) {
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
        a = u.createElement("link"), kl(a, "link", l), Xl(a), u.head.appendChild(a);
      }
    }
  }
  function Fy(l, t, u) {
    bu.S(l, t, u);
    var a = ee;
    if (a && l) {
      var e = Oa(a).hoistableStyles, n = ne(l);
      t = t || "default";
      var i = e.get(n);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = a.querySelector(
          Ie(n)
        ))
          f.loading = 5;
        else {
          l = W(
            { rel: "stylesheet", href: l, "data-precedence": t },
            u
          ), (u = qt.get(n)) && vo(l, u);
          var c = i = a.createElement("link");
          Xl(c), kl(c, "link", l), c._p = new Promise(function(m, g) {
            c.onload = m, c.onerror = g;
          }), c.addEventListener("load", function() {
            f.loading |= 1;
          }), c.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Mi(i, t, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: f
        }, e.set(n, i);
      }
    }
  }
  function ky(l, t) {
    bu.X(l, t);
    var u = ee;
    if (u && l) {
      var a = Oa(u).hoistableScripts, e = ie(l), n = a.get(e);
      n || (n = u.querySelector(Pe(e)), n || (l = W({ src: l, async: !0 }, t), (t = qt.get(e)) && mo(l, t), n = u.createElement("script"), Xl(n), kl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function Iy(l, t) {
    bu.M(l, t);
    var u = ee;
    if (u && l) {
      var a = Oa(u).hoistableScripts, e = ie(l), n = a.get(e);
      n || (n = u.querySelector(Pe(e)), n || (l = W({ src: l, async: !0, type: "module" }, t), (t = qt.get(e)) && mo(l, t), n = u.createElement("script"), Xl(n), kl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function jv(l, t, u, a) {
    var e = (e = Tu.current) ? ke(e) : null;
    if (!e) throw Error(d(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof u.precedence == "string" && typeof u.href == "string" ? (u = ne(u.href), t = Oa(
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
          var n = Oa(
            e
          ).hoistableStyles, i = n.get(l);
          if (i || (e = e.ownerDocument || e, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = e.querySelector(
            Ie(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = qt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, qt.set(l, n)), Py(
            e,
            l,
            n,
            i.state
          ))), t && a === null)
            throw Error(d(528, ""));
          return i;
        }
        if (t && a !== null)
          throw Error(d(529, ""));
        return null;
      case "script":
        return t = u.async, u = u.src, typeof u == "string" && t && typeof t != "function" && typeof t != "symbol" ? (u = ie(u), t = Oa(
          e
        ).hoistableScripts, a = t.get(u), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(d(444, l));
    }
  }
  function ne(l) {
    return 'href="' + Mt(l) + '"';
  }
  function Ie(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function xv(l) {
    return W({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Py(l, t, u, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[gn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[gn] = !0, t.onload = t.onerror = Jo.bind(null, t), kl(t, "link", u), Xl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function ie(l) {
    return '[src="' + Mt(l) + '"]';
  }
  function Pe(l) {
    return "script[async]" + l;
  }
  function qv(l, t, u) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + Mt(u.href) + '"]'
          );
          if (a)
            return t.instance = a, Xl(a), a;
          var e = W({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Xl(a), kl(a, "style", e), Mi(a, u.precedence, l), t.instance = a;
        case "stylesheet":
          e = ne(u.href);
          var n = l.querySelector(
            Ie(e)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Xl(n), n;
          a = xv(u), (e = qt.get(e)) && vo(a, e), n = (l.ownerDocument || l).createElement("link"), Xl(n);
          var i = n;
          return i._p = new Promise(function(f, c) {
            i.onload = f, i.onerror = c;
          }), kl(n, "link", a), t.state.loading |= 4, Mi(n, u.precedence, l), t.instance = n;
        case "script":
          return n = ie(u.src), (e = l.querySelector(
            Pe(n)
          )) ? (t.instance = e, Xl(e), e) : (a = u, (e = qt.get(n)) && (a = W({}, u), mo(a, e)), l = l.ownerDocument || l, e = l.createElement("script"), Xl(e), kl(e, "link", a), l.head.appendChild(e), t.instance = e);
        case "void":
          return null;
        default:
          throw Error(d(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Mi(a, u.precedence, l));
    return t.instance;
  }
  function Mi(l, t, u) {
    for (var a = u.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), e = a.length ? a[a.length - 1] : null, n = e, i = 0; i < a.length; i++) {
      var f = a[i];
      if (f.dataset.precedence === t) n = f;
      else if (n !== e) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = u.nodeType === 9 ? u.head : u, t.insertBefore(l, t.firstChild));
  }
  function vo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function mo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Ui = null;
  function Yv(l, t, u) {
    if (Ui === null) {
      var a = /* @__PURE__ */ new Map(), e = Ui = /* @__PURE__ */ new Map();
      e.set(u, a);
    } else
      e = Ui, a = e.get(u), a || (a = /* @__PURE__ */ new Map(), e.set(u, a));
    if (a.has(l)) return a;
    for (a.set(l, null), u = u.getElementsByTagName(l), e = 0; e < u.length; e++) {
      var n = u[e];
      if (!(n[me] || n[Jl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var f = a.get(i);
        f ? f.push(n) : a.set(i, [n]);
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
  function lh(l, t, u) {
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
  function Bv(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Gv(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Xv(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Qv(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Xv(t), l.suspenseyImages.push(t)), l = ah.bind(l), t.decode().then(l, l));
  }
  function th(l, t, u, a) {
    if (u.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (u.state.loading & 4) === 0) {
      if (u.instance === null) {
        var e = ne(a.href), n = t.querySelector(
          Ie(e)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), u.state.loading |= 4, u.instance = n, Xl(n);
          return;
        }
        n = t.ownerDocument || t, a = xv(a), (e = qt.get(e)) && vo(a, e), n = n.createElement("link"), Xl(n);
        var i = n;
        i._p = new Promise(function(f, c) {
          i.onload = f, i.onerror = c;
        }), kl(n, "link", a), u.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(u, t), (t = u.state.preload) && (u.state.loading & 3) === 0 && (l.count++, u = ln.bind(l), t.addEventListener("load", u), t.addEventListener("error", u));
    }
  }
  var Ci = 0;
  function uh(l, t) {
    return l.stylesheets && l.count === 0 && pi(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(u) {
      var a = setTimeout(function() {
        if (l.stylesheets && pi(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Ci === 0 && (Ci = 62500 * Ty());
      var e = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && pi(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Ci ? 50 : 800) + t
      );
      return l.unsuspend = u, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(e);
      };
    } : null;
  }
  function Zv(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) pi(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ln() {
    this.count--, Zv(this);
  }
  function ah() {
    this.imgCount--, Zv(this);
  }
  var Ri = null;
  function pi(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Ri = /* @__PURE__ */ new Map(), t.forEach(eh, l), Ri = null, ln.call(l));
  }
  function eh(l, t) {
    if (!(t.state.loading & 4)) {
      var u = Ri.get(l);
      if (u) var a = u.get(null);
      else {
        u = /* @__PURE__ */ new Map(), Ri.set(l, u);
        for (var e = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < e.length; n++) {
          var i = e[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (u.set(i.dataset.precedence, i), a = i);
        }
        a && u.set(null, a);
      }
      e = t.instance, i = e.getAttribute("data-precedence"), n = u.get(i) || a, n === a && u.set(null, e), u.set(i, e), this.count++, a = ln.bind(this), e.addEventListener("load", a), e.addEventListener("error", a), n ? n.parentNode.insertBefore(e, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(e, l.firstChild)), t.state.loading |= 4;
    }
  }
  var fe = {
    $$typeof: Ml,
    Provider: null,
    Consumer: null,
    _currentValue: eu,
    _currentValue2: eu,
    _threadCount: 0
  };
  function nh(l, t, u, a, e, n, i, f, c) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = wi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = wi(0), this.hiddenUpdates = wi(null), this.identifierPrefix = a, this.onUncaughtError = e, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Vv(l, t, u, a, e, n, i, f, c, m, g, T) {
    return l = new nh(
      l,
      t,
      u,
      i,
      c,
      m,
      g,
      T,
      f
    ), t = 1, n === !0 && (t |= 24), n = ot(3, null, null, t), l.current = n, n.stateNode = l, t = Uf(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: u,
      cache: t
    }, Hf(n), l;
  }
  function Lv(l) {
    return l ? (l = Ha, l) : Ha;
  }
  function Kv(l, t, u, a, e, n) {
    e = Lv(e), a.context === null ? a.context = e : a.pendingContext = e, a = Ru(t), a.payload = { element: u }, n = n === void 0 ? null : n, n !== null && (a.callback = n), u = pu(l, a, t), u !== null && (dt(u, l, t), Re(u, l, t));
  }
  function Jv(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var u = l.retryLane;
      l.retryLane = u !== 0 && u < t ? u : t;
    }
  }
  function ho(l, t) {
    Jv(l, t), (l = l.alternate) && Jv(l, t);
  }
  function wv(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = ta(l, 67108864);
      t !== null && dt(t, l, 67108864), ho(l, 67108864);
    }
  }
  function Wv(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Ot();
      t = Wi(t);
      var u = ta(l, t);
      u !== null && dt(u, l, t), ho(l, t);
    }
  }
  var ce = !0;
  function ih(l, t, u, a) {
    var e = R.T;
    R.T = null;
    var n = Q.p;
    try {
      Q.p = 2, go(l, t, u, a);
    } finally {
      Q.p = n, R.T = e;
    }
  }
  function fh(l, t, u, a) {
    var e = R.T;
    R.T = null;
    var n = Q.p;
    try {
      Q.p = 8, go(l, t, u, a);
    } finally {
      Q.p = n, R.T = e;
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
          Hi,
          u
        ), Fv(l, a);
      else if (oh(
        e,
        l,
        t,
        u,
        a
      ))
        a.stopPropagation();
      else if (Fv(l, a), t & 4 && -1 < ch.indexOf(l)) {
        for (; e !== null; ) {
          var n = za(e);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = Fu(n.pendingLanes);
                  if (i !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var c = 1 << 31 - ht(i);
                      f.entanglements[1] |= c, i &= ~c;
                    }
                    uu(n), (fl & 6) === 0 && (Si = mt() + 500, we(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = ta(n, 2), f !== null && dt(f, n, 2), Ei(), ho(n, 2);
            }
          if (n = So(a), n === null && kc(
            l,
            t,
            a,
            Hi,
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
    return l = tf(l), bo(l);
  }
  var Hi = null;
  function bo(l) {
    if (Hi = null, l = ku(l), l !== null) {
      var t = J(l);
      if (t === null) l = null;
      else {
        var u = t.tag;
        if (u === 13) {
          if (l = vl(t), l !== null) return l;
          l = null;
        } else if (u === 31) {
          if (l = w(t), l !== null) return l;
          l = null;
        } else if (u === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Hi = l, null;
  }
  function $v(l) {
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
        switch (Td()) {
          case jo:
            return 2;
          case xo:
            return 8;
          case vn:
          case Ed:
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
  var To = !1, Lu = null, Ku = null, Ju = null, tn = /* @__PURE__ */ new Map(), un = /* @__PURE__ */ new Map(), wu = [], ch = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Fv(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Lu = null;
        break;
      case "dragenter":
      case "dragleave":
        Ku = null;
        break;
      case "mouseover":
      case "mouseout":
        Ju = null;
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
    }, t !== null && (t = za(t), t !== null && wv(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, e !== null && t.indexOf(e) === -1 && t.push(e), l);
  }
  function oh(l, t, u, a, e) {
    switch (t) {
      case "focusin":
        return Lu = an(
          Lu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "dragenter":
        return Ku = an(
          Ku,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "mouseover":
        return Ju = an(
          Ju,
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
  function kv(l) {
    var t = ku(l.target);
    if (t !== null) {
      var u = J(t);
      if (u !== null) {
        if (t = u.tag, t === 13) {
          if (t = vl(u), t !== null) {
            l.blockedOn = t, Vo(l.priority, function() {
              Wv(u);
            });
            return;
          }
        } else if (t === 31) {
          if (t = w(u), t !== null) {
            l.blockedOn = t, Vo(l.priority, function() {
              Wv(u);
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
  function ji(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var u = So(l.nativeEvent);
      if (u === null) {
        u = l.nativeEvent;
        var a = new u.constructor(
          u.type,
          u
        );
        lf = a, u.target.dispatchEvent(a), lf = null;
      } else
        return t = za(u), t !== null && wv(t), l.blockedOn = u, !1;
      t.shift();
    }
    return !0;
  }
  function Iv(l, t, u) {
    ji(l) && u.delete(t);
  }
  function sh() {
    To = !1, Lu !== null && ji(Lu) && (Lu = null), Ku !== null && ji(Ku) && (Ku = null), Ju !== null && ji(Ju) && (Ju = null), tn.forEach(Iv), un.forEach(Iv);
  }
  function xi(l, t) {
    l.blockedOn === t && (l.blockedOn = null, To || (To = !0, E.unstable_scheduleCallback(
      E.unstable_NormalPriority,
      sh
    )));
  }
  var qi = null;
  function Pv(l) {
    qi !== l && (qi = l, E.unstable_scheduleCallback(
      E.unstable_NormalPriority,
      function() {
        qi === l && (qi = null);
        for (var t = 0; t < l.length; t += 3) {
          var u = l[t], a = l[t + 1], e = l[t + 2];
          if (typeof a != "function") {
            if (bo(a || u) === null)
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
      return xi(c, l);
    }
    Lu !== null && xi(Lu, l), Ku !== null && xi(Ku, l), Ju !== null && xi(Ju, l), tn.forEach(t), un.forEach(t);
    for (var u = 0; u < wu.length; u++) {
      var a = wu[u];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < wu.length && (u = wu[0], u.blockedOn === null); )
      kv(u), u.blockedOn === null && wu.shift();
    if (u = (l.ownerDocument || l).$$reactFormReplay, u != null)
      for (a = 0; a < u.length; a += 3) {
        var e = u[a], n = u[a + 1], i = e[ct] || null;
        if (typeof n == "function")
          i || Pv(u);
        else if (i) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (e = n, i = n[ct] || null)
              f = i.formAction;
            else if (bo(e) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? u[a + 1] = f : (u.splice(a, 3), a -= 3), Pv(u);
        }
      }
  }
  function ld() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return e = i;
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
  function Eo(l) {
    this._internalRoot = l;
  }
  Yi.prototype.render = Eo.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(d(409));
    var u = t.current, a = Ot();
    Kv(u, a, l, t, null, null);
  }, Yi.prototype.unmount = Eo.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Kv(l.current, 2, null, l, null, null), Ei(), t[Ea] = null;
    }
  };
  function Yi(l) {
    this._internalRoot = l;
  }
  Yi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Zo();
      l = { blockedOn: null, target: l, priority: t };
      for (var u = 0; u < wu.length && t !== 0 && t < wu[u].priority; u++) ;
      wu.splice(u, 0, l), u === 0 && kv(l);
    }
  };
  var td = U.version;
  if (td !== "19.3.1")
    throw Error(
      d(
        527,
        td,
        "19.3.1"
      )
    );
  Q.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(d(188)) : (l = Object.keys(l).join(","), Error(d(268, l)));
    return l = Tl(t), l = l !== null ? A(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var rh = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: R,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Bi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Bi.isDisabled && Bi.supportsFiber)
      try {
        re = Bi.inject(
          rh
        ), yt = Bi;
      } catch {
      }
  }
  return nn.createRoot = function(l, t) {
    if (!q(l)) throw Error(d(299));
    var u = !1, a = "", e = Lr, n = Kr, i = Jr;
    return t != null && (t.unstable_strictMode === !0 && (u = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (e = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Vv(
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
      i,
      ld
    ), l[Ea] = t.current, Fc(l), new Eo(t);
  }, nn.hydrateRoot = function(l, t, u) {
    if (!q(l)) throw Error(d(299));
    var a = !1, e = "", n = Lr, i = Kr, f = Jr, c = null;
    return u != null && (u.unstable_strictMode === !0 && (a = !0), u.identifierPrefix !== void 0 && (e = u.identifierPrefix), u.onUncaughtError !== void 0 && (n = u.onUncaughtError), u.onCaughtError !== void 0 && (i = u.onCaughtError), u.onRecoverableError !== void 0 && (f = u.onRecoverableError), u.formState !== void 0 && (c = u.formState)), t = Vv(
      l,
      1,
      !0,
      t,
      u ?? null,
      a,
      e,
      c,
      n,
      i,
      f,
      ld
    ), t.context = Lv(null), u = t.current, a = Ot(), a = Wi(a), e = Ru(a), e.callback = null, pu(u, e, a), u = a, t.current.lanes = u, de(t, u), uu(t), l[Ea] = t.current, Fc(l), new Yi(t);
  }, nn.version = "19.3.1", nn;
}
var rd;
function Eh() {
  if (rd) return _o.exports;
  rd = 1;
  function E() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(E);
      } catch (U) {
        console.error(U);
      }
  }
  return E(), _o.exports = Th(), _o.exports;
}
var zh = Eh();
const Oh = (E) => E.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), md = (...E) => E.filter((U, N, d) => !!U && U.trim() !== "" && d.indexOf(U) === N).join(" ").trim();
var _h = {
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
const Nh = rl.forwardRef(
  ({
    color: E = "currentColor",
    size: U = 24,
    strokeWidth: N = 2,
    absoluteStrokeWidth: d,
    className: q = "",
    children: J,
    iconNode: vl,
    ...w
  }, V) => rl.createElement(
    "svg",
    {
      ref: V,
      ..._h,
      width: U,
      height: U,
      stroke: E,
      strokeWidth: d ? Number(N) * 24 / Number(U) : N,
      className: md("lucide", q),
      ...w
    },
    [
      ...vl.map(([Tl, A]) => rl.createElement(Tl, A)),
      ...Array.isArray(J) ? J : [J]
    ]
  )
);
const cn = (E, U) => {
  const N = rl.forwardRef(
    ({ className: d, ...q }, J) => rl.createElement(Nh, {
      ref: J,
      iconNode: U,
      className: md(`lucide-${Oh(E)}`, d),
      ...q
    })
  );
  return N.displayName = `${E}`, N;
};
const Ah = cn("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const Dh = cn("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const Mh = cn("CircleX", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
]);
const Uh = cn("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
const Ch = cn("Wallet", [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
]), Pl = {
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
}, Uo = [
  {
    label: "Default sample card",
    name: Pl.student.name,
    reference: Pl.student.cards[0].reference
  },
  { label: "Alex Morgan", name: "MORGAN, ALEX", reference: "SAMPLE-001" },
  { label: "Jordan Chen", name: "CHEN, JORDAN", reference: "SAMPLE-002" }
], Rh = "https://westbridge-wallet-presets.genuineflamingo3.chatgpt.site/presets";
async function Mo(E = "", U) {
  const N = await fetch(Rh + E, U).catch(() => {
    throw new Error("The shared preset library is unavailable. Try again when online.");
  }), d = await N.json().catch(() => null);
  if (!N.ok || d === null)
    throw new Error(d?.error ?? "The shared preset library is unavailable.");
  return d;
}
const yd = "westbridge-wallet:profile:v1", ph = {
  name: Pl.student.name,
  reference: Pl.student.cards[0].reference
};
function Hh() {
  try {
    const E = localStorage.getItem(yd);
    if (E) {
      const U = JSON.parse(E);
      if (typeof U?.name == "string" && U.name.trim() && typeof U.reference == "string" && U.reference.trim()) {
        const N = typeof U.portrait == "string" && (U.portrait.startsWith("data:image/jpeg;base64,") || Uo.some((d) => d.portrait === U.portrait)) ? U.portrait : void 0;
        return { name: U.name, reference: U.reference, portrait: N };
      }
    }
  } catch {
  }
  return ph;
}
function jh(E) {
  localStorage.setItem(yd, JSON.stringify(E));
}
async function vd(E) {
  const U = URL.createObjectURL(E);
  try {
    const N = new Image();
    N.src = U, await N.decode();
    const d = Math.min(1, 640 / Math.max(N.naturalWidth, N.naturalHeight)), q = document.createElement("canvas");
    q.width = Math.max(1, Math.round(N.naturalWidth * d)), q.height = Math.max(1, Math.round(N.naturalHeight * d));
    const J = q.getContext("2d");
    if (!J) throw new Error("Image processing unavailable");
    return J.fillStyle = "#fff", J.fillRect(0, 0, q.width, q.height), J.drawImage(N, 0, 0, q.width, q.height), q.toDataURL("image/jpeg", 0.85);
  } finally {
    URL.revokeObjectURL(U);
  }
}
function xh({ profile: E, onSave: U }) {
  const [N, d] = rl.useState(E), [q, J] = rl.useState(!1), [vl, w] = rl.useState(""), [V, Tl] = rl.useState([]), [A, S] = rl.useState(""), [H, _l] = rl.useState(!1), [Yl, Ll] = rl.useState(!1), [dl, ut] = rl.useState(""), [Bl, Nt] = rl.useState(!1), Dl = q || Bl;
  rl.useEffect(() => {
    const G = new AbortController();
    return Mo("", { signal: G.signal }).then((al) => Tl((cl) => {
      const at = new Set(cl.map((Gl) => Gl.id));
      return [...cl, ...al.filter((Gl) => !at.has(Gl.id))].sort((Gl, Ml) => Gl.label.localeCompare(Ml.label));
    })).catch(() => {
      G.signal.aborted || _l(!0);
    }), () => G.abort();
  }, []);
  async function At(G) {
    const al = G.currentTarget.files?.[0];
    if (al) {
      G.currentTarget.value = "", w(""), J(!0);
      try {
        const cl = await vd(al);
        d((at) => ({ ...at, portrait: cl }));
      } catch {
        w("This photo could not be opened. Try a JPEG or PNG.");
      } finally {
        J(!1);
      }
    }
  }
  function lt() {
    const G = N.name.trim(), al = N.reference.trim();
    if (!G || !al) {
      w("Enter a name and UIN.");
      return;
    }
    return { name: G, reference: al, portrait: N.portrait };
  }
  function W(G) {
    G.preventDefault();
    const al = lt();
    if (!(Dl || !al))
      try {
        U(al), w("Card saved on this device.");
      } catch {
        w("This browser could not save the card. Check that site storage is available.");
      }
  }
  async function tl() {
    if (!(Dl || !A)) {
      Nt(!0);
      try {
        const [G, al] = A.split(":"), cl = G === "sample" ? Uo[Number(al)] : await Mo("/" + encodeURIComponent(al));
        d({ name: cl.name, reference: cl.reference, portrait: cl.portrait }), w("Preset loaded. Save changes to use it in your wallet.");
      } catch (G) {
        w(G instanceof Error ? G.message : "Could not load the preset.");
      } finally {
        Nt(!1);
      }
    }
  }
  async function Dt() {
    const G = lt();
    if (!G || Dl) return;
    const al = dl.trim();
    if (!al) {
      w("Enter a preset name.");
      return;
    }
    Nt(!0);
    try {
      let cl = G.portrait;
      if (!cl?.startsWith("data:")) {
        const Gl = await fetch(cl ?? Pl.student.portrait);
        if (!Gl.ok) throw new Error("Could not read the card photo.");
        cl = await vd(await Gl.blob());
      }
      const at = await Mo("", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...G, portrait: cl, label: al })
      });
      Tl((Gl) => [...Gl, at].sort((Ml, D) => Ml.label.localeCompare(D.label))), S("shared:" + at.id), _l(!1), Ll(!1), ut(""), w("Preset published. Anyone who opens the wallet can load it.");
    } catch (cl) {
      w(cl instanceof Error ? cl.message : "Could not publish the preset.");
    } finally {
      Nt(!1);
    }
  }
  return /* @__PURE__ */ z.jsxs("form", { className: "card-editor", "aria-labelledby": "edit-card-title", onSubmit: W, children: [
    /* @__PURE__ */ z.jsx("h2", { id: "edit-card-title", children: "Edit student card" }),
    /* @__PURE__ */ z.jsxs("div", { className: "preset-picker", children: [
      /* @__PURE__ */ z.jsxs("label", { children: [
        /* @__PURE__ */ z.jsx("span", { children: "Student preset" }),
        /* @__PURE__ */ z.jsxs("select", { value: A, disabled: Dl, onChange: (G) => S(G.target.value), children: [
          /* @__PURE__ */ z.jsx("option", { value: "", children: "Choose a preset" }),
          /* @__PURE__ */ z.jsx("optgroup", { label: "Sample presets", children: Uo.map((G, al) => /* @__PURE__ */ z.jsx("option", { value: `sample:${al}`, children: G.label }, al)) }),
          V.length > 0 && /* @__PURE__ */ z.jsx("optgroup", { label: "Shared presets", children: V.map((G) => /* @__PURE__ */ z.jsx("option", { value: "shared:" + G.id, children: G.label }, G.id)) })
        ] })
      ] }),
      /* @__PURE__ */ z.jsx("button", { className: "preset-button", type: "button", disabled: !A || Dl, onClick: tl, children: "Load preset" })
    ] }),
    H && /* @__PURE__ */ z.jsx("p", { className: "preset-note", children: "Shared presets are unavailable right now." }),
    /* @__PURE__ */ z.jsxs("label", { children: [
      /* @__PURE__ */ z.jsx("span", { children: "Name on card" }),
      /* @__PURE__ */ z.jsx(
        "input",
        {
          required: !0,
          maxLength: 80,
          value: N.name,
          disabled: Bl,
          onChange: (G) => d({ ...N, name: G.target.value })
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
          value: N.reference,
          disabled: Bl,
          onChange: (G) => d({ ...N, reference: G.target.value })
        }
      )
    ] }),
    /* @__PURE__ */ z.jsxs("div", { className: "card-editor-photo", children: [
      /* @__PURE__ */ z.jsx("img", { src: N.portrait ?? Pl.student.portrait, alt: "Card photo preview", width: 56, height: 56 }),
      /* @__PURE__ */ z.jsxs("label", { children: [
        /* @__PURE__ */ z.jsx("span", { children: "Card photo" }),
        /* @__PURE__ */ z.jsx("input", { type: "file", accept: "image/*", disabled: Dl, onChange: At })
      ] })
    ] }),
    N.portrait && /* @__PURE__ */ z.jsx(
      "button",
      {
        className: "card-photo-reset",
        type: "button",
        disabled: Dl,
        onClick: () => d({ ...N, portrait: void 0 }),
        children: "Use sample photo"
      }
    ),
    /* @__PURE__ */ z.jsxs("div", { className: "preset-actions", children: [
      /* @__PURE__ */ z.jsx("button", { className: "open-button", type: "submit", disabled: Dl, children: "Save changes" }),
      /* @__PURE__ */ z.jsx(
        "button",
        {
          className: "preset-button",
          type: "button",
          disabled: Dl,
          "aria-expanded": Yl,
          onClick: () => {
            Ll(!Yl), w("");
          },
          children: Yl ? "Cancel publishing" : "Save as preset"
        }
      )
    ] }),
    Yl && /* @__PURE__ */ z.jsxs("div", { className: "preset-publisher", children: [
      /* @__PURE__ */ z.jsx("p", { className: "preset-note", children: "Anyone can see the name, UIN, and photo on a published preset. Use fictional sample data." }),
      /* @__PURE__ */ z.jsxs("label", { children: [
        /* @__PURE__ */ z.jsx("span", { children: "Preset name" }),
        /* @__PURE__ */ z.jsx("input", { maxLength: 60, value: dl, disabled: Dl, onChange: (G) => ut(G.target.value) })
      ] }),
      /* @__PURE__ */ z.jsx("button", { className: "open-button", type: "button", disabled: Dl, onClick: Dt, children: "Publish preset" })
    ] }),
    /* @__PURE__ */ z.jsx("span", { role: "status", children: q ? "Preparing photo…" : Bl ? "Working…" : vl })
  ] });
}
const [Co, dd] = Pl.student.cards, fn = [
  { label: "Bus Pass" },
  { label: Co.label, card: Co },
  { label: "Meal Plan" },
  { label: "My Digital Business Card" },
  { label: dd.label, card: dd }
];
function hd() {
  return /* @__PURE__ */ z.jsx("span", { className: "university-emblem", "aria-hidden": "true", children: /* @__PURE__ */ z.jsx("img", { src: Pl.university.lettermark, alt: "" }) });
}
function qh({ onClose: E }) {
  const { copy: U } = Pl;
  return /* @__PURE__ */ z.jsxs("header", { className: "wallet-header", children: [
    /* @__PURE__ */ z.jsx("h1", { id: "wallet-title", tabIndex: -1, children: U.walletTitle }),
    /* @__PURE__ */ z.jsx("button", { className: "close-button", type: "button", "aria-label": U.closeWallet, onClick: E, children: /* @__PURE__ */ z.jsx(Mh, { size: 26, strokeWidth: 2.1, "aria-hidden": "true" }) })
  ] });
}
function Yh({ cardIndex: E, onChange: U }) {
  const { copy: N } = Pl, [d, q] = rl.useState(!1), J = rl.useRef(null), vl = rl.useRef([]), w = rl.useId();
  rl.useLayoutEffect(() => {
    d && vl.current[E]?.focus();
  }, [d, E]);
  function V() {
    q(!1), J.current?.focus({ preventScroll: !0 });
  }
  function Tl(A) {
    if (A.key === "Escape" || A.key === "Tab") {
      A.key === "Escape" && A.preventDefault(), V();
      return;
    }
    const S = vl.current.indexOf(document.activeElement), H = fn.length - 1, _l = {
      ArrowDown: Math.min(S + 1, H),
      ArrowUp: Math.max(S - 1, 0),
      Home: 0,
      End: H
    }[A.key];
    _l !== void 0 && (A.preventDefault(), vl.current[_l]?.focus());
  }
  return /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
    d && /* @__PURE__ */ z.jsx("div", { className: "card-selector-scrim", onClick: V, "aria-hidden": "true" }),
    /* @__PURE__ */ z.jsxs("div", { className: "card-selector", children: [
      /* @__PURE__ */ z.jsxs(
        "button",
        {
          className: "card-trigger",
          type: "button",
          ref: J,
          "aria-label": `${N.cardSelector}: ${fn[E].label}`,
          "aria-haspopup": "listbox",
          "aria-expanded": d,
          "aria-controls": d ? w : void 0,
          onClick: () => q(!d),
          onKeyDown: (A) => {
            A.key === "ArrowDown" || A.key === "ArrowUp" ? (A.preventDefault(), q(!0), vl.current[E]?.focus()) : d && A.key === "Escape" && (A.preventDefault(), V());
          },
          children: [
            /* @__PURE__ */ z.jsx("span", { children: fn[E].label }),
            /* @__PURE__ */ z.jsx(Dh, { size: 19, strokeWidth: 2, "aria-hidden": "true" })
          ]
        }
      ),
      d && /* @__PURE__ */ z.jsx("ul", { className: "card-options", id: w, role: "listbox", "aria-label": N.cardSelector, onKeyDown: Tl, children: fn.map(({ label: A }, S) => /* @__PURE__ */ z.jsx("li", { role: "presentation", children: /* @__PURE__ */ z.jsxs(
        "button",
        {
          type: "button",
          role: "option",
          "aria-selected": S === E,
          tabIndex: -1,
          ref: (H) => {
            vl.current[S] = H;
          },
          onClick: () => {
            U(S), V();
          },
          children: [
            /* @__PURE__ */ z.jsx("span", { children: A }),
            S === E && /* @__PURE__ */ z.jsx(Ah, { size: 20, strokeWidth: 2, "aria-hidden": "true" })
          ]
        }
      ) }, A)) })
    ] })
  ] });
}
function Bh() {
  return /* @__PURE__ */ z.jsx("div", { className: "diagonal-background", "aria-hidden": "true" });
}
function Gh({ customPortrait: E }) {
  const { portrait: U, portraitAlt: N } = Pl.student;
  return /* @__PURE__ */ z.jsxs("div", { className: "portrait", children: [
    /* @__PURE__ */ z.jsx("div", { className: "portrait-ring", children: /* @__PURE__ */ z.jsx("img", { src: E ?? U, alt: E ? "Custom student portrait" : N, width: "640", height: "640" }) }),
    /* @__PURE__ */ z.jsx(hd, {})
  ] });
}
function Xh({ name: E }) {
  const { academicStatus: U } = Pl.student;
  return /* @__PURE__ */ z.jsxs("div", { className: "student-information", children: [
    /* @__PURE__ */ z.jsx("h2", { children: E }),
    /* @__PURE__ */ z.jsx("p", { children: U })
  ] });
}
function Qh() {
  const { copy: E } = Pl;
  return /* @__PURE__ */ z.jsx("img", { className: "services-code", src: E.servicesCode, alt: E.servicesCodeAlt, width: "136", height: "136" });
}
const Zh = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }), Vh = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });
function Lh() {
  const [E, U] = rl.useState(() => /* @__PURE__ */ new Date());
  return rl.useEffect(() => {
    let N;
    function d() {
      const q = /* @__PURE__ */ new Date();
      U(q), N = window.setTimeout(d, 6e4 - q.getTime() % 6e4);
    }
    return d(), () => window.clearTimeout(N);
  }, []), /* @__PURE__ */ z.jsxs("time", { className: "display-timestamp", dateTime: E.toISOString(), children: [
    Zh.format(E),
    " ",
    Vh.format(E)
  ] });
}
function Kh({ reference: E, expires: U }) {
  const { copy: N } = Pl;
  return /* @__PURE__ */ z.jsxs("div", { className: "reference-details", children: [
    /* @__PURE__ */ z.jsx(Lh, {}),
    /* @__PURE__ */ z.jsxs("div", { "aria-live": "polite", children: [
      /* @__PURE__ */ z.jsx("p", { className: "reference-number", children: E }),
      /* @__PURE__ */ z.jsxs("p", { className: "expiration", children: [
        N.expires,
        " ",
        /* @__PURE__ */ z.jsx("time", { dateTime: U, children: U })
      ] })
    ] })
  ] });
}
function Jh() {
  const { copy: E } = Pl;
  return /* @__PURE__ */ z.jsxs("footer", { className: "wallet-footer", children: [
    /* @__PURE__ */ z.jsx("p", { children: E.disclaimer }),
    /* @__PURE__ */ z.jsxs("a", { href: E.contactUrl, target: "_blank", rel: "noopener noreferrer", children: [
      /* @__PURE__ */ z.jsx(Uh, { size: 15, strokeWidth: 1.8, "aria-hidden": "true" }),
      /* @__PURE__ */ z.jsx("span", { children: E.contact })
    ] })
  ] });
}
function wh({ open: E, onClose: U, profile: N }) {
  const d = rl.useRef(null), q = rl.useRef(null), [J, vl] = rl.useState(1), w = fn[J].card;
  return rl.useLayoutEffect(() => {
    const V = d.current;
    V && (E && !V.open ? (V.showModal(), q.current && (q.current.scrollTop = 0), V.querySelector("#wallet-title")?.focus({ preventScroll: !0 })) : !E && V.open && V.close());
  }, [E]), /* @__PURE__ */ z.jsxs(
    "dialog",
    {
      className: "wallet-modal",
      "aria-labelledby": "wallet-title",
      ref: d,
      onCancel: (V) => {
        V.preventDefault(), U();
      },
      children: [
        /* @__PURE__ */ z.jsx(qh, { onClose: U }),
        /* @__PURE__ */ z.jsxs("div", { className: "wallet-content", ref: q, tabIndex: 0, role: "region", "aria-labelledby": "wallet-title", children: [
          w && /* @__PURE__ */ z.jsx(Bh, {}),
          E && /* @__PURE__ */ z.jsx(Yh, { cardIndex: J, onChange: vl }),
          w ? /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
            /* @__PURE__ */ z.jsx(Gh, { customPortrait: N.portrait }),
            /* @__PURE__ */ z.jsx(Xh, { name: N.name }),
            /* @__PURE__ */ z.jsx(Qh, {}),
            /* @__PURE__ */ z.jsx(Kh, { reference: w === Co ? N.reference : w.reference, expires: w.expires }),
            /* @__PURE__ */ z.jsx(Jh, {})
          ] }) : /* @__PURE__ */ z.jsx("p", { className: "card-placeholder", children: Pl.copy.cardUnavailable })
        ] })
      ]
    }
  );
}
function Wh() {
  const [E, U] = rl.useState(!0), [N, d] = rl.useState(Hh), q = rl.useRef(null), { university: J, student: vl, copy: w } = Pl, V = new URLSearchParams(window.location.search).get("view") === "student-services", Tl = N.name === vl.name ? vl.givenName : N.name;
  return rl.useLayoutEffect(() => {
    E || q.current?.focus({ preventScroll: !0 });
  }, [E]), /* @__PURE__ */ z.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ z.jsxs("main", { className: "dashboard", children: [
      /* @__PURE__ */ z.jsxs("div", { className: "dashboard-brand", children: [
        /* @__PURE__ */ z.jsx(hd, {}),
        /* @__PURE__ */ z.jsx("span", { children: J.name })
      ] }),
      V ? /* @__PURE__ */ z.jsxs("div", { className: "dashboard-content", children: [
        /* @__PURE__ */ z.jsx("h1", { children: w.servicesTitle }),
        /* @__PURE__ */ z.jsx("p", { children: w.servicesDescription })
      ] }) : /* @__PURE__ */ z.jsxs("div", { className: "dashboard-content", children: [
        /* @__PURE__ */ z.jsxs("h1", { children: [
          w.dashboardGreeting,
          " ",
          Tl
        ] }),
        /* @__PURE__ */ z.jsxs("button", { ref: q, className: "open-button", type: "button", onClick: () => U(!0), children: [
          /* @__PURE__ */ z.jsx(Ch, { size: 20, "aria-hidden": "true" }),
          w.openWallet
        ] }),
        !E && /* @__PURE__ */ z.jsx(xh, { profile: N, onSave: (A) => {
          jh(A), d(A);
        } })
      ] })
    ] }),
    !V && /* @__PURE__ */ z.jsx(wh, { open: E, onClose: () => U(!1), profile: N })
  ] });
}
zh.createRoot(document.getElementById("root")).render(/* @__PURE__ */ z.jsx(Wh, {}));
"serviceWorker" in navigator && window.addEventListener("load", async () => {
  try {
    await navigator.serviceWorker.register("./sw.js");
  } catch (E) {
    console.warn("Service worker registration failed:", E);
  }
});
