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
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: ee, getPrototypeOf: te } = Object, p = globalThis, m = p.trustedTypes, ne = m ? m.emptyScript : "", re = p.reactiveElementPolyfillSupport, h = (e, t) => e, ie = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? ne : null;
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
}, ae = (e, t) => !l(e, t), oe = {
	attribute: !0,
	type: String,
	converter: ie,
	reflect: !1,
	useDefault: !1,
	hasChanged: ae
};
Symbol.metadata ??= Symbol("metadata"), p.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var g = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = oe) {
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
		return this.elementProperties.get(e) ?? oe;
	}
	static _$Ei() {
		if (this.hasOwnProperty(h("elementProperties"))) return;
		let e = te(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(h("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(h("properties"))) {
			let e = this.properties, t = [...f(e), ...ee(e)];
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
			let i = (n.converter?.toAttribute === void 0 ? ie : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? ie : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? ae)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
g.elementStyles = [], g.shadowRootOptions = { mode: "open" }, g[h("elementProperties")] = /* @__PURE__ */ new Map(), g[h("finalized")] = /* @__PURE__ */ new Map(), re?.({ ReactiveElement: g }), (p.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var se = globalThis, ce = (e) => e, le = se.trustedTypes, ue = le ? le.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, de = "$lit$", _ = `lit$${Math.random().toFixed(9).slice(2)}$`, et = "?" + _, tt = `<${et}>`, v = document, nt = () => v.createComment(""), rt = (e) => e === null || typeof e != "object" && typeof e != "function", it = Array.isArray, at = (e) => it(e) || typeof e?.[Symbol.iterator] == "function", ot = "[ 	\n\f\r]", y = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, st = /-->/g, ct = />/g, b = RegExp(`>|${ot}(?:([^\\s"'>=/]+)(${ot}*=${ot}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), lt = /'/g, ut = /"/g, dt = /^(?:script|style|textarea|title)$/i, en = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), x = en(1), S = en(2), C = Symbol.for("lit-noChange"), w = Symbol.for("lit-nothing"), tn = /* @__PURE__ */ new WeakMap(), T = v.createTreeWalker(v, 129);
function nn(e, t) {
	if (!it(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ue === void 0 ? t : ue.createHTML(t);
}
var rn = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = y;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === y ? c[1] === "!--" ? o = st : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = b) : (dt.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = b) : o = ct : o === b ? c[0] === ">" ? (o = i ?? y, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? b : c[3] === "\"" ? ut : lt) : o === ut || o === lt ? o = b : o === st || o === ct ? o = y : (o = b, i = void 0);
		let d = o === b && e[t + 1].startsWith("/>") ? " " : "";
		a += o === y ? n + tt : l >= 0 ? (r.push(s), n.slice(0, l) + de + n.slice(l) + _ + d) : n + _ + (l === -2 ? t : d);
	}
	return [nn(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, an = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = rn(t, n);
		if (this.el = e.createElement(l, r), T.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = T.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(de)) {
					let t = u[o++], n = i.getAttribute(e).split(_), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? cn : r[1] === "?" ? ln : r[1] === "@" ? un : D
					}), i.removeAttribute(e);
				} else e.startsWith(_) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (dt.test(i.tagName)) {
					let e = i.textContent.split(_), t = e.length - 1;
					if (t > 0) {
						i.textContent = le ? le.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], nt()), T.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], nt());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === et) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(_, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += _.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = v.createElement("template");
		return n.innerHTML = e, n;
	}
};
function E(e, t, n = e, r) {
	if (t === C) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = rt(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = E(e, i._$AS(e, t.values), i, r)), t;
}
var on = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? v).importNode(t, !0);
		T.currentNode = r;
		let i = T.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new sn(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new dn(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = T.nextNode(), a++);
		}
		return T.currentNode = v, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, sn = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = w, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = E(this, e, t), rt(e) ? e === w || e == null || e === "" ? (this._$AH !== w && this._$AR(), this._$AH = w) : e !== this._$AH && e !== C && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? at(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== w && rt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(v.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = an.createElement(nn(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new on(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = tn.get(e.strings);
		return t === void 0 && tn.set(e.strings, t = new an(e)), t;
	}
	k(t) {
		it(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(nt()), this.O(nt()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = ce(e).nextSibling;
			ce(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, D = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = w, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = w;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = E(this, e, t, 0), (a = !rt(e) || e !== this._$AH && e !== C) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = E(this, r[n + o], t, o)) === C && (s = this._$AH[o]), a ||= !rt(s) || s !== this._$AH[o], s === w ? e = w : e !== w && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === w ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, cn = class extends D {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === w ? void 0 : e;
	}
}, ln = class extends D {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== w);
	}
}, un = class extends D {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = E(this, e, t, 0) ?? w) === C) return;
		let n = this._$AH, r = e === w && n !== w || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== w && (n === w || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, dn = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		E(this, e);
	}
}, er = {
	M: de,
	P: _,
	A: et,
	C: 1,
	L: rn,
	R: on,
	D: at,
	V: E,
	I: sn,
	H: D,
	N: ln,
	U: un,
	B: cn,
	F: dn
};
(0, se.litHtmlPolyfillSupport)?.(an, sn), (se.litHtmlVersions ??= []).push("3.3.3");
var tr = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new sn(t.insertBefore(nt(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, nr = globalThis, O = class extends g {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = tr(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return C;
	}
};
O._$litElement$ = !0, O.finalized = !0, nr.litElementHydrateSupport?.({ LitElement: O }), (0, nr.litElementPolyfillSupport)?.({ LitElement: O }), (nr.litElementVersions ??= []).push("4.2.2");
// node_modules/lit-html/directive.js
var rr = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), ir = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, { I: ar } = er, or = {}, sr = (e, t = or) => e._$AH = t, cr = rr(class extends ir {
	constructor() {
		super(...arguments), this.key = w;
	}
	render(e, t) {
		return this.key = e, t;
	}
	update(e, [t, n]) {
		return t !== this.key && (sr(e), this.key = t), n;
	}
}), k = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, lr = {
	attribute: !0,
	type: String,
	converter: ie,
	reflect: !1,
	hasChanged: ae
}, ur = (e = lr, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function A(e) {
	return (t, n) => typeof n == "object" ? ur(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function j(e) {
	return A({
		...e,
		state: !0,
		attribute: !1
	});
}
// node_modules/@lit/reactive-element/decorators/base.js
var dr = (e, t, n) => (n.configurable = !0, n.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, n), n);
// node_modules/@lit/reactive-element/decorators/query.js
function ei(e, t) {
	return (n, r, i) => {
		let a = (t) => t.renderRoot?.querySelector(e) ?? null;
		if (t) {
			let { get: e, set: t } = typeof r == "object" ? n : i ?? (() => {
				let e = Symbol();
				return {
					get() {
						return this[e];
					},
					set(t) {
						this[e] = t;
					}
				};
			})();
			return dr(n, r, { get() {
				let n = e.call(this);
				return n === void 0 && ((n = a(this)) !== null || this.hasUpdated) && t.call(this, n), n;
			} });
		}
		return dr(n, r, { get() {
			return a(this);
		} });
	};
}
// src/styles/tokens.ts
var ti = o`
  :host {
    --hp-bg: #f2f2f4; --hp-bg-elev: #ffffff; --hp-surface: #ffffff; --hp-surface-2: #f7f7f9;
    --hp-text: #111114; --hp-text-2: #5b5b63; --hp-divider: rgba(0,0,0,.06);
    --hp-accent: #0381fe; --hp-accent-text: #0368d1; --hp-on-accent: #ffffff;
    --hp-success: #2db665; --hp-success-text: #12803d; --hp-warning: #f5a623; --hp-warning-text: #8a5a00; --hp-danger: #ff6b5b; --hp-danger-text: #c9301f;
    --hp-area-haus: #0381fe; --hp-area-garten: #2db665; --hp-area-haushalt: #a06cf2; --hp-area-technik: #f5a623;
    --hp-glass: rgba(242,242,244,.72);
    --hp-shadow: 0 1px 2px rgba(0,0,0,.04), 0 8px 28px rgba(20,30,60,.07); --hp-shadow-lg: 0 2px 4px rgba(0,0,0,.05), 0 18px 44px rgba(20,30,60,.14);
    --hp-mesh1: #7cb8ff; --hp-mesh2: #b794f6; --hp-mesh3: #5eead4; --hp-mesh-o: .34;
    --hp-radius-card: 26px; --hp-radius-item: 18px; --hp-radius-pill: 999px; --hp-radius-sheet: 28px;
    --hp-s1: 4px; --hp-s2: 8px; --hp-s3: 12px; --hp-s4: 16px; --hp-s5: 20px; --hp-s6: 24px; --hp-s7: 32px;
    --hp-font: system-ui, -apple-system, "Roboto", "Inter", "Segoe UI", sans-serif;
    --hp-ease: cubic-bezier(0.22, 1, 0.36, 1); --hp-spring: cubic-bezier(0.34, 1.45, 0.64, 1);
    --hp-fast: 180ms; --hp-base: 320ms; --hp-slow: 520ms;
    color: var(--hp-text); font-family: var(--hp-font); font-size: 15px; line-height: 1.4;
  }
  :host([data-theme="dark"]) {
    --hp-bg: #010102; --hp-bg-elev: #17171a; --hp-surface: #1c1c1e; --hp-surface-2: #2a2a2e;
    --hp-text: #f5f5f7; --hp-text-2: #a1a1a8; --hp-divider: rgba(255,255,255,.08);
    --hp-accent: #3b9bff; --hp-accent-text: #6cb3ff; --hp-success-text: #4fd486; --hp-warning-text: #f7b955; --hp-danger-text: #ff8a7d;
    --hp-glass: rgba(1,1,2,.72); --hp-shadow: 0 1px 2px rgba(0,0,0,.4), 0 8px 28px rgba(0,0,0,.35); --hp-shadow-lg: 0 18px 44px rgba(0,0,0,.6); --hp-mesh-o: .3;
  }
  @media (prefers-reduced-motion: reduce) {
    :host { --hp-fast: 0.01ms; --hp-base: 0.01ms; --hp-slow: 0.01ms; }
  }
`, M = o`
  *, *::before, *::after { box-sizing: border-box; }
  :host { -webkit-tap-highlight-color: transparent; }
  button, input, select, textarea { font: inherit; color: inherit; }
  button { cursor: pointer; border: 0; background: none; padding: 0; }
  :focus-visible { outline: 3px solid var(--hp-accent); outline-offset: 2px; border-radius: 8px; }
  svg.ic { flex: none; width: 20px; height: 20px; overflow: hidden; }
  .num { font-variant-numeric: tabular-nums; }
  h1, h2, h3, p { margin: 0; }
  .display { font-size: 34px; font-weight: 700; letter-spacing: -.02em; line-height: 1.1; }
  .title { font-size: 22px; font-weight: 700; letter-spacing: -.01em; }
  .headline { font-size: 17px; font-weight: 600; }
  .caption { font-size: 13px; font-weight: 500; color: var(--hp-text-2); }
  .card { background: var(--hp-surface); border-radius: var(--hp-radius-card); padding: var(--hp-s5); box-shadow: var(--hp-shadow); }
  .section-title { font-size: 13px; font-weight: 600; color: var(--hp-text-2); text-transform: uppercase; letter-spacing: .06em; margin: var(--hp-s6) var(--hp-s2) var(--hp-s2); display: flex; align-items: center; gap: 8px; }
  .section-title.danger { color: var(--hp-danger-text); }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 0 var(--hp-s5); border-radius: var(--hp-radius-pill); font-weight: 600; background: var(--hp-surface-2); color: var(--hp-text); transition: transform var(--hp-fast) var(--hp-ease), filter var(--hp-fast); }
  .btn:active { transform: scale(.96); }
  .btn.primary { background: var(--hp-accent); color: var(--hp-on-accent); }
  .btn.danger { color: var(--hp-danger-text); }
  .btn.small { min-height: 34px; padding: 0 var(--hp-s3); font-size: 13px; }
  .btn[disabled] { opacity: .45; pointer-events: none; }
  .icon-btn { width: 44px; height: 44px; border-radius: 50%; display: inline-grid; place-items: center; color: var(--hp-text); transition: background var(--hp-fast); }
  .icon-btn:hover { background: var(--hp-divider); }
  .icon-btn svg { width: 22px; height: 22px; }
  .chip { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 0 14px; border-radius: var(--hp-radius-pill); background: var(--hp-surface); color: var(--hp-text); font-size: 14px; font-weight: 500; white-space: nowrap; box-shadow: inset 0 0 0 1px var(--hp-divider); transition: background var(--hp-fast), color var(--hp-fast), transform var(--hp-fast) var(--hp-ease); }
  .chip:active { transform: scale(.95); }
  .chip[aria-pressed="true"], .chip.on { background: var(--hp-accent); color: var(--hp-on-accent); box-shadow: none; }
  .chip .dot { width: 8px; height: 8px; border-radius: 50%; background: currentColor; }
  .chips { display: flex; gap: var(--hp-s2); overflow-x: auto; padding: 2px 2px var(--hp-s2); scrollbar-width: none; flex-wrap: nowrap; }
  .chips::-webkit-scrollbar { display: none; }
  .chips.wrap { flex-wrap: wrap; overflow: visible; }
  .tag { display: inline-flex; align-items: center; gap: 4px; padding: 2px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; background: var(--hp-surface-2); color: var(--hp-text-2); }
  .tag.ok { background: color-mix(in srgb, var(--hp-success) 16%, transparent); color: var(--hp-success-text); }
  .tag.warn { background: color-mix(in srgb, var(--hp-warning) 20%, transparent); color: var(--hp-warning-text); }
  .tag.bad { background: color-mix(in srgb, var(--hp-danger) 18%, transparent); color: var(--hp-danger-text); }
  .tag.acc { background: color-mix(in srgb, var(--hp-accent) 14%, transparent); color: var(--hp-accent-text); }
  .list { display: flex; flex-direction: column; gap: var(--hp-s2); }
  .grid2 { display: grid; gap: var(--hp-s4); grid-template-columns: 1fr; }
  @media (min-width: 960px) { .grid2 { grid-template-columns: 1fr 1fr; align-items: start; } .span2 { grid-column: 1 / -1; } }
  .bar { height: 10px; border-radius: 999px; background: var(--hp-surface-2); overflow: hidden; }
  .bar > i { display: block; height: 100%; border-radius: inherit; background: var(--hp-accent); width: var(--w, 0%); transition: width var(--hp-slow) var(--hp-ease); }
  .muted { color: var(--hp-text-2); }
  .row { display: flex; align-items: center; gap: var(--hp-s3); }
  .grow { flex: 1; min-width: 0; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  @keyframes rise { from { opacity: 0; transform: translateY(14px); } }
  @keyframes popin { from { opacity: 0; transform: scale(.9); } }
  @keyframes drift { to { transform: translateX(14px); } }
  @keyframes bob { to { transform: translateY(-5px); } }
  @keyframes twk { 50% { opacity: .25; } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes sway { to { transform: rotate(5deg); } }
  .st { animation: rise var(--hp-slow) var(--hp-ease) both; animation-delay: calc(var(--i, 0) * 36ms); }
  svg .pulse, svg .drift, svg .rise, svg .rise2, svg .spin, svg .sway, svg .twk { transform-box: fill-box; transform-origin: center; }
  svg .pulse { animation: pulse 3.2s ease-in-out infinite alternate; }
  @keyframes pulse { to { transform: scale(1.07); } }
  svg .drift { animation: drift 7s ease-in-out infinite alternate; }
  svg .rise { animation: bob 3s ease-in-out infinite alternate; }
  svg .rise2 { animation: bob 6s ease-in-out infinite alternate; }
  svg .spin { animation: spin 60s linear infinite; }
  svg .sway { transform-origin: bottom center; animation: sway 3s ease-in-out infinite alternate; }
  svg .twk { animation: twk 2.6s ease-in-out infinite; }
  svg.cover { display: block; width: 100%; height: 100%; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; animation-delay: 0s !important; transition-duration: 0.01ms !important; } }
  .item { background: var(--hp-surface); border-radius: var(--hp-radius-item); padding: var(--hp-s3) var(--hp-s4); box-shadow: var(--hp-shadow); }
`, N = class extends Error {
	constructor(e, t) {
		super(t), this.code = e;
	}
}, ni = class {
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
			throw new N(e?.code ?? "unknown", e?.message ?? String(e));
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
}, ri = (e) => String(e).padStart(2, "0");
function P(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(Date.UTC(t, n - 1, r));
}
function ii(e) {
	return `${e.getUTCFullYear()}-${ri(e.getUTCMonth() + 1)}-${ri(e.getUTCDate())}`;
}
function F(e, t) {
	let n = P(e);
	return n.setUTCDate(n.getUTCDate() + t), ii(n);
}
function I(e, t) {
	return Math.round((P(e).getTime() - P(t).getTime()) / 864e5);
}
function ai(e) {
	return (P(e).getUTCDay() + 6) % 7;
}
function oi(e) {
	return F(e, -ai(e));
}
function si(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${ri(t.getMonth() + 1)}-${ri(t.getDate())}`;
}
var ci = [
	"Montag",
	"Dienstag",
	"Mittwoch",
	"Donnerstag",
	"Freitag",
	"Samstag",
	"Sonntag"
], li = [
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
], ui = ci;
function L(e) {
	let t = P(e);
	return `${t.getUTCDate()}. ${li[t.getUTCMonth()]}`;
}
function di(e, t) {
	if (!e) return "Ohne Termin";
	let n = I(e, t);
	return n === 0 ? "Heute" : n === 1 ? "Morgen" : n === -1 ? "Gestern" : n < -1 ? `${-n} Tage überfällig` : n < 7 ? ci[ai(e)] : L(e);
}
function ea() {
	return Array.from(crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), (e) => e.toString(16).padStart(2, "0")).join("");
}
function ta(e, t = "EUR") {
	return new Intl.NumberFormat("de-DE", {
		style: "currency",
		currency: t
	}).format(e);
}
function na(e) {
	let t = P(e).getUTCMonth() + 1;
	return t >= 3 && t <= 5 ? "fruehling" : t <= 8 && t >= 6 ? "sommer" : t >= 9 && t <= 11 ? "herbst" : "winter";
}
var ra = (e, t = 0, n = 100) => Math.max(t, Math.min(n, e)), ia = {
	day: ["täglich", "Tage"],
	week: ["wöchentlich", "Wochen"],
	month: ["monatlich", "Monate"],
	year: ["jährlich", "Jahre"]
};
function aa(e) {
	let t = ia[e.freq];
	return e.interval <= 1 ? t[0] : `alle ${e.interval} ${t[1]}`;
}
function oa(e) {
	let t = new Date(e);
	return `${t.getDate()}. ${li[t.getMonth()]}`;
}
function sa(e) {
	let t = 7;
	for (let n of e) t = (t * 31 + n.charCodeAt(0)) % 360;
	return t;
}
function ca(e) {
	let t = e.trim().split(/\s+/);
	return ((t[0]?.[0] ?? "?") + (t.length > 1 ? t[t.length - 1][0] : "")).toUpperCase();
}
function la(e) {
	if (e < 0) return "abgelaufen";
	if (e < 45) return `noch ${e} Tage`;
	let t = Math.round(e / 30.4);
	return t >= 24 ? `noch ${(t / 12).toFixed(1).replace(".", ",")} Jahre` : `noch ${t} Monate`;
}
function R(e, t = "EUR") {
	return new Intl.NumberFormat("de-DE", {
		style: "currency",
		currency: t,
		minimumFractionDigits: e % 1 ? 2 : 0,
		maximumFractionDigits: 2
	}).format(e);
}
// src/state.ts
var ua = {
	task: "tasks",
	project: "projects",
	idea: "ideas",
	device: "devices"
}, da = () => ({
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
}), z = new class {
	constructor() {
		this.data = da(), this.loaded = !1, this.error = null, this.lastError = null, this.serverDate = ii(/* @__PURE__ */ new Date()), this.userId = null, this.isAdmin = !1, this.users = [], this.toasts = [], this.api = null, this.conn = null, this.listeners = /* @__PURE__ */ new Set(), this.tid = 0, this.reloading = null, this.unsub = null, this.scope = typeof localStorage < "u" && localStorage.getItem("haushaltsplaner.scope") || "mine";
	}
	on(e) {
		return this.listeners.add(e), () => this.listeners.delete(e);
	}
	emit() {
		this.listeners.forEach((e) => e());
	}
	setHass(e) {
		this.isAdmin = !!e.user?.is_admin, this.conn !== e.connection && (this.conn = e.connection, this.unsub?.(), this.api = new ni(e), this.init());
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
		else if (e.kind in ua) {
			let n = this.data[ua[e.kind]];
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
		t(), this.emit(), this.lastError = e instanceof N ? e.message : null, e instanceof N && e.code === "invalid_format" ? this.lastError ||= "Eingabe ungültig." : e instanceof N && e.code === "conflict" ? (this.toast("Wurde zwischenzeitlich geändert – Daten aktualisiert.", { kind: "error" }), await this.reload()) : e instanceof N && e.code === "unauthorized" ? this.toast("Dazu fehlt dir die Berechtigung.", { kind: "error" }) : this.toast("Konnte nicht gespeichert werden", { kind: "error" });
	}
	get(e, t) {
		return this.data[ua[e]][t];
	}
	put(e, t) {
		this.data[ua[e]][t.id] = t;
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
		let r = this.get(e, t), i = this.data[ua[e]];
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
			e instanceof N && [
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
			e instanceof N && e.code === "undo_expired" ? this.toast("Rückgängig nicht mehr möglich.", { kind: "error" }) : await this.fail(e, () => {}), await this.reload();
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
}(), B = class extends O {
	connectedCallback() {
		super.connectedCallback(), this.off = z.on(() => this.requestUpdate());
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.off?.();
	}
	fire(e, t) {
		this.dispatchEvent(new CustomEvent(e, {
			detail: t,
			bubbles: !0,
			composed: !0
		}));
	}
	openProject(e) {
		this.fire("hp-project", { id: e });
	}
	openEditor(e, t, n) {
		this.fire("hp-open", {
			kind: e,
			id: t,
			preset: n
		});
	}
}, eo = {
	today: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4.5V12l3.2 2",
	tasks: "M9 6h11M9 12h11M9 18h11M4 6l1.2 1.2L7 5.4M4 12l1.2 1.2L7 11.4M4 18l1.2 1.2L7 17.4",
	ideas: "M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z",
	house: "M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-8Z",
	plus: "M12 5v14M5 12h14",
	check: "m5 12.5 4.5 4.5L19 7.5",
	chevron: "m9 6 6 6-6 6",
	down: "m6 9 6 6 6-6",
	menu: "M4 7h16M4 12h16M4 17h16",
	theme: "M12 3v2m0 14v2M5 12H3m18 0h-2M6.3 6.3 4.9 4.9m14.2 14.2-1.4-1.4M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
	trash: "M5 7h14M10 7V4h4v3m-7 0 1 13h8l1-13M10 11v6m4-6v6",
	close: "m6 6 12 12M18 6 6 18",
	repeat: "M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3m13-3v2a4 4 0 0 1-4 4H4",
	clock: "M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
	phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
	mail: "M4 6h16v12H4zM4 7l8 6 8-6",
	cal: "M5 6h14v14H5zM5 10h14M9 3v4m6-4v4",
	tool: "M14.7 6.3a4 4 0 0 0 5 5L10 21l-4-4 8.7-10.7Z",
	download: "M12 4v11m-4-4 4 4 4-4M5 20h14",
	upload: "M12 16V5m-4 4 4-4 4 4M5 20h14",
	vote: "M12 4 5 13h4v7h6v-7h4l-7-9Z",
	comment: "M4 5h16v11H9l-5 4V5Z",
	link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1",
	user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
	edit: "M4 20h4L19 9l-4-4L4 16v4Z",
	flame: "M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9Z",
	trophy: "M8 4h8v6a4 4 0 0 1-8 0V4ZM8 6H4v1a4 4 0 0 0 4 4m8-5h4v1a4 4 0 0 1-4 4M12 14v4m-3 2h6",
	box: "M4 8l8-4 8 4v8l-8 4-8-4V8Zm0 0 8 4 8-4M12 12v8",
	sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z",
	moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z",
	projects: "M12 3 3 8l9 5 9-5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5",
	back: "m15 6-6 6 6 6",
	euro: "M17 7.5A6 6 0 0 0 7 12a6 6 0 0 0 10 4.5M5 10.5h8M5 13.5h8",
	list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
	pin: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
	search: "m21 21-4.3-4.3M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z",
	beach: "M3 20h18M12 4a8 8 0 0 1 8 8H4a8 8 0 0 1 8-8Zm0 8v8"
}, V = (e, t = 1.75) => S`<svg class="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=${t} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${eo[e] ?? ""}/></svg>`, to = (e, t) => e + t === 0 ? 100 : Math.round(100 * e / (e + t));
function no(e, t) {
	let n = e.assignee;
	return n.mode === "all" || !!t && (n.primary === t || n.deputy === t);
}
var H = (e) => Object.values(e.tasks).filter((e) => e.status === "open");
function ro(e, t, n = () => !0, r = () => !0) {
	let i = e.completions.filter((e) => si(e.at) === t && r(e)).length, a = H(e).filter((e) => !!e.due && e.due <= t && n(e)).length;
	return {
		done: i,
		open: a,
		pct: to(i, a)
	};
}
function io(e, t, n = () => !0, r = () => !0) {
	let i = oi(t), a = F(i, 6), o = e.completions.filter((e) => {
		let t = si(e.at);
		return t >= i && t <= a && r(e);
	}).length, s = H(e).filter((e) => !!e.due && e.due <= a && n(e)).length;
	return {
		done: o,
		open: s,
		pct: to(o, s)
	};
}
function ao(e, t) {
	let n = new Set(e.map((e) => si(e.at))), r = n.has(t) ? t : F(t, -1), i = 0;
	for (; n.has(r);) i++, r = F(r, -1);
	return i;
}
function oo(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e.completions) {
		let e = t.by ?? "";
		n.has(e) || n.set(e, []), n.get(e).push(t);
	}
	return [...n.entries()].map(([e, n]) => ({
		user: e || null,
		count: n.length,
		points: n.reduce((e, t) => e + 1 + +(t.priority === "hoch"), 0),
		streak: ao(n, t)
	})).sort((e, t) => t.points - e.points);
}
function so(e, t, n, r = () => !0, i = () => !0) {
	return ro(e, t, (e) => e.area === n && r(e), (e) => e.area === n && i(e));
}
function co(e, t) {
	let n = Object.values(e.tasks).filter((e) => e.project_id === t), r = n.filter((e) => e.status === "done").length;
	return {
		done: r,
		total: n.length,
		pct: n.length ? Math.round(100 * r / n.length) : 0
	};
}
function lo(e, t, n = () => !0) {
	let r = oi(t), i = [
		0,
		0,
		0,
		0,
		0,
		0,
		0
	];
	for (let t of e.completions) {
		if (!n(t)) continue;
		let e = I(si(t.at), r);
		e >= 0 && e < 7 && i[e]++;
	}
	return i;
}
var uo = (e, t) => Object.values(e.tasks).filter((e) => e.project_id === t), es = (e) => !e.project_id, U = [
	"haus",
	"garten",
	"haushalt",
	"technik"
], W = {
	haus: "Haus",
	garten: "Garten",
	haushalt: "Haushalt",
	technik: "Technik"
}, ts = {
	niedrig: "Niedrig",
	normal: "Normal",
	hoch: "Hoch"
}, ns = {
	fruehling: "Frühling",
	sommer: "Sommer",
	herbst: "Herbst",
	winter: "Winter"
}, rs = [
	["terrasse", "Terrasse"],
	["renovierung", "Renovierung"],
	["garten", "Garten"],
	["dach", "Dach"],
	["bad", "Bad"],
	["kueche", "Küche"],
	["technik", "Technik"],
	["energie", "Energie"],
	["moebel", "Möbel"],
	["allgemein", "Allgemein"]
], is = {
	terrasse: ["#FFC371", "#FF6B6B"],
	renovierung: ["#9BA8FF", "#5B63F0"],
	garten: ["#7BE8B0", "#16996A"],
	dach: ["#7CC0FF", "#4A5CF2"],
	bad: ["#6FE0EE", "#3B86DE"],
	kueche: ["#FFD983", "#FF8F5C"],
	technik: ["#5568C8", "#1D2660"],
	energie: ["#FFE56B", "#F29A0E"],
	moebel: ["#D4AEFF", "#8A5CF0"],
	allgemein: ["#79B6FF", "#3C6FE8"]
}, as = {
	haus: "renovierung",
	garten: "garten",
	haushalt: "allgemein",
	technik: "technik"
}, G = "#fff", os = {
	terrasse: () => S`<circle class="pulse" cx="312" cy="62" r="30" fill=${G} opacity=".9"/><circle cx="312" cy="62" r="48" fill=${G} opacity=".18"/>
    <path d="M0 150 400 128V220H0Z" fill="#7a3a2a" opacity=".5"/><path d="M0 172 400 152M0 196 400 180M0 216 400 206" stroke=${G} stroke-opacity=".28" stroke-width="2"/>
    <path d="M70 168 84 144M150 164 164 140M250 156 262 134M330 150 342 130" stroke=${G} stroke-opacity=".18" stroke-width="2"/>
    <path d="M118 62V152" stroke=${G} stroke-width="4" stroke-linecap="round"/><path d="M62 104Q118 28 174 104Z" fill=${G}/><path d="M118 52 92 104M118 52 144 104" stroke="#FF6B6B" stroke-opacity=".55" stroke-width="3"/>
    <path d="M318 132h36l-6 26h-24Z" fill="#fff" opacity=".85"/><path d="M336 132c-14-8-18-24-8-34 4 12 10 18 8 34Zm0 0c12-6 22-4 28-18-14-2-24 6-28 18Z" fill="#2db665" opacity=".9"/>`,
	renovierung: () => S`<rect x="0" y="0" width="190" height="220" fill=${G} opacity=".14"/><path d="M60 40h120" stroke="#FFD166" stroke-width="22" stroke-linecap="round" opacity=".95"/>
    <rect x="150" y="62" width="150" height="40" rx="12" fill=${G}/><rect x="150" y="62" width="150" height="14" rx="7" fill="#FFD166" opacity=".8"/><path d="M300 82h34a10 10 0 0 1 10 10v22H214" fill="none" stroke=${G} stroke-width="7" stroke-linecap="round"/><rect x="204" y="112" width="20" height="62" rx="8" fill=${G}/>
    <path d="M330 30v180M376 30v180M330 62h46M330 104h46M330 146h46M330 188h46" stroke=${G} stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="168" r="26" fill=${G} opacity=".2"/>`,
	garten: () => S`<circle class="pulse" cx="318" cy="56" r="28" fill="#FFF3B0"/><path class="drift" d="M70 56h60a14 14 0 0 0 0-28 20 20 0 0 0-38-4 16 16 0 0 0-22 32Z" fill=${G} opacity=".85"/>
    <path d="M0 150Q100 100 210 142T400 126V220H0Z" fill="#0d7a52" opacity=".55"/><path d="M0 184Q120 140 250 178T400 170V220H0Z" fill="#0d7a52" opacity=".6"/>
    <path d="M110 176V120" stroke="#6b3d1d" stroke-width="8" stroke-linecap="round"/><circle cx="110" cy="100" r="34" fill="#0f8a5c"/><circle cx="90" cy="118" r="22" fill="#14a56d"/><circle cx="132" cy="116" r="22" fill="#14a56d"/>
    <circle cx="236" cy="176" r="7" fill="#FF8FA3"/><circle cx="268" cy="186" r="7" fill="#FFD166"/><circle cx="300" cy="172" r="7" fill="#FF8FA3"/><path d="M236 183v22M268 193v18M300 179v26" stroke="#0a5e3f" stroke-width="3"/>`,
	dach: () => S`<path class="drift" d="M40 70h70a16 16 0 0 0 0-32 24 24 0 0 0-44-4 18 18 0 0 0-26 36Z" fill=${G} opacity=".8"/><path class="drift" d="M290 50h60a13 13 0 0 0 0-26 18 18 0 0 0-34-3 14 14 0 0 0-26 29Z" fill=${G} opacity=".6"/>
    <rect x="130" y="110" width="170" height="110" fill=${G} opacity=".92"/><path d="M104 114 215 40 326 114Z" fill="#FF7A6B"/><path d="M104 114 215 40 326 114" stroke="#fff" stroke-opacity=".4" stroke-width="4" fill="none"/><rect x="262" y="52" width="22" height="42" fill="#c9503f"/>
    <rect x="156" y="136" width="44" height="44" rx="6" fill="#7CC0FF"/><rect x="230" y="136" width="44" height="84" rx="6" fill="#4A5CF2" opacity=".85"/><path d="M178 136v44M156 158h44" stroke=${G} stroke-width="3"/>`,
	bad: () => S`<path d="M0 60H400M0 120H400M0 180H400M80 0V220M160 0V220M240 0V220M320 0V220" stroke=${G} stroke-opacity=".22" stroke-width="3"/>
    <path d="M60 130h250a6 6 0 0 1 6 6v8a54 54 0 0 1-54 54H114a54 54 0 0 1-54-54v-8a6 6 0 0 1 6-6Z" fill=${G}/><path d="M74 130V70a16 16 0 0 1 32 0" stroke=${G} stroke-width="8" fill="none" stroke-linecap="round"/><path d="M88 214v-6M286 214v-6" stroke=${G} stroke-width="8" stroke-linecap="round"/>
    <circle class="pulse" cx="238" cy="104" r="16" fill=${G} opacity=".7"/><circle cx="272" cy="86" r="10" fill=${G} opacity=".55"/><circle cx="214" cy="80" r="8" fill=${G} opacity=".5"/><circle cx="330" cy="60" r="20" fill=${G} opacity=".2"/>`,
	kueche: () => S`<path d="M0 50H400M0 110H400M0 170H400M67 0V220M133 0V220M200 0V220M267 0V220M333 0V220" stroke=${G} stroke-opacity=".25" stroke-width="3"/>
    <rect x="0" y="170" width="400" height="50" fill="#a8421d" opacity=".4"/><rect x="110" y="104" width="150" height="62" rx="12" fill=${G}/><rect x="96" y="92" width="178" height="18" rx="9" fill=${G} opacity=".85"/><path d="M260 124h36a8 8 0 0 1 0 16h-36" stroke=${G} stroke-width="8" fill="none" stroke-linecap="round"/>
    <path class="rise" d="M150 78q-12-16 0-30t0-28M186 78q-12-16 0-30t0-28M222 78q-12-16 0-30t0-28" stroke=${G} stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><path d="M340 30v70M320 30v50M360 30v60" stroke=${G} stroke-width="6" stroke-linecap="round" opacity=".8"/>`,
	technik: () => S`<path d="M0 60h90l30 30h60M400 40H300l-30 30h-40M0 150h110l24-24h46M400 170H290l-30-30h-34M180 220v-40M220 0v40" stroke="#5EEAD4" stroke-opacity=".55" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="160" y="70" width="80" height="80" rx="14" fill="#0f1747" stroke="#5EEAD4" stroke-width="4"/><rect x="180" y="90" width="40" height="40" rx="6" fill="#5EEAD4" opacity=".85"/><path d="M176 70v-12M200 70v-12M224 70v-12M176 150v12M200 150v12M224 150v12M160 94h-12M160 120h-12M240 94h12M240 120h12" stroke="#5EEAD4" stroke-width="4" stroke-linecap="round"/>
    <circle class="pulse" cx="90" cy="60" r="7" fill="#5EEAD4"/><circle cx="300" cy="40" r="7" fill="#FFD166"/><circle cx="110" cy="150" r="7" fill="#FFD166"/><circle cx="290" cy="170" r="7" fill="#5EEAD4"/>`,
	energie: () => S`<g class="spin" opacity=".95"><circle cx="318" cy="64" r="26" fill=${G}/><path d="M318 16v14M318 98v14M270 64h14M352 64h14M284 30l10 10M342 88l10 10M352 30l-10 10M294 88l-10 10" stroke=${G} stroke-width="6" stroke-linecap="round"/></g>
    <path d="M40 200 76 112H258L296 200Z" fill="#1d3b8a"/><path d="M76 112 40 200M117 112 107 200M158 112 158 200M199 112 209 200M240 112 260 200M58 156H278" stroke=${G} stroke-opacity=".5" stroke-width="3"/><path d="M76 112H258" stroke=${G} stroke-width="5"/>
    <path d="M360 120 328 172h26l-14 44 46-62h-28l16-34Z" fill=${G} opacity=".95"/>`,
	moebel: () => S`<ellipse cx="200" cy="206" rx="170" ry="14" fill="#5a2fb5" opacity=".35"/><rect x="62" y="118" width="226" height="64" rx="22" fill=${G}/><rect x="46" y="100" width="46" height="84" rx="20" fill=${G} opacity=".9"/><rect x="258" y="100" width="46" height="84" rx="20" fill=${G} opacity=".9"/>
    <rect x="84" y="82" width="86" height="50" rx="16" fill="#FFD166"/><rect x="178" y="82" width="80" height="50" rx="16" fill=${G} opacity=".85"/><path d="M80 184v18M270 184v18" stroke=${G} stroke-width="8" stroke-linecap="round"/>
    <path d="M340 60v136" stroke=${G} stroke-width="5" stroke-linecap="round"/><path d="M314 76 340 34l26 42Z" fill="#FFE9A8"/><circle class="pulse" cx="340" cy="84" r="34" fill="#FFE9A8" opacity=".25"/>`,
	allgemein: () => S`<path d="M0 40H400M0 80H400M0 120H400M0 160H400M0 200H400M40 0V220M80 0V220M120 0V220M160 0V220M200 0V220M240 0V220M280 0V220M320 0V220M360 0V220" stroke=${G} stroke-opacity=".14" stroke-width="2"/>
    <path d="M110 150V96L200 40l90 56v54Z" fill="none" stroke=${G} stroke-width="5" stroke-linejoin="round"/><path d="M170 150v-40h60v40M110 96h180M200 40v56" stroke=${G} stroke-opacity=".8" stroke-width="4"/><path d="M110 176h180M110 170v12M290 170v12" stroke=${G} stroke-width="3" stroke-linecap="round"/>
    <circle cx="332" cy="64" r="22" fill="none" stroke=${G} stroke-width="4"/><path d="M332 64l12-14M332 64l-4 16" stroke=${G} stroke-width="4" stroke-linecap="round"/>`
};
function ss(e, t = "haus") {
	let n = e && os[e] ? e : as[t], [r, i] = is[n];
	return S`<svg class="cover" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id=${"cv-" + n} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color=${r}/><stop offset="1" stop-color=${i}/></linearGradient></defs>
    <rect width="400" height="220" fill=${"url(#cv-" + n + ")"}/>${os[n]()}</svg>`;
}
function cs(e) {
	return e >= 5 && e < 10 ? "morgen" : e >= 10 && e < 17 ? "tag" : e >= 17 && e < 21 ? "abend" : "nacht";
}
function ls(e) {
	let t = S`<path d="M0 150 0 118Q50 96 100 112T200 100T300 112V150Z" fill="currentColor" opacity=".12"/><path d="M0 150V130Q70 112 130 126T260 120V150Z" fill="currentColor" opacity=".12"/>`, n = (e, t, n, r = "#fff") => S`<path class="drift" transform=${`translate(${e} ${t})`} d="M0 20h46a11 11 0 0 0 0-22 16 16 0 0 0-30-3A12 12 0 0 0 0 20Z" fill=${r} opacity=${n}/>`;
	switch (e) {
		case "morgen": return S`<svg viewBox="0 0 240 150" aria-hidden="true"><defs><radialGradient id="sg1"><stop offset="0" stop-color="#FFD58A"/><stop offset="1" stop-color="#FFD58A" stop-opacity="0"/></radialGradient></defs>
      <circle class="pulse" cx="150" cy="104" r="62" fill="url(#sg1)"/><g class="rise2"><circle cx="150" cy="106" r="26" fill="#FFB347"/></g>${n(30, 40, .75)}${n(176, 26, .55)}${t}</svg>`;
		case "tag": return S`<svg viewBox="0 0 240 150" aria-hidden="true"><defs><radialGradient id="sg2"><stop offset="0" stop-color="#FFE27A"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></radialGradient></defs>
      <circle cx="160" cy="52" r="56" fill="url(#sg2)"/><g class="spin" style="transform-origin:160px 52px"><path d="M160 6v14M160 84v14M114 52h14M192 52h14M127 19l10 10M183 75l10 10M193 19l-10 10M137 75l-10 10" stroke="#FFC933" stroke-width="5" stroke-linecap="round"/></g><circle cx="160" cy="52" r="22" fill="#FFC933"/>${n(40, 62, .85)}${n(150, 92, .6)}${t}</svg>`;
		case "abend": return S`<svg viewBox="0 0 240 150" aria-hidden="true"><defs><radialGradient id="sg3"><stop offset="0" stop-color="#FF8A6B"/><stop offset="1" stop-color="#FF8A6B" stop-opacity="0"/></radialGradient></defs>
      <circle class="pulse" cx="150" cy="112" r="68" fill="url(#sg3)"/><circle cx="150" cy="112" r="28" fill="#FF7A59"/>${n(24, 34, .7, "#FFC2B0")}${n(180, 52, .6, "#FFC2B0")}${t}</svg>`;
		default: return S`<svg viewBox="0 0 240 150" aria-hidden="true"><path d="M170 24a34 34 0 1 0 38 44 28 28 0 0 1-38-44Z" fill="#F3EFD2"/><circle cx="196" cy="42" r="46" fill="#cfd8ff" opacity=".12"/>
      ${[
			[
				40,
				30,
				2.4,
				0
			],
			[
				84,
				56,
				1.8,
				.6
			],
			[
				120,
				22,
				2.2,
				1.2
			],
			[
				60,
				90,
				1.6,
				.3
			],
			[
				230,
				100,
				1.8,
				.9
			],
			[
				20,
				70,
				1.5,
				1.5
			],
			[
				110,
				80,
				1.6,
				.2
			]
		].map(([e, t, n, r]) => S`<circle class="twk" style=${`animation-delay:${r}s`} cx=${e} cy=${t} r=${n} fill="#fff"/>`)}${t}</svg>`;
	}
}
function us(e) {
	let t = (e) => S`<svg viewBox="0 0 160 120" aria-hidden="true"><ellipse cx="80" cy="108" rx="52" ry="7" fill="currentColor" opacity=".1"/>${e}</svg>`;
	switch (e) {
		case "done": return t(S`<circle class="pulse" cx="118" cy="30" r="14" fill="var(--hp-warning)"/><circle cx="118" cy="30" r="22" fill="var(--hp-warning)" opacity=".2"/>
      <path d="M60 80h40l-5 26H65Z" fill="var(--hp-accent)"/><path d="M80 80V52" stroke="var(--hp-success)" stroke-width="4" stroke-linecap="round"/><g class="sway"><path d="M80 60C58 60 50 44 54 32c18 0 28 10 26 28Z" fill="var(--hp-success)"/><path d="M80 52C100 52 110 38 106 26 90 26 80 36 80 52Z" fill="var(--hp-success)" opacity=".75"/></g><path d="m66 94 8 6 14-14" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
		case "idea": return t(S`<g class="pulse"><path d="M80 14a28 28 0 0 0-16 51c4 3 6 7 6 11h20c0-4 2-8 6-11A28 28 0 0 0 80 14Z" fill="var(--hp-warning)"/></g><path d="M70 84h20M72 92h16" stroke="currentColor" stroke-width="5" stroke-linecap="round" opacity=".5"/>
      <path d="M80 2V-2M40 20 34 14M120 20l6-6M28 48H20M132 48h8" stroke="var(--hp-warning)" stroke-width="4" stroke-linecap="round" opacity=".6" transform="translate(0 4)"/><path d="M72 40a10 10 0 0 1 8-8" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8" fill="none"/>`);
		case "projects": return t(S`<rect x="26" y="22" width="108" height="74" rx="8" fill="var(--hp-accent)" opacity=".16"/><rect x="26" y="22" width="108" height="74" rx="8" fill="none" stroke="var(--hp-accent)" stroke-width="3"/>
      <path d="M52 78V50l28-18 28 18v28ZM70 78V62h20v16M52 50h56" fill="none" stroke="var(--hp-accent)" stroke-width="3" stroke-linejoin="round"/><path d="M34 104 126 22" stroke="none"/><rect class="sway" x="108" y="62" width="10" height="44" rx="3" transform="rotate(35 113 84)" fill="var(--hp-warning)"/>`);
		case "tool": return t(S`<g class="spin" style="transform-origin:80px 56px"><circle cx="80" cy="56" r="30" fill="none" stroke="var(--hp-accent)" stroke-width="10" stroke-dasharray="9.2 9.2"/><circle cx="80" cy="56" r="24" fill="var(--hp-accent)"/><circle cx="80" cy="56" r="10" fill="var(--hp-bg-elev)"/></g>`);
		default: return t(S`<rect x="42" y="14" width="76" height="90" rx="12" fill="var(--hp-accent)" opacity=".18"/><rect x="42" y="14" width="76" height="90" rx="12" fill="none" stroke="var(--hp-accent)" stroke-width="3"/><rect x="62" y="8" width="36" height="14" rx="7" fill="var(--hp-accent)"/>
      <path d="M56 44h8M56 62h8M56 80h8" stroke="var(--hp-success)" stroke-width="4" stroke-linecap="round"/><path d="M72 44h32M72 62h32M72 80h22" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity=".35"/>`);
	}
}
// \0@oxc-project+runtime@0.163.0/helpers/esm/decorate.js
function K(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/components/ui.ts
var q = class extends O {
	constructor(...e) {
		super(...e), this.value = 0, this.suffix = "", this.decimals = 0, this.shown = 0, this.raf = 0;
	}
	static {
		this.styles = o`:host { font-variant-numeric: tabular-nums; }`;
	}
	updated(e) {
		if (!e.has("value")) return;
		cancelAnimationFrame(this.raf);
		let t = this.shown, n = this.value;
		if (matchMedia("(prefers-reduced-motion: reduce)").matches || t === n) {
			this.shown = n;
			return;
		}
		let r = performance.now(), i = (e) => {
			let a = Math.min(1, (e - r) / 900);
			this.shown = t + (n - t) * (1 - (1 - a) ** 3), a < 1 && (this.raf = requestAnimationFrame(i));
		};
		this.raf = requestAnimationFrame(i);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), cancelAnimationFrame(this.raf);
	}
	render() {
		return x`${this.decimals ? this.shown.toFixed(this.decimals).replace(".", ",") : Math.round(this.shown)}${this.suffix}`;
	}
};
K([A({ type: Number })], q.prototype, "value", void 0), K([A()], q.prototype, "suffix", void 0), K([A({ type: Number })], q.prototype, "decimals", void 0), K([j()], q.prototype, "shown", void 0), q = K([k("hp-num")], q);
var J = class extends O {
	constructor(...e) {
		super(...e), this.value = 0, this.size = 160, this.stroke = 14, this.color = "var(--hp-accent)", this.label = "", this.unit = "%", this.bare = !1, this.shown = 0;
	}
	static {
		this.styles = [M, o`
    :host { display: inline-block; position: relative; }
    svg { display: block; transform: rotate(-90deg); overflow: visible; }
    circle { fill: none; stroke-linecap: round; }
    .track { stroke: color-mix(in srgb, var(--hp-text-2) 16%, transparent); }
    .val { transition: stroke-dashoffset calc(var(--hp-slow) * 2) var(--hp-ease); filter: drop-shadow(0 0 6px color-mix(in srgb, var(--_c) 55%, transparent)); }
    .c { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }
    .big { font-weight: 700; font-variant-numeric: tabular-nums; letter-spacing: -.02em; line-height: 1; }
  `];
	}
	firstUpdated() {
		requestAnimationFrame(() => requestAnimationFrame(() => {
			this.shown = this.value;
		}));
	}
	willUpdate() {
		this.hasUpdated && (this.shown = this.value);
	}
	render() {
		let e = (this.size - this.stroke) / 2, t = 2 * Math.PI * e, n = this.size / 2, r = t * (1 - Math.max(0, Math.min(100, this.shown)) / 100);
		return x`<svg width=${this.size} height=${this.size} style="--_c:${this.color}" role="img" aria-label="${this.label} ${Math.round(this.value)} Prozent">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb, ${this.color} 55%, #fff)"/><stop offset="1" style="stop-color:${this.color}"/></linearGradient></defs>
      <circle class="track" cx=${n} cy=${n} r=${e} stroke-width=${this.stroke}/>
      <circle class="val" cx=${n} cy=${n} r=${e} stroke-width=${this.stroke} stroke="url(#g)" stroke-dasharray=${t} stroke-dashoffset=${r}/></svg>
      <div class="c">${this.bare ? "" : x`<div class="big" style="font-size:${this.size * .27}px"><hp-num .value=${this.value}></hp-num><span style="font-size:.5em;opacity:.7">${this.unit}</span></div>`}
      <slot></slot></div>`;
	}
};
K([A({ type: Number })], J.prototype, "value", void 0), K([A({ type: Number })], J.prototype, "size", void 0), K([A({ type: Number })], J.prototype, "stroke", void 0), K([A()], J.prototype, "color", void 0), K([A()], J.prototype, "label", void 0), K([A()], J.prototype, "unit", void 0), K([A({ type: Boolean })], J.prototype, "bare", void 0), K([j()], J.prototype, "shown", void 0), J = K([k("hp-ring")], J);
var ds = class extends O {
	constructor(...e) {
		super(...e), this.heading = "", this.text = "", this.art = "done";
	}
	static {
		this.styles = [M, o`
    :host { display: block; }
    .w { text-align: center; padding: var(--hp-s7) var(--hp-s5); display: flex; flex-direction: column; align-items: center; gap: var(--hp-s2); animation: rise var(--hp-slow) var(--hp-ease) both; }
    .art { width: 168px; height: 126px; color: var(--hp-text-2); margin-bottom: var(--hp-s2); }
    .art svg { width: 100%; height: 100%; overflow: visible; }
    p { color: var(--hp-text-2); max-width: 34ch; }
  `];
	}
	render() {
		return x`<div class="w"><div class="art">${us(this.art)}</div><div class="headline">${this.heading}</div><p>${this.text}</p><slot></slot></div>`;
	}
};
K([A()], ds.prototype, "heading", void 0), K([A()], ds.prototype, "text", void 0), K([A()], ds.prototype, "art", void 0), ds = K([k("hp-empty")], ds);
var ec = class extends O {
	static {
		this.styles = [M, o`
    .s { height: 64px; border-radius: var(--hp-radius-item); margin-bottom: var(--hp-s2); background: linear-gradient(100deg, var(--hp-surface) 30%, var(--hp-surface-2) 50%, var(--hp-surface) 70%); background-size: 250% 100%; animation: sh 1.5s linear infinite; }
    .s.big { height: 200px; border-radius: var(--hp-radius-card); margin-bottom: var(--hp-s4); }
    @keyframes sh { to { background-position: -250% 0; } }
  `];
	}
	render() {
		return x`<div role="status" aria-label="Lädt …"><div class="s big"></div><div class="s"></div><div class="s"></div><div class="s"></div></div>`;
	}
};
ec = K([k("hp-skeleton")], ec);
var tc = class extends B {
	static {
		this.styles = [M, o`
    :host { position: fixed; left: 0; right: 0; bottom: calc(96px + env(safe-area-inset-bottom)); display: flex; flex-direction: column; align-items: center; gap: 8px; z-index: 50; pointer-events: none; }
    .t { pointer-events: auto; display: flex; align-items: center; gap: 12px; max-width: min(92vw, 460px); padding: 12px 12px 12px 20px; border-radius: var(--hp-radius-pill); background: var(--hp-text); color: var(--hp-bg); box-shadow: 0 8px 30px rgba(0,0,0,.25); animation: in var(--hp-base) var(--hp-spring); font-weight: 500; backdrop-filter: blur(12px); }
    .t.error { background: var(--hp-danger); color: #1a0502; }
    .t button { font-weight: 700; color: var(--hp-accent); background: transparent; padding: 8px 14px; border-radius: 999px; min-height: 36px; }
    .t.error button { color: inherit; }
    .t:not(.error) button { color: #6cb3ff; }
    @keyframes in { from { transform: translateY(20px) scale(.96); opacity: 0; } }
  `];
	}
	render() {
		return x`${z.toasts.map((e) => x`<div class="t ${e.kind}" role=${e.kind === "error" ? "alert" : "status"}>
      <span>${e.text}</span>${e.action ? x`<button @click=${() => {
			e.action.run(), z.dismiss(e.id);
		}}>${e.action.label}</button>` : ""}</div>`)}`;
	}
};
tc = K([k("hp-toasts")], tc);
// src/components/charts.ts
var nc = [
	"Mo",
	"Di",
	"Mi",
	"Do",
	"Fr",
	"Sa",
	"So"
], rc = class extends O {
	constructor(...e) {
		super(...e), this.data = [
			0,
			0,
			0,
			0,
			0,
			0,
			0
		], this.today = 0;
	}
	static {
		this.styles = [M, o`
    :host { display: block; }
    svg { width: 100%; height: auto; display: block; overflow: visible; }
    .tr { fill: color-mix(in srgb, var(--hp-text-2) 12%, transparent); }
    .b { transform-box: fill-box; transform-origin: bottom; animation: grow calc(var(--hp-slow) * 1.8) var(--hp-ease) both; animation-delay: calc(var(--i) * 70ms + 120ms); }
    @keyframes grow { from { transform: scaleY(0); } }
    .v { font-size: 11px; font-weight: 700; fill: var(--hp-text); text-anchor: middle; font-variant-numeric: tabular-nums; animation: fade var(--hp-slow) var(--hp-ease) both; animation-delay: calc(var(--i) * 70ms + 500ms); }
    @keyframes fade { from { opacity: 0; } }
    .d { font-size: 11px; font-weight: 600; fill: var(--hp-text-2); text-anchor: middle; }
    .d.now { fill: var(--hp-accent-text); font-weight: 800; }
  `];
	}
	render() {
		let e = Math.max(3, ...this.data);
		return x`<svg viewBox="0 0 320 146" role="img" aria-label="Erledigte Aufgaben diese Woche: ${this.data.reduce((e, t) => e + t, 0)}. ${this.data.map((e, t) => `${nc[t]} ${e}`).join(", ")}">
      <defs><linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb, var(--hp-accent) 60%, #fff)"/><stop offset="1" style="stop-color:var(--hp-accent)"/></linearGradient></defs>
      ${this.data.map((t, n) => {
			let r = n * 48.33333333333333, i = t ? Math.max(10, t / e * 96) : 0, a = n === this.today, o = n > this.today;
			return S`<rect class="tr" x=${r} y="22" width=${30} height=${96} rx="11"/>
          ${t ? S`<rect class="b" style=${`--i:${n}`} x=${r} y=${118 - i} width=${30} height=${i} rx="11" fill=${a ? "url(#wa)" : "var(--hp-accent)"} opacity=${a ? 1 : .42}/>
          <text class="v" style=${`--i:${n}`} x=${r + 15} y=${118 - i - 6}>${t}</text>` : o ? "" : S`<rect x=${r + 6} y=${114} width=${18} height="4" rx="2" fill="var(--hp-text-2)" opacity=".35"/>`}
          <text class="d ${a ? "now" : ""}" x=${r + 15} y="138">${nc[n]}</text>${a ? S`<circle cx=${r + 15} cy="12" r="3" fill="var(--hp-accent)"/>` : ""}`;
		})}</svg>`;
	}
};
K([A({ attribute: !1 })], rc.prototype, "data", void 0), K([A({ type: Number })], rc.prototype, "today", void 0), rc = K([k("hp-week-chart")], rc);
var ic = class extends O {
	constructor(...e) {
		super(...e), this.items = [], this.caption = "offen";
	}
	static {
		this.styles = [M, o`
    :host { display: flex; align-items: center; gap: var(--hp-s5); flex-wrap: wrap; }
    .w { position: relative; width: 128px; height: 128px; flex: none; }
    svg { width: 100%; height: 100%; transform: rotate(-90deg); display: block; }
    circle { fill: none; stroke-width: 15; }
    .seg { animation: dr calc(var(--hp-slow) * 2) var(--hp-ease) both; animation-delay: calc(var(--i) * 120ms); }
    @keyframes dr { from { stroke-dasharray: 0 400; } }
    .c { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }
    .c b { font-size: 28px; line-height: 1; letter-spacing: -.02em; } .c span { font-size: 12px; color: var(--hp-text-2); font-weight: 500; }
    ul { list-style: none; margin: 0; padding: 0; flex: 1; min-width: 130px; display: flex; flex-direction: column; gap: 8px; }
    li { display: flex; align-items: center; gap: 8px; font-size: 14px; }
    li i { width: 10px; height: 10px; border-radius: 4px; background: var(--c); flex: none; } li .n { margin-left: auto; font-weight: 700; font-variant-numeric: tabular-nums; }
  `];
	}
	render() {
		let e = this.items.reduce((e, t) => e + t.value, 0), t = 2 * Math.PI * 51, n = e > this.items.filter((e) => e.value).length ? 3 : 0, r = 0;
		return x`<div class="w"><svg viewBox="0 0 128 128" role="img" aria-label="Verteilung nach Bereich"><circle cx="64" cy="64" r=${51} stroke="color-mix(in srgb, var(--hp-text-2) 14%, transparent)"/>
      ${this.items.map((i, a) => {
			if (!i.value) return "";
			let o = Math.max(0, i.value / e * t - n), s = -r;
			return r += i.value / e * t, S`<circle class="seg" style=${`--i:${a}`} cx="64" cy="64" r=${51} stroke=${i.color} stroke-linecap="round" stroke-dasharray=${`${Math.max(o, 1)} ${t}`} stroke-dashoffset=${s}/>`;
		})}</svg>
      <div class="c"><b><hp-num .value=${e}></hp-num></b><span>${this.caption}</span></div></div>
      <ul>${this.items.map((e) => x`<li style="--c:${e.color}"><i></i>${e.label}<span class="n">${e.value}</span></li>`)}</ul>`;
	}
};
K([A({ attribute: !1 })], ic.prototype, "items", void 0), K([A()], ic.prototype, "caption", void 0), ic = K([k("hp-donut")], ic);
var ac = [
	"var(--hp-area-haus)",
	"var(--hp-area-garten)",
	"var(--hp-area-garten)",
	"var(--hp-area-garten)",
	"var(--hp-area-technik)",
	"var(--hp-area-technik)",
	"var(--hp-area-technik)",
	"#e8743b",
	"#e8743b",
	"#e8743b",
	"var(--hp-area-haus)",
	"var(--hp-area-haus)"
], oc = [
	"J",
	"F",
	"M",
	"A",
	"M",
	"J",
	"J",
	"A",
	"S",
	"O",
	"N",
	"D"
], Y = class extends O {
	constructor(...e) {
		super(...e), this.month = 0, this.day = .5, this.heading = "", this.sub = "";
	}
	static {
		this.styles = [M, o`
    :host { display: block; max-width: 300px; margin: 0 auto; position: relative; }
    svg { width: 100%; height: auto; display: block; overflow: visible; }
    .arc { fill: none; stroke-linecap: butt; transition: opacity var(--hp-base); animation: pop calc(var(--hp-slow) * 1.5) var(--hp-ease) both; animation-delay: calc(var(--i) * 45ms); transform-origin: 130px 130px; }
    @keyframes pop { from { opacity: 0; transform: scale(.85); } }
    .ml { font-size: 10.5px; font-weight: 700; fill: var(--hp-text-2); text-anchor: middle; dominant-baseline: central; }
    .ml.now { fill: var(--hp-text); font-size: 12px; }
    .needle { transform-origin: 130px 130px; transform: rotate(var(--a)); animation: nd calc(var(--hp-slow) * 2.4) var(--hp-ease) both; }
    @keyframes nd { from { transform: rotate(-90deg); } }
    .ring { fill: none; stroke: var(--hp-divider); stroke-width: 1; }
    .c { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; padding: 0 22%; }
    .c b { font-size: 21px; letter-spacing: -.01em; } .c span { font-size: 12px; color: var(--hp-text-2); font-weight: 500; }
  `];
	}
	arc(e, t, n = 1.6) {
		let r = (e * 30 - 90 + n) * Math.PI / 180, i = ((e + 1) * 30 - 90 - n) * Math.PI / 180, a = (e) => `${130 + t * Math.cos(e)} ${130 + t * Math.sin(e)}`;
		return `M${a(r)}A${t} ${t} 0 0 1 ${a(i)}`;
	}
	render() {
		let e = (this.month + this.day) * 30 - 90;
		return x`<svg viewBox="0 0 260 260" role="img" aria-label="Jahresrad, aktueller Monat ${this.heading}">
      <circle class="ring" cx="130" cy="130" r="58"/>
      ${ac.map((e, t) => S`<path class="arc" style=${`--i:${t}`} d=${this.arc(t, 82)} stroke=${e} stroke-width=${t === this.month ? 30 : 22} opacity=${t === this.month ? 1 : .42}/>
        <text class="ml ${t === this.month ? "now" : ""}" x=${130 + 113 * Math.cos((t * 30 + 15 - 90) * Math.PI / 180)} y=${130 + 113 * Math.sin((t * 30 + 15 - 90) * Math.PI / 180)}>${oc[t]}</text>`)}
      <g class="needle" style=${`--a:${e}deg`}><circle cx="254" cy="130" r="5" fill="var(--hp-surface)" stroke="var(--hp-text)" stroke-width="2.5"/></g></svg>
      <div class="c"><b>${this.heading}</b><span>${this.sub}</span></div>`;
	}
};
K([A({ type: Number })], Y.prototype, "month", void 0), K([A({ type: Number })], Y.prototype, "day", void 0), K([A()], Y.prototype, "heading", void 0), K([A()], Y.prototype, "sub", void 0), Y = K([k("hp-radar")], Y);
var X = class extends O {
	constructor(...e) {
		super(...e), this.estimated = 0, this.spent = 0, this.material = 0, this.materialDone = 0, this.currency = "EUR";
	}
	static {
		this.styles = [M, o`
    :host { display: block; }
    .r { display: grid; grid-template-columns: 78px 1fr auto; gap: 10px; align-items: center; min-height: 34px; font-size: 13px; }
    .r .l { color: var(--hp-text-2); font-weight: 600; } .r .n { font-weight: 700; font-variant-numeric: tabular-nums; min-width: 72px; text-align: right; }
    .tr { position: relative; height: 14px; border-radius: 7px; background: color-mix(in srgb, var(--hp-text-2) 12%, transparent); overflow: hidden; }
    .tr i { position: absolute; inset: 0 auto 0 0; border-radius: 7px; width: var(--w); transform-origin: left; animation: gx calc(var(--hp-slow) * 2) var(--hp-ease) both; animation-delay: calc(var(--i) * 120ms); background: var(--c); }
    .tr i.b { opacity: .9; }
    @keyframes gx { from { transform: scaleX(0); } }
    .over { color: var(--hp-danger-text); }
  `];
	}
	render() {
		let e = Math.max(this.estimated, this.spent, this.material, 1), t = (t) => `${t / e * 100}%`, n = this.spent > this.estimated && this.estimated > 0, r = (e) => R(e, this.currency);
		return x`<div role="img" aria-label="Budget ${r(this.estimated)}, Material ${r(this.material)}, ausgegeben ${r(this.spent)}">
      <div class="r"><span class="l">Budget</span><div class="tr"><i style="--w:${t(this.estimated)};--c:var(--hp-accent);--i:0"></i></div><span class="n">${r(this.estimated)}</span></div>
      <div class="r"><span class="l">Material</span><div class="tr"><i style="--w:${t(this.material)};--c:color-mix(in srgb, var(--hp-area-haushalt) 45%, transparent);--i:1"></i><i class="b" style="--w:${t(this.materialDone)};--c:var(--hp-area-haushalt);--i:1"></i></div><span class="n">${r(this.material)}</span></div>
      <div class="r"><span class="l">Ausgegeben</span><div class="tr"><i style="--w:${t(this.spent)};--c:${n ? "var(--hp-danger)" : "var(--hp-success)"};--i:2"></i></div><span class="n ${n ? "over" : ""}">${r(this.spent)}</span></div></div>`;
	}
};
K([A({ type: Number })], X.prototype, "estimated", void 0), K([A({ type: Number })], X.prototype, "spent", void 0), K([A({ type: Number })], X.prototype, "material", void 0), K([A({ type: Number })], X.prototype, "materialDone", void 0), K([A()], X.prototype, "currency", void 0), X = K([k("hp-budget")], X);
var sc = class extends O {
	constructor(...e) {
		super(...e), this.name = "", this.size = 40;
	}
	static {
		this.styles = o`:host { display: inline-grid; } .a { display: grid; place-items: center; border-radius: 50%; color: #fff; font-weight: 700; letter-spacing: .02em; box-shadow: inset 0 0 0 2px rgba(255,255,255,.25); text-shadow: 0 1px 2px rgba(0,0,0,.25); }`;
	}
	render() {
		let e = sa(this.name || "?");
		return x`<div class="a" aria-hidden="true" style="width:${this.size}px;height:${this.size}px;font-size:${this.size * .38}px;background:linear-gradient(135deg,hsl(${e} 80% 62%),hsl(${(e + 48) % 360} 75% 42%))">${ca(this.name || "?")}</div>`;
	}
};
K([A()], sc.prototype, "name", void 0), K([A({ type: Number })], sc.prototype, "size", void 0), sc = K([k("hp-avatar")], sc);
// src/components/task-item.ts
var cc = Array.from({ length: 8 }, (e, t) => {
	let n = t / 8 * Math.PI * 2 + .3, r = 22 + t % 2 * 8;
	return `--dx:${Math.cos(n) * r}px;--dy:${Math.sin(n) * r}px;--d:${t * 8}ms`;
}), lc = class extends B {
	constructor(...e) {
		super(...e), this.routine = !1, this.completing = !1;
	}
	static {
		this.styles = [M, o`
    :host { display: block; animation: rise var(--hp-slow) var(--hp-ease) both; animation-delay: calc(var(--i, 0) * 36ms); }
    .item { display: flex; align-items: center; gap: var(--hp-s2); padding: var(--hp-s2) var(--hp-s4) var(--hp-s2) var(--hp-s2); transition: opacity var(--hp-base) var(--hp-ease), transform var(--hp-base) var(--hp-ease), max-height var(--hp-base) var(--hp-ease); max-height: 140px; overflow: hidden; }
    .item.completing { opacity: 0; transform: translateX(28px); max-height: 0; padding-block: 0; transition-delay: 380ms; }
    .chk { position: relative; width: 48px; height: 48px; flex: none; display: grid; place-items: center; border-radius: 50%; }
    .chk svg { width: 30px; height: 30px; overflow: visible; }
    .o { fill: none; stroke: var(--c); stroke-width: 2; opacity: .85; }
    .f { fill: var(--c); transform-box: fill-box; transform-origin: center; transform: scale(0); transition: transform var(--hp-base) var(--hp-spring); }
    .k { fill: none; stroke: #fff; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 20; stroke-dashoffset: 20; transition: stroke-dashoffset 260ms var(--hp-ease) 110ms; }
    .chk:hover .f { transform: scale(.55); opacity: .2; }
    .done .f, .completing .f { transform: scale(1); opacity: 1; } .done .k, .completing .k { stroke-dashoffset: 0; }
    .burst { position: absolute; left: 50%; top: 50%; pointer-events: none; }
    .burst i { position: absolute; width: 6px; height: 6px; margin: -3px; border-radius: 50%; background: var(--c); opacity: 0; }
    .completing .burst i { animation: burst 520ms var(--hp-ease) var(--d) both; }
    @keyframes burst { 0% { opacity: 1; transform: translate(0, 0) scale(1); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(.3); } }
    .main { flex: 1; min-width: 0; text-align: left; padding: 6px 0; min-height: 44px; display: flex; flex-direction: column; justify-content: center; gap: 2px; }
    .t { font-weight: 600; font-size: 16px; overflow-wrap: anywhere; transition: color var(--hp-base); }
    .done .t, .completing .t { text-decoration: line-through; color: var(--hp-text-2); }
    .meta { display: flex; flex-wrap: wrap; gap: 3px 10px; font-size: 13px; color: var(--hp-text-2); align-items: center; }
    .meta .od { color: var(--hp-danger-text); font-weight: 600; }
    .meta svg { width: 13px; height: 13px; vertical-align: -2px; }
    .meta .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--c); display: inline-block; margin-right: 5px; }
    .pri { color: var(--hp-danger-text); font-weight: 700; }
    .tag svg { width: 12px; height: 12px; }
    .last { font-size: 12px; color: var(--hp-text-2); }
  `];
	}
	toggle(e) {
		e.stopPropagation();
		let t = this.task;
		if (t.status === "done") {
			z.reopen(t.id);
			return;
		}
		if (this.completing) return;
		this.completing = !0, navigator.vibrate?.(10);
		let n = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 560;
		setTimeout(() => {
			z.complete(t.id), this.completing = !1;
		}, n);
	}
	render() {
		let e = this.task, t = z.serverDate, n = e.status === "done", r = !n && e.due && e.due < t, i = e.assignee.mode === "none" ? "" : z.assigneeLabel(e.assignee);
		return x`<div class="item ${n ? "done" : ""} ${this.completing ? "completing" : ""}" style="--c:var(--hp-area-${e.area})">
      <button class="chk" role="checkbox" aria-checked=${n || this.completing} aria-label=${(n ? "Wieder öffnen: " : "Erledigt: ") + e.title} @click=${this.toggle}>
        <svg viewBox="0 0 30 30" aria-hidden="true"><circle class="o" cx="15" cy="15" r="11"/><circle class="f" cx="15" cy="15" r="11"/><path class="k" d="m9.5 15.5 3.8 3.8 7.4-8"/></svg>
        <span class="burst" aria-hidden="true">${cc.map((e) => x`<i style=${e}></i>`)}</span></button>
      <button class="main" @click=${() => this.openEditor("task", e.id)}>
        <span class="t">${e.priority === "hoch" ? x`<span class="pri" title="Hohe Priorität">! </span>` : ""}${e.title}</span>
        <span class="meta">
          ${e.due ? x`<span class=${r ? "od" : ""}>${di(e.due, t)}</span>` : ""}
          <span><i class="dot"></i>${W[e.area]}${e.room ? " · " + e.room : ""}</span>
          ${e.recurrence ? x`<span class="tag acc" title="Wiederholt sich">${V("repeat")} ${aa(e.recurrence)}</span>` : ""}
          ${e.duration_min ? x`<span>${V("clock")} ${e.duration_min} Min.</span>` : ""}
          ${i ? x`<span>${V("user")} ${i}</span>` : ""}
        </span>
        ${this.routine && e.last_done ? x`<span class="last">Zuletzt erledigt von ${z.userName(e.last_done.by)} · ${oa(e.last_done.at)}</span>` : ""}
      </button></div>`;
	}
};
K([A({ attribute: !1 })], lc.prototype, "task", void 0), K([A({ type: Boolean })], lc.prototype, "routine", void 0), K([j()], lc.prototype, "completing", void 0), lc = K([k("hp-task-item")], lc);
// src/views/today.ts
function uc(e) {
	let t = (/* @__PURE__ */ new Date()).getHours(), n = t < 5 ? "Gute Nacht" : t < 11 ? "Guten Morgen" : t < 14 ? "Guten Tag" : t < 18 ? "Schönen Nachmittag" : "Guten Abend";
	return e ? `${n}, ${e.split(" ")[0]}` : n;
}
function dc(e) {
	let t = z.userId;
	return {
		pred: (n) => e === "mine" ? no(n, t) : e === "all" || n.area === e,
		cf: e === "mine" ? (e) => e.by === t : e === "all" ? () => !0 : (t) => t.area === e
	};
}
function el() {
	let { pred: e, cf: t } = dc(z.scope), n = ro(z.data, z.serverDate, e, t);
	return n.open === 0 ? n.done === 0 ? "Nichts geplant" : "Alles erledigt 🎉" : `${n.open} offen · ${n.done} erledigt`;
}
var tl = class extends B {
	get scope() {
		return z.scope;
	}
	static {
		this.styles = [M, o`
    :host { display: block; }
    .dash { display: grid; gap: var(--hp-s4); }
    @media (min-width: 960px) { .dash { grid-template-columns: 1.1fr 1fr; align-items: stretch; } }
    .card h2 { font-size: 17px; font-weight: 700; margin-bottom: var(--hp-s4); display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
    .card h2 .caption { font-weight: 600; }
    .hero { display: flex; flex-direction: column; gap: var(--hp-s5); }
    .rings { display: flex; gap: var(--hp-s6); align-items: center; justify-content: center; }
    .lbl { text-align: center; margin-top: var(--hp-s2); }
    .areas { display: flex; flex-direction: column; gap: var(--hp-s3); }
    .ar { display: grid; grid-template-columns: 78px 1fr 44px; align-items: center; gap: var(--hp-s3); font-size: 14px; }
    .ar .bar { height: 8px; } .ar .bar > i { background: linear-gradient(90deg, color-mix(in srgb, var(--c) 55%, #fff), var(--c)); transform-origin: left; animation: gx calc(var(--hp-slow) * 2) var(--hp-ease) both; }
    @keyframes gx { from { transform: scaleX(0); } }
    .ar .bar.empty { opacity: .6; }
    .ar .n { text-align: right; color: var(--hp-text-2); font-size: 13px; }
    .sepl { height: 1px; background: var(--hp-divider); margin: var(--hp-s5) 0; }
    .filters { margin-top: var(--hp-s5); }
    .car { display: flex; gap: var(--hp-s3); overflow-x: auto; scroll-snap-type: x mandatory; margin: 0 calc(var(--hp-s4) * -1); padding: 4px var(--hp-s4) var(--hp-s3); scrollbar-width: none; overscroll-behavior-x: contain; }
    .car::-webkit-scrollbar { display: none; }
    .fc { flex: 0 0 min(78%, 290px); scroll-snap-align: start; text-align: left; border-radius: 24px; overflow: hidden; background: var(--hp-surface); box-shadow: var(--hp-shadow); display: flex; flex-direction: column; transition: transform var(--hp-base) var(--hp-ease); animation: rise var(--hp-slow) var(--hp-ease) both; animation-delay: calc(var(--i) * 70ms); }
    .fc:active { transform: scale(.97); }
    .fc .cv { position: relative; height: 84px; } .fc .cv svg.cover { height: 100%; }
    .fc .rg { position: absolute; right: 10px; bottom: 10px; width: 54px; height: 54px; border-radius: 50%; background: var(--hp-surface); display: grid; place-items: center; box-shadow: 0 4px 14px rgba(0,0,0,.18); z-index: 1; }
    .fc .bd { padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 4px; flex: 1; }
    .fc .nm { font-weight: 700; font-size: 16px; overflow-wrap: anywhere; }
    .fc .sb { font-size: 13px; color: var(--hp-text-2); font-variant-numeric: tabular-nums; }
    .fc ul { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
    .fc li { display: flex; gap: 8px; align-items: center; } .fc li i { width: 6px; height: 6px; border-radius: 50%; background: var(--hp-danger); flex: none; } .fc li span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .fc li.n i { background: var(--hp-accent); }
    .fc .due { display: inline-flex; align-self: flex-start; margin-top: 8px; }
    .section-title .lk { margin-left: auto; font-size: 13px; text-transform: none; letter-spacing: 0; color: var(--hp-accent-text); font-weight: 600; min-height: 32px; padding: 0 8px; }
  `];
	}
	setScope(e) {
		z.setScope(e);
	}
	pred() {
		let e = z.userId, t = this.scope;
		return t === "mine" ? (t) => no(t, e) : t === "all" ? () => !0 : (e) => e.area === t;
	}
	focusBlock(e) {
		let t = z.data, n = Object.values(t.projects).filter((e) => e.status === "aktiv").sort((e, t) => (e.due ?? "9").localeCompare(t.due ?? "9"));
		if (!n.length) return w;
		let r = (n) => Object.values(t.tasks).filter((t) => t.project_id === n && t.status === "open" && t.due && t.due <= e).sort((e, t) => e.due.localeCompare(t.due)), i = n.reduce((e, t) => e + r(t.id).length, 0);
		return x`<h2 class="section-title">Projekte im Fokus${i ? x` · ${i} fällig` : w}<button class="lk" @click=${() => this.fire("hp-nav", { tab: "projekte" })}>Alle ansehen</button></h2>
      <div class="car" role="list" aria-label="Aktive Projekte">${n.map((n, i) => {
			let a = co(t, n.id), o = r(n.id), s = o.length ? null : Object.values(t.tasks).filter((e) => e.project_id === n.id && e.status === "open").sort((e, t) => (e.due ?? "9").localeCompare(t.due ?? "9"))[0];
			return x`<button class="fc" role="listitem" style="--i:${i}" @click=${() => this.openProject(n.id)} aria-label=${`Projekt ${n.title}, ${a.pct} Prozent`}>
          <div class="cv">${ss(n.cover, n.area)}<div class="rg"><hp-ring .value=${a.pct} .size=${44} .stroke=${5} unit="%" label="Fortschritt"></hp-ring></div></div>
          <div class="bd"><div class="nm">${n.title}</div><div class="sb">${a.done} von ${a.total} Aufgaben${n.due ? ` · ${I(n.due, e) < 0 ? "überfällig" : "noch " + I(n.due, e) + " Tage"}` : ""}</div>
            ${o.length ? x`<span class="tag bad due">${o.length} ${o.length === 1 ? "Aufgabe fällig" : "Aufgaben fällig"}</span><ul>${o.slice(0, 2).map((e) => x`<li><i></i><span>${e.title.replace(/^[^:]+: /, "")}</span></li>`)}</ul>` : s ? x`<ul><li class="n"><i></i><span>Als Nächstes: ${s.title.replace(/^[^:]+: /, "")}</span></li></ul>` : w}</div></button>`;
		})}</div>`;
	}
	render() {
		if (!z.loaded) return x`<hp-skeleton></hp-skeleton>`;
		let e = z.data, t = z.serverDate, n = this.pred(), r = this.scope === "mine" ? (e) => e.by === z.userId : this.scope === "all" ? () => !0 : (e) => e.area === this.scope, i = ro(e, t, n, r), a = io(e, t, n, r), o = H(e).filter((e) => n(e) && !e.project_id), s = (e, t) => (e.due ?? "").localeCompare(t.due ?? "") || e.title.localeCompare(t.title, "de"), c = o.filter((e) => e.due && e.due < t).sort(s), l = o.filter((e) => e.due === t).sort(s), u = o.filter((e) => e.due && e.due > t && e.due <= F(t, 3)).sort(s), d = Object.keys(e.tasks).length, f = lo(e, t, r), ee = f.reduce((e, t) => e + t, 0), te = U.map((t) => ({
			label: W[t],
			value: H(e).filter((e) => e.area === t).length,
			color: `var(--hp-area-${t})`
		}));
		return x`
      <div class="dash">
        <section class="card hero st" aria-label="Tagesfortschritt"><h2>Tagesfortschritt<span class="caption num">${i.done} von ${i.done + i.open} erledigt</span></h2>
          <div class="rings">
            <div><hp-ring .value=${i.pct} .size=${150} .stroke=${15} label="Tag"><span class="caption num">${i.done}/${i.done + i.open}</span></hp-ring><div class="lbl caption">Heute</div></div>
            <div><hp-ring .value=${a.pct} .size=${100} .stroke=${11} color="var(--hp-success)" label="Woche"></hp-ring><div class="lbl caption">Woche</div></div>
          </div>
          <div class="areas">${U.map((i) => {
			let a = so(e, t, i, n, r), o = a.done + a.open === 0;
			return x`
            <div class="ar" style="--c:var(--hp-area-${i})"><span>${W[i]}</span><div class="bar ${o ? "empty" : ""}" role="progressbar" aria-label=${W[i]} aria-valuenow=${o ? 0 : a.pct} aria-valuemin="0" aria-valuemax="100"><i style="--w:${o ? 0 : a.pct}%"></i></div><span class="n num">${o ? "–" : `${a.done}/${a.done + a.open}`}</span></div>`;
		})}</div>
        </section>
        <section class="card st" style="--i:1" aria-label="Diese Woche"><h2>Diese Woche<span class="caption num">${ee} erledigt</span></h2>
          <hp-week-chart .data=${f} .today=${ai(t)}></hp-week-chart>
          <div class="sepl"></div><h2 style="margin-bottom:var(--hp-s3)">Offen nach Bereich</h2><hp-donut .items=${te}></hp-donut>
        </section>
      </div>
      ${this.focusBlock(t)}
      <div class="chips filters" role="group" aria-label="Filter">
        ${[
			["mine", "Meine"],
			["all", "Alle"],
			...U.map((e) => [e, W[e]])
		].map(([e, t]) => x`<button class="chip" aria-pressed=${this.scope === e} @click=${() => this.setScope(e)}>${e in W ? x`<i class="dot" style="color:var(--hp-area-${e})"></i>` : w}${t}</button>`)}
      </div>
      ${c.length ? x`<h2 class="section-title danger">Überfällig · ${c.length}</h2><div class="list">${c.map((e, t) => x`<hp-task-item style="--i:${Math.min(t, 10)}" .task=${e}></hp-task-item>`)}</div>` : w}
      ${l.length ? x`<h2 class="section-title">Heute · ${l.length}</h2><div class="list">${l.map((e, t) => x`<hp-task-item style="--i:${Math.min(t, 10)}" .task=${e}></hp-task-item>`)}</div>` : w}
      ${!c.length && !l.length ? d === 0 ? x`<hp-empty art="list" heading="Dein Haushalt wartet auf dich" text="Lege die erste Aufgabe an oder lade Demo-Daten unter „Haus & Team“."></hp-empty>` : x`<hp-empty heading="Alles erledigt!" text="Heute steht nichts mehr an. Genieß den freien Moment."></hp-empty>` : w}
      ${u.length ? x`<h2 class="section-title">Demnächst</h2><div class="list">${u.map((e, t) => x`<hp-task-item style="--i:${Math.min(t, 10)}" .task=${e}></hp-task-item>`)}</div>` : w}
    `;
	}
};
tl = K([k("hp-today")], tl);
// src/views/tasks.ts
var nl = class extends B {
	constructor(...e) {
		super(...e), this.scope = "all", this.q = "", this.showDone = !1, this.sort = (e, t) => (e.due ?? "9999").localeCompare(t.due ?? "9999") || e.title.localeCompare(t.title, "de");
	}
	static {
		this.styles = [M, o`
    :host { display: block; }
    .search { position: relative; margin-bottom: var(--hp-s3); }
    .search input { width: 100%; min-height: 48px; border-radius: var(--hp-radius-pill); border: 1px solid transparent; padding: 0 18px 0 46px; background: var(--hp-surface); box-shadow: var(--hp-shadow); font-size: 16px; outline: none; transition: border-color var(--hp-fast), box-shadow var(--hp-fast); }
    .search input:focus { border-color: var(--hp-accent); }
    .search svg { position: absolute; left: 16px; top: 14px; width: 20px; height: 20px; color: var(--hp-text-2); }
    .more { margin-top: var(--hp-s4); }
    .sec { display: flex; align-items: center; gap: 10px; }
    .sec .ib { width: 28px; height: 28px; border-radius: 10px; display: grid; place-items: center; background: color-mix(in srgb, var(--hp-accent) 14%, transparent); color: var(--hp-accent-text); } .sec .ib svg { width: 16px; height: 16px; }
    .cols { display: grid; gap: 0 var(--hp-s5); }
    @media (min-width: 960px) { .cols.two { grid-template-columns: 1fr 1fr; align-items: start; } }
  `];
	}
	render() {
		if (!z.loaded) return x`<hp-skeleton></hp-skeleton>`;
		let e = z.data, t = z.userId, n = this.q.trim().toLowerCase(), r = Object.values(e.tasks).filter((e) => es(e) && (this.scope === "all" ? !0 : this.scope === "mine" ? no(e, t) : e.area === this.scope) && (!n || (e.title + " " + e.notes + " " + (e.room ?? "") + " " + e.tags.join(" ")).toLowerCase().includes(n))), i = r.filter((e) => e.status === "open").sort(this.sort), a = i.filter((e) => e.recurrence), o = i.filter((e) => !e.recurrence), s = r.filter((e) => e.status === "done").sort((e, t) => (t.completed_at ?? "").localeCompare(e.completed_at ?? "")).slice(0, 30), c = e.settings.vacation, l = Object.values(e.tasks).some(es), u = (e, t, n, r) => n.length ? x`<section><h2 class="section-title sec"><span class="ib">${V(t)}</span>${e} · ${n.length}</h2><div class="list">${n.map((e, t) => x`<hp-task-item style="--i:${Math.min(t, 12)}" .routine=${r} .task=${e}></hp-task-item>`)}</div></section>` : w;
		return x`
      ${c.active ? x`<div class="item row" style="margin-bottom:12px">${V("beach")}<span class="grow">Urlaubsmodus aktiv${c.until ? " bis " + L(c.until) : ""}</span><button class="btn small" @click=${() => z.setVacation(!1)}>Beenden</button></div>` : w}
      <div class="search">${V("search")}<input type="search" placeholder="Aufgaben durchsuchen …" aria-label="Aufgaben durchsuchen" .value=${this.q} @input=${(e) => this.q = e.target.value}/></div>
      <div class="chips" role="group" aria-label="Filter">${[
			["all", "Alle"],
			["mine", "Meine"],
			...U.map((e) => [e, W[e]])
		].map(([e, t]) => x`<button class="chip" aria-pressed=${this.scope === e} @click=${() => this.scope = e}>${e in W ? x`<i class="dot" style="color:var(--hp-area-${e})"></i>` : w}${t}</button>`)}</div>
      <div class="cols ${a.length && o.length ? "two" : ""}">${u("Wiederkehrend", "repeat", a, !0)}${u("Einmalig", "check", o, !1)}</div>
      ${i.length ? w : x`<hp-empty art=${l ? "done" : "list"} heading=${l ? "Alles im grünen Bereich" : "Noch keine Aufgaben"} text=${l ? "Mit diesem Filter gibt es nichts zu tun." : "Routinen wie „Heizung entlüften“ oder einmalige Erledigungen legst du mit dem Plus an. Größere Vorhaben gehören zu den Projekten."}></hp-empty>`}
      ${s.length ? x`<button class="btn more" aria-expanded=${this.showDone} @click=${() => this.showDone = !this.showDone}>${this.showDone ? "Erledigte ausblenden" : `Erledigte anzeigen (${s.length})`}</button>
        ${this.showDone ? x`<div class="list" style="margin-top:12px">${s.map((e) => x`<hp-task-item .task=${e}></hp-task-item>`)}</div>` : w}` : w}`;
	}
};
K([j()], nl.prototype, "scope", void 0), K([j()], nl.prototype, "q", void 0), K([j()], nl.prototype, "showDone", void 0), nl = K([k("hp-tasks")], nl);
// src/components/project-parts.ts
var rl = {
	geplant: ["Geplant", ""],
	aktiv: ["Aktiv", "acc"],
	pausiert: ["Pausiert", "warn"],
	fertig: ["Fertig", "ok"]
}, il = class extends O {
	constructor(...e) {
		super(...e), this.start = null, this.due = null, this.today = "";
	}
	static {
		this.styles = [M, o`
    :host { display: block; }
    .tl { position: relative; height: 8px; border-radius: 4px; background: color-mix(in srgb, var(--hp-text-2) 16%, transparent); margin: 6px 0; }
    .tl i { position: absolute; inset: 0 auto 0 0; width: var(--w); border-radius: 4px; background: linear-gradient(90deg, color-mix(in srgb, var(--hp-accent) 50%, #fff), var(--hp-accent)); transform-origin: left; animation: gx calc(var(--hp-slow) * 2) var(--hp-ease) both; }
    .tl b { position: absolute; top: 50%; left: var(--w); width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%; background: var(--hp-surface); box-shadow: 0 0 0 3px var(--hp-accent), 0 2px 6px rgba(0,0,0,.2); animation: popin var(--hp-slow) var(--hp-spring) .5s both; }
    @keyframes gx { from { transform: scaleX(0); } }
    .lb { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; font-weight: 500; color: var(--hp-text-2); font-variant-numeric: tabular-nums; }
    .lb .mid { color: var(--hp-text); font-weight: 600; }
    .lb .bad { color: var(--hp-danger-text); }
  `];
	}
	render() {
		if (!this.due) return x`<div class="lb"><span>Kein Zieltermin</span></div>`;
		let e = I(this.due, this.today), t = this.start ?? null, n = t ? ra(I(this.today, t) / Math.max(1, I(this.due, t)) * 100) : e < 0 ? 100 : 0, r = e < 0 ? `${-e} Tage über Termin` : e === 0 ? "Heute fällig" : t && I(t, this.today) > 0 ? `Start in ${I(t, this.today)} Tagen` : `noch ${e} Tage`;
		return x`<div class="tl" role="img" aria-label="Zeitraum ${t ? L(t) + " bis " : "bis "}${L(this.due)}, ${r}" style="--w:${n}%"><i></i>${t ? x`<b></b>` : w}</div>
      <div class="lb"><span>${t ? L(t) : ""}</span><span class="mid ${e < 0 ? "bad" : ""}">${r}</span><span>${L(this.due)}</span></div>`;
	}
};
K([A()], il.prototype, "start", void 0), K([A()], il.prototype, "due", void 0), K([A()], il.prototype, "today", void 0), il = K([k("hp-timeline")], il);
var al = class extends O {
	constructor(...e) {
		super(...e), this.estimated = 0, this.spent = 0, this.currency = "EUR";
	}
	static {
		this.styles = [M, o`
    :host { display: block; }
    .t { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; font-size: 13px; color: var(--hp-text-2); font-weight: 500; font-variant-numeric: tabular-nums; }
    .t b { color: var(--hp-text); font-weight: 700; } .t .bad { color: var(--hp-danger-text); font-weight: 700; }
    .g { position: relative; height: 8px; border-radius: 4px; margin: 6px 0 0; background: color-mix(in srgb, var(--hp-text-2) 16%, transparent); overflow: hidden; }
    .g i { position: absolute; inset: 0 auto 0 0; width: var(--w); border-radius: 4px; background: var(--c); transform-origin: left; animation: gx calc(var(--hp-slow) * 2) var(--hp-ease) .1s both; }
    @keyframes gx { from { transform: scaleX(0); } }
  `];
	}
	render() {
		let e = this.estimated, t = e > 0 && this.spent > e, n = e > 0 ? ra(this.spent / e * 100) : 0, r = t ? "var(--hp-danger)" : n > 85 ? "var(--hp-warning)" : "var(--hp-success)";
		return x`<div class="t"><span><b>${R(this.spent, this.currency)}</b> von ${R(e, this.currency)}</span>${t ? x`<span class="bad">${R(this.spent - e, this.currency)} drüber</span>` : x`<span>${Math.round(n)} %</span>`}</div>
      <div class="g" role="img" aria-label="Budget zu ${Math.round(n)} Prozent ausgegeben${t ? ", überschritten" : ""}"><i style="--w:${n}%;--c:${r}"></i></div>`;
	}
};
K([A({ type: Number })], al.prototype, "estimated", void 0), K([A({ type: Number })], al.prototype, "spent", void 0), K([A()], al.prototype, "currency", void 0), al = K([k("hp-gauge")], al);
// src/views/projects.ts
var ol = o`
  .pc { display: block; width: 100%; text-align: left; padding: 0; overflow: hidden; border-radius: var(--hp-radius-card); background: var(--hp-surface); box-shadow: var(--hp-shadow); transition: transform var(--hp-base) var(--hp-ease), box-shadow var(--hp-base) var(--hp-ease); animation: rise var(--hp-slow) var(--hp-ease) both; animation-delay: calc(var(--i, 0) * 60ms); }
  .pc:hover { transform: translateY(-3px); box-shadow: var(--hp-shadow-lg); }
  .pc:active { transform: scale(.985); }
  .cv { position: relative; height: 128px; overflow: hidden; }
  .cv svg.cover { transition: transform calc(var(--hp-slow) * 2) var(--hp-ease); }
  .pc:hover .cv svg.cover { transform: scale(1.06); }
  .cv .st { position: absolute; top: 12px; left: 12px; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); background: rgba(255,255,255,.82); color: #1b1b20; animation: none; }
  .cv .st.acc { background: rgba(3,104,209,.92); color: #fff; } .cv .st.warn { background: rgba(255,214,120,.95); color: #5a3a00; } .cv .st.ok { background: rgba(224,250,236,.95); color: #0d5e2e; }
  .cv .rg { position: absolute; right: 12px; bottom: 12px; width: 60px; height: 60px; border-radius: 50%; background: var(--hp-surface); display: grid; place-items: center; box-shadow: 0 6px 18px rgba(0,0,0,.18); z-index: 1; }
  .bd { padding: var(--hp-s4) var(--hp-s5) var(--hp-s5); display: flex; flex-direction: column; gap: 10px; }
  
  .bd .nm { font-size: 18px; font-weight: 700; letter-spacing: -.01em; overflow-wrap: anywhere; }
  .bd .sb { font-size: 13px; color: var(--hp-text-2); margin-top: 2px; }
  .ft { display: flex; justify-content: space-between; gap: 8px; align-items: center; font-size: 13px; color: var(--hp-text-2); font-weight: 500; }
  .ft b { color: var(--hp-text); font-weight: 700; font-variant-numeric: tabular-nums; }
  .ft .go { color: var(--hp-accent-text); display: inline-flex; align-items: center; gap: 2px; font-weight: 600; } .ft .go svg { width: 16px; height: 16px; }
`;
function sl(e, t, n) {
	let r = co(z.data, e.id), i = z.serverDate, [a, o] = rl[e.status], s = uo(z.data, e.id).filter((e) => e.status === "open").sort((e, t) => (e.due ?? "9").localeCompare(t.due ?? "9"))[0];
	return x`<button class="pc" style="--i:${t}" @click=${() => n(e.id)} aria-label=${`Projekt ${e.title}, ${r.pct} Prozent`}>
    <div class="cv">${ss(e.cover, e.area)}<span class="tag ${o} st">${a}</span>
      <div class="rg"><hp-ring .value=${r.pct} .size=${52} .stroke=${6} .color=${e.status === "fertig" ? "var(--hp-success)" : "var(--hp-accent)"} unit="%" label="Fortschritt"></hp-ring></div></div>
    <div class="bd">
      <div class="hd"><div class="nm">${e.title}</div><div class="sb">${[.../* @__PURE__ */ new Set([W[e.area], e.room]), e.priority === "hoch" ? ts.hoch + "e Priorität" : ""].filter(Boolean).join(" · ")}</div></div>
      <hp-timeline .start=${e.start} .due=${e.due} .today=${i}></hp-timeline>
      ${e.budget ? x`<hp-gauge .estimated=${e.budget.estimated} .spent=${e.budget.spent} .currency=${e.budget.currency}></hp-gauge>` : w}
      <div class="ft"><span><b>${r.done}</b> von <b>${r.total}</b> Aufgaben</span>${s ? x`<span class="go">${s.title.replace(/^[^:]+: /, "").slice(0, 22)}${V("chevron")}</span>` : x`<span class="go">Öffnen${V("chevron")}</span>`}</div>
    </div></button>`;
}
var cl = class extends B {
	constructor(...e) {
		super(...e), this.flt = "alle";
	}
	static {
		this.styles = [
			M,
			ol,
			o`
    :host { display: block; }
    .grid { display: grid; gap: var(--hp-s4); grid-template-columns: repeat(auto-fill, minmax(min(100%, 330px), 1fr)); }
    .kp { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--hp-s3); margin-bottom: var(--hp-s4); }
    .k { padding: var(--hp-s4); border-radius: 22px; background: var(--hp-surface); box-shadow: var(--hp-shadow); display: flex; flex-direction: column; gap: 2px; animation: rise var(--hp-slow) var(--hp-ease) both; animation-delay: calc(var(--i) * 50ms); }
    .k b { font-size: 24px; letter-spacing: -.02em; line-height: 1.1; } .k span { font-size: 12px; color: var(--hp-text-2); font-weight: 600; }
    .k.a b { color: var(--hp-accent-text); }
    .top { display: flex; align-items: center; gap: var(--hp-s2); margin-bottom: var(--hp-s2); }
  `
		];
	}
	render() {
		if (!z.loaded) return x`<hp-skeleton></hp-skeleton>`;
		let e = Object.values(z.data.projects);
		if (!e.length) return x`<hp-empty art="projects" heading="Noch keine Projekte" text="Größere Vorhaben wie die Terrasse oder die Badsanierung planst du hier – mit Zeitraum, Budget und Material."><button class="btn primary" @click=${() => this.openEditor("project")}>${V("plus")} Projekt anlegen</button></hp-empty>`;
		let t = {
			aktiv: 0,
			geplant: 1,
			pausiert: 2,
			fertig: 3
		}, n = e.filter((e) => this.flt === "alle" || e.status === this.flt).sort((e, n) => t[e.status] - t[n.status] || (e.due ?? "9").localeCompare(n.due ?? "9")), r = e.filter((e) => e.status === "aktiv").length, i = e.reduce((e, t) => e + (t.budget?.estimated ?? 0), 0), a = Object.values(z.data.tasks).filter((e) => e.project_id && e.status === "open").length, o = [["alle", "Alle"], ...Object.entries(rl).map(([e, t]) => [e, t[0]])];
		return x`<div class="kp">
        <div class="k a" style="--i:0"><b><hp-num .value=${r}></hp-num></b><span>Aktiv</span></div>
        <div class="k" style="--i:1"><b><hp-num .value=${a}></hp-num></b><span>Offene Aufgaben</span></div>
        <div class="k" style="--i:2"><b>${R(i)}</b><span>Gesamtbudget</span></div></div>
      <div class="top"><div class="chips grow" role="group" aria-label="Status filtern">${o.map(([e, t]) => x`<button class="chip" aria-pressed=${this.flt === e} @click=${() => this.flt = e}>${t}</button>`)}</div></div>
      <div class="grid">${n.map((e, t) => sl(e, t, (e) => this.openProject(e)))}</div>
      ${n.length ? w : x`<hp-empty art="projects" heading="Keine Projekte in diesem Status" text="Wähle einen anderen Filter."></hp-empty>`}`;
	}
};
K([j()], cl.prototype, "flt", void 0), cl = K([k("hp-projects")], cl);
// src/quickadd.ts
var ll = [
	"montag",
	"dienstag",
	"mittwoch",
	"donnerstag",
	"freitag",
	"samstag",
	"sonntag"
], ul = {
	tag: "day",
	tage: "day",
	tagen: "day",
	woche: "week",
	wochen: "week",
	monat: "month",
	monate: "month",
	monaten: "month",
	jahr: "year",
	jahre: "year",
	jahren: "year"
};
function dl(e, t) {
	let n = {
		title: "",
		tags: [],
		chips: []
	}, r = e.split(/\s+/).filter(Boolean), i = [];
	for (let e = 0; e < r.length; e++) {
		let a = r[e], o = a.toLowerCase().replace(/[.,;]+$/, ""), s = (r[e + 1] ?? "").toLowerCase().replace(/[.,;]+$/, ""), c = (r[e + 2] ?? "").toLowerCase().replace(/[.,;]+$/, ""), l, u = (e) => {
			n.due = e, n.chips.push({
				kind: "due",
				label: L(e)
			});
		};
		if (o === "heute") u(t);
		else if (o === "morgen") u(F(t, 1));
		else if (o === "übermorgen" || o === "uebermorgen") u(F(t, 2));
		else if (ll.includes(o)) {
			let e = ll.indexOf(o) - ai(t);
			e <= 0 && (e += 7), u(F(t, e)), n.chips[n.chips.length - 1].label = ui[ll.indexOf(o)] + " · " + n.chips[n.chips.length - 1].label;
		} else if (o === "in" && /^\d+$/.test(s) && /^tagen?$/.test(c)) u(F(t, +s)), e += 2;
		else if (o === "alle" && /^\d+$/.test(s) && ul[c] && r.length > e + 2) n.recurrence = {
			freq: ul[c],
			interval: Math.min(365, Math.max(1, +s)),
			weekdays: null,
			mode: "fixed"
		}, n.chips.push({
			kind: "recurrence",
			label: `Alle ${s} ${c[0].toUpperCase() + c.slice(1)}`
		}), e += 2;
		else if (o === "täglich" || o === "taeglich") n.recurrence = {
			freq: "day",
			interval: 1,
			weekdays: null,
			mode: "fixed"
		}, n.chips.push({
			kind: "recurrence",
			label: "Täglich"
		});
		else if (o === "wöchentlich" || o === "woechentlich") n.recurrence = {
			freq: "week",
			interval: 1,
			weekdays: null,
			mode: "fixed"
		}, n.chips.push({
			kind: "recurrence",
			label: "Wöchentlich"
		});
		else if (o === "monatlich") n.recurrence = {
			freq: "month",
			interval: 1,
			weekdays: null,
			mode: "fixed"
		}, n.chips.push({
			kind: "recurrence",
			label: "Monatlich"
		});
		else if (o === "jährlich" || o === "jaehrlich") n.recurrence = {
			freq: "year",
			interval: 1,
			weekdays: null,
			mode: "fixed"
		}, n.chips.push({
			kind: "recurrence",
			label: "Jährlich"
		});
		else if (l = o.match(/^@(.+)$/)) {
			let e = l[1], t = U.find((t) => t === e.toLowerCase());
			t ? (n.area = t, n.chips.push({
				kind: "area",
				label: t[0].toUpperCase() + t.slice(1)
			})) : (n.room = a.slice(1).replace(/[.,;]+$/, ""), n.chips.push({
				kind: "room",
				label: n.room
			}));
		} else if (l = o.match(/^#(.+)$/)) {
			let e = a.slice(1).replace(/[.,;]+$/, "");
			n.tags.includes(e) || n.tags.push(e), n.chips.push({
				kind: "tag",
				label: "#" + e
			});
		} else if (o === "!hoch" || o === "!!") n.priority = "hoch", n.chips.push({
			kind: "priority",
			label: "Hoch"
		});
		else if (o === "!niedrig") n.priority = "niedrig", n.chips.push({
			kind: "priority",
			label: "Niedrig"
		});
		else if (l = o.match(/^~(\d+)(m|min|h)$/)) {
			let e = l[2] === "h" ? l[1] * 60 : +l[1];
			n.duration_min = e, n.chips.push({
				kind: "duration",
				label: e >= 60 && e % 60 == 0 ? `${e / 60} Std.` : `${e} Min.`
			});
		} else i.push(a);
	}
	return n.title = i.join(" ").trim(), n;
}
// src/views/project-detail.ts
var eu = class extends B {
	constructor(...e) {
		super(...e), this.projectId = "", this.sub = "", this.showDone = !1;
	}
	static {
		this.styles = [M, o`
    :host { display: block; position: absolute; inset: 0; }
    .page { position: absolute; inset: 0; overflow-y: auto; overscroll-behavior: contain; background: var(--hp-bg); --y: 0; }
    .hero { position: relative; height: calc(268px + env(safe-area-inset-top)); overflow: hidden; background: var(--hp-surface-2); }
    .hero .cv { position: absolute; inset: -30px 0 0; transform: translateY(calc(var(--y) * .45px)) scale(calc(1 + var(--y) * .0006)); transform-origin: top center; will-change: transform; }
    .hero::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.34) 0%, rgba(0,0,0,0) 34%, rgba(0,0,0,.5) 100%); }
    .nav { position: sticky; z-index: 5; top: 0; height: 0; } .nav .r { position: absolute; top: calc(10px + env(safe-area-inset-top)); left: 12px; right: 12px; display: flex; justify-content: space-between; }
    .gb { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; color: #fff; background: rgba(20,20,28,.5); backdrop-filter: blur(14px) saturate(160%); -webkit-backdrop-filter: blur(14px) saturate(160%); transition: transform var(--hp-fast) var(--hp-ease); }
    .gb:active { transform: scale(.92); } .gb svg { width: 22px; height: 22px; }
    .ttl { position: absolute; z-index: 2; left: var(--hp-s5); right: var(--hp-s5); bottom: 44px; color: #fff; text-shadow: 0 1px 12px rgba(0,0,0,.35); transform: translateY(calc(var(--y) * -.12px)); opacity: calc(1 - var(--y) / 260); }
    .ttl h1 { font-size: 30px; font-weight: 800; letter-spacing: -.02em; line-height: 1.1; margin-top: 8px; overflow-wrap: anywhere; }
    .ttl .s { font-size: 14px; opacity: .92; margin-top: 4px; font-weight: 500; }
    .ttl .tag { background: rgba(255,255,255,.88); color: #15151a; text-shadow: none; } .ttl .tag.acc { background: #0368d1; color: #fff; } .ttl .tag.ok { background: #e0faec; color: #0d5e2e; } .ttl .tag.warn { background: #ffd678; color: #5a3a00; }
    .body { position: relative; z-index: 2; margin-top: -26px; border-radius: var(--hp-radius-sheet) var(--hp-radius-sheet) 0 0; background: var(--hp-bg); padding: var(--hp-s4) var(--hp-s4) calc(40px + env(safe-area-inset-bottom)); }
    .in-w { max-width: 1000px; margin: 0 auto; display: flex; flex-direction: column; gap: var(--hp-s4); }
    .tiles { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--hp-s3); }
    .tile { background: var(--hp-surface); border-radius: 22px; padding: var(--hp-s4); box-shadow: var(--hp-shadow); display: flex; align-items: center; gap: var(--hp-s3); min-width: 0; animation: rise var(--hp-slow) var(--hp-ease) both; animation-delay: calc(var(--i) * 60ms + 80ms); }
    .tile .v { font-size: 22px; font-weight: 700; letter-spacing: -.02em; line-height: 1.1; font-variant-numeric: tabular-nums; } .tile .l { font-size: 12px; color: var(--hp-text-2); font-weight: 600; }
    .tile .v.bad { color: var(--hp-danger-text); }
    .card h2 { font-size: 17px; font-weight: 700; margin-bottom: var(--hp-s3); display: flex; align-items: center; gap: 8px; } .card h2 .sp { flex: 1; } .card h2 .caption { font-weight: 600; }
    .qa { display: flex; gap: 8px; margin-bottom: 4px; }
    .qa input { flex: 1; min-width: 0; min-height: 46px; border-radius: 999px; border: 1px solid transparent; background: var(--hp-surface-2); padding: 0 18px; outline: none; font-size: 16px; }
    .qa input:focus { border-color: var(--hp-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--hp-accent) 22%, transparent); }
    .qa .btn { min-width: 46px; padding: 0 16px; } .qchips { display: flex; gap: 6px; flex-wrap: wrap; margin: 6px 2px 8px; }
    .mats { list-style: none; margin: 0; padding: 0; } .mats li { display: flex; align-items: center; gap: 10px; min-height: 48px; border-top: 1px solid var(--hp-divider); }
    .mats li:first-child { border-top: 0; }
    .mk { width: 26px; height: 26px; flex: none; border-radius: 9px; border: 2px solid var(--hp-text-2); display: grid; place-items: center; color: transparent; transition: background var(--hp-fast), border-color var(--hp-fast), transform var(--hp-fast) var(--hp-spring); }
    .mk svg { width: 16px; height: 16px; stroke-width: 3; } .on .mk { background: var(--hp-success); border-color: var(--hp-success); color: #fff; }
    .mk-b { width: 44px; height: 44px; display: grid; place-items: center; flex: none; margin-left: -9px; }
    .mk-b:active .mk { transform: scale(.88); }
    .mats .tx { flex: 1; min-width: 0; font-weight: 500; } .on .tx { color: var(--hp-text-2); text-decoration: line-through; }
    .mats .q { color: var(--hp-text-2); font-size: 13px; } .mats .c { font-weight: 600; font-variant-numeric: tabular-nums; font-size: 14px; }
    .sum { display: flex; justify-content: space-between; padding-top: var(--hp-s3); margin-top: 4px; border-top: 1px solid var(--hp-divider); font-weight: 700; font-variant-numeric: tabular-nums; }
    .sum span:first-child { color: var(--hp-text-2); font-weight: 600; }
    .act { list-style: none; margin: 0; padding: 0 0 0 18px; position: relative; display: flex; flex-direction: column; gap: 12px; }
    .act::before { content: ""; position: absolute; left: 4px; top: 6px; bottom: 6px; width: 2px; background: var(--hp-divider); }
    .act li { position: relative; font-size: 14px; } .act li::before { content: ""; position: absolute; left: -18px; top: 6px; width: 10px; height: 10px; border-radius: 50%; background: var(--hp-accent); box-shadow: 0 0 0 3px var(--hp-surface); }
    .act li span { display: block; color: var(--hp-text-2); font-size: 12px; }
    .desc { color: var(--hp-text-2); line-height: 1.5; white-space: pre-wrap; }
    .tags { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 10px; }
    .acts { display: flex; gap: 10px; flex-wrap: wrap; }
    .grid { display: grid; gap: var(--hp-s4); }
    @media (min-width: 700px) { .tiles { grid-template-columns: repeat(4, 1fr); } .tile { flex-direction: column; align-items: flex-start; } }
    @media (min-width: 960px) { .hero { height: 320px; } .grid { grid-template-columns: 1.15fr 1fr; align-items: start; } .col { display: flex; flex-direction: column; gap: var(--hp-s4); } .body { padding-inline: var(--hp-s7); } }
    @media (max-width: 959px) { .col { display: contents; } .grid { display: flex; flex-direction: column; } }
  `];
	}
	back() {
		this.fire("hp-back");
	}
	async addSub() {
		let e = z.get("project", this.projectId), t = this.sub.trim();
		if (!e || !t) return;
		let n = dl(t, z.serverDate);
		this.sub = "", n.title && await z.create("task", {
			title: n.title,
			area: n.area ?? e.area,
			project_id: e.id,
			...n.due ? { due: n.due } : {},
			...n.priority ? { priority: n.priority } : {},
			...n.tags.length ? { tags: n.tags } : {},
			...n.duration_min ? { duration_min: n.duration_min } : {}
		});
	}
	toggleMat(e, t) {
		navigator.vibrate?.(10), z.update("project", e.id, { materials: e.materials.map((e) => e.id === t ? {
			...e,
			done: !e.done
		} : e) });
	}
	async del(e) {
		let t = uo(z.data, e.id).length;
		if (!confirm(`Projekt „${e.title}“ löschen?` + (t ? `

Die ${t} Unteraufgaben bleiben erhalten (OK) – zum Mitlöschen im nächsten Schritt bestätigen.` : ""))) return;
		let n = t > 0 && confirm(`Auch die ${t} Unteraufgaben löschen?`);
		this.back(), await z.remove("project", e.id, { delete_tasks: n });
	}
	onScroll(e) {
		e.target.style.setProperty("--y", String(Math.max(0, e.target.scrollTop)));
	}
	render() {
		let e = z.get("project", this.projectId);
		if (!e) return x`<div class="page"><div class="nav"><div class="r"><button class="gb" aria-label="Zurück" @click=${this.back}>${V("back")}</button></div></div><hp-empty art="projects" heading="Projekt nicht gefunden" style="padding-top:120px"></hp-empty></div>`;
		let t = z.data, n = z.serverDate, r = co(t, e.id), [i, a] = rl[e.status], o = uo(t, e.id), s = o.filter((e) => e.status === "open").sort((e, t) => (e.due ?? "9").localeCompare(t.due ?? "9")), c = o.filter((e) => e.status === "done"), l = e.budget, u = e.due ? I(e.due, n) : null, d = e.materials.reduce((e, t) => e + (t.cost ?? 0), 0), f = e.materials.filter((e) => e.done).reduce((e, t) => e + (t.cost ?? 0), 0), ee = /* @__PURE__ */ new Set([e.id, ...o.map((e) => e.id)]), te = t.activity.filter((e) => ee.has(e.item_id)).slice(0, 6), p = this.sub.trim() ? dl(this.sub, n) : null, m = l ? l.estimated - l.spent : 0;
		return x`<div class="page" @scroll=${this.onScroll}>
      <div class="nav"><div class="r"><button class="gb" aria-label="Zurück zu Projekten" @click=${this.back}>${V("back")}</button><button class="gb" aria-label="Projekt bearbeiten" @click=${() => this.openEditor("project", e.id)}>${V("edit")}</button></div></div>
      <div class="hero"><div class="cv">${ss(e.cover, e.area)}</div>
        <div class="ttl"><span class="tag ${a}">${i}</span><h1>${e.title}</h1><div class="s">${[.../* @__PURE__ */ new Set([W[e.area], e.room])].concat(e.priority === "normal" ? [] : [ts[e.priority] + "e Priorität"]).filter(Boolean).join(" · ")}</div></div></div>
      <div class="body"><div class="in-w">
        <div class="tiles">
          <div class="tile" style="--i:0"><hp-ring .value=${r.pct} .size=${54} .stroke=${7} bare label="Fortschritt"></hp-ring><div><div class="v">${r.pct} %</div><div class="l">Fortschritt</div></div></div>
          <div class="tile" style="--i:1"><div><div class="v"><hp-num .value=${r.done}></hp-num> / ${r.total}</div><div class="l">Aufgaben erledigt</div></div></div>
          <div class="tile" style="--i:2"><div><div class="v ${m < 0 ? "bad" : ""}">${l ? R(Math.abs(m), l.currency) : "–"}</div><div class="l">${l ? m < 0 ? "über Budget" : "Budget übrig" : "Kein Budget"}</div></div></div>
          <div class="tile" style="--i:3"><div><div class="v ${u !== null && u < 0 ? "bad" : ""}">${u === null ? "–" : x`<hp-num .value=${Math.abs(u)}></hp-num>`}</div><div class="l">${u === null ? "Kein Termin" : u < 0 ? "Tage über Termin" : "Tage bis Ziel"}</div></div></div>
        </div>
        <section class="card" aria-label="Zeitraum"><h2>${V("cal")} Zeitraum</h2><hp-timeline .start=${e.start} .due=${e.due} .today=${n}></hp-timeline></section>
        <div class="grid"><div class="col">
          <section class="card" aria-label="Unteraufgaben"><h2>${V("list")} Unteraufgaben <span class="sp"></span><span class="caption num">${r.done}/${r.total}</span></h2>
            <form class="qa" @submit=${(e) => {
			e.preventDefault(), this.addSub();
		}}><input aria-label="Unteraufgabe hinzufügen" placeholder="Unteraufgabe, z. B. Dielen bestellen freitag" .value=${this.sub} @input=${(e) => this.sub = e.target.value}/><button class="btn primary" type="submit" aria-label="Hinzufügen" ?disabled=${!this.sub.trim()}>${V("plus")}</button></form>
            ${p?.chips.length ? x`<div class="qchips" aria-live="polite">${p.chips.map((e) => x`<span class="tag acc">${e.label}</span>`)}</div>` : w}
            ${s.length ? x`<div class="list">${s.map((e, t) => x`<hp-task-item style="--i:${t}" .task=${e}></hp-task-item>`)}</div>` : x`<p class="caption" style="padding:8px 4px">${o.length ? "Alle Unteraufgaben sind erledigt." : "Noch keine Unteraufgaben – leg oben die erste an."}</p>`}
            ${c.length ? x`<button class="btn small" style="margin-top:12px" aria-expanded=${this.showDone} @click=${() => this.showDone = !this.showDone}>${this.showDone ? "Erledigte ausblenden" : `Erledigte anzeigen (${c.length})`}</button>${this.showDone ? x`<div class="list" style="margin-top:10px">${c.map((e) => x`<hp-task-item .task=${e}></hp-task-item>`)}</div>` : w}` : w}
          </section>
          ${te.length ? x`<section class="card" aria-label="Aktivität"><h2>Aktivität</h2><ul class="act">${te.map((e) => x`<li>${e.summary}<span>${oa(e.at)} · ${z.userName(e.user_id)}</span></li>`)}</ul></section>` : w}
        </div><div class="col">
          <section class="card" aria-label="Material"><h2>${V("box")} Material <span class="sp"></span><span class="caption num">${e.materials.filter((e) => e.done).length}/${e.materials.length}</span></h2>
            ${e.materials.length ? x`<ul class="mats">${e.materials.map((t) => x`<li class=${t.done ? "on" : ""}><button class="mk-b" role="checkbox" aria-checked=${t.done} aria-label=${`${t.text} besorgt`} @click=${() => this.toggleMat(e, t.id)}><span class="mk">${V("check")}</span></button>
              <span class="tx">${t.text}${t.qty ? x` <span class="q">· ${t.qty}</span>` : w}</span>${t.cost == null ? w : x`<span class="c">${ta(t.cost)}</span>`}</li>`)}</ul>
              <div class="sum"><span>Kosten gesamt</span><span>${ta(d)}</span></div>${f ? x`<div class="sum" style="border:0;padding-top:4px"><span>davon besorgt</span><span style="color:var(--hp-success-text)">${ta(f)}</span></div>` : w}` : x`<p class="caption">Noch kein Material – füge es über „Bearbeiten“ hinzu.</p>`}</section>
          ${l ? x`<section class="card" aria-label="Budget"><h2>${V("euro")} Budget</h2><hp-budget .estimated=${l.estimated} .spent=${l.spent} .material=${d} .materialDone=${f} .currency=${l.currency}></hp-budget></section>` : w}
          ${e.description || e.tags.length ? x`<section class="card" aria-label="Beschreibung"><h2>Beschreibung</h2>${e.description ? x`<p class="desc">${e.description}</p>` : w}${e.tags.length ? x`<div class="tags">${e.tags.map((e) => x`<span class="tag">#${e}</span>`)}</div>` : w}</section>` : w}
        </div></div>
        <div class="acts"><button class="btn" @click=${() => this.openEditor("project", e.id)}>${V("edit")} Bearbeiten</button><button class="btn danger" @click=${() => this.del(e)}>${V("trash")} Löschen</button></div>
      </div></div></div>`;
	}
};
K([A()], eu.prototype, "projectId", void 0), K([j()], eu.prototype, "sub", void 0), K([j()], eu.prototype, "showDone", void 0), eu = K([k("hp-project-detail")], eu);
// src/components/form.ts
function Z(e) {
	return e == null || typeof e == "string" && e.trim() === "" || typeof e == "number" && !Number.isFinite(e) ? null : e;
}
var tu = [M, o`
  .err { margin: 0; padding: 10px 14px; border-radius: 14px; background: color-mix(in srgb, var(--hp-danger) 14%, transparent); color: var(--hp-danger-text, var(--hp-danger)); font-size: 14px; font-weight: 500; }
  .err .btn { margin-top: 6px; }
  :host { display: block; }
  .f { display: flex; flex-direction: column; gap: var(--hp-s4); padding-top: var(--hp-s2); }
  label.fld { display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600; color: var(--hp-text-2); }
  .in { width: 100%; min-height: 48px; padding: 10px 14px; border-radius: 14px; border: 1px solid transparent; background: var(--hp-surface-2); color: var(--hp-text); font-size: 16px; font-weight: 400; outline: none; transition: border-color var(--hp-fast), box-shadow var(--hp-fast); }
  .in:focus { border-color: var(--hp-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--hp-accent) 25%, transparent); }
  textarea.in { min-height: 88px; resize: vertical; }
  .two { display: grid; grid-template-columns: 1fr 1fr; gap: var(--hp-s3); }
  .grpt { font-size: 13px; font-weight: 600; color: var(--hp-text-2); margin-bottom: 6px; }
  .sub { background: var(--hp-surface-2); border-radius: var(--hp-radius-item); padding: var(--hp-s4); display: flex; flex-direction: column; gap: var(--hp-s3); }
  .sw { display: flex; align-items: center; justify-content: space-between; min-height: 44px; font-weight: 600; }
  .sw input { width: 52px; height: 32px; appearance: none; background: var(--hp-divider); border-radius: 16px; position: relative; cursor: pointer; transition: background var(--hp-fast); flex: none; margin: 0; }
  .sw input::after { content: ""; position: absolute; top: 3px; left: 3px; width: 26px; height: 26px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.3); transition: transform var(--hp-fast) var(--hp-ease); }
  .sw input:checked { background: var(--hp-success); }
  .sw input:checked::after { transform: translateX(20px); }
  .qchips { display: flex; gap: 6px; flex-wrap: wrap; min-height: 0; }
  .hint { font-size: 12px; font-weight: 400; color: var(--hp-text-2); }
  .li { display: flex; align-items: center; gap: var(--hp-s2); min-height: 44px; }
  .li input[type=checkbox] { width: 22px; height: 22px; accent-color: var(--hp-accent); flex: none; }
  .li .in { min-height: 40px; }
  .log { font-size: 13px; color: var(--hp-text-2); display: flex; flex-direction: column; gap: 6px; }
  .btns { display: flex; gap: var(--hp-s3); flex-wrap: wrap; }
`], nu = class extends B {
	constructor(...e) {
		super(...e), this.f = {}, this.err = "";
	}
	async submit(e) {
		z.lastError = null, this.err = "", this.requestUpdate(), await e() ? this.close() : (this.err = z.lastError ?? "Konnte nicht gespeichert werden.", this.requestUpdate());
	}
	errBox() {
		return this.err ? x`<p class="err" role="alert">${this.err}</p>` : w;
	}
	set(e, t) {
		this.f[e] = t, this.requestUpdate();
	}
	txt(e, t, n = {}) {
		let r = (e) => this.set(t, e.target.value);
		return x`<label class="fld">${e}${n.area ? x`<textarea class="in" .value=${this.f[t] ?? ""} placeholder=${n.ph ?? ""} @input=${r}></textarea>` : x`<input class="in" type=${n.type ?? "text"} .value=${this.f[t] ?? ""} placeholder=${n.ph ?? ""} min=${n.min ?? w} max=${n.max ?? w} @input=${r}/>`}</label>`;
	}
	num(e, t, n = {}) {
		return x`<label class="fld">${e}<input class="in num" type="number" inputmode="decimal" min=${n.min ?? w} max=${n.max ?? w} step=${n.step ?? "any"} placeholder=${n.ph ?? ""}
      .value=${this.f[t] == null ? "" : String(this.f[t])} @input=${(e) => {
			let n = e.target.value;
			this.set(t, n === "" ? null : Number(n));
		}}/></label>`;
	}
	sel(e, t, n, r = {}) {
		return x`<label class="fld">${e}<select class="in" @change=${(e) => {
			let n = e.target.value;
			this.set(t, n === "" ? null : n);
		}}>
      ${r.blank == null ? w : x`<option value="" ?selected=${!this.f[t]}>${r.blank}</option>`}
      ${n.map(([e, n]) => x`<option value=${e} ?selected=${this.f[t] === e}>${n}</option>`)}</select></label>`;
	}
	seg(e, t, n, r = {}) {
		return x`<div><div class="grpt" id="g-${t}">${e}</div><div class="chips wrap" role="group" aria-labelledby="g-${t}">
      ${n.map(([e, n]) => x`<button type="button" class="chip" aria-pressed=${this.f[t] === e} @click=${() => this.set(t, r.clearable && this.f[t] === e ? null : e)}>
        ${t === "area" ? x`<i class="dot" style="color:var(--hp-area-${e})"></i>` : w}${n}</button>`)}</div></div>`;
	}
	areaSeg(e = !1) {
		return this.seg("Bereich", "area", U.map((e) => [e, W[e]]), { clearable: e });
	}
	tagsField() {
		return x`<label class="fld">Tags (mit Komma trennen)<input class="in" .value=${(this.f.tags ?? []).join(", ")} placeholder="z. B. frühjahr, dringend"
      @change=${(e) => this.set("tags", e.target.value.split(",").map((e) => e.trim().replace(/^#/, "")).filter(Boolean).slice(0, 20))}/></label>`;
	}
	userOpts() {
		return z.users.map((e) => [e.id, e.name]);
	}
	switch(e, t, n) {
		return x`<label class="sw">${e}<input type="checkbox" role="switch" .checked=${t} @change=${(e) => n(e.target.checked)}/></label>`;
	}
	close() {
		this.fire("hp-close");
	}
}, ru = [
	["idee", "Idee"],
	["geplant", "Geplant"],
	["in_arbeit", "In Arbeit"],
	["archiv", "Archiv"]
], iu = class extends nu {
	constructor(...e) {
		super(...e), this.cm = "";
	}
	static {
		this.styles = tu;
	}
	connectedCallback() {
		super.connectedCallback();
		let e = this.ideaId ? z.get("idea", this.ideaId) : void 0;
		this.orig = e, this.f = e ? structuredClone(e) : {
			title: "",
			body: "",
			items: [],
			links: [],
			area: null,
			room: null,
			tags: [],
			priority: "normal",
			status: "idee"
		};
	}
	async save() {
		let e = this.f, t = String(e.title).trim();
		if (!t) return;
		let n = {
			title: t,
			body: e.body,
			items: e.items.filter((e) => e.text.trim()),
			links: e.links.map((e) => e.trim()).filter(Boolean),
			area: Z(e.area),
			room: e.room && String(e.room).trim() || null,
			tags: e.tags,
			priority: e.priority,
			status: e.status
		}, r = {};
		for (let e in n) this.orig && JSON.stringify(n[e]) === JSON.stringify(this.orig[e]) || (r[e] = n[e]);
		await this.submit(async () => this.orig ? !Object.keys(r).length || await z.update("idea", this.orig.id, r) : !!await z.create("idea", r));
	}
	async del() {
		this.orig && confirm(`Idee „${this.orig.title}“ löschen?`) && (this.close(), await z.remove("idea", this.orig.id));
	}
	async send() {
		let e = this.cm.trim();
		e && this.orig && (this.cm = "", await z.comment(this.orig.id, e.slice(0, 1e3)));
	}
	render() {
		let e = this.f, t = this.orig, n = t ? z.get("idea", t.id) ?? t : null, r = z.userId;
		return x`<hp-sheet heading=${t ? "Idee" : "Neue Idee"} @close=${this.close}>
      <div class="f">
        ${this.txt("Titel", "title")}
        ${this.txt("Beschreibung", "body", { area: !0 })}
        ${this.seg("Status", "status", ru)}
        ${this.areaSeg(!0)}
        <div class="two">${this.txt("Raum", "room")}${this.sel("Priorität", "priority", Object.entries(ts))}</div>
        ${this.tagsField()}
        <div><div class="grpt">Checkpunkte</div>
          ${e.items.map((t, n) => x`<div class="li"><input type="checkbox" aria-label="Erledigt" .checked=${t.done} @change=${(t) => this.set("items", e.items.map((e, r) => r === n ? {
			...e,
			done: t.target.checked
		} : e))}/>
            <input class="in" aria-label="Checkpunkt" .value=${t.text} @input=${(t) => this.set("items", e.items.map((e, r) => r === n ? {
			...e,
			text: t.target.value
		} : e))}/>
            <button class="icon-btn" aria-label="Entfernen" @click=${() => this.set("items", e.items.filter((e, t) => t !== n))}>${V("close")}</button></div>`)}
          <button class="btn small" @click=${() => this.set("items", [...e.items, {
			id: ea(),
			text: "",
			done: !1
		}])}>${V("plus")} Punkt</button></div>
        <div><div class="grpt">Links</div>
          ${e.links.map((t, n) => x`<div class="li"><input class="in" type="url" aria-label="Link" placeholder="https://…" .value=${t} @input=${(t) => this.set("links", e.links.map((e, r) => r === n ? t.target.value : e))}/>
            ${/^https?:\/\//.test(t) ? x`<a class="icon-btn" href=${t} target="_blank" rel="noopener noreferrer" aria-label="Öffnen">${V("link")}</a>` : w}
            <button class="icon-btn" aria-label="Entfernen" @click=${() => this.set("links", e.links.filter((e, t) => t !== n))}>${V("close")}</button></div>`)}
          <button class="btn small" @click=${() => this.set("links", [...e.links, ""])}>${V("plus")} Link</button></div>
        ${n ? x`
          <div class="btns">
            <button class="btn small" aria-pressed=${n.votes.includes(r ?? "")} @click=${() => z.vote(n.id)}>${V("vote")} ${n.votes.includes(r ?? "") ? "Stimme zurückziehen" : "Dafür stimmen"} · <span class="num">${n.votes.length}</span></button>
          </div>
          ${n.converted ? x`<p class="caption">Umgewandelt in ${n.converted.kind === "task" ? "eine Aufgabe" : "ein Projekt"}.</p>` : x`
            <div class="sub"><div class="grpt">In die Tat umsetzen</div><div class="btns">
              <button class="btn small primary" @click=${() => {
			z.convert(n.id, "task"), this.close();
		}}>Aufgabe daraus machen</button>
              <button class="btn small" @click=${() => {
			z.convert(n.id, "project"), this.close();
		}}>Projekt daraus machen</button></div></div>`}
          <div><div class="grpt">Kommentare</div><div class="log">
            ${n.comments.length ? n.comments.map((e) => x`<div class="item" style="color:var(--hp-text)"><div class="caption">${z.userName(e.user_id)} · ${L(e.at.slice(0, 10))}</div><div>${e.text}</div>
              ${e.user_id === r || z.isAdmin ? x`<button class="btn small" @click=${() => z.commentDelete(n.id, e.id)}>Löschen</button>` : w}</div>`) : x`<span>Noch keine Kommentare.</span>`}
            <div class="li"><input class="in" maxlength="1000" placeholder="Kommentar schreiben …" .value=${this.cm} @input=${(e) => this.cm = e.target.value} @keydown=${(e) => e.key === "Enter" && this.send()}/>
            <button class="btn small primary" @click=${this.send}>Senden</button></div></div></div>` : w}
        ${this.errBox()}
      </div>
      <div slot="footer" class="btns" style="width:100%">
        ${t ? x`<button class="btn danger" @click=${this.del}>${V("trash")} Löschen</button>` : w}<span style="flex:1"></span>
        <button class="btn primary" ?disabled=${!String(e.title).trim()} @click=${this.save}>${t ? "Speichern" : "Anlegen"}</button>
      </div>
    </hp-sheet>`;
	}
};
K([A()], iu.prototype, "ideaId", void 0), K([j()], iu.prototype, "cm", void 0), iu = K([k("hp-editor-idea")], iu);
// src/views/ideas.ts
var au = class extends B {
	constructor(...e) {
		super(...e), this.st = /* @__PURE__ */ new Set(), this.ar = /* @__PURE__ */ new Set(), this.tg = /* @__PURE__ */ new Set();
	}
	static {
		this.styles = [M, o`
    :host { display: block; }
    .id { position: relative; overflow: hidden; display: flex; gap: var(--hp-s3); padding: var(--hp-s4) var(--hp-s4) var(--hp-s4) 22px; align-items: stretch; border-radius: 22px; background: linear-gradient(135deg, color-mix(in srgb, var(--c) 10%, var(--hp-surface)), var(--hp-surface) 60%); animation: rise var(--hp-slow) var(--hp-ease) both; animation-delay: calc(var(--i, 0) * 40ms); transition: transform var(--hp-base) var(--hp-ease), box-shadow var(--hp-base); }
    .id:hover { transform: translateY(-2px); box-shadow: var(--hp-shadow-lg); }
    .id::before { content: ""; position: absolute; left: 0; top: 14px; bottom: 14px; width: 5px; border-radius: 0 5px 5px 0; background: var(--c); }
    .main { flex: 1; text-align: left; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
    .tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .vote { flex: none; align-self: flex-start; width: 48px; height: 60px; border-radius: 16px; background: var(--hp-surface-2); color: var(--hp-accent-text); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; font-weight: 700; transition: transform var(--hp-fast) var(--hp-ease), background var(--hp-fast); }
    .vote:active { transform: scale(.92); }
    .vote svg { width: 20px; height: 20px; }
    .vote[aria-pressed="true"] { background: var(--hp-accent); color: var(--hp-on-accent); }
    .stat { display: flex; gap: 12px; font-size: 13px; color: var(--hp-text-2); align-items: center; }
    .stat svg { width: 14px; height: 14px; vertical-align: -2px; }
    .frow { margin-inline: -2px; }
    .frow .gl { flex: none; align-self: center; }
    .sep { flex: none; align-self: center; width: 1px; height: 20px; background: var(--hp-divider); margin: 0 var(--hp-s2); }
    .act .chip svg { width: 14px; height: 14px; }
    .chip.reset { background: transparent; box-shadow: none; color: var(--hp-accent-text); }
  `];
	}
	tog(e, t, n) {
		e.has(t) ? e.delete(t) : e.add(t), this[n] = new Set(e);
	}
	render() {
		if (!z.loaded) return x`<hp-skeleton></hp-skeleton>`;
		let e = Object.values(z.data.ideas);
		if (!e.length) return x`<hp-empty art="idea" heading="Hier wohnen deine Ideen" text="Sammle Wünsche und Pläne für Haus und Garten, stimmt gemeinsam ab und macht daraus Aufgaben."></hp-empty>`;
		let t = [...new Set(e.flatMap((e) => [e.area ? W[e.area] : "", e.room ?? ""]).filter(Boolean))], n = [...new Set(e.flatMap((e) => e.tags))].sort(), r = (e) => (!this.st.size || this.st.has(e.status)) && (!this.ar.size || [e.area ? W[e.area] : "", e.room ?? ""].some((e) => this.ar.has(e))) && (!this.tg.size || e.tags.some((e) => this.tg.has(e))), i = !this.st.size, a = e.filter((e) => r(e) && !(i && e.status === "archiv")).sort((e, t) => t.votes.length - e.votes.length || t.created_at.localeCompare(e.created_at));
		new Map(ru);
		let o = [
			[
				"Status",
				ru,
				this.st,
				"st"
			],
			[
				"Bereich / Raum",
				t.map((e) => [e, e]),
				this.ar,
				"ar"
			],
			[
				"Tags",
				n.map((e) => [e, "#" + e]),
				this.tg,
				"tg"
			]
		], s = o.flatMap(([, e, t, n]) => e.filter(([e]) => t.has(e)).map(([e, r]) => ({
			v: e,
			l: r,
			s: t,
			key: n
		})));
		return x`<div class="chips frow" role="group" aria-label="Filter">${o.filter((e) => e[1].length).map(([e, t, n, r], i) => x`${i ? x`<span class="sep" aria-hidden="true"></span>` : w}<span class="gl caption">${e}</span>${t.map(([e, t]) => x`<button class="chip" aria-pressed=${n.has(e)} @click=${() => this.tog(n, e, r)}>${t}</button>`)}`)}</div>
      ${s.length ? x`<div class="chips act" aria-label="Aktive Filter">${s.map((e) => x`<button class="chip on" aria-label=${`Filter entfernen: ${e.l}`} @click=${() => this.tog(e.s, e.v, e.key)}>${e.l} ${V("close")}</button>`)}<button class="chip reset" @click=${() => {
			this.st = /* @__PURE__ */ new Set(), this.ar = /* @__PURE__ */ new Set(), this.tg = /* @__PURE__ */ new Set();
		}}>Zurücksetzen</button></div>` : w}
      <div class="grid2" style="margin-top:12px">${a.map((e, t) => this.card(e, t))}</div>
      ${a.length ? w : x`<hp-empty art="idea" heading="Keine passenden Ideen" text="Passe die Filter an, um mehr zu sehen."></hp-empty>`}`;
	}
	card(e, t = 0) {
		let n = e.votes.includes(z.userId ?? ""), r = e.items.filter((e) => e.done).length, i = Object.fromEntries(ru);
		return x`<div class="item id" style="--c:${e.area ? `var(--hp-area-${e.area})` : "var(--hp-accent)"};--i:${Math.min(t, 12)}">
      <button class="main" @click=${() => this.openEditor("idea", e.id)}>
        <span class="headline">${e.title}</span>
        ${e.body ? x`<span class="caption" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${e.body}</span>` : w}
        <span class="tags"><span class="tag ${e.status === "in_arbeit" ? "warn" : e.status === "geplant" ? "acc" : ""}">${i[e.status]}</span>
          ${e.area ? x`<span class="tag">${W[e.area]}${e.room ? " · " + e.room : ""}</span>` : e.room ? x`<span class="tag">${e.room}</span>` : w}
          ${e.tags.map((e) => x`<span class="tag">#${e}</span>`)}${e.converted ? x`<span class="tag ok">Umgewandelt</span>` : w}</span>
        <span class="stat num"><span>${V("comment")} ${e.comments.length}</span>${e.items.length ? x`<span>${V("check")} ${r}/${e.items.length}</span>` : w}${e.links.length ? x`<span>${V("link")} ${e.links.length}</span>` : w}</span>
      </button>
      <button class="vote" aria-pressed=${n} aria-label=${`${n ? "Stimme zurückziehen" : "Dafür stimmen"} (${e.votes.length})`} @click=${() => z.vote(e.id)}>${V("vote")}<span class="num">${e.votes.length}</span></button>
    </div>`;
	}
};
K([j()], au.prototype, "st", void 0), K([j()], au.prototype, "ar", void 0), K([j()], au.prototype, "tg", void 0), au = K([k("hp-ideas")], au);
// src/views/house.ts
var ou = {
	fruehling: [
		{
			title: "Gartenmöbel reinigen",
			area: "garten"
		},
		{
			title: "Rasen vertikutieren und düngen",
			area: "garten"
		},
		{
			title: "Fenster putzen",
			area: "haushalt",
			rec: "month",
			interval: 6
		},
		{
			title: "Regenrinnen kontrollieren",
			area: "haus"
		}
	],
	sommer: [
		{
			title: "Rasen mähen",
			area: "garten",
			rec: "week"
		},
		{
			title: "Beete gießen und mulchen",
			area: "garten"
		},
		{
			title: "Terrasse reinigen",
			area: "haus"
		},
		{
			title: "Klimaanlagenfilter reinigen",
			area: "technik"
		}
	],
	herbst: [
		{
			title: "Laub entfernen",
			area: "garten",
			rec: "week"
		},
		{
			title: "Dachrinnen reinigen",
			area: "haus"
		},
		{
			title: "Heizung entlüften",
			area: "technik"
		},
		{
			title: "Gartenschlauch winterfest machen",
			area: "garten"
		}
	],
	winter: [
		{
			title: "Rauchmelder testen",
			area: "technik",
			rec: "month",
			interval: 6
		},
		{
			title: "Heizkörper entstauben",
			area: "haushalt"
		},
		{
			title: "Streugut und Schneeschieber bereitstellen",
			area: "haus"
		},
		{
			title: "Vorräte im Keller prüfen",
			area: "haushalt"
		}
	]
}, su = [
	"Januar",
	"Februar",
	"März",
	"April",
	"Mai",
	"Juni",
	"Juli",
	"August",
	"September",
	"Oktober",
	"November",
	"Dezember"
], cu = {
	fruehling: "var(--hp-area-garten)",
	sommer: "var(--hp-area-technik)",
	herbst: "#e8743b",
	winter: "var(--hp-area-haus)"
}, lu = [
	"fruehling",
	"sommer",
	"herbst",
	"winter"
];
function uu(e) {
	if (!e.last_service || !e.service_interval_months) return null;
	let t = /* @__PURE__ */ new Date(e.last_service + "T00:00:00Z"), n = t.getUTCDate();
	t.setUTCDate(1), t.setUTCMonth(t.getUTCMonth() + e.service_interval_months);
	let r = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
	return t.setUTCDate(Math.min(n, r)), t.toISOString().slice(0, 10);
}
var du = class extends B {
	constructor(...e) {
		super(...e), this.vac = 7;
	}
	static {
		this.styles = [M, o`
    :host { display: block; }
    .seasons { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--hp-s2); margin: var(--hp-s4) 0; }
    .se { padding: 8px 4px; border-radius: 16px; text-align: center; background: var(--hp-surface-2); font-size: 12px; font-weight: 600; color: var(--hp-text-2); display: flex; flex-direction: column; align-items: center; gap: 2px; transition: background var(--hp-base), color var(--hp-base); }
    .se i { width: 8px; height: 8px; border-radius: 50%; background: var(--c); } .se b { font-size: 15px; color: var(--hp-text); font-variant-numeric: tabular-nums; }
    .se.now { background: color-mix(in srgb, var(--c) 16%, transparent); color: var(--hp-text); box-shadow: inset 0 0 0 2px var(--c); }
    .wb { margin-top: 2px; } .wb .wt { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; color: var(--hp-text-2); } .wb .wt b { color: var(--c); font-weight: 700; }
    .wb .g { height: 8px; border-radius: 4px; margin-top: 5px; background: color-mix(in srgb, var(--hp-text-2) 16%, transparent); overflow: hidden; } .wb .g i { display: block; height: 100%; width: var(--w); border-radius: 4px; background: var(--c); transform-origin: left; animation: gx calc(var(--hp-slow) * 2) var(--hp-ease) both; }
    @keyframes gx { from { transform: scaleX(0); } }
    .tm { display: flex; flex-direction: column; gap: var(--hp-s4); }
    .tr { display: flex; align-items: center; gap: var(--hp-s3); animation: rise var(--hp-slow) var(--hp-ease) both; animation-delay: calc(var(--i) * 70ms); }
    .tr .nm { font-weight: 600; display: flex; justify-content: space-between; gap: 8px; align-items: baseline; } .tr .nm span { font-size: 13px; color: var(--hp-text-2); font-weight: 600; font-variant-numeric: tabular-nums; }
    .tr .pb { height: 8px; border-radius: 4px; background: color-mix(in srgb, var(--hp-text-2) 14%, transparent); margin-top: 6px; overflow: hidden; } .tr .pb i { display: block; height: 100%; width: var(--w); border-radius: 4px; background: linear-gradient(90deg, var(--hp-accent), var(--hp-area-haushalt)); transform-origin: left; animation: gx calc(var(--hp-slow) * 2) var(--hp-ease) both; }
    .fl { display: inline-flex; align-items: center; gap: 4px; padding: 6px 10px; border-radius: 999px; background: color-mix(in srgb, var(--hp-warning) 18%, transparent); color: var(--hp-warning-text); font-weight: 700; font-size: 13px; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .fl svg { width: 16px; height: 16px; fill: currentColor; animation: flick 1.4s ease-in-out infinite alternate; transform-origin: bottom center; } @keyframes flick { to { transform: scale(1.12) rotate(-4deg); } }
    .dv { animation: rise var(--hp-slow) var(--hp-ease) both; animation-delay: calc(var(--i, 0) * 50ms); }
    .sug { display: flex; align-items: center; gap: var(--hp-s3); padding: var(--hp-s2) 0; border-top: 1px solid var(--hp-divider); }
    .dv { display: flex; flex-direction: column; gap: 8px; width: 100%; text-align: left; padding: var(--hp-s4); }
    .dv .top { display: flex; justify-content: space-between; gap: 8px; align-items: flex-start; }
    .tags { display: flex; gap: 6px; flex-wrap: wrap; }
    .acts { display: flex; gap: 8px; flex-wrap: wrap; }
    .team { display: grid; grid-template-columns: 1fr auto auto; gap: 4px var(--hp-s5); align-items: center; }
    .team .h { font-size: 12px; color: var(--hp-text-2); }
    .set { display: flex; flex-direction: column; gap: var(--hp-s4); }
    select.in { min-height: 40px; padding: 0 12px; border-radius: 12px; border: 0; background: var(--hp-surface-2); }
    .sw { display: flex; align-items: center; justify-content: space-between; min-height: 44px; font-weight: 600; gap: 12px; }
    .sw input { width: 52px; height: 32px; appearance: none; background: var(--hp-divider); border-radius: 16px; position: relative; cursor: pointer; flex: none; margin: 0; transition: background var(--hp-fast); }
    .sw input::after { content: ""; position: absolute; top: 3px; left: 3px; width: 26px; height: 26px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.3); transition: transform var(--hp-fast) var(--hp-ease); }
    .sw input:checked { background: var(--hp-success); } .sw input:checked::after { transform: translateX(20px); }
    .sw input:disabled { opacity: .5; }
  `];
	}
	async addSug(e, t) {
		let n = z.serverDate;
		await z.create("task", {
			title: e.title,
			area: e.area,
			season: t,
			due: F(n, 7),
			tags: [],
			...e.rec ? { recurrence: {
				freq: e.rec,
				interval: e.interval ?? 1,
				weekdays: null,
				mode: "from_completion"
			} } : {}
		}), z.toast(`„${e.title}“ angelegt`);
	}
	async doExport() {
		try {
			let e = await z.api.export(), t = document.createElement("a");
			t.href = URL.createObjectURL(new Blob([JSON.stringify(e, null, 2)], { type: "application/json" })), t.download = `haushaltsplaner-${z.serverDate}.json`, t.click(), setTimeout(() => URL.revokeObjectURL(t.href), 2e3);
		} catch {
			z.toast("Export fehlgeschlagen", { kind: "error" });
		}
	}
	async doImport(e) {
		let t = e.target, n = t.files?.[0];
		if (t.value = "", n) try {
			let e = JSON.parse(await n.text()), t = e?.data && e?.version ? e : {
				version: 1,
				data: e
			}, r = confirm("Vorhandene Daten ersetzen?\n\nOK = ersetzen · Abbrechen = mit vorhandenen Daten zusammenführen");
			await z.doImport(t, r ? "replace" : "merge");
		} catch {
			z.toast("Datei konnte nicht gelesen werden.", { kind: "error" });
		}
	}
	render() {
		if (!z.loaded) return x`<hp-skeleton></hp-skeleton>`;
		let e = z.data, t = z.serverDate, n = na(t), r = z.isAdmin, i = Object.values(e.tasks).filter((e) => e.season === n && e.status === "open"), a = new Set(Object.values(e.tasks).map((e) => e.title.toLowerCase())), o = ou[n].filter((e) => !a.has(e.title.toLowerCase())), s = P(t), c = s.getUTCMonth(), l = (s.getUTCDate() - 1) / new Date(Date.UTC(s.getUTCFullYear(), c + 1, 0)).getUTCDate(), u = Object.values(e.devices).sort((e, t) => e.name.localeCompare(t.name, "de"));
		return x`<div class="grid2">
      <section class="card" aria-label="Saison-Radar"><h2 class="title" style="margin-bottom:12px">Saison-Radar</h2>
        <hp-radar .month=${c} .day=${l} heading=${su[c]} sub=${ns[n] + " · " + i.length + (i.length === 1 ? " Aufgabe" : " Aufgaben")}></hp-radar>
        <div class="seasons">${lu.map((t) => x`<div class="se ${t === n ? "now" : ""}" style="--c:${cu[t]}" aria-current=${t === n ? "true" : "false"}><i></i>${ns[t]}<b>${Object.values(e.tasks).filter((e) => e.season === t && e.status === "open").length}</b></div>`)}</div>
        ${i.length ? x`<div class="list">${i.map((e) => x`<hp-task-item .task=${e}></hp-task-item>`)}</div>` : x`<p class="caption">Keine offenen ${ns[n]}-Aufgaben.</p>`}
        ${o.length ? x`<h3 class="section-title" style="margin-left:0">Vorschläge für den ${ns[n]}</h3>${o.map((e) => x`<div class="sug"><div class="grow"><div style="font-weight:600">${e.title}</div><div class="caption">${W[e.area]}${e.rec ? " · wiederkehrend" : ""}</div></div>
          <button class="btn small" aria-label=${`${e.title} hinzufügen`} @click=${() => this.addSug(e, n)}>${V("plus")} Hinzufügen</button></div>`)}` : w}
      </section>
      <section class="card" aria-label="Wartungsbuch"><div class="row" style="margin-bottom:12px"><h2 class="title grow">Wartungsbuch</h2><button class="btn small" @click=${() => this.openEditor("device")}>${V("plus")} Gerät</button></div>
        ${u.length ? x`<div class="list">${u.map((e, n) => this.device(e, t, n))}</div>` : x`<hp-empty art="tool" heading="Noch keine Geräte" text="Trage Heizung, Waschmaschine & Co. ein – mit Garantie, Wartung und Handwerker-Kontakt."></hp-empty>`}
      </section>
      ${e.settings.gamification ? this.team(t) : w}
      <section class="card ${e.settings.gamification ? "" : "span2"}" aria-label="Einstellungen"><h2 class="title" style="margin-bottom:12px">Einstellungen & Daten</h2><div class="set">
        <label class="sw">Team-Fortschritt und Punkte<input type="checkbox" role="switch" .checked=${e.settings.gamification} ?disabled=${!r} @change=${(e) => z.setGamification(e.target.checked)}/></label>
        ${r ? w : x`<p class="caption">Nur Administratoren können das ändern.</p>`}
        <div><div class="headline">Urlaubsmodus</div>
          ${e.settings.vacation.active ? x`<p class="caption">Aktiv${e.settings.vacation.until ? " bis " + L(e.settings.vacation.until) : ""}. Fällige Aufgaben wurden verschoben.</p><button class="btn small" style="margin-top:8px" @click=${() => z.setVacation(!1)}>Beenden</button>` : x`<p class="caption">Verschiebt alle offenen Aufgaben um die gewählte Zeit nach hinten.</p><div class="row" style="margin-top:8px"><select class="in" aria-label="Dauer" @change=${(e) => this.vac = +e.target.value}>
            ${[
			3,
			7,
			14,
			21,
			28
		].map((e) => x`<option value=${e} ?selected=${this.vac === e}>${e} Tage</option>`)}</select><button class="btn small primary" @click=${() => z.setVacation(!0, this.vac)}>${V("beach")} Aktivieren</button></div>`}</div>
        <div><div class="headline">Daten</div><div class="row" style="margin-top:8px;flex-wrap:wrap">
          <button class="btn small" @click=${this.doExport}>${V("download")} Export (JSON)</button>
          ${r ? x`<label class="btn small" style="cursor:pointer" tabindex="0" @keydown=${(e) => e.key === "Enter" && e.currentTarget.querySelector("input").click()}>${V("upload")} Import<input type="file" accept="application/json,.json" class="sr" @change=${this.doImport}/></label>
          <button class="btn small" @click=${() => z.seed()}>${V("sparkle")} Demo-Daten laden</button>` : w}</div></div>
      </div></section>
    </div>`;
	}
	device(e, t, n = 0) {
		let r = e.warranty_until ? I(e.warranty_until, t) : null, i = uu(e), a = i ? I(i, t) : null, o = e.contractor, s = e.purchase_date && e.warranty_until ? Math.max(1, I(e.warranty_until, e.purchase_date)) : 730, c = r === null ? "" : r < 0 ? "var(--hp-danger)" : r <= (e.warranty_remind_days ?? 30) ? "var(--hp-warning)" : "var(--hp-success)";
		return x`<div class="item dv" style="--i:${n}"><button class="top" style="text-align:left;width:100%" @click=${() => this.openEditor("device", e.id)}>
      <span><span class="headline">${e.name}</span><span class="caption" style="display:block">${[
			e.category,
			e.location,
			e.model
		].filter(Boolean).join(" · ")}</span></span>${V("chevron")}</button>
      <div class="tags">
        ${r === null ? w : x`<span class="tag ${r < 0 ? "bad" : r <= (e.warranty_remind_days ?? 30) ? "warn" : "ok"}">${r < 0 ? "Garantie abgelaufen" : `Garantie bis ${L(e.warranty_until)}`}</span>`}
        ${a === null ? e.last_service ? x`<span class="tag">Zuletzt ${L(e.last_service)}</span>` : w : x`<span class="tag ${a < 0 ? "bad" : a <= 30 ? "warn" : ""}">${a < 0 ? "Wartung überfällig" : `Wartung ${L(i)}`}</span>`}
      </div>
      ${r === null ? w : x`<div class="wb" style="--c:${c}"><div class="wt"><span>Garantie</span><b>${la(r)}</b></div><div class="g" role="progressbar" aria-label="Verbleibende Garantiezeit" aria-valuenow=${Math.round(ra(Math.max(r, 0) / s * 100))} aria-valuemin="0" aria-valuemax="100"><i style="--w:${ra(Math.max(r, 0) / s * 100)}%"></i></div></div>`}
      <div class="acts">${o.name ? x`<span class="caption" style="align-self:center">${o.name}</span>` : w}
        ${o.phone ? x`<a class="btn small" href="tel:${o.phone.replace(/[^\d+]/g, "")}" aria-label=${`${o.name ?? "Handwerker"} anrufen`}>${V("phone")} ${o.phone}</a>` : w}
        ${o.email ? x`<a class="btn small" href="mailto:${o.email}" aria-label=${`${o.name ?? "Handwerker"} per E-Mail kontaktieren`}>${V("mail")} E-Mail</a>` : w}
        <button class="btn small" @click=${() => z.serviceDone(e.id)}>${V("tool")} Wartung erledigt</button></div></div>`;
	}
	team(e) {
		let t = oo(z.data, e), n = Math.max(1, ...t.map((e) => e.points));
		return x`<section class="card" aria-label="Team"><h2 class="title" style="margin-bottom:12px">Team</h2>
      ${t.length ? x`<div class="tm">${t.map((e, t) => {
			let r = e.user ? z.userName(e.user) : "Automatik";
			return x`<div class="tr" style="--i:${t}"><hp-avatar .name=${r} .size=${44}></hp-avatar>
          <div class="grow"><div class="nm">${r}<span>${V("trophy")} ${e.points} Punkte</span></div><div class="pb" role="progressbar" aria-label="Punkte" aria-valuenow=${e.points} aria-valuemin="0" aria-valuemax=${n}><i style="--w:${e.points / n * 100}%"></i></div></div>
          <span class="fl" title="Serie">${V("flame")}${e.streak} ${e.streak === 1 ? "Tag" : "Tage"}</span></div>`;
		})}</div>
        <p class="caption" style="margin-top:12px">Ein Punkt je erledigter Aufgabe, ein Bonuspunkt bei hoher Priorität.</p>` : x`<hp-empty heading="Noch keine Punkte" text="Sobald Aufgaben erledigt werden, erscheint hier der Teamstand."></hp-empty>`}</section>`;
	}
};
K([j()], du.prototype, "vac", void 0), du = K([k("hp-house")], du);
// src/components/sheet.ts
var ed = class extends O {
	constructor(...e) {
		super(...e), this.heading = "", this.prevFocus = null, this.key = (e) => {
			e.key === "Escape" && (e.stopPropagation(), this.close());
		};
	}
	static {
		this.styles = [M, o`
    :host { position: fixed; inset: 0; z-index: 40; display: flex; align-items: flex-end; justify-content: center; }
    .back { position: absolute; inset: 0; background: rgba(8,10,20,.42); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); animation: fade var(--hp-base) var(--hp-ease); }
    .sheet { position: relative; width: 100%; max-width: 640px; max-height: 92dvh; display: flex; flex-direction: column; background: var(--hp-surface); border-radius: var(--hp-radius-sheet) var(--hp-radius-sheet) 0 0; box-shadow: 0 -10px 50px rgba(0,0,0,.3); animation: up calc(var(--hp-base) * 1.4) var(--hp-spring); padding-bottom: env(safe-area-inset-bottom); }
    @supports (backdrop-filter: blur(1px)) { .sheet { background: color-mix(in srgb, var(--hp-surface) 92%, transparent); backdrop-filter: saturate(180%) blur(20px); } }
    .sheet:focus, .sheet:focus-visible { outline: none; }
    .grab { width: 40px; height: 5px; border-radius: 3px; background: var(--hp-divider); margin: 8px auto 0; flex: none; }
    header { display: flex; align-items: center; justify-content: space-between; padding: var(--hp-s2) var(--hp-s3) var(--hp-s2) var(--hp-s6); flex: none; }
    .body { overflow-y: auto; padding: 0 var(--hp-s6) var(--hp-s6); overscroll-behavior: contain; }
    footer { flex: none; display: flex; gap: var(--hp-s3); padding: var(--hp-s3) var(--hp-s6) var(--hp-s4); border-top: 1px solid var(--hp-divider); }
    footer ::slotted(*) { flex: 0 0 auto; }
    @media (min-width: 960px) {
      :host { align-items: center; }
      .sheet { border-radius: var(--hp-radius-sheet); max-height: 86dvh; animation: pop calc(var(--hp-base) * 1.3) var(--hp-spring); }
      .grab { display: none; }
    }
    @keyframes fade { from { opacity: 0; } }
    @keyframes up { from { transform: translateY(100%); opacity: .6; } }
    @keyframes pop { from { transform: scale(.94); opacity: 0; } }
  `];
	}
	connectedCallback() {
		super.connectedCallback(), this.prevFocus = document.activeElement, window.addEventListener("keydown", this.key);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.removeEventListener("keydown", this.key), this.prevFocus?.focus?.();
	}
	firstUpdated() {
		this.sheet.querySelector("slot")?.assignedElements()[0], this.sheet.focus();
	}
	close() {
		this.dispatchEvent(new CustomEvent("close", {
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		return x`<div class="back" @click=${this.close}></div>
      <div class="sheet" role="dialog" aria-modal="true" aria-label=${this.heading} tabindex="-1">
        <div class="grab"></div>
        <header><h2 class="title">${this.heading}</h2><button class="icon-btn" aria-label="Schließen" @click=${this.close}>${V("close")}</button></header>
        <div class="body"><slot></slot></div>
        <footer><slot name="footer"></slot></footer>
      </div>`;
	}
};
K([A()], ed.prototype, "heading", void 0), K([ei(".sheet")], ed.prototype, "sheet", void 0), ed = K([k("hp-sheet")], ed);
// src/components/editor-task.ts
var td = [
	"Mo",
	"Di",
	"Mi",
	"Do",
	"Fr",
	"Sa",
	"So"
], nd = class extends nu {
	constructor(...e) {
		super(...e), this.preset = {}, this.qa = "", this.rotErr = !1, this.usersLoading = !1, this.usersFailed = !1, this.qaPrev = {};
	}
	static {
		this.styles = tu;
	}
	async loadUsers() {
		this.usersLoading = !0, this.usersFailed = !1, this.requestUpdate();
		try {
			z.users = await z.api.users();
		} catch {
			this.usersFailed = !0;
		}
		this.usersLoading = !1, this.requestUpdate();
	}
	connectedCallback() {
		super.connectedCallback();
		let e = this.taskId ? z.get("task", this.taskId) : void 0;
		this.orig = e, this.f = e ? structuredClone(e) : {
			title: "",
			notes: "",
			area: "haus",
			room: null,
			tags: [],
			priority: "normal",
			due: null,
			duration_min: null,
			season: null,
			assignee: {
				mode: "none",
				primary: null,
				deputy: null
			},
			rotation: null,
			recurrence: null,
			project_id: null,
			device_id: null,
			...this.preset
		}, e && z.reload(), !z.users.length && z.api && this.loadUsers();
	}
	onQuick(e) {
		this.qa = e.target.value;
		let t = dl(this.qa, z.serverDate), n = this.qaPrev, r = (e, t) => {
			t !== void 0 && JSON.stringify(n[e]) !== JSON.stringify(t) && (this.f[e] = t);
		};
		r("due", t.due), r("area", t.area), r("room", t.room), r("priority", t.priority), r("recurrence", t.recurrence), r("duration_min", t.duration_min), t.tags.length && (this.f.tags = [.../* @__PURE__ */ new Set([...this.f.tags ?? [], ...t.tags])]), this.qaPrev = {
			due: t.due,
			area: t.area,
			room: t.room,
			priority: t.priority,
			recurrence: t.recurrence,
			duration_min: t.duration_min
		}, this.f.title = t.title, this.requestUpdate();
	}
	async save() {
		let e = this.f, t = String(e.title).trim();
		if (!t) return;
		if (e.rotation && !e.rotation.users.length) {
			this.rotErr = !0, this.requestUpdate();
			return;
		}
		let n = {};
		for (let r of [
			"title",
			"notes",
			"area",
			"room",
			"tags",
			"priority",
			"due",
			"duration_min",
			"season",
			"assignee",
			"rotation",
			"recurrence",
			"project_id",
			"device_id"
		]) {
			let i = e[r];
			r === "title" && (i = t), r === "room" && (i = i && String(i).trim() || null), [
				"due",
				"duration_min",
				"season",
				"project_id",
				"device_id"
			].includes(r) && (i = Z(i)), r === "rotation" && !e.recurrence && (i = null), r === "assignee" && i.mode !== "user" && (i = {
				mode: i.mode,
				primary: null,
				deputy: null
			}), this.orig && JSON.stringify(i) === JSON.stringify(this.orig[r]) || (n[r] = i);
		}
		await this.submit(async () => this.orig ? !Object.keys(n).length || await z.update("task", this.orig.id, n) : !!await z.create("task", n));
	}
	async del() {
		this.orig && confirm(`„${this.orig.title}“ wirklich löschen?`) && (this.close(), await z.remove("task", this.orig.id));
	}
	setRec(e) {
		this.set("recurrence", {
			...this.f.recurrence,
			...e
		});
	}
	render() {
		let e = this.f, t = this.qa ? dl(this.qa, z.serverDate) : null, n = e.recurrence, r = this.orig ? z.data.activity.filter((e) => e.item_id === this.orig.id).slice(0, 8) : [], i = Object.values(z.data.projects).map((e) => [e.id, e.title]), a = Object.values(z.data.devices).map((e) => [e.id, e.name]), o = e.assignee;
		return x`<hp-sheet heading=${this.orig ? "Aufgabe bearbeiten" : "Neue Aufgabe"} @close=${this.close}>
      <div class="f">
        ${this.orig ? this.txt("Titel", "title") : x`<label class="fld">Titel – oder schnell erfassen
          <input class="in" autofocus .value=${this.qa || e.title} @input=${this.onQuick} placeholder="Rasen mähen morgen @Garten #sommer !hoch ~30m"/>
          <span class="hint">Wörter wie „morgen“, „@Garten“, „#tag“, „!hoch“, „wöchentlich“, „~30m“ werden erkannt.</span></label>
          ${t?.chips.length ? x`<div class="qchips" aria-live="polite">${t.chips.map((e) => x`<span class="tag acc">${e.label}</span>`)}</div>` : w}`}
        ${this.txt("Notizen", "notes", { area: !0 })}
        ${this.areaSeg()}
        ${this.seg("Priorität", "priority", Object.entries(ts))}
        <div class="two">${this.txt("Fällig am", "due", { type: "date" })}${this.num("Dauer (Min.)", "duration_min", {
			min: 1,
			step: "1"
		})}</div>
        <div class="two">${this.txt("Raum", "room", { ph: "z. B. Küche" })}${this.sel("Saison", "season", Object.entries(ns), { blank: "Keine" })}</div>
        ${this.tagsField()}
        <div class="sub">
          <div class="grpt">Zuständig</div>
          <div class="chips wrap">${[
			["none", "Niemand"],
			["all", "Alle"],
			["user", "Person"]
		].map(([e, t]) => x`
            <button type="button" class="chip" aria-pressed=${o.mode === e} @click=${() => this.set("assignee", {
			...o,
			mode: e
		})}>${t}</button>`)}</div>
          ${o.mode === "user" ? x`<div class="two">
            <label class="fld">Hauptverantwortlich<select class="in" @change=${(e) => this.set("assignee", {
			...o,
			primary: e.target.value || null
		})}>
              <option value="">–</option>${this.userOpts().map(([e, t]) => x`<option value=${e} ?selected=${o.primary === e}>${t}</option>`)}</select></label>
            <label class="fld">Vertretung<select class="in" @change=${(e) => this.set("assignee", {
			...o,
			deputy: e.target.value || null
		})}>
              <option value="">–</option>${this.userOpts().map(([e, t]) => x`<option value=${e} ?selected=${o.deputy === e}>${t}</option>`)}</select></label></div>` : w}
        </div>
        <div class="sub">
          ${this.switch("Wiederholen", !!n, (e) => {
			this.set("recurrence", e ? {
				freq: "week",
				interval: 1,
				weekdays: null,
				mode: "fixed"
			} : null), e || this.set("rotation", null);
		})}
          ${n ? x`
            <div class="two">
              <label class="fld">Alle<input class="in num" type="number" min="1" max="365" .value=${String(n.interval)} @input=${(e) => this.setRec({ interval: Math.min(365, Math.max(1, +e.target.value || 1)) })}/></label>
              <label class="fld">Einheit<select class="in" @change=${(e) => this.setRec({
			freq: e.target.value,
			weekdays: null
		})}>
                ${[
			["day", "Tag(e)"],
			["week", "Woche(n)"],
			["month", "Monat(e)"],
			["year", "Jahr(e)"]
		].map(([e, t]) => x`<option value=${e} ?selected=${n.freq === e}>${t}</option>`)}</select></label>
            </div>
            ${n.freq === "week" ? x`<div class="chips wrap" role="group" aria-label="Wochentage">${td.map((e, t) => x`<button type="button" class="chip" aria-label=${ui[t]} aria-pressed=${!!n.weekdays?.includes(t)}
              @click=${() => {
			let e = new Set(n.weekdays ?? []);
			e.has(t) ? e.delete(t) : e.add(t), this.setRec({ weekdays: e.size ? [...e].sort() : null });
		}}>${e}</button>`)}</div>` : w}
            <div class="grpt">Berechnung</div>${x`<div class="chips wrap">
              ${[["fixed", "Fester Rhythmus"], ["from_completion", "Ab letzter Erledigung"]].map(([e, t]) => x`<button type="button" class="chip" aria-pressed=${n.mode === e} @click=${() => this.setRec({ mode: e })}>${t}</button>`)}</div>`}
            ${this.switch("Reihum (Rotation)", !!e.rotation, (e) => {
			this.rotErr = !1, this.set("rotation", e ? {
				users: z.users.map((e) => e.id),
				index: 0
			} : null);
		})}
            ${e.rotation && this.usersFailed ? x`<p class="err" role="alert">Personen konnten nicht geladen werden. <button type="button" class="btn small" @click=${this.loadUsers}>Erneut versuchen</button></p>` : w}
            ${e.rotation && this.usersLoading ? x`<p class="hint">Personen werden geladen …</p>` : w}
            ${e.rotation ? x`<div class="grpt">Reihenfolge</div>${z.users.map((t) => x`<label class="li"><input type="checkbox" .checked=${e.rotation.users.includes(t.id)}
              @change=${(n) => {
			let r = n.target.checked ? [...e.rotation.users, t.id] : e.rotation.users.filter((e) => e !== t.id);
			this.rotErr = !1, this.set("rotation", {
				...e.rotation,
				users: r,
				index: 0
			});
		}}/> ${t.name}</label>`)}
            ${e.rotation && (this.rotErr || !e.rotation.users.length) ? x`<p class="err" role="alert">Bitte wähle mindestens eine Person für die Rotation aus.</p>` : w}` : w}
          ` : w}
        </div>
        ${i.length && (this.orig || this.preset.project_id) ? this.sel("Projekt", "project_id", i, { blank: "Keins" }) : w}
        ${a.length ? this.sel("Gerät", "device_id", a, { blank: "Keins" }) : w}
        ${this.errBox()}
        ${this.orig?.last_done ? x`<p class="caption">Zuletzt erledigt am ${L(this.orig.last_done.at.slice(0, 10))} von ${z.userName(this.orig.last_done.by)}</p>` : w}
        ${r.length ? x`<div><div class="grpt">Aktivität</div><div class="log">${r.map((e) => x`<div>${L(e.at.slice(0, 10))} · ${e.summary}</div>`)}</div></div>` : w}
      </div>
      <div slot="footer" class="btns" style="width:100%">
        ${this.orig ? x`<button class="btn danger" @click=${this.del}>${V("trash")} Löschen</button>` : w}
        ${this.orig?.status === "done" && !this.orig.recurrence ? x`<button class="btn" @click=${() => {
			z.reopen(this.orig.id), this.close();
		}}>Wieder öffnen</button>` : w}
        <span style="flex:1"></span>
        <button class="btn primary" ?disabled=${!String(e.title).trim() || !!e.rotation && !e.rotation.users.length} @click=${this.save}>${this.orig ? "Speichern" : "Anlegen"}</button>
      </div>
    </hp-sheet>`;
	}
};
K([A()], nd.prototype, "taskId", void 0), K([A({ attribute: !1 })], nd.prototype, "preset", void 0), nd = K([k("hp-editor-task")], nd);
// src/components/editor-project.ts
var rd = [
	["geplant", "Geplant"],
	["aktiv", "Aktiv"],
	["pausiert", "Pausiert"],
	["fertig", "Fertig"]
], id = class extends nu {
	static {
		this.styles = [...tu, o`
    .covs { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
    .cvb { position: relative; aspect-ratio: 1.25; border-radius: 14px; overflow: hidden; box-shadow: inset 0 0 0 1px var(--hp-divider); transition: transform var(--hp-fast) var(--hp-spring); }
    .cvb:active { transform: scale(.94); } .cvb svg.cover { position: absolute; inset: 0; }
    .cvb span { position: absolute; left: 0; right: 0; bottom: 0; padding: 10px 1px 3px; font-size: 9.5px; letter-spacing: -.03em; white-space: nowrap; font-weight: 700; color: #fff; text-align: center; background: linear-gradient(transparent, rgba(0,0,0,.45)); }
    .cvb[aria-pressed="true"] { outline: 3px solid var(--hp-accent); outline-offset: 2px; }
    .li { flex-wrap: wrap; }
  `];
	}
	connectedCallback() {
		super.connectedCallback();
		let e = this.projectId ? z.get("project", this.projectId) : void 0;
		this.orig = e, this.f = e ? structuredClone(e) : {
			title: "",
			description: "",
			area: "haus",
			status: "geplant",
			start: null,
			due: null,
			cover: null,
			room: null,
			tags: [],
			priority: "normal",
			budget: null,
			materials: []
		};
	}
	bud(e, t) {
		let n = this.f.budget ?? {
			estimated: 0,
			spent: 0,
			currency: "EUR"
		};
		this.set("budget", {
			...n,
			[e]: Z(t) ?? 0
		});
	}
	mat(e, t) {
		this.set("materials", this.f.materials.map((n, r) => r === e ? {
			...n,
			...t
		} : n));
	}
	async save() {
		let e = this.f, t = String(e.title).trim();
		if (!t) return;
		let n = {}, r = e.materials.filter((e) => e.text.trim()), i = {
			title: t,
			description: e.description,
			area: e.area,
			status: e.status,
			start: Z(e.start),
			due: Z(e.due),
			cover: e.cover ?? null,
			room: Z(typeof e.room == "string" ? e.room.trim() : e.room),
			tags: e.tags ?? [],
			priority: e.priority ?? "normal",
			budget: e.budget,
			materials: r
		};
		for (let e in i) this.orig && JSON.stringify(i[e]) === JSON.stringify(this.orig[e]) || (n[e] = i[e]);
		await this.submit(async () => this.orig ? !Object.keys(n).length || await z.update("project", this.orig.id, n) : !!await z.create("project", n));
	}
	async del() {
		if (!this.orig) return;
		let e = Object.values(z.data.tasks).filter((e) => e.project_id === this.orig.id).length;
		if (!confirm(`Projekt „${this.orig.title}“ löschen?` + (e ? `

Die ${e} Unteraufgaben bleiben erhalten (OK) – zum Mitlöschen im nächsten Schritt bestätigen.` : ""))) return;
		let t = e > 0 && confirm(`Auch die ${e} Unteraufgaben löschen?`);
		this.close(), await z.remove("project", this.orig.id, { delete_tasks: t });
	}
	render() {
		let e = this.f, t = this.orig, n = e.budget, r = n ? n.estimated - n.spent : 0;
		return x`<hp-sheet heading=${t ? "Projekt" : "Neues Projekt"} @close=${this.close}>
      <div class="f">
        ${this.txt("Titel", "title")}
        ${this.txt("Beschreibung", "description", { area: !0 })}
        ${this.areaSeg()}
        ${this.seg("Status", "status", rd)}
        <div><div class="grpt" id="g-cover">Titelbild</div><div class="covs" role="group" aria-labelledby="g-cover">${rs.map(([e, t]) => x`<button type="button" class="cvb" aria-pressed=${this.f.cover === e} aria-label=${t} title=${t} @click=${() => this.set("cover", this.f.cover === e ? null : e)}>${ss(e)}<span>${t}</span></button>`)}</div></div>
        ${this.seg("Priorität", "priority", Object.entries(ts))}
        <div class="two">${this.txt("Start", "start", { type: "date" })}${this.txt("Zieltermin", "due", { type: "date" })}</div>
        ${this.txt("Raum / Ort", "room", { ph: "z. B. Bad" })}
        ${this.tagsField()}
        <div class="sub">
          ${this.switch("Budget planen", !!n, (e) => this.set("budget", e ? {
			estimated: 0,
			spent: 0,
			currency: "EUR"
		} : null))}
          ${n ? x`<div class="two">
            <label class="fld">Geschätzt (€)<input class="in num" type="number" min="0" step="0.01" .value=${String(n.estimated)} @input=${(e) => this.bud("estimated", e.target.valueAsNumber)}/></label>
            <label class="fld">Ausgegeben (€)<input class="in num" type="number" min="0" step="0.01" .value=${String(n.spent)} @input=${(e) => this.bud("spent", e.target.valueAsNumber)}/></label></div>
            <div class="caption num">${r >= 0 ? `Noch ${ta(r)} im Rahmen` : x`<span style="color:var(--hp-danger-text)">${ta(-r)} über dem Budget</span>`}</div>` : w}
        </div>
        <div><div class="grpt">Material-Checkliste</div>
          ${e.materials.map((t, n) => x`<div class="li"><input type="checkbox" aria-label="Besorgt" .checked=${t.done} @change=${(e) => this.mat(n, { done: e.target.checked })}/>
            <input class="in" aria-label="Material" .value=${t.text} @input=${(e) => this.mat(n, { text: e.target.value })}/>
            <input class="in" style="max-width:70px" aria-label="Menge" placeholder="Menge" .value=${t.qty ?? ""} @input=${(e) => this.mat(n, { qty: e.target.value || null })}/>
            <input class="in num" style="max-width:84px" type="number" min="0" step="0.01" aria-label="Kosten in Euro" placeholder="€" .value=${t.cost == null ? "" : String(t.cost)} @input=${(e) => this.mat(n, { cost: Z(e.target.valueAsNumber) })}/>
            <button class="icon-btn" aria-label="Entfernen" @click=${() => this.set("materials", e.materials.filter((e, t) => t !== n))}>${V("close")}</button></div>`)}
          <button class="btn small" @click=${() => this.set("materials", [...e.materials, {
			id: ea(),
			text: "",
			qty: null,
			cost: null,
			done: !1
		}])}>${V("plus")} Material</button>
        </div>
        ${t ? w : x`<p class="caption">Unteraufgaben legst du nach dem Anlegen in der Projektseite an.</p>`}
        ${this.errBox()}
      </div>
      <div slot="footer" class="btns" style="width:100%">
        ${t ? x`<button class="btn danger" @click=${this.del}>${V("trash")} Löschen</button>` : w}<span style="flex:1"></span>
        <button class="btn primary" ?disabled=${!String(e.title).trim()} @click=${this.save}>${t ? "Speichern" : "Anlegen"}</button>
      </div>
    </hp-sheet>`;
	}
};
K([A()], id.prototype, "projectId", void 0), id = K([k("hp-editor-project")], id);
// src/components/editor-device.ts
var ad = class extends nu {
	static {
		this.styles = tu;
	}
	connectedCallback() {
		super.connectedCallback();
		let e = this.deviceId ? z.get("device", this.deviceId) : void 0;
		this.orig = e, this.f = e ? structuredClone(e) : {
			name: "",
			category: null,
			location: null,
			model: null,
			serial: null,
			purchase_date: null,
			warranty_until: null,
			warranty_remind_days: null,
			last_service: null,
			service_interval_months: null,
			notes: "",
			contractor: {
				name: null,
				phone: null,
				email: null,
				note: null
			}
		};
	}
	con(e, t) {
		this.set("contractor", {
			...this.f.contractor,
			[e]: t.trim() || null
		});
	}
	async save() {
		let e = this.f, t = String(e.name).trim();
		if (!t) return;
		let n = {}, r = [
			"category",
			"location",
			"model",
			"serial",
			"purchase_date",
			"warranty_until",
			"warranty_remind_days",
			"last_service",
			"service_interval_months",
			"notes",
			"contractor"
		], i = { name: t };
		for (let t of r) i[t] = typeof e[t] == "string" && t !== "notes" ? e[t].trim() || null : Z(e[t]);
		for (let e in i) this.orig && JSON.stringify(i[e]) === JSON.stringify(this.orig[e]) || (n[e] = i[e]);
		await this.submit(async () => this.orig ? !Object.keys(n).length || await z.update("device", this.orig.id, n) : !!await z.create("device", n));
	}
	async del() {
		this.orig && confirm(`„${this.orig.name}“ aus dem Wartungsbuch löschen?`) && (this.close(), await z.remove("device", this.orig.id));
	}
	render() {
		let e = this.f, t = e.contractor ?? {};
		return x`<hp-sheet heading=${this.orig ? "Gerät" : "Neues Gerät"} @close=${this.close}>
      <div class="f">
        ${this.txt("Name", "name", { ph: "z. B. Heizung" })}
        <div class="two">${this.txt("Kategorie", "category", { ph: "z. B. Heizung" })}${this.txt("Standort", "location", { ph: "z. B. Keller" })}</div>
        <div class="two">${this.txt("Modell", "model")}${this.txt("Seriennummer", "serial")}</div>
        <div class="two">${this.txt("Kaufdatum", "purchase_date", { type: "date" })}${this.txt("Garantie bis", "warranty_until", { type: "date" })}</div>
        ${e.warranty_until ? this.num("Garantie-Erinnerung (Tage vorher)", "warranty_remind_days", {
			min: 1,
			max: 365,
			step: "1",
			ph: "z. B. 30"
		}) : w}
        <div class="two">${this.txt("Letzte Wartung", "last_service", { type: "date" })}${this.num("Wartungsintervall (Monate)", "service_interval_months", {
			min: 1,
			step: "1"
		})}</div>
        ${this.txt("Notizen", "notes", { area: !0 })}
        <div class="sub"><div class="grpt">Handwerker / Service</div>
          <label class="fld">Name<input class="in" .value=${t.name ?? ""} @input=${(e) => this.con("name", e.target.value)}/></label>
          <div class="two"><label class="fld">Telefon<input class="in" type="tel" .value=${t.phone ?? ""} @input=${(e) => this.con("phone", e.target.value)}/></label>
          <label class="fld">E-Mail<input class="in" type="email" .value=${t.email ?? ""} @input=${(e) => this.con("email", e.target.value)}/></label></div>
          <label class="fld">Hinweis<input class="in" .value=${t.note ?? ""} @input=${(e) => this.con("note", e.target.value)}/></label>
          <div class="btns">${t.phone ? x`<a class="btn small" href="tel:${t.phone.replace(/[^\d+]/g, "")}">${V("phone")} Anrufen</a>` : w}
          ${t.email ? x`<a class="btn small" href="mailto:${t.email}">${V("mail")} E-Mail</a>` : w}</div></div>
        ${this.errBox()}
      </div>
      <div slot="footer" class="btns" style="width:100%">
        ${this.orig ? x`<button class="btn danger" @click=${this.del}>${V("trash")} Löschen</button>` : w}<span style="flex:1"></span>
        <button class="btn primary" ?disabled=${!String(e.name).trim()} @click=${this.save}>${this.orig ? "Speichern" : "Anlegen"}</button>
      </div>
    </hp-sheet>`;
	}
};
K([A()], ad.prototype, "deviceId", void 0), ad = K([k("hp-editor-device")], ad);
// src/panel.ts
var Q = [
	{
		id: "heute",
		label: "Heute",
		icon: "today"
	},
	{
		id: "aufgaben",
		label: "Aufgaben",
		icon: "tasks"
	},
	{
		id: "projekte",
		label: "Projekte",
		icon: "projects"
	},
	{
		id: "ideen",
		label: "Ideen",
		icon: "ideas"
	},
	{
		id: "haus",
		label: "Haus",
		icon: "house"
	}
], od = {
	morgen: [
		"#ffb86b",
		"#ff9eb5",
		"#ffe08a"
	],
	tag: [
		"#6fb5ff",
		"#b794f6",
		"#7ee7d4"
	],
	abend: [
		"#ff8a6b",
		"#c084fc",
		"#ffb86b"
	],
	nacht: [
		"#5b6cf0",
		"#8b5cf6",
		"#38bdf8"
	],
	aufgaben: [
		"#4ade80",
		"#38bdf8",
		"#a7f3d0"
	],
	projekte: [
		"#ffb86b",
		"#ff8fa3",
		"#b794f6"
	],
	ideen: [
		"#ffe27a",
		"#ffb86b",
		"#fb7185"
	],
	haus: [
		"#a06cf2",
		"#0381fe",
		"#5eead4"
	]
}, sd = {
	heute: "Neu erstellen",
	aufgaben: "Neue Aufgabe",
	projekte: "Neues Projekt",
	ideen: "Neue Idee",
	haus: "Neues Gerät"
}, cd = [
	{
		kind: "device",
		label: "Gerät",
		icon: "tool"
	},
	{
		kind: "idea",
		label: "Idee",
		icon: "ideas"
	},
	{
		kind: "project",
		label: "Projekt",
		icon: "projects"
	},
	{
		kind: "task",
		label: "Aufgabe",
		icon: "tasks"
	}
], ld = {
	auto: "Automatisch",
	light: "Hell",
	dark: "Dunkel"
}, $ = class extends B {
	constructor(...e) {
		super(...e), this.narrow = !1, this.tab = "heute", this.sheet = null, this.detail = null, this.closing = !1, this.dial = !1, this.spin = !1, this.theme = localStorage.getItem("haushaltsplaner.theme") || "auto", this.slide = 1, this.onOpen = (e) => {
			this.dial = !1, this.sheet = e.detail;
		}, this.closeSheet = () => {
			this.sheet = null;
		}, this.onProject = (e) => {
			this.closing = !1, this.detail = e.detail.id;
		}, this.onNav = (e) => this.go(e.detail.tab), this.closeDetail = () => {
			this.detail && !this.closing && (this.closing = !0, setTimeout(() => {
				this.closing &&= (this.detail = null, !1);
			}, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 300));
		};
	}
	static {
		this.styles = [
			ti,
			M,
			o`
    :host { display: block; position: absolute; inset: 0; background: var(--hp-bg); color: var(--hp-text); overflow: hidden; }
    .app { position: absolute; inset: 0; display: flex; }
    .side { display: none; position: relative; width: 264px; flex: none; padding: var(--hp-s6) var(--hp-s4); flex-direction: column; background: var(--hp-glass); -webkit-backdrop-filter: saturate(180%) blur(24px); backdrop-filter: saturate(180%) blur(24px); border-right: 1px solid var(--hp-divider); overflow: hidden; z-index: 5; }
    .side::before { content: ""; position: absolute; inset: auto -40% -10% -40%; height: 50%; background: radial-gradient(closest-side, color-mix(in srgb, var(--hp-accent) 22%, transparent), transparent); pointer-events: none; }
    .side .brand { display: flex; align-items: center; gap: 12px; font-size: 20px; font-weight: 800; letter-spacing: -.01em; padding: var(--hp-s2) var(--hp-s3) var(--hp-s6); }
    .side .brand i { width: 38px; height: 38px; border-radius: 13px; display: grid; place-items: center; color: #fff; background: linear-gradient(135deg, #5db0ff, #0368d1 60%, #a06cf2); box-shadow: 0 6px 16px color-mix(in srgb, var(--hp-accent) 40%, transparent); } .side .brand svg { width: 22px; height: 22px; }
    .side .its { position: relative; display: flex; flex-direction: column; gap: 8px; }
    .side .its .ind { position: absolute; top: 0; left: 0; right: 0; height: 48px; border-radius: var(--hp-radius-pill); background: color-mix(in srgb, var(--hp-accent) 15%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--hp-accent) 25%, transparent); transform: translateY(calc(var(--i) * 56px)); transition: transform var(--hp-base) var(--hp-spring); }
    .side button { position: relative; display: flex; align-items: center; gap: var(--hp-s3); height: 48px; padding: 0 var(--hp-s4); border-radius: var(--hp-radius-pill); font-weight: 600; color: var(--hp-text-2); text-align: left; transition: color var(--hp-fast); }
    .side button:hover { color: var(--hp-text); }
    .side button[aria-current="page"] { color: var(--hp-accent-text); }
    .side svg, .pill svg { width: 22px; height: 22px; }
    .main { position: relative; flex: 1; min-width: 0; overflow: hidden; }
    header.hd { position: absolute; z-index: 10; top: 0; left: 0; right: 0; height: calc(200px + env(safe-area-inset-top)); overflow: hidden; transform: translateY(calc(var(--p, 0) * -136px));
      -webkit-backdrop-filter: saturate(180%) blur(20px); backdrop-filter: saturate(180%) blur(20px); }
    header.hd::after { content: ""; position: absolute; inset: 0; background: var(--hp-glass); opacity: .45; pointer-events: none; }
    header.hd .ln { position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--hp-divider); opacity: var(--p, 0); z-index: 3; }
    .mesh { position: absolute; inset: 0; overflow: hidden; opacity: var(--hp-mesh-o); }
    .mesh i { position: absolute; width: 320px; height: 320px; border-radius: 50%; background: radial-gradient(closest-side, var(--m) 0%, transparent 100%); will-change: transform; }
    .mesh i:nth-child(1) { --m: var(--m1); left: -90px; top: -150px; animation: m1 16s ease-in-out infinite alternate; }
    .mesh i:nth-child(2) { --m: var(--m2); right: -80px; top: -110px; width: 380px; height: 380px; animation: m2 21s ease-in-out infinite alternate; }
    .mesh i:nth-child(3) { --m: var(--m3); left: 28%; top: 50px; width: 280px; height: 280px; animation: m3 18s ease-in-out infinite alternate; }
    @keyframes m1 { to { transform: translate(110px, 60px) scale(1.15); } } @keyframes m2 { to { transform: translate(-90px, 70px) scale(.9); } } @keyframes m3 { to { transform: translate(-60px, -30px) scale(1.2); } }
    .scene { position: absolute; z-index: 1; right: 0; top: calc(40px + env(safe-area-inset-top)); width: 190px; height: 119px; -webkit-mask-image: linear-gradient(to bottom, #000 62%, transparent 96%); mask-image: linear-gradient(to bottom, #000 62%, transparent 96%); color: var(--hp-accent); opacity: calc(1 - var(--p, 0) * 1.7); transform: translateY(calc(var(--p, 0) * 40px)); pointer-events: none; }
    .scene svg { width: 100%; height: 100%; overflow: visible; }
    .tb { position: relative; z-index: 2; height: 64px; margin-top: env(safe-area-inset-top); display: flex; align-items: center; justify-content: space-between; padding: 0 var(--hp-s3); transform: translateY(calc(var(--p, 0) * 136px)); }
    .tb .ct { position: absolute; left: 0; right: 0; text-align: center; font-weight: 700; font-size: 18px; opacity: calc(var(--p, 0) * var(--p, 0)); pointer-events: none; }
    .tb .l, .tb .r { display: flex; z-index: 1; }
    .tb .icon-btn { background: color-mix(in srgb, var(--hp-surface) 55%, transparent); }
    .big { position: absolute; z-index: 2; left: var(--hp-s6); right: var(--hp-s6); bottom: var(--hp-s5); transform-origin: left bottom; opacity: calc(1 - var(--p, 0) * 1.6); transform: translateY(calc(var(--p, 0) * 30px)) scale(calc(1 - var(--p, 0) * .12)); }
    .big h1 { max-width: 15em; } .big .sub { margin-top: 6px; color: var(--hp-text-2); font-size: 16px; font-weight: 500; }
    .scroll { position: absolute; inset: 0; overflow-y: auto; padding: calc(200px + env(safe-area-inset-top)) var(--hp-s4) calc(var(--hp-nav-h, 76px) + 40px + env(safe-area-inset-bottom)); scroll-behavior: smooth; overscroll-behavior: contain; }
    .wrap { max-width: 1200px; margin: 0 auto; }
    .dock { position: absolute; z-index: 20; left: 0; right: 0; bottom: calc(16px + env(safe-area-inset-bottom)); display: flex; justify-content: center; align-items: center; gap: var(--hp-s3); pointer-events: none; padding: 0 var(--hp-s4); }
    .pill { position: relative; pointer-events: auto; display: flex; flex: 1; max-width: 420px; padding: 6px; border-radius: var(--hp-radius-pill); background: var(--hp-glass); -webkit-backdrop-filter: saturate(180%) blur(20px); backdrop-filter: saturate(180%) blur(20px); box-shadow: 0 10px 34px rgba(0,0,0,.16), inset 0 0 0 1px var(--hp-divider); }
    .pill .ind { position: absolute; top: 6px; bottom: 6px; left: 6px; width: calc((100% - 12px) / 5); border-radius: var(--hp-radius-pill); background: color-mix(in srgb, var(--hp-accent) 17%, transparent); transform: translateX(calc(var(--i) * 100%)); transition: transform var(--hp-base) var(--hp-spring); }
    .pill button { position: relative; flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 54px; padding: 0; border-radius: var(--hp-radius-pill); font-size: 10.5px; font-weight: 600; letter-spacing: -.01em; color: var(--hp-text-2); transition: color var(--hp-fast); }
    .pill button svg { transition: transform var(--hp-base) var(--hp-spring); } .pill button[aria-current="page"] svg { transform: translateY(-1px) scale(1.08); }
    .pill button[aria-current="page"] { color: var(--hp-accent-text); }
    .fab { pointer-events: auto; flex: none; width: 60px; height: 60px; border-radius: 50%; display: grid; place-items: center; background: linear-gradient(145deg, color-mix(in srgb, var(--hp-accent) 70%, #fff), var(--hp-accent) 55%, color-mix(in srgb, var(--hp-accent) 80%, #000)); color: var(--hp-on-accent); box-shadow: 0 10px 26px color-mix(in srgb, var(--hp-accent) 50%, transparent), inset 0 1px 0 rgba(255,255,255,.35); transition: transform var(--hp-fast) var(--hp-ease); }
    .fab:active { transform: scale(.92); } .fab svg { width: 28px; height: 28px; transition: transform var(--hp-base) var(--hp-spring); stroke-width: 2.4; }
    .fab[aria-expanded="true"] svg, .fab.spin svg { transform: rotate(135deg); }
    .dback { position: absolute; inset: 0; z-index: 24; background: rgba(8,10,20,.3); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); animation: fade var(--hp-base) var(--hp-ease); }
    .dial { position: absolute; z-index: 25; right: var(--hp-s4); bottom: calc(16px + 60px + 14px + env(safe-area-inset-bottom)); display: flex; flex-direction: column; gap: 10px; align-items: flex-end; list-style: none; margin: 0; padding: 0; }
    .dial button { display: flex; align-items: center; gap: 10px; height: 48px; padding: 0 18px 0 14px; border-radius: 999px; background: var(--hp-surface); box-shadow: var(--hp-shadow-lg); font-weight: 600; animation: dpop calc(var(--hp-base) * 1.2) var(--hp-spring) both; animation-delay: calc(var(--i) * 45ms); }
    .dial button svg { width: 22px; height: 22px; color: var(--hp-accent-text); }
    @keyframes dpop { from { opacity: 0; transform: translateY(24px) scale(.85); } } @keyframes fade { from { opacity: 0; } }
    .err { margin-bottom: var(--hp-s4); display: flex; gap: 12px; align-items: center; justify-content: space-between; }
    .view { animation: vin var(--hp-base) var(--hp-ease) both; }
    @keyframes vin { from { opacity: 0; transform: translateX(var(--dx, 0px)); } }
    .ovl { position: absolute; inset: 0; z-index: 30; background: var(--hp-bg); box-shadow: -16px 0 50px rgba(0,0,0,.18); animation: sin calc(var(--hp-base) * 1.5) var(--hp-ease) both; }
    .ovl.out { animation: sout var(--hp-base) var(--hp-ease) both; }
    @keyframes sin { from { transform: translateX(100%); } } @keyframes sout { to { transform: translateX(100%); } }
    @media (max-width: 380px) { .pill button { font-size: 10px; } }
    @media (min-width: 960px) {
      .side { display: flex; }
      .pill { display: none; }
      .dock { justify-content: flex-end; padding: 0 var(--hp-s7); bottom: var(--hp-s6); }
      .dial { right: var(--hp-s7); bottom: calc(var(--hp-s6) + 74px); }
      .scroll { padding-left: var(--hp-s7); padding-right: var(--hp-s7); }
      .big { left: var(--hp-s7); } .tb { padding: 0 var(--hp-s6); } .scene { right: var(--hp-s7); width: 260px; height: 162px; top: 36px; }
      hp-toasts { bottom: 32px; }
    }
  `
		];
	}
	connectedCallback() {
		super.connectedCallback(), this.addEventListener("hp-open", this.onOpen), this.addEventListener("hp-close", this.closeSheet), this.addEventListener("close", this.closeSheet), this.addEventListener("hp-project", this.onProject), this.addEventListener("hp-back", this.closeDetail), this.addEventListener("hp-nav", this.onNav);
		let e = location.pathname.split("/").pop() ?? "";
		Q.some((t) => t.id === e) && (this.tab = e);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.removeEventListener("hp-open", this.onOpen), this.removeEventListener("hp-close", this.closeSheet), this.removeEventListener("close", this.closeSheet), this.removeEventListener("hp-project", this.onProject), this.removeEventListener("hp-back", this.closeDetail), this.removeEventListener("hp-nav", this.onNav);
	}
	willUpdate(e) {
		e.has("hass") && this.hass && z.setHass(this.hass);
	}
	updated() {
		let e = this.theme === "dark" || this.theme === "auto" && (this.hass?.themes?.darkMode ?? matchMedia("(prefers-color-scheme: dark)").matches);
		this.toggleAttribute("data-dark", e), this.setAttribute("data-theme", e ? "dark" : "light");
	}
	cycleTheme() {
		let e = this.theme === "auto" ? "light" : this.theme === "light" ? "dark" : "auto";
		this.theme = e, localStorage.setItem("haushaltsplaner.theme", e), z.toast(`Design: ${ld[e]}`, { ms: 1800 });
	}
	go(e) {
		this.slide = Q.findIndex((t) => t.id === e) >= Q.findIndex((e) => e.id === this.tab) ? 1 : -1, this.tab = e, this.dial = !1, this.detail && (this.detail = null, this.closing = !1);
		let t = this.renderRoot.querySelector(".scroll");
		t && (t.style.scrollBehavior = "auto", t.scrollTop = 0, t.style.scrollBehavior = ""), this.hd?.style.setProperty("--p", "0");
	}
	onScroll(e) {
		let t = e.target.scrollTop;
		this.hd.style.setProperty("--p", String(Math.min(1, t / 136)));
	}
	fab() {
		navigator.vibrate?.(8), this.tab === "heute" ? this.dial = !this.dial : (this.spin = !0, setTimeout(() => this.spin = !1, 400), this.sheet = { kind: {
			aufgaben: "task",
			projekte: "project",
			ideen: "idea",
			haus: "device"
		}[this.tab] });
	}
	header() {
		let e = z.data, t = z.serverDate;
		if (!z.loaded) return {
			title: Q.find((e) => e.id === this.tab).label,
			sub: "Wird geladen …"
		};
		let n = H(e).filter((e) => !e.project_id), r = n.filter((e) => e.due && e.due < t).length;
		switch (this.tab) {
			case "heute": return {
				title: uc(z.me?.name ?? this.hass?.user?.name ?? ""),
				sub: el()
			};
			case "aufgaben": return {
				title: "Aufgaben",
				sub: `${n.length} offen${r ? ` · ${r} überfällig` : ""}`
			};
			case "projekte": {
				let t = Object.values(e.projects), n = t.filter((e) => e.status === "aktiv").length;
				return {
					title: "Projekte",
					sub: t.length ? `${n} aktiv · ${t.length} insgesamt` : "Größere Vorhaben im Blick"
				};
			}
			case "ideen": {
				let t = Object.values(e.ideas).filter((e) => e.status !== "archiv").length;
				return {
					title: "Ideen",
					sub: `${t} ${t === 1 ? "Idee" : "Ideen"} in der Pipeline`
				};
			}
			default: {
				let t = Object.keys(e.devices).length;
				return {
					title: "Haus & Team",
					sub: `${t} ${t === 1 ? "Gerät" : "Geräte"} im Wartungsbuch`
				};
			}
		}
	}
	view() {
		switch (this.tab) {
			case "heute": return x`<hp-today></hp-today>`;
			case "aufgaben": return x`<hp-tasks></hp-tasks>`;
			case "projekte": return x`<hp-projects></hp-projects>`;
			case "ideen": return x`<hp-ideas></hp-ideas>`;
			default: return x`<hp-house></hp-house>`;
		}
	}
	editor() {
		let e = this.sheet;
		if (!e) return w;
		switch (e.kind) {
			case "task": return x`<hp-editor-task .taskId=${e.id} .preset=${e.preset ?? {}}></hp-editor-task>`;
			case "project": return x`<hp-editor-project .projectId=${e.id}></hp-editor-project>`;
			case "idea": return x`<hp-editor-idea .ideaId=${e.id}></hp-editor-idea>`;
			default: return x`<hp-editor-device .deviceId=${e.id}></hp-editor-device>`;
		}
	}
	render() {
		let e = this.header(), t = Q.findIndex((e) => e.id === this.tab), n = cs((/* @__PURE__ */ new Date()).getHours()), r = od[this.tab === "heute" ? n : this.tab], i = () => Q.map((e) => x`<button aria-current=${this.tab === e.id ? "page" : "false"} @click=${() => this.go(e.id)}>${V(e.icon)}<span>${e.label}</span></button>`);
		return x`<div class="app">
      <nav class="side" aria-label="Hauptnavigation"><div class="brand"><i>${V("house", 2)}</i>Haushaltsplaner</div><div class="its" style="--i:${t}"><span class="ind"></span>${i()}</div></nav>
      <div class="main">
        <header class="hd" style="--m1:${r[0]};--m2:${r[1]};--m3:${r[2]}">
          <div class="mesh" aria-hidden="true"><i></i><i></i><i></i></div>
          ${this.tab === "heute" ? x`<div class="scene" aria-hidden="true">${ls(n)}</div>` : w}
          <div class="tb">
            <div class="l">${this.narrow ? x`<button class="icon-btn" aria-label="Menü öffnen" @click=${() => this.dispatchEvent(new Event("hass-toggle-menu", {
			bubbles: !0,
			composed: !0
		}))}>${V("menu")}</button>` : w}</div>
            <div class="ct" aria-hidden="true">${e.title}</div>
            <div class="r"><button class="icon-btn" aria-label=${`Design wechseln, aktuell: ${ld[this.theme]}`} title=${`Design: ${ld[this.theme]}`} @click=${this.cycleTheme}>${V(this.theme === "dark" ? "moon" : "theme")}</button></div>
          </div>
          <div class="big"><h1 class="display">${e.title}</h1><div class="sub num">${e.sub}</div></div>
          <div class="ln"></div>
        </header>
        <div class="scroll" @scroll=${this.onScroll}><main class="wrap">
          ${z.error ? x`<div class="item err" role="alert"><span>${z.error}</span><button class="btn small" @click=${() => z.reload()}>Erneut versuchen</button></div>` : w}
          ${cr(this.tab, x`<div class="view" style="--dx:${this.slide * 22}px">${this.view()}</div>`)}
        </main></div>
        ${this.dial ? x`<div class="dback" @click=${() => this.dial = !1}></div><ul class="dial" aria-label="Neu erstellen">${cd.map((e, t) => x`<li><button style="--i:${t}" @click=${() => {
			this.dial = !1, this.sheet = { kind: e.kind };
		}}>${V(e.icon)}${e.label}</button></li>`)}</ul>` : w}
        <div class="dock">
          <nav class="pill" aria-label="Navigation" style="--i:${t}"><span class="ind"></span>${i()}</nav>
          <button class="fab ${this.spin ? "spin" : ""}" aria-label=${sd[this.tab]} aria-expanded=${this.tab === "heute" ? String(this.dial) : w} aria-haspopup=${this.tab === "heute" ? "menu" : w} @click=${this.fab}>${V("plus", 2.4)}</button>
        </div>
        ${this.detail ? x`<div class="ovl ${this.closing ? "out" : ""}"><hp-project-detail .projectId=${this.detail}></hp-project-detail></div>` : w}
      </div>
    </div>
    ${this.editor()}
    <hp-toasts></hp-toasts>`;
	}
};
K([A({ attribute: !1 })], $.prototype, "hass", void 0), K([A({ type: Boolean })], $.prototype, "narrow", void 0), K([A({ attribute: !1 })], $.prototype, "route", void 0), K([A({ attribute: !1 })], $.prototype, "panel", void 0), K([j()], $.prototype, "tab", void 0), K([j()], $.prototype, "sheet", void 0), K([j()], $.prototype, "detail", void 0), K([j()], $.prototype, "closing", void 0), K([j()], $.prototype, "dial", void 0), K([j()], $.prototype, "spin", void 0), K([j()], $.prototype, "theme", void 0), K([ei("header.hd")], $.prototype, "hd", void 0), customElements.get("haushaltsplaner-panel") || customElements.define("haushaltsplaner-panel", $);
export { $ as HaushaltsplanerPanel };
