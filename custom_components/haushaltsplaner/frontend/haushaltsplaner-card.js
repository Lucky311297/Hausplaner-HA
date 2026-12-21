// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: ee, getOwnPropertySymbols: te, getPrototypeOf: ne } = Object, f = globalThis, p = f.trustedTypes, re = p ? p.emptyScript : "", ie = f.reactiveElementPolyfillSupport, m = (e, t) => e, h = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? re : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, g = (e, t) => !l(e, t), _ = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	useDefault: !1,
	hasChanged: g
};
Symbol.metadata ??= Symbol("metadata"), f.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var v = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = _) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? _;
	}
	static _$Ei() {
		if (this.hasOwnProperty(m("elementProperties"))) return;
		let e = ne(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(m("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(m("properties"))) {
			let e = this.properties, t = [...ee(e), ...te(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? h : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? h : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? g)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
v.elementStyles = [], v.shadowRootOptions = { mode: "open" }, v[m("elementProperties")] = /* @__PURE__ */ new Map(), v[m("finalized")] = /* @__PURE__ */ new Map(), ie?.({ ReactiveElement: v }), (f.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var y = globalThis, ae = (e) => e, b = y.trustedTypes, x = b ? b.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, S = "$lit$", C = `lit$${Math.random().toFixed(9).slice(2)}$`, w = "?" + C, oe = `<${w}>`, T = document, E = () => T.createComment(""), D = (e) => e === null || typeof e != "object" && typeof e != "function", O = Array.isArray, se = (e) => O(e) || typeof e?.[Symbol.iterator] == "function", k = "[ 	\n\f\r]", A = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, j = /-->/g, ce = />/g, M = RegExp(`>|${k}(?:([^\\s"'>=/]+)(${k}*=${k}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), le = /'/g, N = /"/g, ue = /^(?:script|style|textarea|title)$/i, P = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), F = Symbol.for("lit-noChange"), I = Symbol.for("lit-nothing"), L = /* @__PURE__ */ new WeakMap(), R = T.createTreeWalker(T, 129);
function z(e, t) {
	if (!O(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return x === void 0 ? t : x.createHTML(t);
}
var de = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = A;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === A ? c[1] === "!--" ? o = j : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = M) : (ue.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = M) : o = ce : o === M ? c[0] === ">" ? (o = i ?? A, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? M : c[3] === "\"" ? N : le) : o === N || o === le ? o = M : o === j || o === ce ? o = A : (o = M, i = void 0);
		let d = o === M && e[t + 1].startsWith("/>") ? " " : "";
		a += o === A ? n + oe : l >= 0 ? (r.push(s), n.slice(0, l) + S + n.slice(l) + C + d) : n + C + (l === -2 ? t : d);
	}
	return [z(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, B = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = de(t, n);
		if (this.el = e.createElement(l, r), R.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = R.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(S)) {
					let t = u[o++], n = i.getAttribute(e).split(C), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? tt : r[1] === "?" ? nt : r[1] === "@" ? rt : U
					}), i.removeAttribute(e);
				} else e.startsWith(C) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ue.test(i.tagName)) {
					let e = i.textContent.split(C), t = e.length - 1;
					if (t > 0) {
						i.textContent = b ? b.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], E()), R.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], E());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === w) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(C, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += C.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = T.createElement("template");
		return n.innerHTML = e, n;
	}
};
function V(e, t, n = e, r) {
	if (t === F) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = D(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = V(e, i._$AS(e, t.values), i, r)), t;
}
var et = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? T).importNode(t, !0);
		R.currentNode = r;
		let i = R.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new H(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new it(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = R.nextNode(), a++);
		}
		return R.currentNode = T, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, H = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = I, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = V(this, e, t), D(e) ? e === I || e == null || e === "" ? (this._$AH !== I && this._$AR(), this._$AH = I) : e !== this._$AH && e !== F && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? se(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== I && D(this._$AH) ? this._$AA.nextSibling.data = e : this.T(T.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = B.createElement(z(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new et(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = L.get(e.strings);
		return t === void 0 && L.set(e.strings, t = new B(e)), t;
	}
	k(t) {
		O(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(E()), this.O(E()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = ae(e).nextSibling;
			ae(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, U = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = I, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = I;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = V(this, e, t, 0), (a = !D(e) || e !== this._$AH && e !== F) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = V(this, r[n + o], t, o)) === F && (s = this._$AH[o]), a ||= !D(s) || s !== this._$AH[o], s === I ? e = I : e !== I && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === I ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, tt = class extends U {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === I ? void 0 : e;
	}
}, nt = class extends U {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== I);
	}
}, rt = class extends U {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = V(this, e, t, 0) ?? I) === F) return;
		let n = this._$AH, r = e === I && n !== I || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== I && (n === I || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, it = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		V(this, e);
	}
};
(0, y.litHtmlPolyfillSupport)?.(B, H), (y.litHtmlVersions ??= []).push("3.3.3");
var at = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new H(t.insertBefore(E(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, W = globalThis, G = class extends v {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = at(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return F;
	}
};
G._$litElement$ = !0, G.finalized = !0, W.litElementHydrateSupport?.({ LitElement: G }), (0, W.litElementPolyfillSupport)?.({ LitElement: G }), (W.litElementVersions ??= []).push("4.2.2");
// src/api.ts
var K = class extends Error {
	constructor(e, t) {
		super(t), this.code = e;
	}
}, ot = class {
	constructor(e) {
		this.hass = e;
	}
	async call(e, t = {}) {
		try {
			return await this.hass.connection.sendMessagePromise({
				type: `haushaltsplaner/${e}`,
				...t
			});
		} catch (e) {
			throw new K(e?.code ?? "unknown", e?.message ?? String(e));
		}
	}
	subscribe(e) {
		return this.hass.connection.subscribeMessage(e, { type: "haushaltsplaner/subscribe" });
	}
	getData() {
		return this.call("get_data");
	}
	users() {
		return this.call("users");
	}
	create(e, t) {
		return this.call(`${e}/create`, t);
	}
	update(e, t, n, r) {
		return this.call(`${e}/update`, {
			item_id: t,
			changes: n,
			...r ? { expected_revision: r } : {}
		});
	}
	remove(e, t, n = {}) {
		return this.call(`${e}/delete`, {
			item_id: t,
			...n
		});
	}
	complete(e) {
		return this.call("task/complete", { item_id: e });
	}
	undo(e) {
		return this.call("task/undo", { undo_token: e });
	}
	reopen(e) {
		return this.call("task/reopen", { item_id: e });
	}
	vote(e) {
		return this.call("idea/vote", { item_id: e });
	}
	comment(e, t) {
		return this.call("idea/comment", {
			item_id: e,
			text: t
		});
	}
	commentDelete(e, t) {
		return this.call("idea/comment_delete", {
			item_id: e,
			comment_id: t
		});
	}
	convert(e, t) {
		return this.call("idea/convert", {
			item_id: e,
			kind: t
		});
	}
	serviceDone(e, t) {
		return this.call("device/service_done", {
			item_id: e,
			...t ? { date: t } : {}
		});
	}
	settings(e) {
		return this.call("settings/update", e);
	}
	vacation(e, t) {
		return this.call("vacation/set", {
			active: e,
			...t ? { days: t } : {}
		});
	}
	export() {
		return this.call("export");
	}
	import(e, t) {
		return this.call("import", {
			payload: e,
			mode: t
		});
	}
	seedDemo(e = !1) {
		return this.call("seed_demo", { force: e });
	}
}, q = (e) => String(e).padStart(2, "0");
function J(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(Date.UTC(t, n - 1, r));
}
function st(e) {
	return `${e.getUTCFullYear()}-${q(e.getUTCMonth() + 1)}-${q(e.getUTCDate())}`;
}
var ct = [
	"Montag",
	"Dienstag",
	"Mittwoch",
	"Donnerstag",
	"Freitag",
	"Samstag",
	"Sonntag"
], lt = [
	"Jan.",
	"Feb.",
	"März",
	"Apr.",
	"Mai",
	"Juni",
	"Juli",
	"Aug.",
	"Sep.",
	"Okt.",
	"Nov.",
	"Dez."
];
function ut(e, t) {
	if (!e) return "Ohne Termin";
	let n = function(e, t) {
		return Math.round((J(e).getTime() - J(t).getTime()) / 864e5);
	}(e, t);
	return n === 0 ? "Heute" : n === 1 ? "Morgen" : n === -1 ? "Gestern" : n < -1 ? `${-n} Tage überfällig` : n < 7 ? ct[function(e) {
		return (J(e).getUTCDay() + 6) % 7;
	}(e)] : function(e) {
		let t = J(e);
		return `${t.getUTCDate()}. ${lt[t.getUTCMonth()]}`;
	}(e);
}
// src/state.ts
var Y = {
	task: "tasks",
	project: "projects",
	idea: "ideas",
	device: "devices"
}, dt = () => ({
	settings: {
		gamification: !1,
		vacation: {
			active: !1,
			until: null
		}
	},
	tasks: {},
	projects: {},
	ideas: {},
	devices: {},
	completions: [],
	activity: [],
	revision: 0
}), X = new class {
	constructor() {
		this.data = dt(), this.loaded = !1, this.error = null, this.lastError = null, this.serverDate = st(/* @__PURE__ */ new Date()), this.userId = null, this.isAdmin = !1, this.users = [], this.toasts = [], this.api = null, this.conn = null, this.listeners = /* @__PURE__ */ new Set(), this.tid = 0, this.reloading = null, this.unsub = null, this.scope = typeof localStorage < "u" && localStorage.getItem("haushaltsplaner.scope") || "mine";
	}
	on(e) {
		return this.listeners.add(e), () => this.listeners.delete(e);
	}
	emit() {
		this.listeners.forEach((e) => e());
	}
	setHass(e) {
		this.isAdmin = !!e.user?.is_admin, this.conn !== e.connection && (this.conn = e.connection, this.unsub?.(), this.api = new ot(e), this.init());
	}
	async init() {
		let e = this.api;
		try {
			await this.reload(), this.users = await e.users().catch(() => []), this.emit();
			let t = await e.subscribe((e) => this.onEvent(e));
			this.api === e ? this.unsub = t : t();
		} catch (e) {
			this.error = e.message, this.emit();
		}
	}
	reload() {
		return this.reloading ||= (async () => {
			try {
				let e = await this.api.getData();
				if (e.data.revision < this.data.revision && (e = await this.api.getData()), e.data.revision < this.data.revision) return;
				this.data = e.data, this.serverDate = e.server_date, this.userId = e.user_id, this.loaded = !0, this.error = null;
			} catch {
				this.error = "Daten konnten nicht geladen werden.", this.loaded ||= !0;
			} finally {
				this.reloading = null, this.emit();
			}
		})(), this.reloading;
	}
	onEvent(e) {
		if (e.revision <= this.data.revision) return;
		if (e.kind === "all" || e.revision !== this.data.revision + 1) {
			this.reload();
			return;
		}
		this.data.revision = e.revision;
		let t = e.user_id === this.userId;
		if (e.kind === "settings") e.item && (this.data.settings = e.item);
		else if (e.kind in Y) {
			let n = this.data[Y[e.kind]];
			if (e.action === "deleted" || !e.item) e.id && delete n[e.id], e.kind === "project" && this.reload();
			else {
				let r = n[e.id];
				e.kind === "task" && !t && (e.action === "completed" ? this.addCompletion(r ?? e.item, e.user_id ?? null, e.item) : e.action === "undone" && this.removeCompletion(e.id)), n[e.id] = e.item;
			}
		}
		this.emit();
	}
	addCompletion(e, t, n) {
		let r = {
			task_id: n.id,
			title: n.title,
			area: n.area,
			by: t,
			at: (/* @__PURE__ */ new Date()).toISOString(),
			due: e?.due ?? null,
			priority: n.priority
		};
		this.data.completions.push(r);
	}
	removeCompletion(e) {
		let t = this.data.completions.map((e) => e.task_id).lastIndexOf(e);
		t >= 0 && this.data.completions.splice(t, 1);
	}
	toast(e, t = {}) {
		let n = {
			id: ++this.tid,
			text: e,
			kind: t.kind ?? "info",
			action: t.action,
			ms: t.ms ?? 4e3
		};
		this.toasts = [...this.toasts, n], this.emit(), setTimeout(() => this.dismiss(n.id), n.ms);
	}
	dismiss(e) {
		let t = this.toasts.filter((t) => t.id !== e);
		t.length !== this.toasts.length && (this.toasts = t, this.emit());
	}
	async fail(e, t) {
		t(), this.emit(), this.lastError = e instanceof K ? e.message : null, e instanceof K && e.code === "invalid_format" ? this.lastError ||= "Eingabe ungültig." : e instanceof K && e.code === "conflict" ? (this.toast("Wurde zwischenzeitlich geändert – Daten aktualisiert.", { kind: "error" }), await this.reload()) : e instanceof K && e.code === "unauthorized" ? this.toast("Dazu fehlt dir die Berechtigung.", { kind: "error" }) : this.toast("Konnte nicht gespeichert werden", { kind: "error" });
	}
	get(e, t) {
		return this.data[Y[e]][t];
	}
	put(e, t) {
		this.data[Y[e]][t.id] = t;
	}
	async create(e, t) {
		this.lastError = null;
		try {
			let n = await this.api.create(e, t);
			return this.put(e, n), this.emit(), n;
		} catch (e) {
			return await this.fail(e, () => {}), null;
		}
	}
	async update(e, t, n) {
		let r = this.get(e, t);
		if (!r) return !1;
		this.lastError = null, this.put(e, {
			...r,
			...n
		}), this.emit();
		try {
			let i = await this.api.update(e, t, n, r.revision);
			return this.put(e, i), this.emit(), !0;
		} catch (t) {
			return await this.fail(t, () => this.put(e, r)), !1;
		}
	}
	async remove(e, t, n = {}) {
		let r = this.get(e, t), i = this.data[Y[e]];
		delete i[t], this.emit();
		try {
			return await this.api.remove(e, t, n), e === "project" && await this.reload(), !0;
		} catch (e) {
			return await this.fail(e, () => {
				r && (i[t] = r);
			}), !1;
		}
	}
	async complete(e) {
		let t = this.get("task", e);
		if (!t) return;
		let n = {
			task_id: e,
			title: t.title,
			area: t.area,
			by: this.userId,
			at: (/* @__PURE__ */ new Date()).toISOString(),
			due: t.due,
			priority: t.priority
		};
		this.data.completions.push(n), this.put("task", {
			...t,
			status: t.recurrence ? "open" : "done"
		}), this.emit();
		try {
			let t = await this.api.complete(e);
			this.put("task", t.task), this.emit(), this.toast(t.next_due ? `Erledigt · nächstes Mal ${t.next_due.split("-").reverse().slice(0, 2).join(".")}.` : "Erledigt", {
				ms: 6e3,
				action: {
					label: "Rückgängig",
					run: () => void this.undo(t.undo_token, e)
				}
			});
		} catch (e) {
			let r = () => {
				this.put("task", t), this.data.completions = this.data.completions.filter((e) => e !== n);
			};
			e instanceof K && [
				"invalid_format",
				"not_found",
				"conflict"
			].includes(e.code) ? (r(), this.emit(), this.toast("Wurde bereits von jemand anderem geändert", { kind: "error" }), await this.reload()) : await this.fail(e, r);
		}
	}
	async undo(e, t) {
		try {
			let n = await this.api.undo(e);
			this.put("task", n), this.removeCompletion(t), this.emit();
		} catch (e) {
			e instanceof K && e.code === "undo_expired" ? this.toast("Rückgängig nicht mehr möglich.", { kind: "error" }) : await this.fail(e, () => {}), await this.reload();
		}
	}
	async reopen(e) {
		let t = this.get("task", e);
		t && (this.put("task", {
			...t,
			status: "open"
		}), this.emit());
		try {
			this.put("task", await this.api.reopen(e)), this.removeCompletion(e), this.emit();
		} catch (e) {
			await this.fail(e, () => {
				t && this.put("task", t);
			});
		}
	}
	async vote(e) {
		let t = this.get("idea", e), n = this.userId, r = t.votes.includes(n) ? t.votes.filter((e) => e !== n) : [...t.votes, n];
		this.put("idea", {
			...t,
			votes: r
		}), this.emit();
		try {
			this.put("idea", await this.api.vote(e)), this.emit();
		} catch (e) {
			await this.fail(e, () => this.put("idea", t));
		}
	}
	async comment(e, t) {
		try {
			this.put("idea", await this.api.comment(e, t)), this.emit();
		} catch (e) {
			await this.fail(e, () => {});
		}
	}
	async commentDelete(e, t) {
		try {
			this.put("idea", await this.api.commentDelete(e, t)), this.emit();
		} catch (e) {
			await this.fail(e, () => {});
		}
	}
	async convert(e, t) {
		try {
			let n = await this.api.convert(e, t);
			this.put("idea", n.idea), this.put(t, n.item), this.emit(), this.toast(t === "task" ? "Als Aufgabe angelegt" : "Als Projekt angelegt");
		} catch (e) {
			await this.fail(e, () => {});
		}
	}
	async serviceDone(e) {
		try {
			this.put("device", await this.api.serviceDone(e)), this.emit(), this.toast("Wartung eingetragen");
		} catch (e) {
			await this.fail(e, () => {});
		}
	}
	async setGamification(e) {
		let t = this.data.settings;
		this.data.settings = {
			...t,
			gamification: e
		}, this.emit();
		try {
			this.data.settings = await this.api.settings({ gamification: e }), this.emit();
		} catch (e) {
			await this.fail(e, () => {
				this.data.settings = t;
			});
		}
	}
	async setVacation(e, t) {
		try {
			let n = await this.api.vacation(e, t);
			this.data.settings = n.settings, await this.reload(), this.toast(e ? `Urlaubsmodus an · ${n.count} Aufgaben verschoben` : "Urlaubsmodus beendet");
		} catch (e) {
			await this.fail(e, () => {});
		}
	}
	async doImport(e, t) {
		try {
			let n = await this.api.import(e, t);
			await this.reload(), this.toast(`Import erfolgreich · ${n.counts.tasks ?? 0} Aufgaben`);
		} catch {
			this.toast("Import fehlgeschlagen – Datei prüfen.", { kind: "error" });
		}
	}
	async seed() {
		try {
			await this.api.seedDemo(!1), await this.reload(), this.toast("Demo-Daten geladen");
		} catch (e) {
			await this.fail(e, () => {});
		}
	}
	setScope(e) {
		this.scope = e, localStorage.setItem("haushaltsplaner.scope", e), this.emit();
	}
	userName(e) {
		return e ? this.users.find((t) => t.id === e)?.name ?? "Unbekannt" : "Jemand";
	}
	assigneeLabel(e) {
		return !e || e.mode === "none" ? "Nicht zugewiesen" : e.mode === "all" ? "Alle" : e.primary ? this.users.find((t) => t.id === e.primary)?.name ?? "Ehemalige Person" : "Nicht zugewiesen";
	}
	get me() {
		return this.users.find((e) => e.id === this.userId);
	}
}(), en = (e, t) => e + t === 0 ? 100 : Math.round(100 * e / (e + t));
function tn(e, t) {
	let n = e.assignee;
	return n.mode === "all" || !!t && (n.primary === t || n.deputy === t);
}
var Z = (e) => Object.values(e.tasks).filter((e) => e.status === "open");
function nn(e, t, n = () => !0, r = () => !0) {
	let i = e.completions.filter((e) => function(e) {
		let t = new Date(e);
		return `${t.getFullYear()}-${q(t.getMonth() + 1)}-${q(t.getDate())}`;
	}(e.at) === t && r(e)).length, a = Z(e).filter((e) => !!e.due && e.due <= t && n(e)).length;
	return {
		done: i,
		open: a,
		pct: en(i, a)
	};
}
// src/card.ts
var Q = 44, rn = 2 * Math.PI * Q, an = class extends G {
	constructor(...e) {
		super(...e), this.done = /* @__PURE__ */ new Set();
	}
	static {
		this.properties = {
			_hass: { state: !0 },
			_cfg: { state: !0 },
			_tick: { state: !0 }
		};
	}
	static {
		this.styles = o`
    :host { --_acc: var(--primary-color, #0381fe); --_text: var(--primary-text-color, #111114); --_text2: var(--secondary-text-color, #5b5b63); --_surf2: var(--secondary-background-color, #f7f7f9); --_div: var(--divider-color, rgba(0,0,0,.08)); --_ok: var(--success-color, #2db665); display: block; }
    ha-card { padding: 20px; border-radius: var(--ha-card-border-radius, 26px); font-family: var(--paper-font-body1_-_font-family, system-ui, "Roboto", sans-serif); color: var(--_text); cursor: pointer; }
    * { box-sizing: border-box; }
    .top { display: flex; align-items: center; gap: 16px; }
    .ring { position: relative; width: 88px; height: 88px; flex: none; }
    svg { display: block; transform: rotate(-90deg); }
    circle { fill: none; stroke-width: 9; stroke-linecap: round; }
    .t { stroke: var(--_surf2); }
    .v { stroke: var(--_acc); transition: stroke-dashoffset .52s cubic-bezier(.22,1,.36,1); }
    .pct { position: absolute; inset: 0; display: grid; place-content: center; font-size: 22px; font-weight: 700; font-variant-numeric: tabular-nums; }
    .h { font-size: 17px; font-weight: 600; } .s { font-size: 13px; color: var(--_text2); font-weight: 500; margin-top: 2px; font-variant-numeric: tabular-nums; }
    ul { list-style: none; margin: 16px 0 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
    li { display: flex; align-items: center; gap: 8px; min-height: 48px; }
    .chk { width: 44px; height: 44px; flex: none; display: grid; place-items: center; border: 0; background: none; padding: 0; cursor: pointer; border-radius: 50%; }
    .chk i { width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--c); display: block; transition: background .18s, transform .32s cubic-bezier(.22,1,.36,1); }
    .chk:hover i, .chk.on i { background: var(--c); } .chk.on i { transform: scale(1.15); }
    .chk:focus-visible { outline: 3px solid var(--_acc); }
    .tt { font-size: 15px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .tt.on { text-decoration: line-through; color: var(--_text2); }
    .dd { font-size: 12px; color: var(--_text2); } .dd.od { color: var(--error-color, #c9301f); font-weight: 600; }
    .empty { text-align: center; padding: 16px 0 4px; color: var(--_text2); }
    @media (prefers-reduced-motion: reduce) { * { transition-duration: .01ms !important; } }
  `;
	}
	setConfig(e) {
		this._cfg = {
			title: e?.title,
			max_items: Math.max(1, Math.min(10, e?.max_items ?? 3))
		};
	}
	getCardSize() {
		return 3 + (this._cfg?.max_items ?? 3) * .5;
	}
	static getStubConfig() {
		return { title: "Haushalt" };
	}
	set hass(e) {
		this._hass = e, X.setHass(e);
	}
	get hass() {
		return this._hass;
	}
	connectedCallback() {
		super.connectedCallback(), this.off = X.on(() => this.requestUpdate());
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.off?.();
	}
	open(e) {
		e.target.closest(".chk") || (history.pushState(null, "", "/haushaltsplaner"), window.dispatchEvent(new CustomEvent("location-changed", {
			detail: { replace: !1 },
			bubbles: !0,
			composed: !0
		})));
	}
	async check(e) {
		this.done.add(e.id), this.requestUpdate(), await new Promise((e) => setTimeout(e, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 380)), await X.complete(e.id), this.done.delete(e.id), this.requestUpdate();
	}
	render() {
		let e = this._cfg ?? { max_items: 3 }, t = X.data, n = X.serverDate, r = X.userId, i = (e) => tn(e, r), a = nn(t, n, i, (e) => e.by === r), o = Z(t).filter((e) => e.due && (i(e) || e.assignee.mode === "none")).sort((e, t) => e.due.localeCompare(t.due)).slice(0, e.max_items ?? 3), s = a.open;
		return P`<ha-card @click=${this.open}>
      <div class="top"><div class="ring"><svg width="88" height="88" role="img" aria-label="Tagesfortschritt ${a.pct} Prozent"><circle class="t" cx="44" cy="44" r=${Q}/><circle class="v" cx="44" cy="44" r=${Q} stroke-dasharray=${rn} stroke-dashoffset=${rn * (1 - a.pct / 100)}/></svg><div class="pct">${a.pct}<span style="font-size:12px">%</span></div></div>
        <div><div class="h">${e.title ?? "Haushalt"}</div><div class="s">${X.loaded ? s ? `${s} ${s === 1 ? "Aufgabe" : "Aufgaben"} offen heute` : "Heute alles erledigt" : "Wird geladen …"}</div></div></div>
      ${o.length ? P`<ul>${o.map((e) => P`<li><button class="chk ${this.done.has(e.id) ? "on" : ""}" style="--c:var(--hp-area-${e.area}, ${{
			haus: "#0381fe",
			garten: "#2db665",
			haushalt: "#a06cf2",
			technik: "#f5a623"
		}[e.area]})" role="checkbox" aria-checked=${this.done.has(e.id)} aria-label=${"Erledigt: " + e.title} @click=${() => this.check(e)}><i></i></button>
        <div style="min-width:0"><div class="tt ${this.done.has(e.id) ? "on" : ""}">${e.title}</div><div class="dd ${e.due < n ? "od" : ""}">${ut(e.due, n)}</div></div></li>`)}</ul>` : X.loaded ? P`<div class="empty">Keine anstehenden Aufgaben</div>` : I}
    </ha-card>`;
	}
};
customElements.get("haushaltsplaner-summary-card") || customElements.define("haushaltsplaner-summary-card", an);
var $ = window;
$.customCards = $.customCards || [], $.customCards.some((e) => e.type === "haushaltsplaner-summary-card") || $.customCards.push({
	type: "haushaltsplaner-summary-card",
	name: "Haushaltsplaner",
	description: "Tagesfortschritt und die nächsten fälligen Aufgaben",
	preview: !0
});
export { an as HaushaltsplanerSummaryCard };
